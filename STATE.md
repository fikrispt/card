# STATE: kondisi terakhir

## Ringkas
Kiriman 19: (1) **Tata letak per kartu.** Masalah pemilik: menggeser elemen di editor mengubah semua kartu (posisi disimpan di satu tempat bersama, `cfg.desain.elemen`). Kini ada grup editor "Tata letak" dengan pilihan "Kartu ini saja" (default) atau "Semua kartu"; penyesuaian per kartu disimpan di `k.tata[idElemen]` dan digabung dengan desain bersama oleh `elemenKartu()` (dipakai kartu, pop-up, dan PNG berbagi). Tersedia tombol "Kembalikan ke posisi default" (posisi pabrik, memperbaiki tata letak yang terlanjur berantakan), 6 template posisi dengan pratinjau mini (Klasik, Logo di kiri, Cermin kiri-kanan, Nomor besar, Nama di atas nomor, Logo besar di atas), "Ikuti tata letak semua kartu", dan "Salin tata letak kartu ini ke semua kartu". Kolom angka di "Posisi & ukuran" dan seret di preview mengikuti pilihan lingkup yang sama. (2) **Impor config.js**: tombol ⭱ di header editor (atau seret file ke panel kiri) memuat lagi config hasil edit terakhir; JSON saja, bisa diurungkan. Versi aset 19.

Kiriman 18 (koreksi dari pemilik setelah kiriman 17): (1) saat ikon mata membuka nomor di kartu pop-up, **semua digit** kini memakai gaya tebal-besar yang sama dengan digit akhir (sebelumnya hanya 4 digit akhir) dan otomatis dikecilkan bila melebihi lebar elemen; (2) ikon mata sejajar tengah dengan baris angka (baris flex `.nomor-bar` + `align-items:center`, bukan `vertical-align:middle` yang berpatokan ke garis dasar); (3) blur gerak pada angka yang berputar (`filter: blur(1.3px)`) dibuang karena terlihat kacau; yang tersisa adalah "blur tipis" asli berupa fade tepi atas/bawah tiap angka, sekarang **opsional dan default mati** (`popup.angkaBlur`, kelas `.fade`). Versi aset naik ke 18 (`VERSI`, `--kr-v:19`, `?v=18`). Ringkasan kiriman 17 di bawah.

Kiriman 17 (dari 7 permintaan pemilik): (1) pop-up di GitHub Pages tampil kacau padahal di `file://` normal: dari screenshot pemilik, itu **JS terbaru + CSS lama** (label huruf besar dan jarak hilang = gaya kiriman 15); JS dan CSS dimuat terpisah dan salah satunya tertinggal (cache atau belum diunggah). Perbaikan: konstanta `VERSI` di JS + `--kr-v` di CSS, `?v=` pada semua aset, muat ulang CSS menembus cache otomatis, dan banner peringatan jelas bila masih beda. (2) Angka nomor berputar ulang tiap N detik (default 3, dapat diatur, 0 = mati) dengan efek blur. (3) Ikon mata di nomor tersamar pada kartu di pop-up. (4) Jenis kode scan per kartu: QR otomatis atau Barcode dari gambar unggahan (pemilik membuat barcode sendiri di Fixs.QR). (5) Tab kategori otomatis digulir ke tengah saat pindah kategori (Others tidak lagi terpotong). (6) Tukar posisi kiri/kanan kartu: atas (logo <-> judul) dan bawah (nama <-> logo jaringan/Mastercard). (7) Editor: klik bagian kartu membuka grup dan kolom yang tepat; saklar "Edit lewat klik" melayang di atas area preview. Nama file tetap `kartu-rekening.js` (keputusan pemilik); folder proyek pemilik bernama `Card`, zip dikirim sebagai `Card.zip`.

