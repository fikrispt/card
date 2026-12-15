# CHANGELOG
Proyek tidak memakai nomor versi resmi; angka di bawah hanya urutan kiriman (Des 2026).

- **16** Pop-up diperingan (penyebab lag dibuang: `filter: drop-shadow` di dialog, `filter: blur` pada animasi blok, `mask-image` di kolom angka, 300 elemen angka, dan pembuatan PNG saat animasi buka) dan layout disesuaikan dengan desain pemilik: jarak kartu ke nomor lebih lega, garis pemisah antar blok, Atas Nama + Bank di kiri, sub judul (`pesan` berformat `Label : isi`) di kanan atas, Catatan + "Scan untuk salin" di kiri dengan QR di kanan bawah. Pengaturan baru: global `popup.*` (gaya animasi, bayangan kartu/panel, blur, angka berputar, label kategori, info, sub judul, catatan, QR, Bagikan, Unduh) dan per kartu `popupQR/Info/Sub/Catatan/Bagikan/Unduh/Bayangan`. Label editor: Catatan lama → "Sub judul pop-up", Keterangan → "Catatan di pop-up". File: `js/kartu-rekening.js`, `js/demo.js`, `css/kartu-rekening.css`.
- **15** Pop-up detail dirancang ulang: animasi buka/tutup ala Dynamic Island, kartu di atas, nomor rekening dengan angka berputar + ikon salin, atas nama/bank, keterangan multi-paragraf (`keterangan`), QR nomor di pojok kanan bawah (`popup.qr`), tombol Bagikan dan Unduh terpisah. File baru `js/qr.js` (encoder QR mandiri). Editor: kolom Keterangan dan opsi QR. File: `js/kartu-rekening.js`, `js/qr.js`, `js/demo.js`, `css/kartu-rekening.css`, `css/demo.css`. `config.js` tidak diubah.
- **14** Sinkronisasi dokumen dengan `js/config.js` (13 kartu, kategori Bank/E-Wallet/Member/Others) dan `assets/` terbaru dari pemilik. Cek: semua 13 logo ada dan dirujuk, smoke test jsdom lolos tanpa galat. Kode tidak diubah.
- **13** Editor: daftar kartu terkelompok per kategori + seret untuk urutan/pindah kategori; ikon mata sembunyikan kartu; warna logo solid (semua kartu + per kartu, juga di pop-up dan PNG share); semua input warna jadi kolom kode hex + pemilih. File: `js/demo.js`, `js/kartu-rekening.js`, `js/bagikan.js`, `css/demo.css`, `css/kartu-rekening.css`. `config.js` tidak diubah; kunci baru (`sembunyi`, `logoMode`, `logoWarna`, `warnaLogo`) opsional dengan default.
- **12** Verifikasi serah terima: `node --check` semua JS lolos; rujukan logo di `config.js` cocok dengan `assets/images/`. STATE dikoreksi (logo asli sudah ada, kartu ke-9 masih placeholder, uji render belum diulang karena tidak ada browser headless). Kode tidak diubah.
- **11** Dokumentasi serah terima (CLAUDE, STATE, PRD, ARCHITECTURE, CHANGELOG; README dan PRS diringkas). Kode tidak diubah.
- **10** Bagikan kartu: PNG + teks (`js/bagikan.js`).
- **9** Kategori Bank/E-Wallet beserta editornya; data asli pemilik di `config.js`.
- **8** Pop-up kembali di tengah pada HP; bottom sheet dan swipe-tutup dihapus.
- **7** Template Gradient/Minimal/Glass, efek miring-kilau, toast "Tersalin".
- **6** Teks section, latar kartu dari gambar, rapikan layout + titik indikator (perbaiki kartu terpotong dan style judul bocor).
- **5** Editor pindah ke kiri, preview Desktop/Mobile, samarkan nomor per kartu, logo/teks bank, ukuran logo, watermark on/off.
- **4** Pop-up putih/hitam, editor ditulis ulang; perbaiki kartu tidak di tengah dan pilihan kartu tidak sinkron.
- **3** Desain kartu mengikuti referensi; profil, judul, dan layout daftar sempat dibuat lalu dihapus.
- **2** Card Designer (kustomisasi kartu, section, pop-up, undo/redo, preset).
- **1** Carousel bertumpuk dari video referensi, pop-up salin, `demo.html`, embed satu script.
