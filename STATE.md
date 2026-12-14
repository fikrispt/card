# STATE: kondisi terakhir

## Ringkas
Kiriman 13 selesai: drag & drop urutan/kategori kartu di editor, ikon mata sembunyikan kartu, warna logo (semua kartu dan per kartu), daftar kartu di editor terkelompok per kategori, dan semua input warna memakai kode hex. Tidak ada pekerjaan setengah jadi. Yang belum ada: uji visual di browser sungguhan (lihat "Belum diuji").

## Penting sebelum mengubah apa pun
Pemilik menyebut ia bisa saja sudah memperbarui data dan menambah kategori di salinannya. Versi di zip ini adalah versi terakhir yang dibuat AI. **Minta `js/config.js` terbaru** (dan `assets/images/` bila sudah mengunggah logo/gambar) sebelum mengubah data atau tampilan. Terbukti: screenshot editor pemilik (14 Des) menampilkan kartu "Jago" yang tidak ada di `config.js` zip ini. Kiriman 13 tidak menyentuh `config.js`; kode baru membaca config lama tanpa perubahan (kunci baru diisi default).

## Selesai
Carousel kartu per kategori, pop-up + salin, bagikan PNG + teks, 3 template, teks section, editor `demo.html` dengan preview desktop/HP, unduh `.zip` konfigurasi. Kiriman 13: daftar kartu per kategori + seret untuk urut/pindah kategori, ikon mata sembunyikan kartu, warna logo solid (global + per kartu), input warna kode hex di semua pengaturan warna. Rincian: `PRD.md`.

## Sudah diuji (Chromium headless saja)
Tampilan lebar HP dan desktop, ganti kategori, titik indikator, tombol panah, pop-up, share (cadangan unduh PNG lewat localhost), editor (pilih kartu, seret elemen, undo, edit langsung, unduh zip).

## Diuji di kiriman 13 (jsdom, hanya logika)
46 cek lolos: daftar per kategori, seret urutan dan pindah kategori, mata, kartu tersembunyi tidak tampil untuk pengunjung (termasuk semua tersembunyi dan kartu awal tersembunyi), input hex (tanpa #, #abc, kode salah dibatalkan, kosong=otomatis), warna logo global/per kartu/pop-up, config lama tanpa kunci baru. Skrip uji ada di luar project dan tidak dikirim; tulis ulang bila perlu (jsdom + stub `matchMedia`, `ResizeObserver`, `localStorage`, `dialog`).

## Belum diuji
- **Tampilan nyata di browser** untuk fitur kiriman 13: warna logo solid (filter SVG di Shadow DOM, Chrome/Firefox/Safari), tampilan daftar kartu + garis penanda saat seret, kartu tersembunyi yang redup berlabel "Disembunyikan". jsdom tidak menggambar apa pun.
- Seret & lepas dengan mouse sungguhan (HTML5 drag and drop), dan warna logo solid di PNG share (butuh canvas).
- HP asli: swipe, tombol salin, menu share (Web Share API butuh HTTPS), teks ikut terkirim ke WhatsApp.
- Pemasangan di domain lain, termasuk share dengan logo lintas domain.
- Logo asli di dalam widget dan PNG share. 9 file logo asli sudah ada di `assets/images/` dan semuanya dirujuk `js/config.js` (jalurnya cocok, sudah dicek di kiriman 12), tapi belum dilihat dalam render kartu atau PNG share.
- Render ulang di browser: Chromium/Playwright tidak tersedia di sesi kiriman 12 dan 13, jadi tampilan terakhir belum diperiksa ulang secara visual. Yang dijalankan: `node --check js/*.js` dan uji jsdom di atas.

## Kondisi data di zip ini (diverifikasi kiriman 12)
- `js/config.js`: 9 kartu. Bank (5): SeaBank, BRI, BCA, blu by BCA Digital, BTN Syariah (logo Bale Syariah). E-Wallet (4): ShopeePay, DANA, GoPay, dan satu kartu placeholder (lihat bawah).
- Urutan tab: `["Bank", "E-Wallet"]`, `loop: true`.

## Pekerjaan tertunda / perlu keputusan pemilik
- Kartu ke-9 (E-Wallet, logo Pospay) masih berisi placeholder: nama `Nama pemilik`, bank `Bank baru`, produk `Saving`, varian `debit`. Belum jelas apakah pemilik sedang menambah Pospay atau ini sisa uji. **Tanyakan** sebelum mengisi atau menghapus; jangan ditebak.
- Uji di HP asli (daftar di "Belum diuji").
- Minta `js/config.js` dan `assets/` terbaru dari pemilik; dokumen ini ditulis dari zip lama.

## Bug dan keputusan teknis baru
- Tidak ada bug baru ditemukan di kiriman 12 (hanya cek sintaks, bukan uji perilaku).
- Kiriman 12: kode tidak diubah, hanya dokumen dikoreksi.
- Kiriman 13, keputusan: warna logo solid memakai filter SVG (`feFlood` + `feComposite in SourceAlpha`) di `<svg>` inline, bukan CSS `mask-image`, karena mask butuh CORS untuk logo lintas domain. Kartu tersembunyi tetap tampil redup di editor (agar bisa diedit); mode "Edit lewat klik" dimatikan = tampilan pengunjung. Hex `#rgb` hanya diperluas saat selesai mengetik (bukan tiap tombol) agar tidak berkedip warna salah.

## Keterbatasan / risiko yang diketahui
- Sembunyikan kartu hanya menyembunyikan tampilan. Data kartu tetap ada di `config.js` yang publik. Untuk benar-benar rahasia, hapus kartunya.
- Seret & lepas daftar kartu memakai HTML5 drag and drop: untuk mouse di desktop, tidak jalan di layar sentuh (editor memang ditujukan desktop).
- Warna logo solid berlaku untuk logo bank dan watermark (dan pop-up, PNG share). Logo jaringan tidak ikut.
- Warna solid di `bagikan.js` memakai canvas; logo lintas domain tanpa CORS membuat PNG gagal dibuat (sama seperti keterbatasan PNG sebelumnya).
- Scroll/swipe di atas kartu memutar kartu, bukan halaman (`touch-action:none`; loop menahan scroll mouse).
- PNG share tidak menggambar elemen `foto`, `letterSpacing`, perataan teks selain logo, border non-Minimal, atau latar `desain.bg` selain gaya per kartu. Config lama bertema Kaca/Klasik bisa tampil beda di PNG.
- PNG mengikuti penyamaran nomor; teks share berisi nomor lengkap (disengaja, sesuai contoh pemilik).
- Membuka lewat `file://`: PNG dengan gambar unggahan bisa gagal dibuat (canvas tainted).
- Draf editor (localStorage `kr-draf5`) diabaikan bila `js/config.js` berubah; gambar besar bisa melebihi kuota.
- Font dari Google Fonts; JSZip dari CDN (editor butuh internet untuk unduh zip).
- Semua data di `config.js` dan `assets/` bersifat publik, walau kartu menampilkan bintang.

## Tugas berikutnya (belum diminta secara tegas)
Prioritas wajar: minta pemilik menguji di HP, lalu perbaiki temuannya.
Ide yang pernah ditawarkan, **belum disetujui**: QRIS per kartu, tombol konfirmasi WhatsApp, link langsung per rekening, ekspor/impor pengaturan, flip 3D, mode terkunci berpassword, meta `noindex`, ikon mata untuk pengunjung.
