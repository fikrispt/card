/* Pembuat QR Code kecil tanpa dependensi (mode angka/byte, koreksi kesalahan M, versi 1-10).
   window.KartuQR(teks) -> { ukuran, gelap(x, y), path() } atau null bila teks terlalu panjang. */
(function () {
  'use strict';
  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];      /* kodeword koreksi per blok, level M */
  var BLOK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];               /* jumlah blok, level M */

  function bitAt(x, i) { return ((x >>> i) & 1) !== 0; }
  function mentah(v) {                                          /* jumlah modul data mentah */
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function kapasitas(v) { return Math.floor(mentah(v) / 8) - ECC[v] * BLOK[v]; }

  function utf8(s) {
    var o = [], b = unescape(encodeURIComponent(s));
    for (var i = 0; i < b.length; i++) o.push(b.charCodeAt(i));
    return o;
  }
  /* aritmetika GF(256), polinom 0x11D */
  function kali(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; }
  function pembagi(d) {
    var r = [], i, j, akar = 1;
    for (i = 0; i < d - 1; i++) r.push(0);
    r.push(1);
    for (i = 0; i < d; i++) {
      for (j = 0; j < r.length; j++) { r[j] = kali(r[j], akar); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      akar = kali(akar, 2);
    }
    return r;
  }
  function sisa(data, pb) {
    var r = pb.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      pb.forEach(function (c, i) { r[i] ^= kali(c, f); });
    });
    return r;
  }

  function bitData(teks, v) {
    var angka = /^[0-9]+$/.test(teks), bit = [], i;
    function tulis(nilai, n) { for (var k = n - 1; k >= 0; k--) bit.push((nilai >>> k) & 1); }
    if (angka) {
      tulis(1, 4); tulis(teks.length, v <= 9 ? 10 : 12);
      for (i = 0; i < teks.length; i += 3) { var g = teks.substr(i, 3); tulis(parseInt(g, 10), g.length * 3 + 1); }
    } else {
      var by = utf8(teks);
      tulis(4, 4); tulis(by.length, v <= 9 ? 8 : 16);
      by.forEach(function (b) { tulis(b, 8); });
    }
    return bit;
  }
  function pilihVersi(teks) {
    for (var v = 1; v <= 10; v++) if (bitData(teks, v).length <= kapasitas(v) * 8) return v;
    return 0;
  }

  function buat(teks) {
    teks = String(teks);
    if (!teks) return null;
    var v = pilihVersi(teks); if (!v) return null;
    var bit = bitData(teks, v), cap = kapasitas(v) * 8, i, j;
    for (i = 0; i < 4 && bit.length < cap; i++) bit.push(0);
    while (bit.length % 8) bit.push(0);
    for (var pad = 0xEC; bit.length < cap; pad ^= 0xEC ^ 0x11) for (j = 7; j >= 0; j--) bit.push((pad >>> j) & 1);
    var data = [];
    for (i = 0; i < bit.length; i += 8) { var by = 0; for (j = 0; j < 8; j++) by = (by << 1) | bit[i + j]; data.push(by); }

    /* pecah per blok, tambah koreksi, lalu selang-seling */
    var nb = BLOK[v], el = ECC[v], total = Math.floor(mentah(v) / 8), pendek = nb - total % nb, lenP = Math.floor(total / nb), pb = pembagi(el), blok = [], k = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(k, k + lenP - el + (i < pendek ? 0 : 1)); k += dat.length;
      var ec = sisa(dat, pb); if (i < pendek) dat.push(0);
      blok.push(dat.concat(ec));
    }
    var akhir = [];
    for (i = 0; i < blok[0].length; i++) blok.forEach(function (b, n) { if (i !== lenP - el || n >= pendek) akhir.push(b[i]); });

    var n = v * 4 + 17, m = [], fn = [];
    for (i = 0; i < n; i++) { m.push(new Array(n).fill(false)); fn.push(new Array(n).fill(false)); }
    function set(x, y, g) { m[y][x] = g; fn[y][x] = true; }
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(n - 4, 3); finder(3, n - 4);
    var pos = [];
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, st = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2; pos = [6];
      for (var p = n - 7; pos.length < na; p -= st) pos.splice(1, 0, p);
    }
    pos.forEach(function (a, ia) { pos.forEach(function (b, ib) {
      if ((ia === 0 && ib === 0) || (ia === 0 && ib === pos.length - 1) || (ia === pos.length - 1 && ib === 0)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    function format(mask) {                                      /* level M = 0 */
      var d = mask, r = d;
      for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412, q2;
      for (q2 = 0; q2 <= 5; q2++) set(8, q2, bitAt(b, q2));
      set(8, 7, bitAt(b, 6)); set(8, 8, bitAt(b, 7)); set(7, 8, bitAt(b, 8));
      for (q2 = 9; q2 < 15; q2++) set(14 - q2, 8, bitAt(b, q2));
      for (q2 = 0; q2 < 8; q2++) set(n - 1 - q2, 8, bitAt(b, q2));
      for (q2 = 8; q2 < 15; q2++) set(8, n - 15 + q2, bitAt(b, q2));
      set(8, n - 8, true);
    }
    format(0);
    if (v >= 7) {
      var r2 = v; for (i = 0; i < 12; i++) r2 = (r2 << 1) ^ ((r2 >>> 11) * 0x1F25);
      var vb = (v << 12) | r2;
      for (i = 0; i < 18; i++) { var c = bitAt(vb, i), a2 = n - 11 + i % 3, b2 = Math.floor(i / 3); set(a2, b2, c); set(b2, a2, c); }
    }

    /* tempatkan data zig-zag */
    var idx = 0;
    for (var kanan = n - 1; kanan >= 1; kanan -= 2) {
      if (kanan === 6) kanan = 5;
      for (var vert = 0; vert < n; vert++) for (j = 0; j < 2; j++) {
        var x = kanan - j, y = ((kanan + 1) & 2) === 0 ? n - 1 - vert : vert;
        if (!fn[y][x] && idx < akhir.length * 8) { m[y][x] = bitAt(akhir[idx >>> 3], 7 - (idx & 7)); idx++; }
      }
    }

    function topeng(mask) {
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        var inv;
        switch (mask) {
          case 0: inv = (x + y) % 2 === 0; break;
          case 1: inv = y % 2 === 0; break;
          case 2: inv = x % 3 === 0; break;
          case 3: inv = (x + y) % 3 === 0; break;
          case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: inv = x * y % 2 + x * y % 3 === 0; break;
          case 6: inv = (x * y % 2 + x * y % 3) % 2 === 0; break;
          default: inv = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (!fn[y][x] && inv) m[y][x] = !m[y][x];
      }
    }
    function nilai() {                                           /* penalti, aturan N1-N4 */
      var s = 0, x, y, run, w, gelap = 0, pola = [true, false, true, true, true, false, true];
      function baris(get) {
        for (var a = 0; a < n; a++) {
          run = 1;
          for (var b = 1; b < n; b++) {
            if (get(a, b) === get(a, b - 1)) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1;
          }
          for (var b2 = 0; b2 + 7 <= n; b2++) {
            var ok = true; for (w = 0; w < 7; w++) if (get(a, b2 + w) !== pola[w]) { ok = false; break; }
            if (!ok) continue;
            var kiri = true, kan = true;
            for (w = 1; w <= 4; w++) { if (b2 - w >= 0 && get(a, b2 - w)) kiri = false; if (b2 + 6 + w < n && get(a, b2 + 6 + w)) kan = false; }
            if (kiri || kan) s += 40;
          }
        }
      }
      baris(function (a, b) { return m[a][b]; });
      baris(function (a, b) { return m[b][a]; });
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) s += 3;
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (m[y][x]) gelap++;
      s += Math.floor(Math.abs(gelap * 100 / (n * n) - 50) / 5) * 10;
      return s;
    }
    var terbaik = 0, skor = Infinity;
    for (var mk = 0; mk < 8; mk++) {
      topeng(mk); format(mk);
      var sc = nilai(); if (sc < skor) { skor = sc; terbaik = mk; }
      topeng(mk);                                                /* XOR kedua = batalkan */
    }
    topeng(terbaik); format(terbaik);

    return {
      ukuran: n,
      gelap: function (x, y) { return x >= 0 && y >= 0 && x < n && y < n && m[y][x]; },
      /* satu path SVG; tiap deret modul gelap digabung jadi satu segmen */
      path: function () {
        var d = '';
        for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
          if (!m[y][x]) continue;
          var l = 1; while (x + l < n && m[y][x + l]) l++;
          d += 'M' + x + ' ' + y + 'h' + l + 'v1h-' + l + 'z'; x += l - 1;
        }
        return d;
      }
    };
  }
  window.KartuQR = buat;
})();
