(function () {
  var K = window.KartuRekening, KUNCI = 'kr-draf5';
  var $ = function (id) { return document.getElementById(id); };
  var sumber = JSON.stringify(window.KartuRekeningConfig);
  var cfg = K.siapkan(window.KartuRekeningConfig), files = {};
  try {
    var draf = JSON.parse(localStorage.getItem(KUNCI));
    if (draf && draf.sumber === sumber) { cfg = K.siapkan(draf.cfg); files = draf.files; }
  } catch (e) {}
  var bagian = 'judul', mode = 'desktop', pilih = 0, eid = 'produk', api, riwayat = [JSON.stringify(cfg)], pos = 0;
  var buka = { Template: true, 'Data rekening': true };
  var akun = function () { return cfg.kartu[pilih]; };
  var elemen = function () { return cfg.desain.elemen.find(function (e) { return e.id === eid; }) || cfg.desain.elemen[0]; };
  var NAMA = { wm: 'Watermark', produk: 'Nama produk', logo: 'Logo bank', chip: 'Chip', nir: 'Ikon nirkontak', rek: 'Nomor rekening', nama: 'Nama pemilik', jar: 'Logo jaringan' };

  function el(tag, teks, par) { var e = document.createElement(tag); if (teks) e.textContent = teks; if (par) par.append(e); return e; }
  function tampil() {
    var v = JSON.parse(JSON.stringify(cfg));
    (function ganti(o) { for (var k in o) { if (o[k] && typeof o[k] === 'object') ganti(o[k]); else if (files[o[k]]) o[k] = files[o[k]]; } })(v);
    return v;
  }
  function pasang() {
    api = K.mount($('preview'), tampil(), {
      start: pilih, bingkai: mode === 'mobile', editing: $('editing').checked,
      onChange: function (i) { pilih = i; panel(); },
      onSelect: function (i, id) {
        pilih = i;
        if (id) { eid = id; buka = { 'Posisi & ukuran': true }; } else buka = { 'Data rekening': true };
        panel();
      },
      onPindah: function (i, id, x, y) { eid = id; var e = elemen(); if (!e.lock) { e.x = x; e.y = y; } buka = { 'Posisi & ukuran': true }; ubah(); panel(); }
    });
    tandai();
  }
  function tandai() { api.tandai($('editing').checked ? eid : null); }
  function segar() { api.segarkan(tampil()); tandai(); }
  function simpan() {
    var s = JSON.stringify(cfg);
    if (s !== riwayat[pos]) { riwayat = riwayat.slice(Math.max(0, pos - 99), pos + 1); riwayat.push(s); pos = riwayat.length - 1; }
    try { localStorage.setItem(KUNCI, JSON.stringify({ sumber: sumber, cfg: cfg, files: files })); }
    catch (e) { $('pesan').textContent = 'Draf tidak tersimpan. Unduh .zip agar aman.'; }
    $('undo').disabled = !pos; $('redo').disabled = pos === riwayat.length - 1;
  }
  function ubah() { simpan(); segar(); }
  function ulang() { cfg = K.siapkan(cfg); simpan(); pasang(); panel(); }

  function grup(judul) {
    var d = el('details', '', $('panel')); el('summary', judul, d);
    d.open = !!buka[judul];
    d.ontoggle = function () { buka[judul] = d.open; };
    return d;
  }
  /* obj() = objek yang diedit; penuh = perlu pasang ulang */
  function isian(par, label, obj, key, tipe, opsi, penuh) {
    var i = el(tipe === 'select' ? 'select' : 'input', '', el('label', label, par));
    if (tipe === 'select') opsi.forEach(function (o) { el('option', o[1], i).value = o[0]; });
    else i.type = tipe;
    if (tipe === 'range') { i.min = opsi[0]; i.max = opsi[1]; i.step = opsi[2] || 1; }
    var val = obj()[key];
    if (tipe === 'file') {
      i.accept = 'image/*';
      i.onchange = function () {
        var f = i.files[0]; if (!f) return;
        var path = 'assets/images/' + Date.now() + '-' + f.name.replace(/[^\w.-]/g, '_'), r = new FileReader();
        r.onload = function () { files[path] = r.result; obj()[key] = path; penuh ? ulang() : (ubah(), panel()); };
        r.readAsDataURL(f);
      };
      if (val) el('button', 'Hapus ' + label.toLowerCase(), par).onclick = function () { obj()[key] = ''; penuh ? ulang() : (ubah(), panel()); };
      return;
    }
    if (tipe === 'checkbox') i.checked = !!val; else i.value = val === undefined || val === '' ? (tipe === 'color' ? '#ffffff' : '') : val;
    i.oninput = function () {
      obj()[key] = tipe === 'checkbox' ? i.checked : tipe === 'range' ? +i.value : i.value;
      if (!penuh) segar();
    };
    i.onchange = function () {
      i.oninput();
      if (penuh) return ulang();
      simpan(); daftar();
      if (key === 'gaya' || tipe === 'select') panel();
    };
  }
  function tombol(par, list) {
    var d = el('div', '', par); d.className = 'baris';
    list.forEach(function (t) { el('button', t[0], d).onclick = t[1]; });
  }
  function daftar() {
    var w = $('pilih'); w.textContent = '';
    cfg.kartu.forEach(function (k, i) {
      var b = el('button', '', w), t = el('i', '', b);
      t.style.background = K.kartu(k, Object.assign({}, cfg, { desain: Object.assign({}, cfg.desain, { template: '' }) })).style.background;
      b.append(k.bank || k.nama);
      if (i === pilih) b.className = 'aktif';
      b.onclick = function () { pilih = i; api.ke(i); panel(); };
    });
    el('button', '+ Kartu', w).onclick = function () {
      cfg.kartu.push({ nama: 'Nama pemilik', bank: 'Bank baru', rekening: '0000000000', pesan: '', gaya: 'ungu', produk: 'Saving', varian: 'debit' });
      cfg.kartu[cfg.kartu.length - 1].kategori = cfg.kartu[pilih].kategori;
      pilih = cfg.kartu.length - 1; ulang();
    };
  }
  function panel() {
    daftar(); $('panel').textContent = '';
    var tp = grup('Template'), baris = el('div', '', tp); baris.className = 'mode';
    [['', 'Gradient'], ['minimal', 'Minimal'], ['glass', 'Glass']].forEach(function (o) {
      var b = el('button', o[1], baris); b.className = (cfg.desain.template || '') === o[0] ? 'aktif' : '';
      b.onclick = function () { cfg.desain.template = o[0]; ubah(); panel(); };
    });
    isian(tp, 'Efek miring & kilau', function () { return cfg; }, 'efek', 'checkbox');
    el('small', 'Efek terlihat di komputer saat Edit lewat klik dimatikan.', tp);

    var a = grup('Data rekening');
    [['Nama pemilik', 'nama'], ['Bank', 'bank'], ['No. rekening', 'rekening'], ['Catatan', 'pesan'], ['Produk', 'produk'], ['Varian', 'varian']]
      .forEach(function (f) { isian(a, f[0], akun, f[1], 'text'); });
    isian(a, 'Kategori', akun, 'kategori', 'select', cfg.kategori.map(function (x) { return [x, x]; }), true);

    var kg = grup('Kategori');
    cfg.kategori.forEach(function (nama, i) {
      var baris = el('div', '', kg); baris.className = 'baris';
      var inp = el('input', '', baris); inp.value = nama; inp.setAttribute('aria-label', 'Nama kategori');
      inp.onchange = function () {
        var baru = inp.value.trim();
        if (!baru || cfg.kategori.indexOf(baru) > -1) return panel();
        cfg.kategori[i] = baru; cfg.kartu.forEach(function (k) { if (k.kategori === nama) k.kategori = baru; }); ulang();
      };
      if (!cfg.kartu.some(function (k) { return k.kategori === nama; })) el('button', 'Hapus', baris).onclick = function () { cfg.kategori.splice(i, 1); ulang(); };
    });
    var tb = el('div', '', kg); tb.className = 'baris';
    var nb = el('input', '', tb); nb.placeholder = 'Kategori baru';
    el('button', 'Tambah', tb).onclick = function () {
      var x = nb.value.trim();
      if (x && cfg.kategori.indexOf(x) < 0) { cfg.kategori.push(x); simpan(); panel(); }
    };
    el('small', 'Kategori tampil setelah berisi kartu. Pindahkan kartu lewat Data rekening.', kg);

    var h = grup('Sembunyikan nomor');
    var mata = el('button', '', h); mata.className = 'mata';
    mata.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' + (akun().samar ? '<path d="M3 3l18 18"/>' : '') + '</svg>';
    el('span', akun().samar ? 'Nomor disembunyikan' : 'Nomor ditampilkan', mata);
    mata.onclick = function () { akun().samar = !akun().samar; ubah(); panel(); };
    if (akun().samar) {
      isian(h, 'Angka awal terlihat', akun, 'awal', 'range', [0, 6]);
      isian(h, 'Angka akhir terlihat', akun, 'akhir', 'range', [0, 6]);
      el('small', 'Geser keduanya ke 0 untuk bintang semua.', h);
    }
    tombol(h, [['Terapkan ke semua kartu', function () { var x = akun(); cfg.kartu.forEach(function (k) { k.samar = x.samar; k.awal = x.awal; k.akhir = x.akhir; }); ulang(); }]]);

    var t = grup('Tampilan kartu ini');
    isian(t, 'Warna', akun, 'gaya', 'select', Object.keys(K.GAYA).concat('kustom', 'gambar').map(function (g) { return [g, g]; }));
    if (akun().gaya === 'kustom') { isian(t, 'Warna 1', akun, 'c1', 'color'); isian(t, 'Warna 2', akun, 'c2', 'color'); }
    if (akun().gaya === 'gambar') {
      isian(t, 'Gambar kartu', akun, 'latarGambar', 'file');
      el('small', 'Ukuran ideal 1810 × 1000 px.', t);
      isian(t, 'Gelapkan gambar', akun, 'redup', 'range', [0, 70, 5]);
    }
    isian(t, 'Warna teks', akun, 'warnaTeks', 'color');
    tombol(t, [['Warna teks otomatis', function () { akun().warnaTeks = ''; ubah(); panel(); }]]);
    isian(t, 'Sembunyikan chip & ikon', akun, 'tanpaHiasan', 'checkbox');
    isian(t, 'Chip', akun, 'chip', 'select', [['', 'otomatis'], ['silver', 'silver'], ['gold', 'gold']]);
    isian(t, 'Tampilan bank', akun, 'tampilBank', 'select', [['logo', 'Logo'], ['teks', 'Teks']]);
    isian(t, 'Logo bank', akun, 'logo', 'file');
    isian(t, 'Ukuran logo / teks', akun, 'logoUkuran', 'range', [50, 180, 5]);
    isian(t, 'Logo di latar kartu', akun, 'watermark', 'checkbox');
    if (!akun().logo) el('small', 'Upload logo bank dulu. Tanpa logo yang tampil teks.', t);
    isian(t, 'Logo jaringan', akun, 'jaringan', 'file');
    tombol(t, [['Duplikat', function () { cfg.kartu.splice(pilih + 1, 0, JSON.parse(JSON.stringify(akun()))); pilih++; ulang(); }],
      ['Hapus kartu', function () { if (cfg.kartu.length > 1) { cfg.kartu.splice(pilih, 1); pilih = 0; ulang(); } }]]);

    var p = grup('Posisi & ukuran'), list = cfg.desain.elemen, e = elemen(); eid = e.id;
    var s = el('select', '', el('label', 'Elemen', p));
    list.forEach(function (x) { el('option', NAMA[x.id] || x.id, s).value = x.id; });
    s.value = eid; s.onchange = function () { eid = s.value; panel(); tandai(); };
    isian(p, 'Sembunyikan', elemen, 'hide', 'checkbox');
    isian(p, 'Kunci posisi', elemen, 'lock', 'checkbox');
    isian(p, 'Kiri–kanan', elemen, 'x', 'range', [-10, 100]);
    isian(p, 'Atas–bawah', elemen, 'y', 'range', [-10, 100]);
    isian(p, 'Lebar', elemen, 'w', 'range', [4, 100]);
    if (/logo|foto|chip|nirkontak|jaringan|watermark/.test(e.tipe)) isian(p, 'Tinggi', elemen, 'h', 'range', [4, 60]);
    else { isian(p, 'Ukuran huruf', elemen, 'size', 'range', [2, 12, 0.2]); isian(p, 'Warna huruf', elemen, 'color', 'color'); }
    var geser = function (n) { var i = list.indexOf(e), j = i + n; if (list[j]) { list[i] = list[j]; list[j] = e; ubah(); } };
    tombol(p, [['Ke depan', function () { geser(1); }], ['Ke belakang', function () { geser(-1); }],
      ['Duplikat', function () { var b = Object.assign({}, e, { id: e.tipe + Date.now().toString(36), y: e.y + 6 }); list.push(b); eid = b.id; ubah(); panel(); }]]);

    var x = grup('Teks section');
    var TX = function () { return cfg.teks; }, it = function () { return cfg.teks[bagian]; };
    var pl = el('select', '', el('label', 'Bagian', x));
    [['label', 'Label kecil'], ['judul', 'Judul'], ['sub', 'Subjudul'], ['bantu', 'Teks bawah kartu'], ['desk', 'Deskripsi tambahan']].forEach(function (o) { el('option', o[1], pl).value = o[0]; });
    pl.value = bagian; pl.onchange = function () { bagian = pl.value; panel(); };
    isian(x, 'Tampilkan', it, 'tampil', 'checkbox');
    isian(x, 'Teks', it, 'isi', 'text');
    isian(x, 'Font', it, 'font', 'select', Object.keys(K.FONT).map(function (f) { return [f, f]; }));
    isian(x, 'Ukuran', it, 'ukuran', 'range', [10, 44]);
    isian(x, 'Jarak huruf', it, 'spasi', 'range', [0, .3, .01]);
    isian(x, 'Jarak atas', it, 'jarak', 'range', [0, 48]);
    isian(x, 'Warna', it, 'warna', 'color');
    tombol(x, [['Warna ikut tema', function () { it().warna = ''; ubah(); panel(); }]]);
    isian(x, 'Rata teks (semua)', TX, 'rata', 'select', [['left', 'kiri'], ['center', 'tengah'], ['right', 'kanan']]);
    isian(x, 'Ikon teks bawah', TX, 'ikon', 'select', [['', 'tanpa ikon'], ['tap', 'ketuk'], ['geser', 'geser'], ['info', 'info'], ['gembok', 'gembok']]);

    var u = grup('Umum');
    var C = function () { return cfg; }, D = function () { return cfg.desain; }, S = function () { return cfg.section; };
    isian(u, 'Sudut kartu', D, 'radius', 'range', [0, 48]);
    isian(u, 'Scroll berputar', C, 'loop', 'checkbox', null, true);
    isian(u, 'Tema pop-up', function () { return cfg.popup; }, 'tema', 'select', [['auto', 'ikut website'], ['terang', 'putih'], ['gelap', 'hitam']], true);
    isian(u, 'Latar section', S, 'tipe', 'select', [['transparan', 'transparan'], ['solid', 'warna'], ['gradasi', 'gradasi'], ['gambar', 'gambar'], ['pola', 'pola']], true);
    if (cfg.section.tipe !== 'transparan') { isian(u, 'Warna latar', S, 'warna', 'color', null, true); isian(u, 'Warna kedua', S, 'warna2', 'color', null, true); }
    if (cfg.section.tipe === 'gambar') isian(u, 'Gambar latar', S, 'gambar', 'file', null, true);
  }
  function lompat(n) { if (riwayat[pos + n]) { pos += n; cfg = JSON.parse(riwayat[pos]); pilih = Math.min(pilih, cfg.kartu.length - 1); ulang(); } }
  $('undo').onclick = function () { lompat(-1); };
  $('redo').onclick = function () { lompat(1); };
  $('editing').onchange = function () { pasang(); $('pesan').textContent = this.checked ? 'Klik atau seret bagian kartu depan untuk mengedit.' : 'Mode pengunjung: klik kartu depan untuk pop-up.'; };
  ['desktop', 'mobile'].forEach(function (m) {
    $(m).onclick = function () {
      mode = m; document.querySelector('main').classList.toggle('hp', m === 'mobile');
      $('desktop').className = m === 'desktop' ? 'aktif' : ''; $('mobile').className = m === 'mobile' ? 'aktif' : '';
      pasang();
    };
  });
  $('web').onclick = function () {
    var g = document.querySelector('main').classList.toggle('gelap');
    this.textContent = g ? 'Latar terang' : 'Latar gelap'; pasang();
  };
  $('unduh').onclick = function () {
    if (!window.JSZip) { $('pesan').textContent = 'JSZip gagal dimuat. Cek internet lalu muat ulang.'; return; }
    var zip = new JSZip(), s = JSON.stringify(cfg, null, 2);
    zip.file('js/config.js', 'window.KartuRekeningConfig = ' + s + ';\n');
    for (var p in files) if (s.indexOf(p) > -1) zip.file(p, files[p].split(',')[1], { base64: true });
    zip.generateAsync({ type: 'blob' }).then(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'Rekening Card.zip'; a.click();
      $('pesan').textContent = 'Ekstrak ke folder project, timpa file lama.';
    });
  };
  pasang(); panel(); simpan();
  $('pesan').textContent = 'Klik atau seret bagian kartu depan untuk mengedit.';
})();
