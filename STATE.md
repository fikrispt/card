# STATE: kondisi terakhir

## Ringkas
Kiriman 16: pemilik melaporkan pop-up kiriman 15 terasa berat dan patah-patah. Penyebab yang ditemukan dan dibuang ada di `ARCHITECTURE.md` ("Aturan performa"). Layout pop-up disesuaikan dengan screenshot desain pemilik (`Klik_Card.jpg`): jarak kartu ke nomor lebih lega, garis pemisah antar blok, Atas Nama + Bank di kiri, sub judul di kanan atas, Catatan + QR di bawah. Ditambah pengaturan on/off global ("Pop-up semua kartu") dan per kartu ("Pop-up kartu ini"). **Kelancaran belum bisa diukur di sini** (tanpa browser sungguhan); perlu konfirmasi pemilik.

Kiriman 15: pop-up detail dirancang ulang (buka/tutup ala Dynamic Island, kartu, nomor berputar + ikon salin, keterangan multi-paragraf, QR di pojok kanan bawah, tombol Bagikan dan Unduh terpisah). File baru `js/qr.js`. Rincian kiriman sebelumnya di bawah.

Kiriman 13 selesai: drag & drop urutan/kategori kartu di editor, ikon mata sembunyikan kartu, warna logo (semua kartu dan per kartu), daftar kartu di editor terkelompok per kategori, dan semua input warna memakai kode hex. Kiriman 14: `js/config.js` dan `assets/` terbaru dari pemilik sudah diterima dan dicocokkan dengan dokumen dan kode; tidak ada perubahan kode. Tidak ada pekerjaan setengah jadi. Yang belum ada: uji visual di browser sungguhan (lihat "Belum diuji").

## Penting sebelum mengubah apa pun
Data (`js/config.js`) dan aset (`assets/`) di bawah ini sudah disinkronkan dengan salinan pemilik per kiriman 14. Pemilik mengedit data lewat editor `demo.html` dan menimpa file sendiri, jadi salinan AI bisa tertinggal lagi. Bila pemilik menyebut sudah mengubah data, **minta `js/config.js` dan `assets/` terbaru** sebelum mengubah data atau tampilan. Jangan menimpa `config.js` pemilik; kirim hanya file yang berubah.

## Selesai
Carousel kartu per kategori, pop-up + salin, bagikan PNG + teks, 3 template, teks section, editor `demo.html` dengan preview desktop/HP, unduh `.zip` konfigurasi. Kiriman 13: daftar kartu per kategori + seret untuk urut/pindah kategori, ikon mata sembunyikan kartu, warna logo solid (global + per kartu), input warna kode hex di semua pengaturan warna. Rincian: `PRD.md`.

## Sudah diuji (Chromium headless saja)
Tampilan lebar HP dan desktop, ganti kategori, titik indikator, tombol panah, pop-up, share (cadangan unduh PNG lewat localhost), editor (pilih kartu, seret elemen, undo, edit langsung, unduh zip).

## Diuji di kiriman 16 (jsdom, hanya logika)
124 cek lolos (78 lama disesuaikan + 46 baru): struktur dan urutan blok baru, sub judul `Label : isi`, Catatan + "Scan untuk salin", semua saklar global dan per kartu (QR, info, sub judul, catatan, Bagikan, Unduh, bayangan kartu/panel, blur, label kategori, angka berputar), tiga gaya animasi (island hanya 1 clip-path di latar, halus tanpa clip-path, mati tanpa animasi), tidak ada animasi `filter`, PNG tidak dibuat saat animasi buka dan baru dibuat sekali sesudahnya (atau saat tombol ditekan lebih awal), editor (grup baru, "Terapkan ke semua kartu", label baru), config lama tanpa kunci baru. Pop-up valid untuk 13 dari 13 kartu pada `config.js` pemilik. CSS lolos parser (tinycss2).

## Diuji di kiriman 15 (jsdom + OpenCV, hanya logika)
- jsdom: 78 cek lolos (46 lama + 32 baru): urutan hirarki pop-up, kolom angka berputar sesuai jumlah digit, gulir ke digit tujuan, keterangan multi-paragraf, QR tergambar, salin nomor (tombol dan ketuk QR), animasi buka (clip-path pil lalu panel penuh), animasi tutup lalu `dlg.close()`, Esc, `prefers-reduced-motion`, `popup.qr=false`, kolom Keterangan dan opsi QR di editor.
- Pop-up terbuka dengan benar untuk 13 dari 13 kartu pada `config.js` pemilik.
- `js/qr.js` didecode ulang dengan OpenCV `QRCodeDetector`: 11 teks uji (versi 1-10, mode angka dan byte, multi-blok) dan 13 nomor asli semuanya terbaca persis sama.

