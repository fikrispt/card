# PRD: Rekening Card

## Tujuan
Section "metode pembayaran" untuk web pribadi atau web orang lain, dipasang lewat satu `<script>`: pengunjung memilih kartu, melihat detail, menyalin atau membagikan nomornya. Pemilik mengatur semuanya lewat `demo.html`.

## Kebutuhan widget
- Tumpukan kartu vertikal dengan scroll/swipe halus, di tengah halaman; titik indikator.
- Desain kartu mengikuti referensi pemilik: produk kiri atas, logo/teks bank kanan atas, chip, nirkontak, nomor, nama, lingkaran jaringan kanan bawah.
- Kategori (Bank, E-Wallet, bisa ditambah) dengan tab minimalis beranimasi.
- Pop-up modern minimalis, hanya putih/hitam mengikuti tema, **selalu di tengah** (juga di HP).
- Pop-up: muncul dan menutup dengan gerak ala Dynamic Island, harus lancar tanpa patah-patah. Urutan isi: label kategori + X, kartu (dengan jarak lega ke teks di bawahnya), nomor lengkap dengan angka berputar + ikon salin, Atas Nama dan Bank di kiri dengan sub judul (mis. No.Telp) di kanan atas, Catatan (boleh beberapa paragraf) di kiri dengan QR di kanan bawah dan tulisan "Scan untuk salin", lalu tombol Bagikan dan Unduh sebagai ikon terpisah. Garis pemisah antar blok.
- Nomor di pop-up berputar singkat berulang tiap N detik (default 3, bisa diatur) (efek blur tipis di tepi angka tersedia sebagai opsi, default mati); ikon mata sejajar tengah dengan nomor, dan saat dibuka semua digit tampil tebal-besar sama rata; di nomor tersamar pada kartu; kode scan per kartu bisa QR otomatis atau barcode dari gambar unggahan.
- Tab kategori yang melebihi lebar layar digulir ke tengah saat pindah kategori sehingga tab di sampingnya terlihat. Perpindahan kategori hanya lewat tab.
- Tata letak kartu bisa ditukar kiri/kanan per kartu: baris atas (logo bank <-> judul) dan baris bawah (nama <-> logo jaringan). Logo jaringan (Mastercard) bisa diganti gambar unggahan.
- Pop-up: tombol Back dan geser ke bawah menutupnya; mengetuk QR/barcode membuka mode scan layar penuh (layar dijaga menyala); tombol "Salin lengkap" menyalin bank, nomor, dan nama. Angka nomor harus sejajar di semua ukuran layar.
- Editor memeriksa config (Cek config) dan memberi peringatan sebelum unduh; ada skrip rilis untuk menyamakan versi aset.
- Tata letak elemen kartu dapat diatur untuk satu kartu atau semua kartu (default: satu kartu), ada posisi default pabrik dan beberapa template variasi posisi; pengaturan bisa diterapkan satuan maupun ke semua.
- Editor dapat mengimpor `config.js` hasil edit sebelumnya untuk dilanjutkan.
- Editor: klik bagian kartu membuka kolom pengaturan yang tepat; saklar Edit lewat klik selalu melayang di atas preview.
- Pengaturan pop-up: global (semua kartu) dan per kartu, semuanya on/off: bayangan kartu, bayangan panel, blur latar, angka berputar, label kategori, atas nama & bank, sub judul, catatan, QR, tombol Bagikan, tombol Unduh; plus gaya animasi (Dynamic Island / Halus / Tanpa animasi).
- Bagikan: PNG sesuai desain kartu + teks `Bank - Nama` / `No.Rekening : …` (e-wallet: `No.Telp : …`).
- Nomor bisa disamarkan per kartu (atur angka awal/akhir terlihat).
- Kartu: warna preset, kustom, atau gambar unggahan; logo bisa diatur ukurannya; watermark logo on/off.
- Teks section on/off: label, judul, subjudul, teks bawah (berikon), deskripsi.
- Template Gradient, Minimal, Glass; efek miring dan kilau untuk mouse.
- Warna logo bisa solid (mis. putih atau hitam) dengan kode hex, untuk semua kartu sekaligus atau per kartu (`Ikut semua kartu` / `Warna asli` / `Solid`).
- Kartu bisa disembunyikan dari pengunjung tanpa menghapus datanya.
- Responsif mengikuti lebar wadah; tema terang/gelap otomatis; terisolasi dari CSS web induk.

## Kebutuhan editor
Pengaturan di **kiri**, preview di kanan (hanya scroll kartu, tanpa kartu kanvas tambahan), mode Desktop/Mobile, pilihan kartu sinkron, toggle "Edit lewat klik", terkelompok dan sederhana, undo/redo, unduh zip untuk menimpa file.
Daftar kartu terkelompok per kategori (Bank, E-Wallet, dst.); kartu bisa diseret untuk mengubah urutan atau pindah kategori; ikon mata per kartu untuk sembunyikan/tampilkan. **Semua pengaturan warna memakai kode hex** (kolom `#rrggbb` + pemilih, seperti Photoshop).

## Keputusan dan alasan
| Keputusan | Alasan |
|---|---|
| Pop-up hanya menganimasikan transform/opacity (clip-path hanya di latar polos) | Pop-up sebelumnya berat: drop-shadow, blur, mask, 300 elemen angka, dan PNG dibuat saat animasi |
| Fitur pop-up aktif bila global dan per kartu sama-sama menyala | Satu tempat mematikan semua, tetap bisa dikecualikan per kartu |
| QR berisi nomor polos, dibuat `js/qr.js` sendiri | Tanpa dependensi; QR tidak bisa menyalin otomatis, pemindai yang menawarkan Salin |
| Buka dari pil di atas layar, tutup terbalik | Meniru Dynamic Island; tidak bergantung posisi kartu yang diklik |
| Pop-up di tengah, bukan bottom sheet | Jari lebih mudah menjangkau area kartu yang baru diketuk |
| Pop-up hanya putih/hitam | Netral di web mana pun; versi berwarna dinilai kaku |
| Tanpa kartu profil, banner, layout daftar | Ditolak pemilik; yang diminta hanya desain kartunya |
| Mode pop-up custom dan banyak opsi editor dihapus | Editor dinilai berantakan; disederhanakan |
| Share digambar di canvas sendiri | Tanpa library; kartu memakai Shadow DOM dan unit `cqw` |
| Logo merek tidak digambar | Pemilik mengunggah file resminya |
| Warna logo solid lewat filter SVG | CSS mask butuh CORS untuk logo lintas domain |
| Kartu tersembunyi tetap tampil redup di editor | Agar masih bisa diedit; "Edit lewat klik" mati = tampilan pengunjung |
| Sembunyikan hanya tampilan | Data tetap di `config.js` publik; untuk rahasia, hapus kartu |

Arah awal "dark grey glassmorphism" sudah digantikan desain kartu referensi; Glass tersedia sebagai template.
