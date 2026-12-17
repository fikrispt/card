/* Menggambar kartu ke PNG (tanpa library), mengikuti desain di config. */
window.KartuBagikan = function (o) {
  var k = o.k, d = k.desain || o.cfg.desain, W = 1448, H = 800, P = 56;
  var can = document.createElement('canvas'), c = can.getContext('2d');
  can.width = W + P * 2; can.height = H + P * 2;
  function muat(u) {
    return new Promise(function (ok) {
      var i = new Image();
      if (/^https?:/.test(u)) i.crossOrigin = 'anonymous';
      i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = u;
    });
  }
  function svg(s) { return muat('data:image/svg+xml,' + encodeURIComponent(s)); }
  function pas(i, x, y, w, h, penuh, kanan) {
    if (!i) return;
    var s = (penuh ? Math.max : Math.min)(w / i.width, h / i.height), iw = i.width * s, ih = i.height * s;
    c.drawImage(i, x + (w - iw) * (kanan === 'kiri' ? 0 : kanan ? 1 : 0.5), y + (penuh ? (h - ih) / 2 : 0), iw, ih);
  }
  var t = d.template, min = t === 'minimal';
  var warna = k.warnaTeks || d.color || (min ? (o.gelap ? '#f4f5f7' : '#17191f') : '#ffffff');
  var g = o.gaya, adaLogo = k.logo && k.tampilBank !== 'teks', wl = o.warnaLogo || '';
  /* warna solid: pakai alpha logo, isi dengan warna pilihan */
  function warnai(i) {
    if (!i || !wl) return i;
    var t = document.createElement('canvas'), x = t.getContext('2d'); t.width = i.width; t.height = i.height;
    x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = wl; x.fillRect(0, 0, t.width, t.height);
    return t;
  }
  var butuh = [
    k.gaya === 'gambar' && k.latarGambar ? muat(o.src(k.latarGambar)) : null,
    k.logo ? muat(o.src(k.logo)) : null,
    k.jaringan ? muat(o.src(k.jaringan)) : null,
    svg(o.chip.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="112" ')),
    svg(o.nir.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="120" ').replace('currentColor', warna)),
    document.fonts ? Promise.all(['700 40px Urbanist', 'italic 700 40px Urbanist', '400 40px Poppins'].map(function (f) { return document.fonts.load(f).catch(function () {}); })) : null
  ];
  return Promise.all(butuh).then(function (m) {
    var latar = m[0], logo = warnai(m[1]), jar = m[2], chip = m[3], nir = m[4];
    c.fillStyle = o.gelap ? '#0e0e10' : '#ffffff'; c.fillRect(0, 0, can.width, can.height);
    c.translate(P, P);
    function kotak() { c.beginPath(); c.roundRect(0, 0, W, H, d.radius * 2.6); }
    c.save(); kotak(); c.clip();
    c.fillStyle = min ? (o.gelap ? '#141417' : '#ffffff') : g[0]; c.fillRect(0, 0, W, H);
    if (latar) { pas(latar, 0, 0, W, H, true); c.fillStyle = 'rgba(0,0,0,' + (k.redup || 0) / 100 + ')'; c.fillRect(0, 0, W, H); }
    else if (!min) {
      c.save(); c.translate(W, 0); c.scale(W * 1.2, H * 1.4);
      var r = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, g[1]); r.addColorStop(0.75, g[1] + '00');
      c.fillStyle = r; c.fillRect(-1, 0, 1, 1); c.restore();
    }
    if (t === 'glass') {
      var l = c.createLinearGradient(0, 0, W * 0.6, H);
      l.addColorStop(0, '#ffffff4d'); l.addColorStop(0.45, '#ffffff0a'); l.addColorStop(1, '#ffffff1f');
      c.fillStyle = l; c.fillRect(0, 0, W, H);
    }
    (window.KartuRekening && window.KartuRekening.elemenKartu ? window.KartuRekening.elemenKartu(k, o.cfg) : d.elemen).forEach(function (e) {
      if (e.hide || (k.tanpaHiasan && /chip|nirkontak|jaringan|watermark/.test(e.tipe)) || (e.tipe === 'watermark' && k.watermark === false)) return;
      var x = e.x / 100 * W, y = e.y / 100 * H, w = e.w / 100 * W, h = e.h / 100 * W, f = e.size / 100 * W;
      c.save(); c.globalAlpha = e.opacity; c.fillStyle = e.color || warna;
      if (e.tipe === 'chip') {
        var gd = c.createLinearGradient(x, y, x + w, y + h), em = (k.chip || g[2]) === 'gold';
        gd.addColorStop(0, em ? '#ffe59a' : '#f4f4f4'); gd.addColorStop(0.55, em ? '#d8931f' : '#a9a9ad'); gd.addColorStop(1, em ? '#ffd36b' : '#e4e4e6');
        c.fillStyle = gd; c.beginPath(); c.roundRect(x, y, w, h, w * 0.14); c.fill();
        if (chip) c.drawImage(chip, x, y, w, h);
      } else if (e.tipe === 'nirkontak') pas(nir, x, y, w, h);
      else if (e.tipe === 'watermark') pas(logo, x, y, w, h);
      else if (e.tipe === 'jaringan') {
        if (jar) pas(jar, x, y, w, h, false, e._tukar ? (e.align === 'right' ? true : 'kiri') : false);
        else {
          c.globalAlpha = min ? 0.22 : 0.7; c.fillStyle = min ? warna : '#ffffff';
          var R = h / 2, c1 = x + w / 2 - R * 0.72;
          if (e._tukar) c1 = e.align === 'right' ? x + w - R - R * 1.44 : x + R;
          [c1, c1 + R * 1.44].forEach(function (cx) { c.beginPath(); c.arc(cx, y + R, R, 0, 7); c.fill(); });
        }
      } else if (e.tipe === 'foto') { /* foto tidak dipakai di template ini */ }
      else if (e.tipe === 'logo' && adaLogo) {
        var s = (k.logoUkuran || 100) / 100;
        if (min && !o.gelap && !wl) c.filter = 'brightness(0)';
        if (e.align === 'left') pas(logo, x, y, w * s, h * s, false, 'kiri'); else pas(logo, x + w - w * s, y, w * s, h * s, false, true);
      } else {
        var teks = e.tipe === 'logo' ? k.bank : e.tipe === 'teks' || e.tipe === 'ikon' ? e.isi : k[e.tipe] || '';
        if (e.tipe === 'logo') { f *= (k.logoUkuran || 100) / 100; if (e.align !== 'left') { c.textAlign = 'right'; x += w; } }
        else if (e.align === 'right' && /nama|teks|ikon/.test(e.tipe)) { c.textAlign = 'right'; x += w; }
        var huruf = o.font[e.font], tulis = function (s, px, tebal, miring) {
          c.font = (miring ? 'italic ' : '') + tebal + ' ' + px + 'px ' + huruf;
          c.fillText(s, x, y + f * 0.64); return c.measureText(s).width;
        };
        c.textBaseline = 'middle';
        if (e.tipe === 'produk') {
          if (e.align === 'right') {          /* rata kanan: hitung lebar total dulu */
            c.font = 'italic 700 ' + f + 'px ' + huruf; var w1 = c.measureText(k.produk || '').width;
            c.font = '500 ' + f * 0.55 + 'px ' + huruf; x = x + w - (w1 + f * 0.15 + c.measureText(k.varian || '').width);
          }
          var lebar = tulis(k.produk || '', f, 700, true); x += lebar + f * 0.15;
          tulis(k.varian || '', f * 0.55, 500);
        } else if (e.tipe === 'rekening' && k.samar) {
          var no = String(k.rekening).replace(/\s/g, ''), a = +k.awal || 0, z = +k.akhir || 0;
          if (a + z >= no.length) tulis(no, f, 500);
          else {
            if (a) x += tulis(no.slice(0, a) + ' ', f * 1.18, 700);
            x += tulis(a ? '**** **** ' : '**** **** **** ', f, 400);
            if (z) tulis(no.slice(-z), f * 1.18, 700); else if (!a) tulis('****', f, 400);
          }
        } else tulis(teks, f, e.tipe === 'logo' ? 700 : e.weight, e.tipe === 'logo');
      }
      c.restore();
    });
    c.restore();
    if (min) { kotak(); c.strokeStyle = 'rgba(128,128,140,.35)'; c.lineWidth = 3; c.stroke(); }
    return new Promise(function (ok, gagal) { can.toBlob(function (b) { b ? ok(b) : gagal(); }, 'image/png'); });
  });
};