Kiriman 16: pemilik melaporkan pop-up kiriman 15 terasa berat dan patah-patah. Penyebab yang ditemukan dan dibuang ada di `ARCHITECTURE.md` ("Aturan performa"). Layout pop-up disesuaikan dengan screenshot desain pemilik (`Klik_Card.jpg`): jarak kartu ke nomor lebih lega, garis pemisah antar blok, Atas Nama + Bank di kiri, sub judul di kanan atas, Catatan + QR di bawah. Ditambah pengaturan on/off global ("Pop-up semua kartu") dan per kartu ("Pop-up kartu ini"). **Kelancaran belum bisa diukur di sini** (tanpa browser sungguhan); perlu konfirmasi pemilik.

Kiriman 15: pop-up detail dirancang ulang (buka/tutup ala Dynamic Island, kartu, nomor berputar + ikon salin, keterangan multi-paragraf, QR di pojok kanan bawah, tombol Bagikan dan Unduh terpisah). File baru `js/qr.js`. Rincian kiriman sebelumnya di bawah.

Kiriman 13 selesai: drag & drop urutan/kategori kartu di editor, ikon mata sembunyikan kartu, warna logo (semua kartu dan per kartu), daftar kartu di editor terkelompok per kategori, dan semua input warna memakai kode hex. Kiriman 14: `js/config.js` dan `assets/` terbaru dari pemilik sudah diterima dan dicocokkan dengan dokumen dan kode; tidak ada perubahan kode. Tidak ada pekerjaan setengah jadi. Yang belum ada: uji visual di browser sungguhan (lihat "Belum diuji").

## Penting sebelum mengubah apa pun
Data (`js/config.js`) dan aset (`assets/`) di bawah ini sudah disinkronkan dengan salinan pemilik per kiriman 14. Pemilik mengedit data lewat editor `demo.html` dan menimpa file sendiri, jadi salinan AI bisa tertinggal lagi. Bila pemilik menyebut sudah mengubah data, **minta `js/config.js` dan `assets/` terbaru** sebelum mengubah data atau tampilan. Jangan menimpa `config.js` pemilik; kirim hanya file yang berubah.

## Selesai
Carousel kartu per kategori, pop-up + salin, bagikan PNG + teks, 3 template, teks section, editor `demo.html` dengan preview desktop/HP, unduh `.zip` konfigurasi. Kiriman 13: daftar kartu per kategori + seret untuk urut/pindah kategori, ikon mata sembunyikan kartu, warna logo solid (global + per kartu), input warna kode hex di semua pengaturan warna. Rincian: `PRD.md`.

## Sudah diuji (Chromium headless saja)
Tampilan lebar HP dan desktop, ganti kategori, titik indikator, tombol panah, pop-up, share (cadangan unduh PNG lewat localhost), editor (pilih kartu, seret elemen, undo, edit langsung, unduh zip).

## Diuji di kiriman 19 (jsdom, hanya logika)
231 cek lolos (192 lama + 39 baru): lingkup default "Kartu ini saja", 6 template + pratinjau mini, template/default/kolom angka/seret untuk satu kartu vs semua kartu (kartu lain dan tata letak bersama tidak berubah di mode kartu; penyesuaian kartu dihapus di mode semua), elemen buatan sendiri tidak ikut diubah template, "Ikuti"/"Salin ke semua", `elemenKartu` (gabungan + tukar posisi), `bagikan.js` memakai `elemenKartu`, `segarkan` menghapus `tata` yang dibuang di editor (termasuk di kartu pop-up), impor config (valid, tanpa kartu, bukan JSON, `__proto__`, BOM/.json, seret-lepas, undo/redo). Geometri 6 template diperiksa secara hitungan: tidak ada elemen keluar kartu atau bertumpuk (3 template sempat bertumpuk dan sudah digeser). Pop-up valid untuk 17 dari 17 kartu pada config terbaru pemilik.

## Diuji di kiriman 18 (jsdom, hanya logika)
192 cek lolos (189 lama + 3 baru/diubah): semua digit bergaya `akhir` saat nomor dibuka, `.nomor-bar` berisi `.nomor-isi` + `.mata-nomor`, CSS `align-items:center`, nomor dikecilkan ke 78% saat kepanjangan lalu kembali normal, default tanpa efek blur, `angkaBlur:true` -> `.roll.fade`, CSS tidak lagi memuat blur gerak. Kelurusan ikon mata di layar belum diuji visual.