## Diuji di kiriman 13 (jsdom, hanya logika)
46 cek lolos: daftar per kategori, seret urutan dan pindah kategori, mata, kartu tersembunyi tidak tampil untuk pengunjung (termasuk semua tersembunyi dan kartu awal tersembunyi), input hex (tanpa #, #abc, kode salah dibatalkan, kosong=otomatis), warna logo global/per kartu/pop-up, config lama tanpa kunci baru. Skrip uji ada di luar project dan tidak dikirim; tulis ulang bila perlu (jsdom + stub `matchMedia`, `ResizeObserver`, `localStorage`, `dialog`).

## Belum diuji
- **Kelancaran animasi pop-up** (target 60 fps) di perangkat pemilik, dan kerapian layout baru dibanding `Klik_Card.jpg`. Jika masih berat: pemilik bisa mematikan Blur latar atau memilih gaya Halus/Tanpa animasi; langkah berikutnya adalah mengukur dengan Chrome Performance.
- **Tampilan nyata pop-up baru** (kiriman 15) di browser sungguhan: gerak buka/tutup ala Dynamic Island (clip-path + translateY + kabur), kerapian layout dan hirarki, ukuran angka berputar untuk nomor panjang (`clamp` dengan `cqw`), tampilan di HP kecil (panel bisa di-scroll, `max-height: 100dvh - 32px`), tema gelap, mode `bingkai` di preview HP editor.
- Scan QR dengan kamera HP sungguhan, dan menu bagikan (`navigator.share`) di HP.
- **Tampilan nyata di browser** untuk fitur kiriman 13: warna logo solid (filter SVG di Shadow DOM, Chrome/Firefox/Safari), tampilan daftar kartu + garis penanda saat seret, kartu tersembunyi yang redup berlabel "Disembunyikan". jsdom tidak menggambar apa pun.
- Seret & lepas dengan mouse sungguhan (HTML5 drag and drop), dan warna logo solid di PNG share (butuh canvas).
- HP asli: swipe, tombol salin, menu share (Web Share API butuh HTTPS), teks ikut terkirim ke WhatsApp.
- Pemasangan di domain lain, termasuk share dengan logo lintas domain.
- Logo asli di dalam widget dan PNG share, termasuk logo `.webp` (Superbank, Bliss). Ke-13 logo sudah ada di `assets/images/` dan semuanya dirujuk `js/config.js` (dicek di kiriman 14), tapi belum dilihat dalam render kartu atau PNG share.
- Render ulang di browser: Chromium/Playwright tidak tersedia di sesi kiriman 12 dan 13, jadi tampilan terakhir belum diperiksa ulang secara visual. Yang dijalankan: `node --check js/*.js` dan uji jsdom di atas.

## Kondisi data (diverifikasi kiriman 14, dari `config.js` + `assets.zip` pemilik)
- `kategori`: Bank, E-Wallet, Member, Others. `loop: true`. Total 13 kartu.
- Bank (7): SeaBank, BRI, BCA, blu by BCA Digital, BTN Syariah (logo Bale Syariah), Jago, Superbank.
- E-Wallet (4): ShopeePay, DANA, GoPay, PosPay. Member (2): Alfagif, Bliss. Others: kosong (tab belum tampil untuk pengunjung karena tidak berisi kartu; itu perilaku yang disengaja).
- Warna logo: `warnaLogo` global `asli`. Jago `solid` (#ffffff), Superbank `asli`, sisanya `ikut`. Tidak ada kartu `sembunyi`.
- Placeholder lama ("Nama pemilik", "Bank baru") sudah tidak ada; kartu itu kini PosPay.
- `assets/images/`: 13 logo (PNG dan WebP) semua dirujuk config, plus `latar.svg` (dipakai CSS preset Klasik) dan `assets/icons/salin.svg`.
- Smoke test jsdom dengan data ini: editor menampilkan grup Bank=7, E-Wallet=4, Member=2, Others=0; preview 13 kartu; tab pengunjung Bank, E-Wallet, Member; hanya Jago yang memakai logo solid; tidak ada galat.

## Pekerjaan tertunda / perlu keputusan pemilik
- Uji visual di browser sungguhan dan di HP asli (daftar di "Belum diuji").
- Pertanyaan data, **jangan diubah tanpa konfirmasi**: nama pemilik di kartu PosPay tertulis `Fikri Sapura` (kartu lain `Fikri Saputra`; mungkin salah ketik). Nama bank `Alfagif` sedangkan file logonya `Alfagift`.
- Kategori `Others` masih kosong. Belum jelas isinya akan apa.

## Bug dan keputusan teknis baru
- Tidak ada bug baru ditemukan di kiriman 12 (hanya cek sintaks, bukan uji perilaku).
- Kiriman 12: kode tidak diubah, hanya dokumen dikoreksi.
- Kiriman 14: kode tidak diubah, hanya dokumen disinkronkan dengan `config.js` dan `assets/` baru. Tidak ada bug baru ditemukan (smoke test logika saja).
- Kiriman 15, keputusan: animasi buka dari pil di atas layar (atau atas bingkai preview), bukan dari posisi kartu yang diklik, supaya tidak bergantung letak kartu. Permukaan panel dianimasikan dengan `clip-path` (isi tidak terdistorsi) dan bayangan lewat `filter: drop-shadow` di `<dialog>` agar ikut terpotong. Overlay hitam `.isl-pil` memudar menjadi warna tema, mirip pil Dynamic Island. Penutupan lewat `tutup()` (tombol X, Esc via `cancel`, klik latar) memutar animasi terbalik baru memanggil `dlg.close()`. Keterangan: kolom `keterangan` per kartu (satu baris = satu paragraf) dan `popup.qr` global. Tombol Salin besar diganti ikon salin di samping nomor.
- Kiriman 16, keputusan: tombol Salin besar sudah diganti ikon (kiriman 15); di kiriman 16 `pesan` tidak lagi tampil sebagai paragraf catatan melainkan sub judul, dan `keterangan` jadi \"Catatan\". Latar panel dipisah dari isi supaya hanya lapisan polos yang di-clip-path, dan bayangan panel jadi elemen statis (opacity saja yang dianimasikan). Pembuatan PNG ditunda sampai animasi selesai.
- Kiriman 13, keputusan: warna logo solid memakai filter SVG (`feFlood` + `feComposite in SourceAlpha`) di `<svg>` inline, bukan CSS `mask-image`, karena mask butuh CORS untuk logo lintas domain. Kartu tersembunyi tetap tampil redup di editor (agar bisa diedit); mode "Edit lewat klik" dimatikan = tampilan pengunjung. Hex `#rgb` hanya diperluas saat selesai mengetik (bukan tiap tombol) agar tidak berkedip warna salah.

## Keterbatasan / risiko yang diketahui
- QR di pop-up berisi nomor rekening polos. QR tidak bisa menyalin ke clipboard sendiri: aplikasi pemindai/kamera HP menampilkan nomornya sebagai teks lalu menawarkan Salin. Jangan menjanjikan "scan langsung tersalin".
- QR dibuat `js/qr.js` (versi 1-10, koreksi M, angka/byte). Teks lebih dari kira-kira 213 byte (atau 652 digit) tidak dibuat dan blok QR dihapus; nomor rekening jauh di bawah batas itu.
- Animasi buka memakai easing `cubic-bezier` (overshoot kecil), bukan `linear()`, agar jalan di semua browser modern tanpa deteksi fitur.
- Sub judul memakai field `pesan` (format `Label : isi`). Config lama yang `pesan`-nya berupa kalimat panjang akan tampil sebagai sub judul sempit (maks. 190px) di kanan atas; pindahkan ke Catatan bila perlu.
- Sembunyikan kartu hanya menyembunyikan tampilan. Data kartu tetap ada di `config.js` yang publik. Untuk benar-benar rahasia, hapus kartunya.
- Seret & lepas daftar kartu memakai HTML5 drag and drop: untuk mouse di desktop, tidak jalan di layar sentuh (editor memang ditujukan desktop).
- Warna logo solid berlaku untuk logo bank dan watermark (dan pop-up, PNG share). Logo jaringan tidak ikut.
- Warna solid memakai bentuk (alpha) logo, jadi hanya cocok untuk logo berlatar transparan. `Alfagift.png` berformat RGB tanpa transparansi: bila diset solid, hasilnya kotak penuh. Saat ini aman karena Alfagif berstatus `ikut` dan warna global `asli`. Logo lain (12 file) transparan.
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
Ide yang pernah ditawarkan, **belum disetujui**: QRIS per kartu (beda dengan QR salin nomor yang sudah ada), tombol konfirmasi WhatsApp, link langsung per rekening, ekspor/impor pengaturan, flip 3D, mode terkunci berpassword, meta `noindex`, ikon mata untuk pengunjung.
