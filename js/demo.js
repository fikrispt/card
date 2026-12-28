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
  /* Lingkup perubahan posisi: 'kartu' (default, aman) menulis ke k.tata[idElemen] milik kartu terpilih; 'semua' menulis ke desain bersama
     dan menghapus penyesuaian kartu untuk properti itu. elemenT() adalah objek perantara yang dibaca/ditulis oleh kolom pengaturan. */
  var lingkup = 'kartu';
  var elemenT = (function () {
    var o = {};
    ['hide', 'lock', 'x', 'y', 'w', 'h', 'size', 'color'].forEach(function (key) {
      Object.defineProperty(o, key, { enumerable: true,
        get: function () { var e = elemen(), ov = lingkup === 'kartu' && akun().tata && akun().tata[e.id]; return ov && key in ov ? ov[key] : e[key]; },
        set: function (v) {
          var e = elemen();
          if (lingkup === 'kartu') { var k = akun(); k.tata = k.tata || {}; (k.tata[e.id] = k.tata[e.id] || {})[key] = v; }
          else { e[key] = v; cfg.kartu.forEach(function (k) { if (k.tata && k.tata[e.id]) delete k.tata[e.id][key]; }); }
        } });
    });
    return function () { return o; };
  })();
  function terapkanTata(tpl) {
    var daftar = cfg.desain.elemen;
    if (lingkup === 'semua') {
      daftar.forEach(function (e) { var g = geoTemplate(tpl, e); if (g) Object.assign(e, g); });
      cfg.kartu.forEach(function (k) { delete k.tata; });
    } else {
      var k = akun(); k.tata = {};
      daftar.forEach(function (e) { var g = geoTemplate(tpl, e); if (g) k.tata[e.id] = g; });
    }
    ubah(); panel();
  }
  var NAMA = { wm: 'Watermark', produk: 'Nama produk', logo: 'Logo bank', chip: 'Chip', nir: 'Ikon nirkontak', rek: 'Nomor rekening', nama: 'Nama pemilik', jar: 'Logo jaringan' };

  /* klik bagian kartu -> buka grup yang tepat dan fokus ke kolomnya */
  var FOKUS = { nama: ['Data rekening', 'nama'], rekening: ['Data rekening', 'rekening'], produk: ['Data rekening', 'produk'], logo: ['Tampilan kartu ini', 'logo'],
    jaringan: ['Tampilan kartu ini', 'jaringan'], chip: ['Tampilan kartu ini', 'chip'], watermark: ['Tampilan kartu ini', 'watermark'], nirkontak: ['Tampilan kartu ini', 'tanpaHiasan'] };
  function fokusKe(key) {
    var i = $('panel').querySelector('[data-k="' + key + '"]'); if (!i) return;
    var l = i.closest('label') || i; l.classList.add('sorot');
    if (i.scrollIntoView) i.scrollIntoView({ block: 'center', behavior: 'smooth' });
    try { i.focus({ preventScroll: true }); } catch (e) { i.focus(); }
    setTimeout(function () { l.classList.remove('sorot'); }, 1800);
  }
  /* ---- Tata letak: template posisi elemen ---- */
  var GEO = ['x', 'y', 'w', 'h', 'size', 'align'];
  var LAYOUT = [
    ['klasik', 'Klasik (default)', {}],
    ['logo-kiri', 'Logo di kiri', { produk: { x: 36, w: 58, align: 'right' }, logo: { x: 6, align: 'left' } }],
    ['cermin', 'Cermin kiri-kanan', { produk: { x: 34, w: 58, align: 'right' }, logo: { x: 6, align: 'left' }, chip: { x: 80 }, nirkontak: { x: 4 }, nama: { x: 26, align: 'right' }, jaringan: { x: 5.5, y: 75 }, watermark: { x: -10 } }],
    ['nomor-besar', 'Nomor besar', { chip: { y: 26 }, nirkontak: { y: 38 }, rekening: { y: 50, size: 8 }, nama: { y: 76 } }],
    ['nama-atas', 'Nama di atas nomor', { nama: { y: 45, size: 5.6 }, rekening: { y: 59.5, size: 7 }, chip: { y: 77 } }],
    ['logo-atas', 'Logo besar di atas', { logo: { x: 6, y: 7, w: 50, h: 11, align: 'left' }, produk: { y: 28, size: 5.6 }, chip: { y: 41 } }]
  ];
  /* geometri pabrik (default) untuk elemen bawaan, ditimpa template; elemen buatan sendiri (id lain) tidak disentuh */
  function geoTemplate(tpl, e) {
    var f = K.PRESET.dompet.kartu.elemen.filter(function (x) { return x.id === e.id && x.tipe === e.tipe; })[0];
    if (!f) return null;
    var g = {}; GEO.forEach(function (n) { g[n] = f[n]; });
    return Object.assign(g, tpl[e.tipe]);
  }
  function mini(tpl) {
    var w = el('span', ''); w.className = 'mini';
    K.PRESET.dompet.kartu.elemen.forEach(function (f) {
      if (f.tipe === 'watermark') return;
      var g = geoTemplate(tpl, f), tek = /produk|rekening|nama/.test(f.tipe);
      var tinggi = (tek ? g.size * 1.25 : g.h) * 1.81, lebar = tek ? g.w * (f.tipe === 'rekening' ? 0.7 : 0.5) : f.tipe === 'logo' ? Math.min(g.w, 30) : f.tipe === 'jaringan' ? g.w * 1.05 : g.w;
      var b = el('i', '', w); b.className = 't-' + f.tipe;
      b.style.cssText = 'left:' + (g.align === 'right' ? g.x + g.w - lebar : g.x) + '%;top:' + g.y + '%;width:' + lebar + '%;height:' + tinggi + '%';
    });
    return w;
  }
  /* ---- Cek config: masalah yang sering terjadi, ditampilkan di grup "Cek config" dan sebelum unduh ---- */
  function rl(hex) {
    var m = /^#([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null;
    var c = [0, 2, 4].map(function (i) { var v = parseInt(m[1].substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function kontras(k) {
    if (cfg.desain.template === 'minimal' || k.gaya === 'gambar') return null;   /* latar gambar: warna tidak bisa dinilai */
    var warna = k.warnaTeks || cfg.desain.color || '#ffffff', g = k.gaya === 'kustom' ? [k.c1, k.c2] : (K.GAYA[k.gaya] || K.GAYA.biru), lt = rl(warna);
    if (lt == null) return null;
    var r = [g[0], g[1]].map(rl).filter(function (x) { return x != null; }).map(function (lb) { var a = Math.max(lt, lb), b = Math.min(lt, lb); return (a + 0.05) / (b + 0.05); });
    return r.length ? Math.min.apply(null, r) : null;
  }
  function periksa() {
    var m = [], kat = cfg.kategori || [], nomor = {};
    function add(t, teks) { m.push({ t: t, teks: teks }); }
    if (!cfg.kartu.length) add('galat', 'Belum ada kartu.');
    else if (!cfg.kartu.some(function (k) { return !k.sembunyi; })) add('galat', 'Semua kartu disembunyikan: pengunjung tidak melihat apa pun.');
    cfg.kartu.forEach(function (k) {
      var n = k.bank || k.nama || 'Kartu', no = String(k.rekening || '').trim();
      if (!no) add('galat', n + ': nomor kosong.');
      else if (/[^\d\s-]/.test(no)) add('saran', n + ': nomor memuat huruf atau simbol; angka berputar dan QR paling cocok untuk angka.');
      if (!String(k.bank || '').trim()) add('saran', 'Kartu "' + (k.nama || '?') + '": nama bank kosong.');
      if (String(k.nama || '').length > 28) add('saran', n + ': nama pemilik panjang (' + k.nama.length + ' huruf), bisa terpotong di kartu.');
      var kunci = (k.kategori || '') + '|' + no.replace(/\s/g, '');
      if (no) { if (nomor[kunci]) add('saran', n + ': nomor sama dengan ' + nomor[kunci] + ' di kategori yang sama.'); else nomor[kunci] = n; }
      if (k.kodeJenis === 'barcode' && !k.barcodeGambar) add('saran', n + ': jenis barcode dipilih tetapi gambar belum diunggah (pop-up memakai QR).');
      if (k.tata) Object.keys(k.tata).forEach(function (id) { if (!cfg.desain.elemen.some(function (e) { return e.id === id; })) add('saran', n + ': penyesuaian posisi untuk elemen "' + id + '" tidak dipakai (elemen tidak ada).'); });
      var kon = kontras(k); if (kon != null && kon < 2.2) add('saran', n + ': teks sangat sulit dibaca (kontras ' + kon.toFixed(1) + ':1). Ubah warna teks atau warna kartu.');
    });
    kat.forEach(function (c) { if (!cfg.kartu.some(function (k) { return k.kategori === c && !k.sembunyi; })) add('saran', 'Kategori "' + c + '" kosong, tabnya tidak tampil untuk pengunjung.'); });
    var v = ($('preview') ? getComputedStyle($('preview')).getPropertyValue('--kr-v') : '') || '';
    v = v.trim(); if (v && v !== K.VERSI) add('galat', 'CSS versi ' + v + ' tidak cocok dengan JS versi ' + K.VERSI + '. Unggah ulang css/kartu-rekening.css.');
    return m;
  }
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
        pilih = i; var f = null;
        if (id && id.indexOf('orn:') === 0) { buka = { 'Ornamen': true }; panel(); return; }
        if (id) {
          eid = id; var ee = cfg.desain.elemen.find(function (x) { return x.id === id; }); f = ee && FOKUS[ee.tipe];
          buka = {}; buka[f ? f[0] : 'Posisi & ukuran'] = true;
        } else buka = { 'Data rekening': true };
        panel(); if (f) fokusKe(f[1]);
      },
      onPindah: function (i, id, x, y) {
        if (id.indexOf('orn:') === 0) {
          pilih = i; var o = (akun().ornamen || []).filter(function (r) { return 'orn:' + r.id === id; })[0];
          if (o) { o.x = x; o.y = y; buka = { 'Ornamen': true }; ubah(); panel(); }
          return;
        }
        eid = id; var e = elemen(), kk = cfg.kartu[i] || akun();
        if ((kk.tukarAtas && /^(produk|logo)$/.test(e.tipe)) || (kk.tukarBawah && /^(nama|jaringan)$/.test(e.tipe))) {
          $('pesan').textContent = 'Posisi elemen ini mengikuti "Tukar posisi". Matikan Tukar posisi di Tampilan kartu ini untuk memindahkannya manual.'; segar(); return;
        }
        pilih = i; var T = elemenT(); if (!T.lock) { T.x = x; T.y = y; } buka = { 'Posisi & ukuran': true }; ubah(); panel(); }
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
  /* Warna: kotak pemilih + kolom kode hex (#rrggbb), seperti Photoshop. #rgb dan tanpa # juga diterima. */
  function hex(v, pendek) {
    v = String(v || '').trim().replace(/^#?/, '#').toLowerCase();
    if (pendek && /^#[0-9a-f]{3}$/.test(v)) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    return /^#[0-9a-f]{6}$/.test(v) ? v : null;
  }
  function kodeWarna(lab, label, obj, key, opsi, penuh) {
    var kosong = opsi === 'kosong', w = el('span', '', lab), sw = el('input', '', w), tx = el('input', '', w);
    w.className = 'warna'; sw.type = 'color'; tx.type = 'text'; tx.spellcheck = false;
    tx.placeholder = kosong ? 'otomatis' : '#rrggbb'; tx.setAttribute('aria-label', label + ' (kode hex)'); sw.setAttribute('aria-label', label + ' (pemilih warna)');
    function tampilkan(v) { tx.value = v || ''; sw.value = hex(v) || '#ffffff'; tx.classList.remove('salah'); }
    function terapkan(v) { obj()[key] = v; sw.value = v || '#ffffff'; if (!penuh) segar(); }
    function selesai() { if (penuh) return ulang(); simpan(); daftar(); }
    tampilkan(obj()[key]);
    sw.oninput = function () { tx.value = sw.value; tx.classList.remove('salah'); terapkan(sw.value); };
    sw.onchange = selesai;
    tx.oninput = function () {
      var h = hex(tx.value);
      if (!tx.value.trim() && kosong) { tx.classList.remove('salah'); return terapkan(''); }
      tx.classList.toggle('salah', !h);
      if (h) terapkan(h);
    };
    tx.onchange = function () {
      var h = hex(tx.value, true);
      if (!h && !(kosong && !tx.value.trim())) return tampilkan(obj()[key]);
      if (h && h !== obj()[key]) terapkan(h);
      tampilkan(h || ''); selesai();
    };
  }
  /* obj() = objek yang diedit; penuh = perlu pasang ulang */
  function isian(par, label, obj, key, tipe, opsi, penuh) {
    var lab = el('label', label, par);
    if (tipe === 'color') return kodeWarna(lab, label, obj, key, opsi, penuh);
    var i = el(tipe === 'select' ? 'select' : tipe === 'textarea' ? 'textarea' : 'input', '', lab);
    if (tipe === 'select') opsi.forEach(function (o) { el('option', o[1], i).value = o[0]; });
    else if (tipe === 'textarea') { lab.className = 'panjang'; i.rows = 5; i.placeholder = opsi || ''; }
    else i.type = tipe;
    if (tipe === 'range') { i.min = opsi[0]; i.max = opsi[1]; i.step = opsi[2] || 1; }
    i.dataset.k = key;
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
  function mataSvg(coret) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' + (coret ? '<path d="M3 3l18 18"/>' : '') + '</svg>';
  }
  /* Daftar kartu per kategori. Seret baris untuk mengubah urutan atau memindah kategori. */
  function daftar() {
    var w = $('pilih'), dari = null; w.textContent = '';
    var dasar = Object.assign({}, cfg, { desain: Object.assign({}, cfg.desain, { template: '' }) });
    function bersih() { Array.prototype.forEach.call(w.querySelectorAll('.atas,.bawah,.tuju'), function (n) { n.classList.remove('atas', 'bawah', 'tuju'); }); }
    function pindah(k, target, sesudah, kat) {
      if (target === k) return;
      var dipilih = akun(); cfg.kartu.splice(cfg.kartu.indexOf(k), 1); k.kategori = kat;
      if (target) { var j = cfg.kartu.indexOf(target); cfg.kartu.splice(sesudah ? j + 1 : j, 0, k); }
      else { var akhir = -1; cfg.kartu.forEach(function (x, i) { if (x.kategori === kat) akhir = i; }); cfg.kartu.splice(akhir + 1, 0, k); }
      pilih = cfg.kartu.indexOf(dipilih); ulang();
    }
    cfg.kategori.forEach(function (nama) {
      var isi = cfg.kartu.filter(function (k) { return k.kategori === nama; });
      var g = el('section', '', w), h = el('div', '', g), ul = el('div', '', g);
      g.className = 'kat'; h.className = 'kat-judul'; ul.className = 'kat-isi';
      el('b', nama, h); el('span', String(isi.length), h);
      h.ondragover = function (ev) { if (!dari) return; ev.preventDefault(); ev.stopPropagation(); bersih(); h.classList.add('tuju'); };
      h.ondrop = function (ev) { ev.preventDefault(); ev.stopPropagation(); if (dari) pindah(dari, isi[0] || null, false, nama); };
      g.ondragover = function (ev) { if (!dari) return; ev.preventDefault(); bersih(); g.classList.add('tuju'); };
      g.ondrop = function (ev) { ev.preventDefault(); if (dari) pindah(dari, null, false, nama); };
      if (!isi.length) el('small', 'Kosong. Seret kartu ke sini.', ul);
      isi.forEach(function (k) {
        var i = cfg.kartu.indexOf(k), r = el('div', '', ul);
        r.className = 'kartu-baris' + (i === pilih ? ' aktif' : '') + (k.sembunyi ? ' sembunyi' : '');
        r.draggable = true;
        el('span', '⠿', r).className = 'pegang';
        el('i', '', r).style.background = K.kartu(k, dasar).style.background;
        el('span', k.bank || k.nama, r).className = 'nm';
        var m = el('button', '', r), judul = k.sembunyi ? 'Tampilkan kartu di web' : 'Sembunyikan kartu dari web';
        m.type = 'button'; m.className = 'mata-kartu'; m.title = judul; m.setAttribute('aria-label', judul); m.setAttribute('aria-pressed', !!k.sembunyi);
        m.innerHTML = mataSvg(k.sembunyi);
        m.onclick = function (ev) { ev.stopPropagation(); k.sembunyi = !k.sembunyi; ulang(); };
        r.onclick = function () { pilih = i; api.ke(i); panel(); };
        r.ondragstart = function (ev) { dari = k; ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', k.bank || ''); setTimeout(function () { r.classList.add('seret'); }); };
        r.ondragend = function () { dari = null; r.classList.remove('seret'); bersih(); };
        r.ondragover = function (ev) {
          if (!dari || dari === k) return;
          ev.preventDefault(); ev.stopPropagation(); bersih();
          var b = r.getBoundingClientRect(); r.classList.add(ev.clientY > b.top + b.height / 2 ? 'bawah' : 'atas');
        };
        r.ondrop = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          var b = r.getBoundingClientRect(); if (dari) pindah(dari, k, ev.clientY > b.top + b.height / 2, nama);
        };
      });
    });
    var tb = el('button', '+ Kartu', w); tb.className = 'tambah';
    tb.onclick = function () {
      cfg.kartu.push({ nama: 'Nama pemilik', bank: 'Bank baru', rekening: '0000000000', pesan: '', gaya: 'ungu', produk: 'Saving', varian: 'debit' });
      cfg.kartu[cfg.kartu.length - 1].kategori = cfg.kartu[pilih].kategori;
      pilih = cfg.kartu.length - 1; ulang();
    };
  }
  function panel() {
    daftar(); $('panel').textContent = '';
    var cc = grup('Cek config'), hasilCek = periksa(), nGalat = hasilCek.filter(function (x) { return x.t === 'galat'; }).length;
    el('small', hasilCek.length ? nGalat + ' masalah serius, ' + (hasilCek.length - nGalat) + ' saran.' : 'Tidak ada masalah ditemukan. Siap diunduh.', cc);
    if (hasilCek.length) { var ul = el('ul', '', cc); ul.className = 'cek'; hasilCek.forEach(function (x) { el('li', x.teks, ul).className = x.t; }); }
    var tp = grup('Template'), baris = el('div', '', tp); baris.className = 'mode';
    [['', 'Gradient'], ['minimal', 'Minimal'], ['glass', 'Glass']].forEach(function (o) {
      var b = el('button', o[1], baris); b.className = (cfg.desain.template || '') === o[0] ? 'aktif' : '';
      b.onclick = function () { cfg.desain.template = o[0]; ubah(); panel(); };
    });
    isian(tp, 'Efek miring & kilau', function () { return cfg; }, 'efek', 'checkbox');
    el('small', 'Efek terlihat di komputer saat Edit lewat klik dimatikan.', tp);

    var a = grup('Data rekening');
    [['Nama pemilik', 'nama'], ['Bank', 'bank'], ['No. rekening', 'rekening'], ['Sub judul pop-up', 'pesan'], ['Produk', 'produk'], ['Varian', 'varian']]
      .forEach(function (f) { isian(a, f[0], akun, f[1], 'text'); });
    isian(a, 'Gambar produk', akun, 'produkGambar', 'file');
    if (akun().produkGambar) isian(a, 'Ukuran gambar produk', akun, 'produkSkala', 'range', [40, 250, 5]);
    el('small', 'Gambar/logo menggantikan teks Produk (Varian tetap tampil). PNG transparan paling rapi.', a);
    isian(a, 'Catatan di pop-up', akun, 'keterangan', 'textarea', 'Satu baris = satu paragraf');
    el('small', 'Sub judul tampil di kanan atas pop-up. Tulis "Label : isi", contoh: No.Telp : 0812xxxx. Catatan tampil di bawahnya; tekan Enter untuk paragraf baru.', a);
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
    el('small', 'Kategori tampil setelah berisi kartu. Pindahkan kartu dengan menyeretnya di daftar atas, atau lewat Data rekening.', kg);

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

    var wt = grup('Warna teks');
    isian(wt, 'Warna utama', akun, 'warnaTeks', 'color', 'kosong');
    tombol(wt, [['Warna utama otomatis', function () { akun().warnaTeks = ''; ubah(); panel(); }]]);
    [['produk', 'Produk'], ['rekening', 'Nomor rekening'], ['nama', 'Nama pemilik']].forEach(function (f) {
      var tipe = f[0];
      var hub = { get on() { return !(akun().warna && akun().warna[tipe]); },
        set on(v) {
          var w = Object.assign({}, akun().warna);
          if (v) delete w[tipe]; else w[tipe] = akun().warnaTeks || cfg.desain.color || '#ffffff';
          if (Object.keys(w).length) akun().warna = w; else delete akun().warna;
        } };
      isian(wt, f[1] + ': ikut warna utama', function () { return hub; }, 'on', 'checkbox', null, true);
      if (!hub.on) {
        var isi = { get c() { return akun().warna[tipe]; }, set c(v) { akun().warna[tipe] = v; } };
        isian(wt, 'Warna ' + f[1].toLowerCase(), function () { return isi; }, 'c', 'color');
      }
    });
    tombol(wt, [['Terapkan warna ini ke semua kartu', function () {
      var x = akun(); cfg.kartu.forEach(function (k) { k.warnaTeks = x.warnaTeks || ''; if (x.warna) k.warna = Object.assign({}, x.warna); else delete k.warna; }); ulang();
    }]]);
    el('small', 'Matikan "ikut warna utama" untuk memberi warna sendiri. Nyalakan lagi untuk menghubungkannya kembali.', wt);

    var or = grup('Ornamen'), tambah = el('input', '', el('label', 'Tambah gambar/logo', or));
    tambah.type = 'file'; tambah.accept = 'image/*'; tambah.dataset.k = 'ornamenBaru';
    tambah.onchange = function () {
      var f = tambah.files[0]; if (!f) return;
      var path = 'assets/images/' + Date.now() + '-' + f.name.replace(/[^\w.-]/g, '_'), r = new FileReader(), kartuIni = akun();
      r.onload = function () {
        files[path] = r.result;
        kartuIni.ornamen = (kartuIni.ornamen || []).concat({ id: Date.now().toString(36), src: path, x: 40, y: 30, w: 24, opacity: 1, putar: 0, depan: false });
        buka = { 'Ornamen': true }; ulang();
      };
      r.readAsDataURL(f);
    };
    (akun().ornamen || []).forEach(function (o, n) {
      var obj = function () { return akun().ornamen[n]; };
      el('b', 'Ornamen ' + (n + 1), or).className = 'orn-judul';
      isian(or, 'Kiri–kanan', obj, 'x', 'range', [-20, 100]);
      isian(or, 'Atas–bawah', obj, 'y', 'range', [-20, 100]);
      isian(or, 'Ukuran', obj, 'w', 'range', [4, 120]);
      isian(or, 'Transparansi', obj, 'opacity', 'range', [0, 1, 0.05]);
      isian(or, 'Putar', obj, 'putar', 'range', [-180, 180, 5]);
      isian(or, 'Di depan teks', obj, 'depan', 'checkbox');
      tombol(or, [['Hapus', function () { akun().ornamen.splice(n, 1); if (!akun().ornamen.length) delete akun().ornamen; ulang(); }],
        ['Salin ke semua kartu', function () {
          cfg.kartu.forEach(function (k) { if (k !== akun() && !(k.ornamen || []).some(function (r) { return r.id === o.id; })) k.ornamen = (k.ornamen || []).concat(Object.assign({}, o)); }); ulang();
        }]]);
    });
    el('small', 'Ornamen milik kartu terpilih. Bisa diseret langsung di preview (yang di belakang teks mungkin tertutup; pakai slider).', or);

    var t = grup('Tampilan kartu ini');
    isian(t, 'Warna', akun, 'gaya', 'select', Object.keys(K.GAYA).concat('kustom', 'gambar').map(function (g) { return [g, g]; }));
    if (akun().gaya === 'kustom') { isian(t, 'Warna 1', akun, 'c1', 'color'); isian(t, 'Warna 2', akun, 'c2', 'color'); }
    if (akun().gaya === 'gambar') {
      isian(t, 'Gambar kartu', akun, 'latarGambar', 'file');
      el('small', 'Ukuran ideal 1810 × 1000 px.', t);
      isian(t, 'Gelapkan gambar', akun, 'redup', 'range', [0, 70, 5]);
    }
    isian(t, 'Sembunyikan chip & ikon', akun, 'tanpaHiasan', 'checkbox');
    isian(t, 'Chip', akun, 'chip', 'select', [['', 'otomatis'], ['silver', 'silver'], ['gold', 'gold']]);
    isian(t, 'Tampilan bank', akun, 'tampilBank', 'select', [['logo', 'Logo'], ['teks', 'Teks']]);
    isian(t, 'Logo bank', akun, 'logo', 'file');
    isian(t, 'Warna logo', akun, 'logoMode', 'select', [['ikut', 'Ikut semua kartu'], ['asli', 'Warna asli'], ['solid', 'Solid (kode hex)']]);
    if (akun().logoMode === 'solid') isian(t, 'Kode warna logo', akun, 'logoWarna', 'color');
    tombol(t, [['Terapkan warna logo ini ke semua kartu', function () { var x = akun(); cfg.kartu.forEach(function (k) { k.logoMode = x.logoMode; k.logoWarna = x.logoWarna; }); ulang(); }]]);
    isian(t, 'Ukuran logo / teks', akun, 'logoUkuran', 'range', [50, 180, 5]);
    isian(t, 'Logo di latar kartu', akun, 'watermark', 'checkbox');
    if (!akun().logo) el('small', 'Upload logo bank dulu. Tanpa logo yang tampil teks.', t);
    isian(t, 'Logo jaringan (ganti Mastercard)', akun, 'jaringan', 'file');
    isian(t, 'Tukar atas: logo kiri, judul kanan', akun, 'tukarAtas', 'checkbox');
    isian(t, 'Tukar bawah: jaringan kiri, nama kanan', akun, 'tukarBawah', 'checkbox');
    tombol(t, [['Terapkan tukar posisi ke semua kartu', function () { var x = akun(); cfg.kartu.forEach(function (k) { k.tukarAtas = x.tukarAtas; k.tukarBawah = x.tukarBawah; }); ulang(); }]]);

    var pk = grup('Pop-up kartu ini');
    [['Kode scan (QR / barcode)', 'popupQR'], ['Atas nama & bank', 'popupInfo'], ['Sub judul', 'popupSub'], ['Catatan', 'popupCatatan'], ['Tombol Bagikan', 'popupBagikan'], ['Tombol Unduh', 'popupUnduh'], ['Bayangan kartu', 'popupBayangan']]
      .forEach(function (f) { isian(pk, f[0], akun, f[1], 'checkbox'); });
    isian(pk, 'Jenis kode scan', akun, 'kodeJenis', 'select', [['qr', 'QR otomatis dari nomor'], ['barcode', 'Barcode (unggah gambar)']]);
    if (akun().kodeJenis === 'barcode') {
      isian(pk, 'Gambar barcode', akun, 'barcodeGambar', 'file');
      var tk = el('small', 'Buat barcode di ', pk), ln = el('a', 'Fixs.QR', tk); ln.href = 'https://qr.fixs-arts.workers.dev/'; ln.target = '_blank'; ln.rel = 'noopener';
      tk.append(', unduh PNG/SVG, lalu unggah di sini. Latar putih disarankan.');
    }
    tombol(pk, [['Terapkan ke semua kartu', function () {
      var x = akun(); cfg.kartu.forEach(function (k) { ['popupQR', 'popupInfo', 'popupSub', 'popupCatatan', 'popupBagikan', 'popupUnduh', 'popupBayangan', 'kodeJenis', 'barcodeGambar'].forEach(function (n) { k[n] = x[n]; }); }); ulang();
    }]]);
    el('small', 'Berlaku bila pengaturan yang sama di "Pop-up semua kartu" juga menyala.', pk);

    var wg = grup('Warna logo semua kartu'), WG = function () { return cfg.warnaLogo; };
    isian(wg, 'Warna logo', WG, 'mode', 'select', [['asli', 'Warna asli'], ['solid', 'Solid (kode hex)']]);
    if (cfg.warnaLogo.mode === 'solid') isian(wg, 'Kode warna logo', WG, 'warna', 'color');
    tombol(wg, [['Putih solid', function () { cfg.warnaLogo = { mode: 'solid', warna: '#ffffff' }; ubah(); panel(); }],
      ['Hitam solid', function () { cfg.warnaLogo = { mode: 'solid', warna: '#000000' }; ubah(); panel(); }],
      ['Warna asli', function () { cfg.warnaLogo.mode = 'asli'; ubah(); panel(); }]]);
    tombol(wg, [['Semua kartu ikut pengaturan ini', function () { cfg.kartu.forEach(function (k) { k.logoMode = 'ikut'; }); ubah(); panel(); }]]);
    el('small', 'Berlaku untuk kartu yang Warna logo-nya "Ikut semua kartu". Kartu tertentu bisa diatur sendiri di Tampilan kartu ini. Warna solid memakai bentuk logo (transparan tetap transparan).', wg);

    var tl = grup('Tata letak');
    var sc = el('select', '', el('label', 'Terapkan perubahan ke', tl));
    [['kartu', 'Kartu ini saja'], ['semua', 'Semua kartu']].forEach(function (o) { el('option', o[1], sc).value = o[0]; });
    sc.value = lingkup; sc.onchange = function () { lingkup = sc.value; panel(); };
    var nTata = akun().tata ? Object.keys(akun().tata).length : 0;
    el('small', lingkup === 'semua'
      ? 'Mode SEMUA kartu: menggeser elemen, mengubah angka posisi, atau memilih template akan mengubah semua kartu (penyesuaian khusus per kartu dihapus).'
      : (nTata ? 'Kartu ini memakai tata letak khusus (' + nTata + ' elemen).' : 'Kartu ini mengikuti tata letak semua kartu.') + ' Menggeser elemen di preview hanya mengubah kartu ini.', tl);
    var gt = el('div', '', tl); gt.className = 'tata-grid';
    LAYOUT.forEach(function (t) {
      var b = el('button', '', gt); b.type = 'button'; b.className = 'tata-btn'; b.title = t[1]; b.dataset.tata = t[0];
      b.append(mini(t[2]), el('span', t[1])); b.onclick = function () { terapkanTata(t[2]); };
    });
    tombol(tl, [['Kembalikan ke posisi default', function () { terapkanTata({}); }]]);
    tombol(tl, [['Ikuti tata letak semua kartu', function () { delete akun().tata; ubah(); panel(); }],
      ['Salin tata letak kartu ini ke semua kartu', function () {
        var k = akun(); cfg.desain.elemen.forEach(function (e) { var ov = k.tata && k.tata[e.id]; if (ov) Object.assign(e, ov); });
        cfg.kartu.forEach(function (x) { delete x.tata; }); ubah(); panel();
      }]]);
    el('small', 'Template dan default memakai posisi elemen bawaan (elemen yang kamu buat sendiri tidak disentuh). "Tukar posisi" di Tampilan kartu ini tetap berlaku di atasnya.', tl);

    var p = grup('Posisi & ukuran'), list = cfg.desain.elemen, e = elemen(); eid = e.id;
    var s = el('select', '', el('label', 'Elemen', p));
    list.forEach(function (x) { el('option', NAMA[x.id] || x.id, s).value = x.id; });
    s.value = eid; s.onchange = function () { eid = s.value; panel(); tandai(); };
    el('small', lingkup === 'semua' ? 'Perubahan berlaku untuk SEMUA kartu.' : 'Perubahan hanya untuk kartu ini. Ganti ke "Semua kartu" di grup Tata letak bila perlu.', p);
    isian(p, 'Sembunyikan', elemenT, 'hide', 'checkbox');
    isian(p, 'Kunci posisi', elemenT, 'lock', 'checkbox');
    isian(p, 'Kiri–kanan', elemenT, 'x', 'range', [-10, 100]);
    isian(p, 'Atas–bawah', elemenT, 'y', 'range', [-10, 100]);
    isian(p, 'Lebar', elemenT, 'w', 'range', [4, 100]);
    if (/logo|foto|chip|nirkontak|jaringan|watermark/.test(e.tipe)) isian(p, 'Tinggi', elemenT, 'h', 'range', [4, 60]);
    else { isian(p, 'Ukuran huruf', elemenT, 'size', 'range', [2, 12, 0.2]); isian(p, 'Warna huruf', elemenT, 'color', 'color', 'kosong'); }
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
    isian(x, 'Warna', it, 'warna', 'color', 'kosong');
    tombol(x, [['Warna ikut tema', function () { it().warna = ''; ubah(); panel(); }]]);
    isian(x, 'Rata teks (semua)', TX, 'rata', 'select', [['left', 'kiri'], ['center', 'tengah'], ['right', 'kanan']]);
    isian(x, 'Ikon teks bawah', TX, 'ikon', 'select', [['', 'tanpa ikon'], ['tap', 'ketuk'], ['geser', 'geser'], ['info', 'info'], ['gembok', 'gembok']]);

    var u = grup('Umum');
    var C = function () { return cfg; }, D = function () { return cfg.desain; }, S = function () { return cfg.section; };
    isian(u, 'Sudut kartu', D, 'radius', 'range', [0, 48]);
    isian(u, 'Scroll berputar', C, 'loop', 'checkbox', null, true);
    var pg = grup('Pop-up semua kartu'), PG = function () { return cfg.popup; };
    isian(pg, 'Tema pop-up', PG, 'tema', 'select', [['auto', 'ikut website'], ['terang', 'putih'], ['gelap', 'hitam']], true);
    isian(pg, 'Gaya animasi', PG, 'animasi', 'select', [['island', 'Dynamic Island'], ['halus', 'Halus (fade)'], ['mati', 'Tanpa animasi']], true);
    [['Bayangan kartu', 'bayanganKartu'], ['Bayangan panel', 'bayanganPanel'], ['Blur latar belakang', 'blur'], ['Angka nomor berputar', 'angkaGulir'], ['Label kategori', 'chip'], ['Atas nama & bank', 'info'], ['Sub judul', 'sub'], ['Catatan', 'catatan'], ['Kode scan (QR / barcode)', 'qr'], ['Ikon mata di nomor kartu', 'mata'], ['Efek blur tipis di tepi angka', 'angkaBlur'], ['Tombol Bagikan', 'bagikan'], ['Tombol Unduh', 'unduh'], ['Tombol Back menutup pop-up', 'tombolBack'], ['Geser ke bawah untuk menutup', 'geserTutup'], ['Tombol "Salin lengkap"', 'salinLengkap']]
      .forEach(function (f) { isian(pg, f[0], PG, f[1], 'checkbox', null, true); });
    isian(pg, 'Putar ulang angka tiap (detik, 0 = mati)', PG, 'angkaInterval', 'range', [0, 30, 0.5], true);
    el('small', 'Mematikan di sini berlaku untuk semua kartu. Kartu tertentu bisa dimatikan sendiri di "Pop-up kartu ini". Kalau pop-up terasa berat di HP lama: matikan Blur latar belakang, atau pilih gaya Halus / Tanpa animasi.', pg);
    isian(u, 'Latar section', S, 'tipe', 'select', [['transparan', 'transparan'], ['solid', 'warna'], ['gradasi', 'gradasi'], ['gambar', 'gambar'], ['pola', 'pola']], true);
    if (cfg.section.tipe !== 'transparan') { isian(u, 'Warna latar', S, 'warna', 'color', null, true); isian(u, 'Warna kedua', S, 'warna2', 'color', null, true); }
    if (cfg.section.tipe === 'gambar') isian(u, 'Gambar latar', S, 'gambar', 'file', null, true);
  }
  /* ---- Impor config.js (muat lagi hasil edit terakhir) ---- */
  function bacaConfig(teks) {
    teks = String(teks).replace(/^\uFEFF/, '');
    var a = teks.indexOf('{'), b = teks.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('bukan file config (tidak ada objek { ... }).');
    if (/"__proto__"/.test(teks)) throw new Error('isi file tidak aman.');
    var o;
    try { o = JSON.parse(teks.slice(a, b + 1)); } catch (e) { throw new Error('isi file bukan config hasil Unduh dari editor (JSON tidak valid).'); }
    if (!o || !Array.isArray(o.kartu) || !o.kartu.length) throw new Error('config tidak memuat daftar "kartu".');
    return o;
  }
  function imporFile(f) {
    var r = new FileReader();
    r.onload = function () {
      var o; try { o = bacaConfig(r.result); } catch (err) { $('pesan').textContent = 'Impor gagal: ' + err.message; return; }
      cfg = K.siapkan(o); pilih = 0; eid = 'produk'; lingkup = 'kartu'; buka = { Template: true, 'Data rekening': true };
      ulang();
      $('pesan').textContent = 'Config diimpor: ' + cfg.kartu.length + ' kartu, ' + cfg.kategori.length + ' kategori. Gambar dimuat dari folder assets/ proyek. Bisa diurungkan (↶).';
    };
    r.onerror = function () { $('pesan').textContent = 'Impor gagal: file tidak bisa dibaca.'; };
    r.readAsText(f);
  }
  $('impor').onclick = function () { $('berkas').click(); };
  $('berkas').onchange = function () { var f = this.files && this.files[0]; this.value = ''; if (f) imporFile(f); };
  (function () {
    var as = document.querySelector('aside'), adaBerkas = function (e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; };
    ['dragenter', 'dragover'].forEach(function (n) { as.addEventListener(n, function (e) { if (adaBerkas(e)) e.preventDefault(); }); });
    as.addEventListener('drop', function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && /\.(js|json|txt)$/i.test(f.name)) { e.preventDefault(); imporFile(f); }
    });
  })();

  function lompat(n) { if (riwayat[pos + n]) { pos += n; cfg = JSON.parse(riwayat[pos]); pilih = Math.min(pilih, cfg.kartu.length - 1); ulang(); } }
  $('dupl').onclick = function () {
    cfg.kartu.splice(pilih + 1, 0, JSON.parse(JSON.stringify(akun()))); pilih++; ulang();
    $('pesan').textContent = 'Kartu diduplikat. Ctrl+Z untuk membatalkan.';
  };
  $('hapus').onclick = function () {
    if (cfg.kartu.length < 2) { $('pesan').textContent = 'Kartu terakhir tidak bisa dihapus.'; return; }
    cfg.kartu.splice(pilih, 1); pilih = 0; ulang(); $('pesan').textContent = 'Kartu dihapus. Ctrl+Z untuk mengembalikan.';
  };
  /* Ctrl/Cmd+Z = urungkan, Ctrl/Cmd+Shift+Z atau Ctrl+Y = ulangi. Di kolom teks dibiarkan memakai undo bawaan browser. */
  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    var t = (e.key || '').toLowerCase(), n = e.target;
    if (t !== 'z' && t !== 'y') return;
    if (n && (n.tagName === 'TEXTAREA' || (n.tagName === 'INPUT' && /^(text|number|search)$/.test(n.type)))) return;
    e.preventDefault(); lompat(t === 'y' || e.shiftKey ? 1 : -1);
  });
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
    var cek = periksa(), serius = cek.filter(function (x) { return x.t === 'galat'; });
    if (serius.length && !window.confirm('Ada ' + serius.length + ' masalah serius:\n\n- ' + serius.map(function (x) { return x.teks; }).join('\n- ') + '\n\nTetap unduh?')) { buka = { 'Cek config': true }; panel(); return; }
    var zip = new JSZip(), s = JSON.stringify(cfg, null, 2);
    zip.file('js/config.js', 'window.KartuRekeningConfig = ' + s + ';\n');
    for (var p in files) if (s.indexOf(p) > -1) zip.file(p, files[p].split(',')[1], { base64: true });
    zip.generateAsync({ type: 'blob' }).then(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'Card.zip'; a.click();
      $('pesan').textContent = 'Ekstrak ke folder project, timpa file lama.' + (cek.length ? ' Ada ' + cek.length + ' catatan di grup Cek config.' : '');
    });
  };
  pasang(); panel(); simpan();
  $('pesan').textContent = 'Klik atau seret bagian kartu depan untuk mengedit.';
})();