## Diuji di kiriman 17 (jsdom, hanya logika)
189 cek lolos (124 lama + 65 baru): fungsi `tukarPosisi` (atas/bawah, tidak mengubah data, dua kali = semula), render kartu tertukar, ikon mata (tampil/sembunyi, global dan per kartu, kartu tanpa penyamaran), barcode unggahan (susunan, fallback ke QR bila tanpa gambar, saklar global/kartu), putar ulang angka (blur menyala saat berputar, ulang tiap interval, interval 0 = mati, blur bisa dimatikan), tab kategori (gulir ke tengah dengan batas ujung, fade tepi, tanpa gulir bila muat), pelacak versi CSS (cocok, tak cocok -> muat ulang menembus cache -> banner, 404), konsistensi versi di file (`VERSI` = `--kr-v` = `?v=` di index/demo), editor (klik nama/rekening/produk/logo/jaringan/chip/nirkontak -> grup dan kolom yang tepat + sorot, saklar melayang, tukar posisi + penolakan seret, barcode, slider interval). Pop-up valid untuk 17 dari 17 kartu pada `config.js` terbaru pemilik. CSS lolos parser.

## Diuji di kiriman 16 (jsdom, hanya logika)
124 cek lolos (78 lama disesuaikan + 46 baru): struktur dan urutan blok baru, sub judul `Label : isi`, Catatan + "Scan untuk salin", semua saklar global dan per kartu (QR, info, sub judul, catatan, Bagikan, Unduh, bayangan kartu/panel, blur, label kategori, angka berputar), tiga gaya animasi (island hanya 1 clip-path di latar, halus tanpa clip-path, mati tanpa animasi), tidak ada animasi `filter`, PNG tidak dibuat saat animasi buka dan baru dibuat sekali sesudahnya (atau saat tombol ditekan lebih awal), editor (grup baru, "Terapkan ke semua kartu", label baru), config lama tanpa kunci baru. Pop-up valid untuk 13 dari 13 kartu pada `config.js` pemilik. CSS lolos parser (tinycss2).

## Diuji di kiriman 15 (jsdom + OpenCV, hanya logika)
- jsdom: 78 cek lolos (46 lama + 32 baru): urutan hirarki pop-up, kolom angka berputar sesuai jumlah digit, gulir ke digit tujuan, keterangan multi-paragraf, QR tergambar, salin nomor (tombol dan ketuk QR), animasi buka (clip-path pil lalu panel penuh), animasi tutup lalu `dlg.close()`, Esc, `prefers-reduced-motion`, `popup.qr=false`, kolom Keterangan dan opsi QR di editor.
- Pop-up terbuka dengan benar untuk 13 dari 13 kartu pada `config.js` pemilik.
- `js/qr.js` didecode ulang dengan OpenCV `QRCodeDetector`: 11 teks uji (versi 1-10, mode angka dan byte, multi-blok) dan 13 nomor asli semuanya terbaca persis sama.

