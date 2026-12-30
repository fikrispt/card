(function () {
  var script = document.currentScript;
  var base = new URL('../', script.src).href;
  var VERSI = '26';                        /* naikkan bersama --kr-v di css/kartu-rekening.css setiap rilis */
  if (!document.getElementById('kr-font')) {
    var f = document.createElement('link');
    f.id = 'kr-font'; f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,400;0,500;0,700;1,700&family=Poppins:wght@400;500&family=Inter:wght@400;500;700&family=Space+Grotesk:wght@500;700&family=Shrikhand&family=Quicksand:wght@500;700&display=swap';
    document.head.appendChild(f);
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function src(p) { return /^(data:|https?:)/.test(p) ? p : base + p; }
  function hexOk(h) { return /^#[0-9a-f]{6}$/i.test(h || ''); }
  /* hasil '' = logo tampil dengan warna aslinya */
  function warnaLogo(k, c) {
    var m = k.logoMode || 'ikut', L = (c && c.warnaLogo) || {};
    if (m === 'solid') return hexOk(k.logoWarna) ? k.logoWarna : '';
    if (m === 'ikut' && L.mode === 'solid' && hexOk(L.warna)) return L.warna;
    return '';
  }
  var nomorWarna = 0, NS = 'http://www.w3.org/2000/svg', XL = 'http://www.w3.org/1999/xlink';
  /* Warna solid memakai filter SVG (alpha logo dipertahankan). Tidak butuh CORS seperti CSS mask. */
  function gambarLogo(path, warna, pos, alt) {
    if (!warna) {
      var im = el('img'); im.src = src(path); im.alt = alt || ''; im.draggable = false;
      im.style.objectFit = 'contain'; im.style.objectPosition = pos || 'center';
      return im;
    }
    var id = 'kr-w' + (++nomorWarna), s = document.createElementNS(NS, 'svg'), fl = document.createElementNS(NS, 'filter'),
      a = document.createElementNS(NS, 'feFlood'), b = document.createElementNS(NS, 'feComposite'), g = document.createElementNS(NS, 'image');
    fl.setAttribute('id', id); fl.setAttribute('color-interpolation-filters', 'sRGB');
    a.setAttribute('flood-color', warna); b.setAttribute('in2', 'SourceAlpha'); b.setAttribute('operator', 'in');
    g.setAttribute('href', src(path)); g.setAttributeNS(XL, 'href', src(path));
    g.setAttribute('width', '100%'); g.setAttribute('height', '100%'); g.setAttribute('filter', 'url(#' + id + ')');
    g.setAttribute('preserveAspectRatio', ({ left: 'xMinYMid', right: 'xMaxYMid' }[pos] || 'xMidYMid') + ' meet');
    if (alt) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', alt); } else s.setAttribute('aria-hidden', 'true');
    fl.append(a, b); s.append(fl, g);
    return s;
  }

  var FONT = { urban: 'Urbanist,system-ui,sans-serif', poppins: 'Poppins,system-ui,sans-serif', inter: 'Inter,system-ui,sans-serif', grotesk: '"Space Grotesk",sans-serif', quick: 'Quicksand,sans-serif', serif: 'Shrikhand,serif', mono: 'ui-monospace,Consolas,monospace' };
  function E(id, tipe, x, y, w, size, o) {
    return Object.assign({ id: id, tipe: tipe, x: x, y: y, w: w, h: 15, size: size, color: '', align: 'left', font: 'inter', weight: 500, spacing: 0, opacity: 1, radius: 8, hide: false, lock: false, isi: '' }, o);
  }
  function bgd(tipe, a, b) { return { tipe: tipe, warna: a, warna2: b, sudut: 135, gambar: '', pola: 'titik' }; }
  var GAYA = { hijau: ['#064e3b', '#0f9b6c', 'gold'], navy: ['#010d18', '#002a6b', 'silver'], toska: ['#2fd0d2', '#31ccd4', 'silver'], biru: ['#35a0e8', '#003d99', 'silver'], oranye: ['#e85a00', '#f0782a', 'gold'], ungu: ['#3c1d78', '#7a4bd1', 'silver'], hitam: ['#111216', '#3a3d46', 'gold'] };
  var NIR = '<svg viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9q2 3 0 6M7 6q4 6 0 12M11 4q6 8 0 16M15 2q8 10 0 20"/></svg>';
  var CHIP = '<svg viewBox="0 0 72 56" preserveAspectRatio="none" fill="none" stroke="#0004" stroke-width="1.5"><path d="M0 19h24M0 37h24M48 19h24M48 37h24M24 0v56M48 0v56M24 28h4M44 28h4"/><path d="M36 9c11 0 9 17 3 19 8 3 8 19-3 19s-11-16-3-19c-6-2-8-19 3-19z"/></svg>';
  var PRESET = {
    dompet: { kartu: { bg: bgd('merek', '#35a0e8', '#003d99'), color: '', radius: 30, border: 0, borderColor: '#ffffff', shadow: 24, opacity: 1, masker: true, elemen: [
      E('wm', 'watermark', 54, 4, 56, 4, { h: 56, opacity: .1 }),
      E('produk', 'produk', 8, 8, 58, 6.8, { font: 'urban', weight: 700 }), E('logo', 'logo', 46, 9, 48, 4.8, { h: 9, align: 'right', radius: 0 }),
      E('chip', 'chip', 8, 33, 12, 4, { h: 9.4 }), E('nir', 'nirkontak', 91, 46, 4.5, 4, { h: 5 }),
      E('rek', 'rekening', 8, 59, 84, 6.2, { font: 'urban', weight: 500 }), E('nama', 'nama', 8, 77, 66, 5.2, { font: 'poppins', weight: 400 }),
      E('jar', 'jaringan', 78.5, 72, 16, 4, { h: 10 })] },
      section: Object.assign(bgd('transparan', '#ffffff', '#f1f3f7'), { overlay: '#000000', overlayOpacity: 0, opacity: 1, border: 0, borderColor: '#8a90a055', radius: 28, padding: 0 }) },
    kaca: { kartu: { bg: bgd('tema', '#2a2d34', '#4a5060'), color: '', radius: 22, border: 1, borderColor: '#8a90a055', shadow: 30, opacity: 1, elemen: [
      E('bank', 'bank', 7, 9, 60, 3.8, { opacity: .7 }), E('logo', 'logo', 79, 7, 14, 4, { h: 14 }), E('nama', 'nama', 7, 40, 70, 6, { weight: 700, font: 'grotesk' }),
      E('rek', 'rekening', 7, 60, 80, 6, { font: 'mono', spacing: .08 }), E('pesan', 'pesan', 7, 80, 66, 3.2, { opacity: .65 }),
      E('ikon', 'ikon', 82, 72, 11, 7, { isi: '◈', align: 'right' }), E('foto', 'foto', 66, 0, 34, 6, { h: 53, radius: 0, hide: true })] },
      section: Object.assign(bgd('gradasi', '#15171c', '#2b2f38'), { overlay: '#000000', overlayOpacity: 0, opacity: 1, border: 0, borderColor: '#8a90a055', radius: 24, padding: 0 }) },
    klasik: { kartu: { bg: bgd('kartu', '#f7fb4a', '#ffffff'), color: '', radius: 22, border: 0, borderColor: '#ffffff', shadow: 30, opacity: 1, elemen: [
      E('nama', 'nama', 6, 9, 58, 5.5, { font: 'serif' }), E('pesan', 'pesan', 6, 66, 55, 3.3, { weight: 700, font: 'quick' }), E('foto', 'foto', 62, 0, 38, 12, { h: 53, radius: 0 })] } }
  };
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  /* Melengkapi config lama/baru tanpa mengubah data rekening. */
  function T(tampil, isi, ukuran, o) { return Object.assign({ tampil: tampil, isi: isi, font: 'urban', ukuran: ukuran, warna: '', spasi: 0, jarak: 6 }, o); }
  var TEKS = { rata: 'center', ikon: 'tap',
    label: T(false, 'PAYMENT INFORMATION', 11, { spasi: .18 }), judul: T(true, 'Payment Methods', 28, { jarak: 4 }),
    sub: T(true, 'Choose your preferred payment method.', 15), bantu: T(true, 'Tap a card to view details', 14),
    desk: T(false, 'Nomor rekening bisa disalin dengan satu ketukan.', 12) };
  var IKON_TEKS = {   /* ikon teks bawah kartu; IKON (di bawah) untuk tombol pop-up */
    tap: 'M9 11V5a2 2 0 0 1 4 0v6l5 1.5a2 2 0 0 1 1.4 2.3L18 21h-7l-5-6c-1-1.5.7-3 2-2z',
    geser: 'M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.1',
    gembok: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11' };
  var muatBagi;
  function skripBagikan() {
    return muatBagi || (muatBagi = new Promise(function (ok, gagal) {
      var sc = document.createElement('script'); sc.src = base + 'js/bagikan.js';
      sc.onload = ok; sc.onerror = function () { muatBagi = null; gagal(); }; document.head.appendChild(sc);
    }));
  }
  var muatQR = null;
  function skripQR() {
    if (window.KartuQR) return Promise.resolve();
    return muatQR || (muatQR = new Promise(function (ok, gagal) {
      var sc = document.createElement('script'); sc.src = base + 'js/qr.js';
      sc.onload = ok; sc.onerror = function () { muatQR = null; gagal(); }; document.head.appendChild(sc);
    }));
  }
  var SV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var IKON = {
    salin: SV + '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
    cek: SV.replace('stroke-width="2"', 'stroke-width="2.5"') + '<path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    tutup: SV.replace('stroke-width="2"', 'stroke-width="2.4"') + '<path d="M6 6l12 12M18 6L6 18"/></svg>',
    bagi: SV + '<path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    unduh: SV + '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M5 20h14"/></svg>',
    mata: SV + '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    mataCoret: SV + '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>'
  };
  function siapkan(cfg) {
    var c = copy(cfg), P = PRESET.dompet, G = ['navy', 'toska', 'biru', 'oranye'];
    c.tema = c.tema || 'auto';
    if (c.efek === undefined) c.efek = true;
    var t = c.teks || {};
    c.teks = Object.assign(copy(TEKS), t);
    ['label', 'judul', 'sub', 'bantu', 'desk'].forEach(function (x) { c.teks[x] = Object.assign(copy(TEKS[x]), t[x]); });
    c.kategori = (c.kategori || ['Bank', 'E-Wallet']).slice();
    c.kartu = c.kartu || [];
    c.kartu.forEach(function (k, i) {
      ['nama', 'bank', 'rekening'].forEach(function (n) { if (k[n] === undefined || k[n] === null) k[n] = ''; });
      k.kategori = k.kategori || 'Bank';
      if (c.kategori.indexOf(k.kategori) < 0) c.kategori.push(k.kategori);
      k.gaya = k.gaya || G[i % G.length];
      var awalan = { tampilBank: 'logo', logoUkuran: 100, logoMode: 'ikut', logoWarna: '#ffffff', sembunyi: false, popupQR: true, popupInfo: true, popupSub: true, popupCatatan: true, popupBagikan: true, popupUnduh: true, popupBayangan: true, tukarAtas: false, tukarBawah: false, produkSkala: 100, kodeJenis: 'qr', watermark: true, samar: !c.desain || c.desain.masker !== false, awal: 0, akhir: 4, c1: '#222222', c2: '#666666', redup: 25 };
      for (var x in awalan) if (k[x] === undefined) k[x] = awalan[x];
      if (k.produk === undefined) { k.produk = ['Paspor', 'Saving', 'Saving', 'Savings'][i % 4]; k.varian = i % 4 ? 'debit' : 'platinum debit'; }
    });
    c.desain = Object.assign(copy(P.kartu), c.desain);
    c.section = Object.assign(copy(P.section), c.section);
    c.popup = Object.assign({ tema: 'auto', animasi: 'island', bayanganKartu: true, bayanganPanel: true, blur: true, angkaGulir: true, chip: true, info: true, sub: true, catatan: true, qr: true, bagikan: true, unduh: true, mata: true, angkaInterval: 3, angkaBlur: false, tombolBack: true, geserTutup: true, salinLengkap: true }, c.popup);
    c.warnaLogo = Object.assign({ mode: 'asli', warna: '#ffffff' }, c.warnaLogo);
    return c;
  }
  function url(p) { return 'url("' + src(p).replace(/"/g, '%22') + '")'; }
  function bg(o, k) {
    if (o.tipe === 'tema') return 'var(--kaca)';
    if (o.tipe === 'merek' && k && k.gaya === 'gambar' && k.latarGambar) {
      var r = 'rgba(0,0,0,' + (k.redup || 0) / 100 + ')';
      return 'linear-gradient(' + r + ',' + r + '),' + url(k.latarGambar) + ' center/cover no-repeat';
    }
    if (o.tipe === 'merek') { var g = k && k.gaya === 'kustom' ? [k.c1 || '#222222', k.c2 || '#666666'] : GAYA[k && k.gaya] || GAYA.biru; return 'radial-gradient(120% 140% at 100% 0,' + g[1] + ',transparent 75%),' + g[0]; }
    if (o.tipe === 'kartu') return (k && k.warna) || o.warna;
    if (o.tipe === 'transparan') return 'transparent';
    if (o.tipe === 'gradasi') return 'linear-gradient(' + o.sudut + 'deg,' + o.warna + ',' + o.warna2 + ')';
    if (o.tipe === 'gambar' && o.gambar) return url(o.gambar) + ' center/cover no-repeat ' + o.warna;
    if (o.tipe === 'pola') {
      var w = o.warna2, p = o.pola === 'garis' ? 'repeating-linear-gradient(' + o.sudut + 'deg,' + w + ' 0 2px,transparent 2px 14px)'
        : o.pola === 'grid' ? 'linear-gradient(' + w + ' 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,' + w + ' 1px,transparent 1px) 0 0/22px 22px'
        : 'radial-gradient(' + w + ' 1.5px,transparent 2px) 0 0/16px 16px';
      return p + ',' + o.warna;
    }
    return o.warna;
  }
  /* Tukar sisi kiri/kanan: baris atas (judul produk <-> logo bank) dan baris bawah (nama <-> logo jaringan).
     Hanya memengaruhi tampilan (salinan elemen); data desain tidak diubah. Dipakai juga oleh bagikan.js. */
  function tukarPosisi(list, k) {
    if (!k || (!k.tukarAtas && !k.tukarBawah)) return list;
    var out = list.map(function (e) { return Object.assign({}, e); });
    function cari(t) { for (var i = 0; i < out.length; i++) if (out[i].tipe === t) return out[i]; }
    function tukar(a, b) {
      if (!a || !b) return;
      var ax = a.x, aw = a.w, bx = b.x, bw = b.w;
      if (ax <= bx) { b.x = ax; b.align = 'left'; a.x = bx + bw - aw; a.align = 'right'; }
      else { b.x = ax + aw - bw; b.align = 'right'; a.x = bx; a.align = 'left'; }
      a._tukar = b._tukar = true;
    }
    if (k.tukarAtas) tukar(cari('produk'), cari('logo'));
    if (k.tukarBawah) tukar(cari('nama'), cari('jaringan'));
    return out;
  }
  /* Elemen yang benar-benar dipakai satu kartu: desain bersama + penyesuaian khusus kartu (k.tata[idElemen]) + tukar posisi.
     Dipakai kartu() dan bagikan.js supaya tampilan dan PNG selalu sama. */
  function elemenKartu(k, cfg) {
    var d = k.desain || cfg.desain, list = d.elemen, ov = k.tata;
    if (ov && typeof ov === 'object') list = list.map(function (e) { return ov[e.id] ? Object.assign({}, e, ov[e.id]) : e; });
    return tukarPosisi(list, k);
  }
  function kartu(k, cfg) {
    var d = k.desain || cfg.desain, c = el('div', 'card'), wl = warnaLogo(k, cfg);
    if (k.sembunyi) c.classList.add('sembunyi');
    c.style.background = bg(d.bg, k);
    c.style.color = k.warnaTeks || d.color || (d.bg.tipe === 'kartu' && k.teks) || (d.bg.tipe === 'tema' ? 'var(--fg)' : '#fff');
    c.style.borderRadius = 'min(' + d.radius / 5.45 + 'cqw,' + d.radius + 'px)';
    c.style.border = d.border + 'px solid ' + d.borderColor;
    if (d.template === 'minimal') {
      c.classList.add('tpl-minimal'); c.style.background = 'var(--min)'; c.style.color = 'var(--fg)';
      c.style.border = '1px solid rgba(128,128,140,.28)';
    } else if (d.template === 'glass') {
      c.classList.add('tpl-glass'); c.style.background = 'linear-gradient(135deg,#ffffff4d,#ffffff0a 45%,#ffffff1f),' + bg(d.bg, k);
      c.style.border = '1px solid #ffffff66';
    }
    c.style.boxShadow = '0 ' + d.shadow / 2 + 'px ' + d.shadow + 'px -10px #0009';
    var isi = el('span', 'isi'); isi.style.opacity = d.opacity; c.append(isi);
    elemenKartu(k, cfg).forEach(function (e, i) {
      if (e.hide || (e.tipe === 'watermark' && k.watermark === false) || (k.tanpaHiasan && /chip|nirkontak|jaringan|watermark/.test(e.tipe))) return;
      var b = el('span', 'el el-' + e.tipe), s = b.style, v = '';
      b.dataset.id = e.id;
      s.left = e.x + '%'; s.top = e.y + '%'; s.width = e.w + '%'; s.zIndex = i + 1;
      s.color = (k.warna && k.warna[e.tipe]) || e.color; s.textAlign = e.align; s.fontFamily = FONT[e.font]; s.fontWeight = e.weight;
      s.fontSize = e.size + 'cqw'; s.letterSpacing = e.spacing + 'em'; s.opacity = e.opacity; s.borderRadius = e.radius + 'px';
      var g = GAYA[k.gaya] || GAYA.biru;
      if (e.tipe === 'chip') { s.height = e.h + 'cqw'; b.classList.add(k.chip || g[2]); b.innerHTML = CHIP; }
      else if (e.tipe === 'nirkontak') { s.height = e.h + 'cqw'; b.innerHTML = NIR; }
      else if (e.tipe === 'jaringan') {
        s.height = e.h + 'cqw';
        if (e._tukar) s.justifyContent = e.align === 'right' ? 'flex-end' : 'flex-start';
        if (k.jaringan) { var jr = el('img'); jr.src = src(k.jaringan); jr.alt = ''; jr.style.objectFit = 'contain'; if (e._tukar) jr.style.objectPosition = e.align; b.append(jr); }
        else b.append(el('i'), el('i'));
      } else if (e.tipe === 'watermark') {
        s.height = e.h + 'cqw';
        if (k.logo) b.append(gambarLogo(k.logo, wl, 'center'));
      } else if (e.tipe === 'produk') {
        if (k.produkGambar) {                 /* gambar/logo menggantikan teks produk; varian tetap tampil */
          b.classList.add('produk-gambar');
          s.height = e.size * 1.7 * (k.produkSkala || 100) / 100 + 'cqw';
          s.justifyContent = e.align === 'right' ? 'flex-end' : e.align === 'center' ? 'center' : 'flex-start';
          var pg = el('img'); pg.src = src(k.produkGambar); pg.alt = k.produk || ''; pg.draggable = false; b.append(pg);
          if (k.varian) b.append(el('small', '', k.varian));
        } else b.append(el('em', '', k.produk), el('small', '', ' ' + (k.varian || '')));
      }
      else if (e.tipe === 'rekening' && k.samar) {
        var no = String(k.rekening).replace(/\s/g, ''), a = +k.awal || 0, z = +k.akhir || 0;
        if (a + z >= no.length) v = no;
        else {
          if (a) b.append(el('span', 'akhir', no.slice(0, a)));
          b.append(el('span', 'bintang', a ? ' **** **** ' : '**** **** **** '), z ? el('span', 'akhir', no.slice(-z)) : el('span', 'bintang', a ? '' : '****'));
        }
      } else if (e.tipe === 'logo' || e.tipe === 'foto') {
        s.height = e.h + 'cqw';
        if (e.tipe === 'logo') { s.transform = 'scale(' + (k.logoUkuran || 100) / 100 + ')'; s.transformOrigin = e.align + ' top'; }
        if (e.tipe === 'logo' && k.logo && k.tampilBank !== 'teks') b.append(gambarLogo(k.logo, wl, e.align));
        else if (e.tipe === 'foto' && k.foto) { var img = el('img'); img.src = src(k.foto); img.alt = ''; img.draggable = false; img.style.objectFit = 'cover'; img.style.objectPosition = e.align; b.append(img); }
        else if (e.tipe === 'logo') { b.classList.add('teks-logo'); v = k.bank; }
        else { b.classList.add('kosong'); v = (k.nama || '?').charAt(0); }
      } else v = e.tipe === 'teks' || e.tipe === 'ikon' ? e.isi : k[e.tipe] || '';
      if (v) b.textContent = v;
      isi.append(b);
    });
    /* ornamen: gambar/logo tambahan milik kartu, di belakang teks (default) atau di depannya */
    (k.ornamen || []).forEach(function (o) {
      if (!o.src) return;
      var b = el('span', 'el el-ornamen'), s = b.style, im = el('img');
      b.dataset.id = 'orn:' + o.id; s.left = o.x + '%'; s.top = o.y + '%'; s.width = o.w + '%';
      s.opacity = o.opacity === undefined ? 1 : o.opacity; s.zIndex = o.depan ? 50 : 0;
      if (o.putar) s.transform = 'rotate(' + o.putar + 'deg)';
      im.src = src(o.src); im.alt = ''; im.draggable = false; b.append(im); isi.append(b);
    });
    return c;
  }
  function gelap(host, tema) {
    if (tema !== 'auto') return tema === 'gelap';
    function terang(v) { var m = v.match(/[\d.]+/g) || []; return { l: (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255, a: m.length > 3 ? +m[3] : 1 }; }
    for (var n = host.parentElement; n; n = n.parentElement) {
      var b = terang(getComputedStyle(n).backgroundColor);
      if (b.a > 0.5) return b.l < 0.5;
    }
    return terang(getComputedStyle(host.parentElement || document.body).color).l > 0.5;
  }

  function mount(host, asli, opt) {
    opt = opt || {};
    var cfg = siapkan(asli);
    /* kartu yang disembunyikan hanya terlihat di editor (opt.editing) */
    function terlihat(k) { return !k.sembunyi || !!opt.editing; }
    if (host._kr) host._kr();
    var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.textContent = '';
    var css = el('link'); css.rel = 'stylesheet'; css.href = base + 'css/kartu-rekening.css?v=' + VERSI;
    var wrap = el('div', 'bungkus'), stage = el('div', 'kr'); stage.tabIndex = 0;
    stage.setAttribute('aria-label', 'Daftar rekening, gunakan panah atas dan bawah');
    var S = cfg.section, latar = el('div', 'lapis'), over = el('div', 'lapis');
    if (S.tipe !== 'transparan') {
      latar.style.background = bg(S); latar.style.opacity = S.opacity;
      over.style.background = S.overlay; over.style.opacity = S.overlayOpacity;
      wrap.style.border = S.border + 'px solid ' + S.borderColor;
    }
    wrap.style.borderRadius = S.radius + 'px';
    wrap.style.margin = S.padding + 'px auto';
    wrap.append(latar, over);
    var atasTeks = el('div', 'teks'), bawahTeks = el('div', 'teks bawah');
    function tulis() {
      var t = cfg.teks;
      [[atasTeks, ['label', 'judul', 'sub']], [bawahTeks, ['bantu', 'desk']]].forEach(function (g) {
        g[0].textContent = ''; g[0].style.textAlign = t.rata;
        g[1].forEach(function (x) {
          var o = t[x]; if (!o.tampil || !o.isi) return;
          var p = el(x === 'judul' ? 'h2' : 'p', 't-' + x), s = p.style;
          if (x === 'bantu' && IKON_TEKS[t.ikon]) p.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + IKON_TEKS[t.ikon] + '"/></svg>';
          p.append(o.isi);
          s.fontFamily = FONT[o.font]; s.fontSize = o.ukuran + 'px'; s.color = o.warna; s.letterSpacing = o.spasi + 'em'; s.marginTop = o.jarak + 'px';
          if (o.warna) s.opacity = 1;
          g[0].append(p);
        });
      });
    }
    tulis();
    var daftarKat = cfg.kategori.filter(function (x) { return cfg.kartu.some(function (k) { return k.kategori === x && terlihat(k); }); });
    var titik = el('div', 'titik');
    function isiTitik() {
      titik.textContent = '';
      grup.forEach(function (g, i) {
        var t = el('button'); t.type = 'button'; t.setAttribute('aria-label', 'Lihat kartu ' + (i + 1));
        t.onclick = function () { var d = offset(g); go(Math.round(target + d)); };
        titik.append(t);
      });
    }
    function titikAktif() {
      var a = ((Math.round(target) % n) + n) % n;
      Array.prototype.forEach.call(titik.children, function (t, i) { t.classList.toggle('on', i === a); });
    }
    var tab = el('div', 'kategori'), geser = el('span', 'geser');
    tab.setAttribute('role', 'group'); tab.setAttribute('aria-label', 'Kategori');
    tab.append(geser);
    tab.addEventListener('scroll', function () { petunjukTepi(); }, { passive: true });
    var tombolKat = daftarKat.map(function (x) {
      var t = el('button', '', x); t.type = 'button'; t.onclick = function () { if (x !== kat) ganti(x); }; tab.append(t); return t;
    });
    function sorot() {
      tombolKat.forEach(function (t, i) {
        var on = daftarKat[i] === kat; t.setAttribute('aria-pressed', on);
        if (on && t.offsetWidth) { geser.style.width = t.offsetWidth + 'px'; geser.style.transform = 'translateX(' + t.offsetLeft + 'px)'; }
      });
    }
    /* tab aktif digulir ke tengah supaya tab di sampingnya kelihatan; fade tipis di tepi bila masih ada tab tersembunyi */
    function petunjukTepi() {
      var maks = tab.scrollWidth - tab.clientWidth;
      tab.style.setProperty('--fk', maks > 2 && tab.scrollLeft > 2 ? '28px' : '0px');
      tab.style.setProperty('--fn', maks > 2 && tab.scrollLeft < maks - 2 ? '28px' : '0px');
    }
    function tengahkan(halus) {
      var t = tombolKat[daftarKat.indexOf(kat)];
      if (t && tab.scrollWidth > tab.clientWidth && tab.scrollTo) {
        var kiri = t.offsetLeft - (tab.clientWidth - t.offsetWidth) / 2;
        tab.scrollTo({ left: Math.max(0, Math.min(kiri, tab.scrollWidth - tab.clientWidth)), behavior: halus && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
      }
      petunjukTepi();
    }
    function ganti(x, i) {
      cancelAnimationFrame(raf); raf = 0; tLalu = 0;
      pakai(x); pos = target = Math.max(0, grup.indexOf(i)); terakhir = indeks(pos);
      isiTitik(); titikAktif(); sorot(); tengahkan(true); draw();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        stage.animate([{ opacity: 0, transform: 'translateY(16px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      if (opt.onChange) opt.onChange(terakhir);
    }
    wrap.append(atasTeks);
    if (daftarKat.length > 1) wrap.append(tab);
    wrap.append(stage, titik, bawahTeks);
    var dlg = el('dialog');
    root.append(css, wrap);
    (opt.bingkai ? wrap : root).append(dlg);
    function tema() {
      /* di atas section berwarna, teks mengikuti section, bukan website */
      var g = cfg.tema === 'auto' && (S.tipe === 'solid' || S.tipe === 'gradasi') ? lum(S.warna) < 0.5 : gelap(host, cfg.tema);
      host.setAttribute('data-tema', g ? 'gelap' : 'terang');
    }
    function lum(h) { var n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
    tema();
    var mq = matchMedia('(prefers-color-scheme: dark)'), mo = new MutationObserver(tema);
    [document.documentElement, document.body].forEach(function (n) { mo.observe(n, { attributes: true }); });
    mq.addEventListener('change', tema);

    var mulai = opt.start || 0;
    if (!cfg.kartu[mulai] || !terlihat(cfg.kartu[mulai])) {
      /* kartu awal tersembunyi: pakai kartu tampil pertama di kategori yang sama, kalau tidak ada yang pertama di mana pun */
      var kt = cfg.kartu[mulai] && cfg.kartu[mulai].kategori, sama = -1, pertama = -1;
      cfg.kartu.forEach(function (k, i) { if (!terlihat(k)) return; if (pertama < 0) pertama = i; if (sama < 0 && k.kategori === kt) sama = i; });
      mulai = sama >= 0 ? sama : Math.max(0, pertama);
    }
    var awal = cfg.kartu[mulai] || { kategori: cfg.kategori[0] }, kat, grup, n, loop;
    function pakai(x) {
      kat = x; grup = [];
      cfg.kartu.forEach(function (k, i) { if (k.kategori === x && terlihat(k)) grup.push(i); });
      n = grup.length; loop = cfg.loop && n > 2;
    }
    pakai(awal.kategori);
    var pos = Math.max(0, grup.indexOf(mulai)), target = pos, raf = 0;
    isiTitik();
    var drag = null, moved = false, wheelAt = 0;
    var cards = cfg.kartu.map(function (k, i) {
      var c = kartu(k, cfg);
      c.setAttribute('role', 'button');
      c.setAttribute('aria-label', k.nama + ', ' + k.bank);
      c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } };
      c.onclick = function (ev) {
        if (moved) return;
        var d = offset(i), en = ev.target.closest('.el');
        if (Math.abs(d) > 0.4) return go(target + Math.round(d));
        if (opt.editing) opt.onSelect(i, en && en.dataset.id); else popup(k);
      };
      c.onpointermove = function (ev) {
        if (!cfg.efek || opt.editing || drag || ev.pointerType !== 'mouse' || Math.abs(offset(i)) > 0.4 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.classList.add('kilau');
        c._m = ' perspective(900px) rotateX(' + (0.5 - y) * 7 + 'deg) rotateY(' + (x - 0.5) * 9 + 'deg)';
        draw();
      };
      c.onpointerleave = function () { c._m = ''; c.classList.remove('kilau'); draw(); };
      stage.append(c);
      return c;
    });

    function offset(i) {
      var j = grup.indexOf(i), d = j - pos;
      if (j < 0) return 99;
      if (loop) d = ((d % n) + n * 1.5) % n - n / 2;
      return d;
    }
    function draw() {
      var h = cards[0] ? cards[0].offsetHeight : 0;
      cards.forEach(function (c, i) {
        var d = offset(i), a = Math.abs(d), s = d < 0 ? -1 : 1;
        var y = s * h * (0.42 * Math.min(a, 1) + 0.2 * Math.max(0, a - 1));
        var o = a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * 0.6);
        if (loop) o *= Math.min(1, (n / 2 - a) * 2);
        c.style.transform = 'translate(-50%,-50%) translateY(' + y + 'px) scale(' + Math.max(0.5, 1 - a * 0.1) + ')' + (a < 0.4 && c._m || '');
        c.style.opacity = o;
        c.style.zIndex = 100 - Math.round(a * 10);
        c.style.visibility = o < 0.05 ? 'hidden' : 'visible';
        c.tabIndex = a < 0.4 ? 0 : -1;
      });
    }
    var tLalu = 0;
    function tick(t) {
      /* faktor dihitung dari selang waktu, jadi sama cepat di layar 60Hz, 90Hz, maupun 120Hz */
      var dt = tLalu && t > tLalu ? Math.min(64, t - tLalu) : 16.7; tLalu = t;
      var diff = target - pos;
      var instan = matchMedia('(prefers-reduced-motion: reduce)').matches;
      titikAktif();
      pos = instan || Math.abs(diff) < 0.002 ? target : pos + diff * (1 - Math.pow(0.88, dt / 16.7));
      draw();
      raf = pos === target ? 0 : requestAnimationFrame(tick);
      if (!raf) tLalu = 0;
    }
    function run() { if (!raf) raf = requestAnimationFrame(tick); }
    function indeks(t) { return grup[((Math.round(t) % n) + n) % n]; }
    var terakhir = indeks(pos);
    function go(t) {
      target = loop ? t : Math.max(0, Math.min(n - 1, t)); run();
      var i = indeks(target);
      if (i !== terakhir) { terakhir = i; if (opt.onChange) opt.onChange(i); }
    }

    stage.addEventListener('wheel', function (e) {
      if (!e.target.closest('.card')) return;
      var dir = Math.sign(e.deltaY);
      if (!dir || (!loop && (target + dir < 0 || target + dir > n - 1))) return;
      e.preventDefault();
      if (Date.now() - wheelAt < 320) return;
      wheelAt = Date.now(); go(Math.round(target) + dir);
    }, { passive: false });
    /* ---- bantuan seret di editor: menempel ke garis komponen lain, tukar posisi, geser halus dengan panah ---- */
    var terpilih = null;
    function kunci(i, id) { return elemenKartu(cfg.kartu[i], cfg).some(function (x) { return x.id === id && x.lock; }); }
    function komponen(c, en) {
      return Array.prototype.filter.call(c.querySelectorAll('.el'), function (n) { return n !== en && !n.classList.contains('el-watermark'); }).map(function (n) {
        return { el: n, id: n.dataset.id, x: parseFloat(n.style.left), y: parseFloat(n.style.top), w: parseFloat(n.style.width) || 0, rata: n.style.textAlign, orn: n.classList.contains('el-ornamen') };
      });
    }
    function garis(c, arah, posisi) {
      var g = c.querySelector('.panduan.' + arah);
      if (posisi === null) { if (g) g.remove(); return; }
      if (!g) { g = el('div', 'panduan ' + arah); c.append(g); }
      g.style[arah === 'v' ? 'left' : 'top'] = posisi + '%';
    }
    function tempel(nilai, calon) {          /* calon: [posisi elemen, posisi garis] */
      var best = null;
      calon.forEach(function (k) { var j = Math.abs(nilai - k[0]); if (j <= 1.5 && (!best || j < best.j)) best = { j: j, v: k[0], g: k[1] }; });
      return best;
    }
    function bantu(d, bebas) {
      var w = parseFloat(d.en.style.width) || 0, c = cards[d.i], sx = null, sy = null;
      if (!bebas) {
        var kx = [[50 - w / 2, 50]], ky = [];
        d.lain.forEach(function (o) { kx.push([o.x, o.x], [o.x + o.w - w, o.x + o.w]); ky.push([o.y, o.y]); });
        sx = tempel(d.nx, kx); sy = tempel(d.ny, ky);
        if (sx) d.nx = sx.v; if (sy) d.ny = sy.v;
      }
      garis(c, 'v', sx ? sx.g : null); garis(c, 'h', sy ? sy.g : null);
      /* tukar: komponen dijatuhkan di posisi komponen lain yang perataannya sama */
      var sasaran = null, jauh = Math.abs(d.nx - d.l) > 8 || Math.abs(d.ny - d.t) > 7;
      if (!bebas && jauh && !d.en.classList.contains('el-ornamen')) d.lain.forEach(function (o) {
        var dx = Math.abs(d.nx - o.x), dy = Math.abs(d.ny - o.y);
        if (!o.orn && o.rata === d.en.style.textAlign && dx <= 8 && dy <= 7 && !kunci(d.i, o.id) && (!sasaran || dx + dy < sasaran.j)) sasaran = { o: o, j: dx + dy };
      });
      d.lain.forEach(function (o) { o.el.classList.toggle('tukar-sasaran', !!sasaran && sasaran.o === o); });
      d.tukar = sasaran && sasaran.o;
    }
    function selesaiSeret(d) { garis(cards[d.i], 'v', null); garis(cards[d.i], 'h', null); d.lain.forEach(function (o) { o.el.classList.remove('tukar-sasaran'); }); }
    stage.onpointerdown = function (e) {
      moved = false;
      var c = e.target.closest('.card');
      if (!c) return;
      var i = cards.indexOf(c), en = e.target.closest('.el');
      terpilih = opt.editing && en ? { i: i, id: en.dataset.id } : null;
      if (opt.editing && en && Math.abs(offset(i)) < 0.4) drag = { i: i, en: en, x: e.clientX, y: e.clientY, l: parseFloat(en.style.left), t: parseFloat(en.style.top), box: c.getBoundingClientRect(), lain: komponen(c, en) };
      else drag = { y: e.clientY, p: pos };
    };
    stage.onpointermove = function (e) {
      if (!drag) return;
      var dy = e.clientY - drag.y, dx = drag.en ? e.clientX - drag.x : 0;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) { moved = true; stage.setPointerCapture(e.pointerId); }
      if (drag.en) {
        drag.nx = Math.round(drag.l + dx / drag.box.width * 100);
        drag.ny = Math.round(drag.t + dy / drag.box.height * 100);
        bantu(drag, e.altKey);                    /* tahan Alt: bebas tanpa menempel */
        drag.en.style.left = drag.nx + '%'; drag.en.style.top = drag.ny + '%';
      } else go(drag.p - dy / (cards[0].offsetHeight * 0.6));
    };
    stage.onpointerup = stage.onpointercancel = function () {
      if (drag && moved) {
        if (drag.en) {
          var d = drag, lawan = d.tukar;
          selesaiSeret(d);
          if (lawan && !kunci(d.i, d.en.dataset.id)) { opt.onPindah(d.i, d.en.dataset.id, lawan.x, lawan.y); opt.onPindah(d.i, lawan.id, d.l, d.t); }
          else opt.onPindah(d.i, d.en.dataset.id, d.nx, d.ny);
        } else go(Math.round(target));
      }
      drag = null;
    };
    stage.onkeydown = function (e) {
      var g = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (g && opt.editing && terpilih && !e.ctrlKey && !e.metaKey) {      /* panah = geser komponen terpilih; Shift = langkah besar */
        var n = Array.prototype.filter.call(cards[terpilih.i].querySelectorAll('.el'), function (x) { return x.dataset.id === terpilih.id; })[0];
        if (n) {
          e.preventDefault();
          var langkah = e.shiftKey ? 5 : 0.5, nx = parseFloat(n.style.left) + g[0] * langkah, ny = parseFloat(n.style.top) + g[1] * langkah;
          n.style.left = nx + '%'; n.style.top = ny + '%';
          opt.onPindah(terpilih.i, terpilih.id, nx, ny);
          return;
        }
      }
      var dir = { ArrowUp: -1, ArrowDown: 1 }[e.key];
      if (dir) { e.preventDefault(); go(Math.round(target) + dir); }
    };

    function salin(teks) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(teks);
      var t = el('textarea'); t.value = teks; dlg.append(t); t.select();
      var ok = document.execCommand('copy'); t.remove();
      return ok ? Promise.resolve() : Promise.reject();
    }
    var tutupAktif = null, tutupScan = null, punyaRiwayat = false, tutupPaksa = null;
    /* tombol Back browser/HP menutup pop-up (bukan keluar dari halaman). popstate yang berasal dari history.back() milik kita sendiri diabaikan
       lewat penanda waktu bersama (window.__krTahan), supaya aman juga bila ada lebih dari satu widget di halaman. */
    function onPop() {
      if (Date.now() < (window.__krTahan || 0)) return;
      if (tutupAktif) { punyaRiwayat = false; tutupAktif(); }
    }
    window.addEventListener('popstate', onPop);
    var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 2500 }); } : function (f) { setTimeout(f, 80); };
    /* skrip pop-up dimuat saat browser senggang supaya klik pertama tidak menunggu unduhan dan parsing */
    idle(function () { skripBagikan().catch(function () {}); skripQR().catch(function () {}); });

    /* Pop-up detail. Hanya transform dan opacity yang dianimasikan di isi (jalur GPU); satu-satunya clip-path ada di lapisan latar polos. */
    function popup(k) {
      if (dlg.open) dlg.close();
      var P = cfg.popup, mentah = String(k.rekening).replace(/\s/g, ''), kelompok = mentah.replace(/(.{4})(?=.)/g, '$1 '),
        wallet = /wallet/i.test(k.kategori), jenis = wallet ? 'nomor HP' : 'nomor rekening',
        kurang = matchMedia('(prefers-reduced-motion: reduce)').matches,
        mode = kurang || P.animasi === 'mati' ? 'mati' : P.animasi === 'halus' ? 'halus' : 'island',
        gulirOn = P.angkaGulir !== false && !kurang,
        on = function (g, kk) { return P[g] !== false && k[kk] !== false; },
        qrOn = on('qr', 'popupQR'), infoOn = on('info', 'popupInfo'), subOn = on('sub', 'popupSub'), catOn = on('catatan', 'popupCatatan'),
        bagiOn = on('bagikan', 'popupBagikan'), unduhOn = on('unduh', 'popupUnduh'), bayangKartu = on('bayanganKartu', 'popupBayangan'),
        aktif = [], menutup = false, tToast, noop = function () {};
      dlg.textContent = ''; dlg.className = opt.bingkai ? 'bingkai' : '';
      dlg.dataset.tema = P.tema === 'auto' ? (gelap(host, cfg.tema) ? 'gelap' : 'terang') : P.tema;
      dlg.dataset.blur = P.blur === false ? 'off' : 'on';
      var sombra = P.bayanganPanel === false ? null : el('div', 'isl-sombra'), panel = el('div', 'isl'), bg = el('div', 'isl-bg'), pil = el('div', 'isl-pil'),
        isi = el('div', 'isl-isi'), toast = el('div', 'toast');
      toast.setAttribute('role', 'status'); bg.append(pil);
      function info(t, ok) {
        clearTimeout(tToast); toast.innerHTML = ok ? IKON.cek : ''; toast.append(t); toast.classList.add('muncul');
        tToast = setTimeout(function () { toast.classList.remove('muncul'); }, 2400);
      }
      function sukses(b, asal) { b.classList.add('sukses'); b.innerHTML = IKON.cek; setTimeout(function () { b.classList.remove('sukses'); b.innerHTML = asal; }, 2000); }

      /* 1. label kategori + tutup */
      var bar = el('div', 'isl-bar'), x = el('button', 'tutup');
      x.type = 'button'; x.setAttribute('aria-label', 'Tutup'); x.innerHTML = IKON.tutup;
      if (P.chip !== false) bar.append(el('span', 'isl-chip', k.kategori || 'Kartu'));
      bar.append(x);
      var seretDy = 0, mulaiY = null, t0 = 0;
      if (P.geserTutup !== false) {            /* tarik bilah atas ke bawah untuk menutup (seperti bottom sheet) */
        bar.classList.add('seret');
        bar.onpointerdown = function (e) { if (e.target.closest && e.target.closest('button')) return; mulaiY = e.clientY; t0 = e.timeStamp; seretDy = 0; try { bar.setPointerCapture(e.pointerId); } catch (x2) {} };
        bar.onpointermove = function (e) { if (mulaiY == null) return; var dy = e.clientY - mulaiY; seretDy = dy > 0 ? dy : dy / 6; panel.style.transform = 'translateY(' + seretDy + 'px)'; };
        bar.onpointerup = bar.onpointercancel = function (e) {
          if (mulaiY == null) return;
          var dy = seretDy, v = dy / Math.max(1, e.timeStamp - t0); mulaiY = null;
          if (dy > 110 || (dy > 40 && v > 0.6)) return tutup();
          panel.style.transform = ''; seretDy = 0;
          if (dy > 1) panel.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
        };
      }

      /* 2. kartu */
      var kw = el('div', 'isl-kartu'), kc = kartu(k, cfg);
      if (!bayangKartu) kc.style.boxShadow = 'none';
      kw.append(kc);
      /* ikon mata di samping nomor tersamar pada kartu: tampilkan/sembunyikan nomor lengkap (selalu tersembunyi saat pop-up dibuka).
         Saat terbuka SEMUA digit memakai gaya digit akhir (tebal, besar); bila kepanjangan, ukurannya dikecilkan sampai muat. */
      var rek = kc.querySelector('.el-rekening');
      if (P.mata !== false && k.samar && rek && rek.querySelector('.bintang')) {
        var terbuka = false, topeng = Array.prototype.slice.call(rek.childNodes),
          barNo = el('div', 'nomor-bar'), isiNo = el('span', 'nomor-isi'), mata = el('button', 'mata-nomor');
        mata.type = 'button';
        var pasKan = function () {
          isiNo.style.fontSize = '';
          if (!terbuka || !barNo.clientWidth) return;
          if (isiNo.scrollWidth > isiNo.clientWidth + 1) isiNo.style.fontSize = Math.floor(isiNo.clientWidth / isiNo.scrollWidth * 98) + '%';
        };
        var isiRek = function () {
          while (isiNo.firstChild) isiNo.removeChild(isiNo.firstChild);
          if (terbuka) {
            var gr = kelompok.split(' ');
            gr.forEach(function (g, i) { isiNo.append(el('span', 'akhir', i < gr.length - 1 ? g + ' ' : g)); });
          } else topeng.forEach(function (n) { isiNo.append(n); });
          mata.innerHTML = terbuka ? IKON.mataCoret : IKON.mata;
          mata.setAttribute('aria-label', terbuka ? 'Sembunyikan nomor di kartu' : 'Tampilkan nomor di kartu'); mata.title = mata.getAttribute('aria-label'); mata.setAttribute('aria-pressed', terbuka);
          pasKan();
        };
        mata.onclick = function (ev) { ev.stopPropagation(); terbuka = !terbuka; isiRek(); };
        isiRek(); barNo.append(isiNo, mata); rek.append(barNo);
        var rata = rek.style.textAlign; if (rata === 'right') barNo.style.justifyContent = 'flex-end'; else if (rata === 'center') barNo.style.justifyContent = 'center';
      }

      /* 3. nomor dengan angka berputar + ikon salin */
      var nb = el('div', 'isl-nb'), row = el('div', 'isl-nomor'), roll = el('div', 'roll'), strips = [];
      roll.setAttribute('role', 'img'); roll.setAttribute('aria-label', kelompok); roll.style.setProperty('--n', kelompok.length);
      if (P.angkaBlur === true) roll.classList.add('fade');        /* blur tipis: tepi atas/bawah tiap angka memudar (opsional, default mati) */
      kelompok.split('').forEach(function (ch) {
        if (ch === ' ') return roll.append(el('span', 'sp'));
        if (!/\d/.test(ch)) return roll.append(el('span', 'kar', ch));
        var dg = el('span', 'dg'), st = el('span', 'st', '0');
        dg.setAttribute('aria-hidden', 'true'); dg.append(st); roll.append(dg); strips.push([st, +ch]);
      });
      var sb = el('button', 'isl-salin'); sb.type = 'button'; sb.title = 'Salin ' + jenis; sb.setAttribute('aria-label', 'Salin ' + jenis); sb.innerHTML = IKON.salin;
      row.append(roll, sb);
      nb.append(el('p', 'isl-label', wallet ? 'Nomor HP' : 'Nomor rekening'), row);
      if (P.salinLengkap !== false) {            /* satu ketukan: "BCA 0512463850 a.n. Nama" siap ditempel ke chat */
        var sl = el('button', 'isl-salin-teks'); sl.type = 'button'; sl.innerHTML = IKON.salin + '<span>Salin lengkap (bank, nomor, nama)</span>';
        sl.onclick = function () { salin(k.bank + ' ' + mentah + ' a.n. ' + k.nama).then(function () { info('Teks lengkap disalin', true); }, function () { info('Gagal menyalin, salin manual'); }); };
        nb.append(sl);
      }
      function salinNomor() {
        salin(mentah).then(function () { sukses(sb, IKON.salin); info('Berhasil disalin', true); }, function () { info('Gagal menyalin, salin manual'); });
      }
      sb.onclick = salinNomor;
      var blok = [bar, kw, nb];

      /* 4. atas nama, bank (kiri) dan sub judul (kanan atas). Sub judul = Catatan singkat berformat "Label : isi" */
      var sub = null;
      if (subOn && k.pesan) { var mm = /^([^:]{1,24}):\s*(.+)$/.exec(String(k.pesan)); sub = mm ? [mm[1].trim(), mm[2].trim()] : ['', String(k.pesan).trim()]; }
      if (infoOn || sub) {
        var meta = el('div', 'isl-meta' + (infoOn ? '' : ' tanpa-info'));
        if (infoOn) {
          var kiri = el('div', 'kiri');
          [['Atas Nama', k.nama], [wallet ? 'Layanan' : 'Bank', k.bank]].forEach(function (f) { var d = el('div'); d.append(el('small', '', f[0]), el('b', '', f[1])); kiri.append(d); });
          meta.append(kiri);
        }
        if (sub) { var sd = el('div', 'sub'); if (sub[0]) sd.append(el('small', '', sub[0])); sd.append(el('span', '', sub[1])); meta.append(sd); }
        blok.push(meta);
      }

      /* 5. catatan (kiri) dan kode scan: QR otomatis (kanan bawah) atau barcode dari gambar unggahan (selebar baris) */
      var parag = catOn ? String(k.keterangan || '').split(/\n+/).map(function (t) { return t.trim(); }).filter(Boolean) : [];
      var barcodeOn = qrOn && k.kodeJenis === 'barcode' && !!k.barcodeGambar;
      if (parag.length || qrOn) {
        var bawah = el('div', 'isl-bawah' + (barcodeOn ? ' barcode' : '')), teks = el('div', 'isl-teks');
        if (parag.length) { teks.append(el('small', '', 'Catatan')); parag.forEach(function (t) { teks.append(el('p', '', t)); }); }
        if (qrOn && !barcodeOn) teks.append(el('span', 'isl-hint', 'Scan untuk salin'));
        if (parag.length || (qrOn && !barcodeOn)) bawah.append(teks);
        if (barcodeOn) {
          var bk = el('div', 'barcode-kotak'), bi = el('img'); bi.src = src(k.barcodeGambar); bi.alt = 'Barcode ' + jenis; bi.draggable = false; bk.append(bi);
          bk.title = 'Ketuk untuk memperbesar (mode scan)'; bk.style.cursor = 'pointer'; bk.onclick = function () { bukaScan(bi.cloneNode(true)); };
          bawah.append(bk, el('span', 'isl-hint tengah', 'Scan barcode'));
        } else if (qrOn) {
          var kotak = el('div', 'qr-kotak'); kotak.tabIndex = 0; kotak.setAttribute('role', 'button'); kotak.setAttribute('aria-label', 'Perbesar kode untuk scan'); kotak.title = 'Ketuk untuk memperbesar (mode scan)';
          var scanQR = function () { if (kotak.firstChild) bukaScan(kotak.firstChild.cloneNode(true)); };
          kotak.onclick = scanQR; kotak.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scanQR(); } };
          bawah.append(kotak);
          /* QR berisi nomor polos: aplikasi pemindai menampilkannya sebagai teks yang bisa disalin */
          skripQR().then(function () {
            var q = window.KartuQR(mentah); if (!q) return kotak.remove();
            var m = 3, tot = q.ukuran + m * 2;
            kotak.innerHTML = '<svg viewBox="0 0 ' + tot + ' ' + tot + '" shape-rendering="crispEdges" role="img" aria-label="QR code ' + jenis + '"><rect width="' + tot + '" height="' + tot + '" fill="#fff"/><path transform="translate(' + m + ' ' + m + ')" d="' + q.path() + '" fill="#000"/></svg>';
            kotak.classList.add('siap');
          }, function () { kotak.remove(); });
        }
        blok.push(bawah);
      }

      /* 6. bagikan + unduh. Gambar PNG baru dibuat setelah animasi selesai (canvas berat), atau saat tombol ditekan lebih awal */
      var aksi = null, ub = null, pesan = k.bank + ' - ' + k.nama + '\n' + (wallet ? 'No.Telp : ' : 'No.Rekening : ') + mentah, berkas = null, gagal = false, siap = null;
      function siapkanBerkas() {
        return siap || (siap = skripBagikan().then(function () {
          return window.KartuBagikan({ k: k, cfg: cfg, src: src, warnaLogo: warnaLogo(k, cfg), font: FONT, chip: CHIP, nir: NIR, gelap: dlg.dataset.tema === 'gelap',
            gaya: k.gaya === 'kustom' ? [k.c1, k.c2, 'silver'] : GAYA[k.gaya] || GAYA.biru });
        }).then(function (bl) { berkas = new File([bl], (k.bank + ' - ' + k.nama).replace(/[^\w -]/g, '') + '.png', { type: 'image/png' }); }, function () { gagal = true; }));
      }
      function tombolAksi(ikon, label, fn) {
        var w = el('div', 'aksi-item'), b = el('button'); b.type = 'button'; b.innerHTML = ikon; b.setAttribute('aria-label', label); b.onclick = fn;
        w.append(b, el('span', '', label)); aksi.append(w); return b;
      }
      function bagikan() {
        var jalan = function () {
          var data = berkas && { files: [berkas], text: pesan };
          if (data && navigator.canShare && navigator.canShare(data)) {
            salin(pesan).catch(noop);
            return navigator.share(data).catch(function (e) { if (e && e.name === 'NotAllowedError') info('Ketuk Bagikan sekali lagi'); });
          }
          if (gagal && navigator.share) return navigator.share({ text: pesan }).catch(noop);
          salin(pesan).then(function () { info('Teks disalin. Pakai Unduh untuk gambarnya.', true); }, function () { info('Browser ini belum mendukung menu bagikan.'); });
        };
        if (berkas || gagal) return jalan();
        info('Menyiapkan gambar...'); siapkanBerkas().then(jalan);
      }
      function unduh() {
        var jalan = function () {
          if (gagal) return info('Gambar gagal dibuat. Coba dari web yang sudah online.');
          var a = el('a'); a.href = URL.createObjectURL(berkas); a.download = berkas.name; a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
          sukses(ub, IKON.unduh); info('Gambar kartu diunduh', true);
        };
        if (berkas || gagal) return jalan();
        info('Menyiapkan gambar...'); siapkanBerkas().then(jalan);
      }
      if (bagiOn || unduhOn) {
        aksi = el('div', 'isl-aksi');
        if (bagiOn) tombolAksi(IKON.bagi, 'Bagikan', bagikan);
        if (unduhOn) ub = tombolAksi(IKON.unduh, 'Unduh', unduh);
        blok.push(aksi);
        /* dijadwalkan setelah putaran angka selesai (lihat diam()); tanpa putaran angka: setelah animasi buka */
        if (!gulirOn) jadwalkanBerkas(mode === 'island' ? 1100 : 450);
      }

      isi.append.apply(isi, blok); panel.append(bg, isi);
      if (sombra) dlg.append(sombra);
      dlg.append(panel, toast);

      /* geometri: pil di atas layar (atau atas bingkai preview) dan panel akhir */
      /* mode scan: kode diperbesar di latar putih, layar dijaga menyala (Wake Lock) bila didukung */
      function bukaScan(isiEl) {
        if (tutupScan) return;
        var sc = el('div', 'scan'), tb = el('button', 'scan-tutup', 'Tutup'), kb = el('div', 'scan-kotak'), kunci = null, ditutup = false;
        tb.type = 'button'; sc.setAttribute('role', 'dialog'); sc.setAttribute('aria-label', 'Mode scan ' + jenis);
        kb.append(isiEl);
        sc.append(tb, kb, el('p', 'scan-no', kelompok), el('p', 'scan-info', 'Arahkan ke pemindai. Layar dijaga tetap menyala bila didukung.'));
        dlg.append(sc);
        function minta() {
          if (!(navigator.wakeLock && navigator.wakeLock.request)) return;
          navigator.wakeLock.request('screen').then(function (l) { if (ditutup) { try { l.release(); } catch (e4) {} return; } kunci = l; if (l.addEventListener) l.addEventListener('release', function () { kunci = null; }); }, noop);
        }
        function lihat() { if (!document.hidden && !kunci && tutupScan) minta(); }
        minta(); document.addEventListener('visibilitychange', lihat);
        tutupScan = function () {
          ditutup = true; document.removeEventListener('visibilitychange', lihat);
          if (kunci && kunci.release) { try { kunci.release(); } catch (e3) {} } kunci = null;
          sc.remove(); tutupScan = null;
        };
        tb.onclick = tutupScan;
        if (mode !== 'mati') sc.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
      }
      function bentuk() {
        var f = opt.bingkai ? wrap.getBoundingClientRect() : { top: 0 }, r = panel.getBoundingClientRect(), w = r.width, h = r.height, pw = Math.min(128, w * 0.4), ph = 36;
        return { ty: f.top + 14 - r.top, pil: 'inset(0px ' + (w - pw) / 2 + 'px ' + Math.max(0, h - ph) + 'px ' + (w - pw) / 2 + 'px round ' + ph / 2 + 'px)', penuh: 'inset(0px 0px 0px 0px round 30px)' };
      }
      var tUlang = 0, tRepouso = 0, bergerak = false, detik = isFinite(+P.angkaInterval) ? +P.angkaInterval : 3;
      /* Kondisi BERHENTI = satu angka biasa tanpa transform. Strip bergulir hanya dibuat selama animasi lalu dibuang,
         sehingga posisi akhir semua digit identik seperti teks normal (tidak bergantung pembulatan tinggi baris di HP). */
      var berkasDijadwal = false;
      function jadwalkanBerkas(ms) {
        if (!aksi || berkasDijadwal) return;
        berkasDijadwal = true;
        setTimeout(function () { if (tutupAktif === tutup) idle(siapkanBerkas); }, ms);
      }
      function diam() {
        /* posisi akhir strip = posisi asli angka, jadi membuang baris di atasnya tidak mengubah apa pun yang terlihat */
        strips.forEach(function (s) { var st = s[0].style; st.transition = 'none'; st.transitionDelay = '0ms'; st.transform = 'none'; s[0].textContent = s[1]; });
        roll.classList.remove('gerak'); bergerak = false; jadwalkanBerkas(250);
      }
      /* Angka tujuan ada di posisi aslinya; angka-angka sebelumnya ditumpuk DI ATAS-nya (.atas). Strip mulai tergeser turun
         sebanyak N baris lalu meluncur naik ke 0, sehingga tidak ada lompatan apa pun saat berhenti. */
      function putar(dariNol, jeda) {
        bergerak = true;
        strips.forEach(function (s) {
          var langkah = dariNol ? 10 + s[1] : 10, awal = dariNol ? 0 : s[1], baris = [], q;
          for (q = 0; q < langkah; q++) baris.push((awal + q) % 10);
          var st = s[0].style; st.transition = 'none'; st.transitionDelay = '0ms';
          s[0].textContent = s[1]; s[0].append(el('span', 'atas', baris.join('\n')));
          st.transform = 'translateY(' + langkah * 100 + '%)';
        });
        void roll.offsetWidth;
        strips.forEach(function (s, i) { var st = s[0].style; st.transition = ''; st.transitionDelay = i * jeda + 'ms'; st.transform = 'translateY(0%)'; });
        if (P.angkaBlur === true) roll.classList.add('gerak');        /* fade tepi hanya selama bergerak */
        clearTimeout(tRepouso); tRepouso = setTimeout(diam, 1000 + strips.length * jeda + 100);
      }
      /* putar singkat: kembali ke digit yang sama lalu berputar satu kali penuh; angka tidak berubah */
      function putarSingkat() {
        if (tutupAktif !== tutup) return clearInterval(tUlang);
        if (document.hidden || menutup || !dlg.open || bergerak) return;
        putar(false, 28);
      }
      function gulir(langsung) {
        if (tutupAktif !== tutup) return;          /* pop-up sudah ditutup sebelum giliran berputar */
        if (langsung) return diam();
        putar(true, 38);
        if (gulirOn && detik > 0 && !tUlang) tUlang = setInterval(putarSingkat, Math.max(1.5, detik) * 1000);
      }
      function selesai() {
        aktif.forEach(function (a) { a.cancel(); }); clearTimeout(tToast); clearInterval(tUlang); clearTimeout(tRepouso);
        if (tutupScan) tutupScan();
        dlg.classList.remove('menutup'); tutupAktif = null; tutupPaksa = null; if (dlg.open) dlg.close();
        if (punyaRiwayat) { punyaRiwayat = false; window.__krTahan = Date.now() + 500; history.back(); }
      }
      function tutup() {
        if (menutup || !dlg.open) return; menutup = true;
        if (mode === 'mati') return selesai();
        dlg.classList.add('menutup');
        aktif.forEach(function (a) { a.cancel(); }); aktif = [];
        panel.style.transform = ''; if (tutupScan) tutupScan();
        var a;
        if (mode === 'halus') {
          a = panel.animate([{ opacity: 1, transform: 'translateY(' + seretDy + 'px)' }, { opacity: 0, transform: 'translateY(10px) scale(.97)' }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
          if (sombra) aktif.push(sombra.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }));
        } else {
          var g = bentuk();
          blok.forEach(function (e) { aktif.push(e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130, easing: 'ease-in', fill: 'forwards' })); });
          aktif.push(pil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 100, easing: 'ease-in', fill: 'forwards' }));
          aktif.push(bg.animate([{ clipPath: g.penuh }, { clipPath: g.pil }], { duration: 380, delay: 70, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'forwards' }));
          if (sombra) aktif.push(sombra.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }));
          a = panel.animate([{ transform: 'translateY(' + seretDy + 'px)' }, { transform: 'translateY(' + g.ty + 'px)' }], { duration: 380, delay: 70, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'forwards' });
        }
        aktif.push(a); a.onfinish = selesai;
      }
      x.onclick = tutup; tutupAktif = tutup; tutupPaksa = selesai;

      if (opt.bingkai) dlg.show(); else dlg.showModal();
      if (!opt.bingkai && P.tombolBack !== false && window.history && history.pushState) { try { history.pushState({ krPopup: 1 }, '', location.href); punyaRiwayat = true; } catch (e2) {} }
      if (mode === 'mati') { pil.remove(); if (gulirOn) setTimeout(gulir, 150); else gulir(true); return; }
      if (mode === 'halus') {
        pil.remove();
        aktif.push(panel.animate([{ opacity: 0, transform: 'translateY(14px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }));
        if (sombra) aktif.push(sombra.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }));
        if (gulirOn) setTimeout(gulir, 220); else gulir(true);
        return;
      }
      var g0 = bentuk(), EASE = 'cubic-bezier(.2,1.1,.3,1)';
      aktif.push(panel.animate([{ transform: 'translateY(' + g0.ty + 'px)' }, { transform: 'translateY(0)' }], { duration: 560, easing: EASE }));
      aktif.push(bg.animate([{ clipPath: g0.pil }, { clipPath: g0.penuh }], { duration: 560, easing: EASE }));
      aktif.push(pil.animate([{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 560, easing: 'ease-out', fill: 'forwards' }));
      if (sombra) aktif.push(sombra.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, delay: 200, easing: 'ease-out', fill: 'backwards' }));
      blok.forEach(function (e, i) {
        aktif.push(e.animate([{ opacity: 0, transform: 'translateY(14px) scale(.97)' }, { opacity: 1, transform: 'none' }],
          { duration: 420, delay: 150 + i * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      });
      if (gulirOn) setTimeout(gulir, 150 + 2 * 70 + 100); else gulir(true);   /* angka berputar setelah blok nomor muncul */
    }
    dlg.oncancel = function (e) { e.preventDefault(); if (tutupScan) tutupScan(); else if (tutupAktif) tutupAktif(); else dlg.close(); };
    dlg.onclick = function (e) {
      var r = dlg.getBoundingClientRect();
      if (e.target === dlg && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) { if (tutupAktif) tutupAktif(); else dlg.close(); }
    };
    var ro = new ResizeObserver(function () { draw(); sorot(); petunjukTepi(); }); ro.observe(stage);
    /* CSS dan JS harus satu versi. Bila CSS lama tertinggal (cache atau lupa diunggah), coba muat ulang menembus cache, lalu beri peringatan jelas. */
    var cobaCss = 0;
    function peringatan(teks) {
      console.error('[kartu-rekening] ' + teks);
      var pr = el('div'); pr.setAttribute('role', 'alert'); pr.textContent = teks;
      pr.style.cssText = 'margin:8px 12px;padding:8px 12px;border-radius:10px;background:#fff3cd;color:#664d03;font:12px/1.4 system-ui,sans-serif';
      wrap.prepend(pr);
    }
    css.onload = function () {
      var v = (getComputedStyle(host).getPropertyValue('--kr-v') || '').trim();
      if (v !== VERSI) {
        if (!cobaCss++) { css.href = base + 'css/kartu-rekening.css?v=' + VERSI + '&t=' + Date.now(); return; }
        return peringatan('kartu-rekening.js versi ' + VERSI + ' tetapi css/kartu-rekening.css versi ' + (v || 'lama') + '. Unggah ulang css/kartu-rekening.css ke hosting lalu muat ulang dengan Ctrl+F5.');
      }
      draw(); sorot(); tengahkan(false);
    };
    css.onerror = function () { peringatan('css/kartu-rekening.css tidak bisa dimuat dari ' + base + 'css/. Periksa nama folder dan unggahan file.'); };
    titikAktif();
    host._kr = function () { if (tutupPaksa) tutupPaksa(); window.removeEventListener('popstate', onPop); ro.disconnect(); mo.disconnect(); mq.removeEventListener('change', tema); cancelAnimationFrame(raf); };
    if (opt.editing) stage.classList.add('edit');
    return {
      ke: function (i) { if (!terlihat(cfg.kartu[i])) return; if (cfg.kartu[i].kategori !== kat) return ganti(cfg.kartu[i].kategori, i); var d = offset(i); go(Math.round(target + d)); },
      segarkan: function (v) {
        v = siapkan(v);
        cards.forEach(function (c, i) {
          if (!v.kartu[i]) return;          /* jumlah kartu berubah: pakai mount() untuk menambah atau menghapus */
          Object.assign(cfg.kartu[i], v.kartu[i]);
          Object.keys(cfg.kartu[i]).forEach(function (n) { if (!(n in v.kartu[i])) delete cfg.kartu[i][n]; });   /* kunci yang dihapus di editor (mis. tata) ikut hilang */
          var baru = kartu(v.kartu[i], v);
          ['background', 'color', 'borderRadius', 'border', 'boxShadow'].forEach(function (p) { c.style[p] = baru.style[p]; });
          c.className = baru.className;
          c.replaceChildren.apply(c, baru.childNodes);
          c.setAttribute('aria-label', v.kartu[i].nama + ', ' + v.kartu[i].bank);
        });
        cfg.efek = v.efek; cfg.desain = v.desain; cfg.teks = v.teks; cfg.warnaLogo = v.warnaLogo; tulis();
      },
      tandai: function (id) { cards.forEach(function (c) { c.querySelectorAll('.el').forEach(function (e) { e.classList.toggle('sel', e.dataset.id === id); }); }); }
    };
  }

  window.KartuRekening = { GAYA: GAYA, mount: mount, siapkan: siapkan, kartu: kartu, tukarPosisi: tukarPosisi, elemenKartu: elemenKartu, VERSI: VERSI, PRESET: PRESET, FONT: FONT, base: base };
  var sel = script.dataset.target;
  if (sel) {
    var start = function () {
      var host = document.querySelector(sel);
      if (!host) return console.error('[kartu-rekening] elemen "' + sel + '" (data-target) tidak ditemukan.');
      function lapor(teks, e) { console.error('[kartu-rekening] ' + teks, e || ''); host.textContent = teks; }
      function pasang() {
        if (!window.KartuRekeningConfig) return lapor('js/config.js termuat tetapi tidak berisi config. Periksa isi file.');
        try { mount(host, window.KartuRekeningConfig); } catch (e) { lapor('Kartu tidak bisa ditampilkan: config bermasalah.', e); }
      }
      if (window.KartuRekeningConfig) return pasang();
      var s = document.createElement('script');
      s.src = base + 'js/config.js?t=' + Math.floor(Date.now() / 60000);   /* paling lama 1 menit di cache, agar perubahan data cepat tampil */
      s.onload = pasang;
      s.onerror = function () { lapor('js/config.js tidak bisa dimuat. Periksa nama folder dan unggahan file.'); };
      document.head.appendChild(s);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})();