## Diuji di kiriman 13 (jsdom, hanya logika)
46 cek lolos: daftar per kategori, seret urutan dan pindah kategori, mata, kartu tersembunyi tidak tampil untuk pengunjung (termasuk semua tersembunyi dan kartu awal tersembunyi), input hex (tanpa #, #abc, kode salah dibatalkan, kosong=otomatis), warna logo global/per kartu/pop-up, config lama tanpa kunci baru. Skrip uji ada di luar project dan tidak dikirim; tulis ulang bila perlu (jsdom + stub `matchMedia`, `ResizeObserver`, `localStorage`, `dialog`).

## Belum diuji
- **Tampilan nyata 6 template tata letak** di browser sungguhan (hanya dicek secara hitungan geometri; lebar teks dianggap perkiraan). Khusus: template Cermin memakai nomor rekening rata kiri (PNG berbagi belum mendukung nomor rata kanan/tengah); template yang menaruh elemen berdekatan perlu dilihat langsung.
- Impor config dengan berkas sungguhan dari komputer pemilik; gambar yang direferensikan config dimuat dari folder `assets/` proyek (gambar yang hanya ada di draf browser lain tidak ikut).
- **Diagnosis GitHub Pages belum terbukti 100%.** Kesimpulan "CSS lama" berasal dari analisis screenshot (gaya label dan jarak), bukan dari melihat repo pemilik. Pemilik perlu membuka `https://fikrispt.github.io/card/css/kartu-rekening.css` dan memastikan ada `--kr-v:19`. Jika tidak ada, file CSS di repo belum terunggah. Banner peringatan baru akan memberi tahu bila masih tertinggal.
- **Tampilan nyata** (browser sungguhan) untuk: tab kategori yang digulir ke tengah beserta fade tepi, fade tepi angka (opsional, `angkaBlur: true`), perataan tengah ikon mata terhadap angka tebal-besar, nomor tebal-besar yang dikecilkan otomatis saat kepanjangan (`.nomor-isi` memakai persen `font-size`), tata letak tukar posisi (terutama jaringan/Mastercard rata kiri dan nama rata kanan), ikon mata di dalam kartu, kotak barcode. PNG berbagi dengan tukar posisi juga belum dilihat (canvas).
- Barcode: belum ada uji dengan gambar barcode sungguhan dari Fixs.QR (PNG berlatar transparan/SVG).
- **Kelancaran animasi pop-up** (target 60 fps) di perangkat pemilik, dan kerapian layout baru dibanding `Klik_Card.jpg`. Jika masih berat: pemilik bisa mematikan Blur latar atau memilih gaya Halus/Tanpa animasi; langkah berikutnya adalah mengukur dengan Chrome Performance.
- **Tampilan nyata pop-up baru** (kiriman 15) di browser sungguhan: gerak buka/tutup ala Dynamic Island (clip-path + translateY + kabur), kerapian layout dan hirarki, ukuran angka berputar untuk nomor panjang (`clamp` dengan `cqw`), tampilan di HP kecil (panel bisa di-scroll, `max-height: 100dvh - 32px`), tema gelap, mode `bingkai` di preview HP editor.
- Scan QR dengan kamera HP sungguhan, dan menu bagikan (`navigator.share`) di HP.
- **Tampilan nyata di browser** untuk fitur kiriman 13: warna logo solid (filter SVG di Shadow DOM, Chrome/Firefox/Safari), tampilan daftar kartu + garis penanda saat seret, kartu tersembunyi yang redup berlabel "Disembunyikan". jsdom tidak menggambar apa pun.
- Seret & lepas dengan mouse sungguhan (HTML5 drag and drop), dan warna logo solid di PNG share (butuh canvas).
- HP asli: swipe, tombol salin, menu share (Web Share API butuh HTTPS), teks ikut terkirim ke WhatsApp.
- Pemasangan di domain lain, termasuk share dengan logo lintas domain.
- Logo asli di dalam widget dan PNG share, termasuk logo `.webp` (Superbank, Bliss). Ke-13 logo sudah ada di `assets/images/` dan semuanya dirujuk `js/config.js` (dicek di kiriman 14), tapi belum dilihat dalam render kartu atau PNG share.
- Render ulang di browser: Chromium/Playwright tidak tersedia di sesi kiriman 12 dan 13, jadi tampilan terakhir belum diperiksa ulang secara visual. Yang dijalankan: `node --check js/*.js` dan uji jsdom di atas.

## Kondisi data terbaru (kiriman 17, dari `config_1.js` + `assets_1.zip` pemilik)
- 17 kartu, kategori Bank (7), E-Wallet (4), Member (4: Alfagift, Timezone x2, Bliss), Others (2: mtix x2). Semua logo ada di `assets/images/`. `popup` di config sudah berisi kunci kiriman 16.
- Contoh `keterangan` terisi di Superbank ("test"). Belum ada kartu yang memakai `kodeJenis`, `tukarAtas`, atau `tukarBawah` (fitur baru).

## Kondisi data kiriman 14 (riwayat; `config.js` + `assets.zip` pemilik waktu itu)
- `kategori`: Bank, E-Wallet, Member, Others. `loop: true`. Total 13 kartu.
- Bank (7): SeaBank, BRI, BCA, blu by BCA Digital, BTN Syariah (logo Bale Syariah), Jago, Superbank.
- E-Wallet (4): ShopeePay, DANA, GoPay, PosPay. Member (2): Alfagif, Bliss. Others: kosong (tab belum tampil untuk pengunjung karena tidak berisi kartu; itu perilaku yang disengaja).
- Warna logo: `warnaLogo` global `asli`. Jago `solid` (#ffffff), Superbank `asli`, sisanya `ikut`. Tidak ada kartu `sembunyi`.
- Placeholder lama ("Nama pemilik", "Bank baru") sudah tidak ada; kartu itu kini PosPay.
- `assets/images/`: 13 logo (PNG dan WebP) semua dirujuk config, plus `latar.svg` (dipakai CSS preset Klasik) dan `assets/icons/salin.svg`.
- Smoke test jsdom dengan data ini: editor menampilkan grup Bank=7, E-Wallet=4, Member=2, Others=0; preview 13 kartu; tab pengunjung Bank, E-Wallet, Member; hanya Jago yang memakai logo solid; tidak ada galat.

## Pekerjaan tertunda / perlu keputusan pemilik
- Pemilik belum menjawab dua hal dari diskusi kiriman 16: apakah nomor besar di bawah kartu ikut tersembunyi oleh ikon mata (diambil default: **tidak**, mata hanya mengatur nomor di kartu), dan apakah pop-up kiriman 16 sudah lancar di perangkatnya.
- Uji visual di browser sungguhan dan di HP asli (daftar di "Belum diuji").
- Pertanyaan data, **jangan diubah tanpa konfirmasi**: nama pemilik di kartu PosPay tertulis `Fikri Sapura` (kartu lain `Fikri Saputra`; mungkin salah ketik). Nama bank `Alfagif` sedangkan file logonya `Alfagift`.
- Kategori `Others` masih kosong. Belum jelas isinya akan apa.

## Bug dan keputusan teknis baru
- Tidak ada bug baru ditemukan di kiriman 12 (hanya cek sintaks, bukan uji perilaku).
- Kiriman 12: kode tidak diubah, hanya dokumen dikoreksi.
- Kiriman 14: kode tidak diubah, hanya dokumen disinkronkan dengan `config.js` dan `assets/` baru. Tidak ada bug baru ditemukan (smoke test logika saja).
- Kiriman 15, keputusan: animasi buka dari pil di atas layar (atau atas bingkai preview), bukan dari posisi kartu yang diklik, supaya tidak bergantung letak kartu. Permukaan panel dianimasikan dengan `clip-path` (isi tidak terdistorsi) dan bayangan lewat `filter: drop-shadow` di `<dialog>` agar ikut terpotong. Overlay hitam `.isl-pil` memudar menjadi warna tema, mirip pil Dynamic Island. Penutupan lewat `tutup()` (tombol X, Esc via `cancel`, klik latar) memutar animasi terbalik baru memanggil `dlg.close()`. Keterangan: kolom `keterangan` per kartu (satu baris = satu paragraf) dan `popup.qr` global. Tombol Salin besar diganti ikon salin di samping nomor.
- Kiriman 16, keputusan: tombol Salin besar sudah diganti ikon (kiriman 15); di kiriman 16 `pesan` tidak lagi tampil sebagai paragraf catatan melainkan sub judul, dan `keterangan` jadi \"Catatan\". Latar panel dipisah dari isi supaya hanya lapisan polos yang di-clip-path, dan bayangan panel jadi elemen statis (opacity saja yang dianimasikan). Pembuatan PNG ditunda sampai animasi selesai.
- Kiriman 17, keputusan: nama file `kartu-rekening.js` dipertahankan (tidak diganti `card.js`). Tukar posisi dibuat di waktu render (salinan elemen) agar data desain, seret elemen, dan editor lain tidak berubah. Barcode memakai gambar unggahan karena Fixs.QR tidak punya API. Mata hanya mengatur nomor di kartu. Fokus kolom dari klik elemen memakai `data-k` di setiap input editor dan peta `FOKUS` (tipe elemen -> grup + kunci).
- Kiriman 18, keputusan: blur gerak dibuang total (bukan sekadar dimatikan) karena `filter: blur` pada kolom yang bergerak terlihat kacau dan menambah beban; \"blur tipis\" yang dimaksud pemilik adalah fade tepi angka, disediakan sebagai saklar default mati (\"Efek blur tipis di tepi angka\"). Ikon mata disejajarkan dengan flex (pusat kotak baris), bukan `vertical-align`.
- Kiriman 19, keputusan: lingkup default \"Kartu ini saja\" karena keluhan pemilik adalah perubahan yang tak sengaja menimpa semua kartu. Penyesuaian disimpan sebagai selisih per elemen (`k.tata`), bukan salinan desain penuh (`k.desain` tetap ada tetapi tidak dipakai editor), agar perubahan desain bersama (warna, template Gradient/Minimal/Glass) tetap berlaku untuk semua kartu. Template menulis geometri penuh (x, y, w, h, size, align) agar hasilnya sama walau desain bersama sudah berantakan. Impor tanpa eval: JSON.parse saja.
- Kiriman 13, keputusan: warna logo solid memakai filter SVG (`feFlood` + `feComposite in SourceAlpha`) di `<svg>` inline, bukan CSS `mask-image`, karena mask butuh CORS untuk logo lintas domain. Kartu tersembunyi tetap tampil redup di editor (agar bisa diedit); mode "Edit lewat klik" dimatikan = tampilan pengunjung. Hex `#rgb` hanya diperluas saat selesai mengetik (bukan tiap tombol) agar tidak berkedip warna salah.

## Keterbatasan / risiko yang diketahui
- `k.tata` menyimpan penyesuaian per elemen berdasarkan **id elemen** (`produk`, `logo`, `rek`, ...). Menghapus atau membuat ulang elemen bawaan dengan id lain membuat penyesuaian lama tidak berlaku. Template dan default hanya menyentuh elemen bawaan (id dan tipe sama dengan `PRESET.dompet`).
- Impor hanya menerima JSON (hasil Unduh dari editor, dengan atau tanpa `window.KartuRekeningConfig =`). `config.js` yang diedit tangan dengan kunci tanpa tanda kutip atau koma di akhir akan ditolak dengan pesan jelas; ini disengaja agar tidak ada eval berkas.
- **Rilis harus menaikkan dua tempat sekaligus**: `VERSI` di `js/kartu-rekening.js` dan `--kr-v` di `css/kartu-rekening.css` (juga `?v=` di `index.html`/`demo.html`). Uji otomatis memeriksa ketiganya sama. Web profil pemilik yang menyematkan widget sebaiknya juga memakai `?v=` pada tag skrip agar JS tidak tertahan cache.
- Tukar posisi hanya mengubah tampilan; elemen yang ditukar tidak bisa diseret di editor (ditolak dengan pesan). Berlaku untuk pasangan produk<->logo (atas) dan nama<->jaringan (bawah). Pasangan itu dikenali dari `tipe` elemen, bukan `id`.
- Barcode adalah gambar unggahan; tidak ada pembuat barcode di widget. Fixs.QR (situs pemilik) berjalan penuh di browser dan tidak punya API.
- Putar ulang angka memakai `setInterval` selama pop-up terbuka dan tab terlihat; interval efektif minimal 1.5 detik.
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
