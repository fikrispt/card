# ARCHITECTURE

## Peta file
| File | Isi |
|---|---|
| `index.html` | Halaman tampil; memuat widget |
| `demo.html`, `js/demo.js`, `css/demo.css` | Editor |
| `js/kartu-rekening.js` | Widget: default, render, carousel, kategori, pop-up, share |
| `js/bagikan.js` | `window.KartuBagikan(opsi)` → Blob PNG; dimuat saat pop-up pertama dibuka |
| `js/qr.js` | `window.KartuQR(teks)` → `{ukuran, gelap(x,y), path()}`; encoder QR mandiri; dimuat saat pop-up dibuka (`skripQR()`) |
| `js/config.js` | `window.KartuRekeningConfig` (data + desain) |
| `css/kartu-rekening.css` | Style widget (di dalam Shadow DOM) |
| `assets/images/latar.svg`, `assets/icons/salin.svg` | Sisa versi awal; `latar.svg` hanya untuk preset Klasik lama. Jangan hapus tanpa izin |
| `PRS.md` | Ringkasan singkat (nama yang diminta pemilik) |

## Alur
1. `<script data-target="#id">` → `base` dihitung dari URL script → muat `config.js` bila belum ada.
2. `mount(host, config, opt)` → `siapkan()` mengisi default (config lama tetap terbaca) → Shadow DOM → teks, tab, kartu, titik, `<dialog>`.
3. `pos`/`target` adalah indeks di dalam kategori aktif (`grup`); callback memakai indeks global `kartu[]`. Loop hanya bila >2 kartu per kategori.
4. Pop-up dibuka → `bagikan.js` menyiapkan PNG lebih dulu agar `navigator.share` dan Unduh langsung jalan saat diketuk; `qr.js` membuat QR dari nomor. Lihat bagian "Pop-up detail".
5. Editor: ubah `cfg` → `api.segarkan()` (tanpa pasang ulang) atau `ulang()` (struktur berubah) → draf localStorage → unduh zip berisi `js/config.js` + gambar baru di `assets/images/`.

## API (`window.KartuRekening`)
`mount`, `siapkan`, `kartu`, `GAYA`, `FONT`, `PRESET`, `base`.
`mount` opsi: `start`, `editing`, `bingkai` (dialog di dalam preview HP), `onChange(i)`, `onSelect(i, elemenId)`, `onPindah(i, id, x, y)`. Kembalian: `ke(i)`, `segarkan(cfg)`, `tandai(id)`.
Kartu `sembunyi` hanya ikut tampil bila `editing:true` (diredupkan, berlabel). Untuk pengunjung kartu itu tidak masuk `grup`, titik, maupun tab kategori; `ke(i)` mengabaikannya. Bila kartu `start` tersembunyi, dipakai kartu tampil pertama di kategori yang sama.

## Skema config
- `loop`, `efek`, `tema` (auto|gelap|terang), `kategori[]` (urutan tab), `popup.*` (lihat "Pop-up detail"), `warnaLogo` {`mode` asli|solid, `warna` #rrggbb} (berlaku untuk kartu `logoMode:'ikut'`).
- `kartu[]`: `nama, bank, rekening` (string, jaga nol depan), `pesan, kategori` (mengandung "wallet" → label nomor HP), `gaya` (hijau|navy|toska|biru|oranye|ungu|hitam|kustom|gambar), `c1, c2, latarGambar, redup, warnaTeks, chip, produk, varian, tampilBank` (logo|teks), `logo, logoUkuran, jaringan, watermark, tanpaHiasan, samar, awal, akhir, logoMode` (ikut|asli|solid), `logoWarna` (#rrggbb, dipakai bila solid), `sembunyi` (bool). Urutan kartu di dalam kategori = urutan array `kartu[]`. `keterangan` (string, satu baris = satu paragraf, jadi "Catatan" di pop-up), `pesan` (jadi sub judul `Label : isi`), dan tujuh saklar `popupQR, popupInfo, popupSub, popupCatatan, popupBagikan, popupUnduh, popupBayangan`.
- `desain`: `bg, radius, shadow, border, template` (''|minimal|glass), `elemen[]` {`id, tipe, x, y, w` (%), `h, size` (cqw), `color, align, font, weight, hide, lock`}. Posisi elemen berlaku untuk semua kartu.
- `section`: `tipe` (transparan|solid|gradasi|gambar|pola) dan atributnya.
- `teks`: `rata, ikon`, `label|judul|sub|bantu|desk` {`tampil, isi, font, ukuran, warna, spasi, jarak`}.

Kunci yang tidak ada di config diisi default. Kode juga masih menerima `kartu[].desain` dan preset lama (`kaca`, `klasik`) walau tidak ada di editor.

## Versi aset dan deteksi CSS lama (kiriman 17)
JS dan CSS dimuat sebagai file terpisah (CSS lewat `<link>` di dalam shadow root), sehingga bisa tidak sinkron (cache `max-age` GitHub Pages, atau salah satu belum diunggah). `VERSI` (JS) harus sama dengan `:host{--kr-v:N}` (CSS). Link CSS memakai `?v=VERSI`. Saat CSS selesai dimuat, `css.onload` membaca `--kr-v` lewat `getComputedStyle(host)`: bila beda, CSS dimuat ulang sekali dengan `&t=timestamp` (menembus cache); bila masih beda, banner `role=alert` (gaya inline, karena CSS-nya sendiri bermasalah) dan `console.error` menyebut file yang harus diunggah ulang. `css.onerror` menangani 404. `base` dihitung dari `script.src` sehingga `?v=` pada tag skrip aman. **Setiap rilis: naikkan `VERSI`, `--kr-v`, dan `?v=` di `index.html`/`demo.html`.**

## Tab kategori (kiriman 17)
`.kategori` adalah scroller horizontal (`overflow-x:auto`) dengan penunjuk `.geser` di dalamnya (ikut menggulir). `tengahkan(halus)` menggulir tab aktif ke tengah (dibatasi `0..scrollWidth-clientWidth`, `scrollTo` smooth kecuali `prefers-reduced-motion`), dipanggil dari `ganti()` dan sekali saat CSS selesai dimuat. Tidak dipanggil dari `sorot()` agar tidak melawan geseran manual. `petunjukTepi()` mengisi `--fk`/`--fn` (28px bila masih ada tab tersembunyi di sisi itu) yang dipakai `mask-image` pada `.kategori` sebagai fade tepi.

## Interaksi pop-up tambahan (kiriman 20)
- **Posisi digit (diperbaiki 2x)**: kiriman 20 memindahkan posisi dari `em` ke persen tinggi strip, tetapi video iPhone pemilik (kiriman 21) menunjukkan sisa selisih: saat berhenti, bagian atas semua digit sejajar tetapi dasar digit makin ke kanan makin naik ±3px dan ada serpihan angka sebelah di dasar jendela (pembulatan tinggi baris Safari iOS). Karena itu kini **kondisi berhenti tidak memakai strip/transform sama sekali** (lihat "Angka berputar"). `.isl` tetap memakai `text-size-adjust:100%`.
- **Tombol Back** (`popup.tombolBack`): `popup()` memanggil `history.pushState({krPopup:1})` (kecuali `opt.bingkai`); `onPop` (listener `popstate` per widget, dilepas di `host._kr`) memanggil `tutupAktif()`. Penutupan lewat X/Esc/latar/geser memanggil `history.back()` di `selesai()` setelah menyetel `window.__krTahan = Date.now()+500` agar popstate itu diabaikan semua widget.
- **Geser tutup** (`popup.geserTutup`): pointer events pada `.isl-bar.seret` (`touch-action:none`, pegangan `::before`). `seretDy` mengikuti jari (ke atas dibagi 6). Lepas: `dy>110` atau (`dy>40` dan kecepatan >0.6 px/ms) memanggil `tutup()` yang memulai animasi keluar dari `translateY(seretDy)`; selain itu kembali ke 0 dengan animasi 220 ms. Transform inline dibersihkan sebelum `bentuk()` mengukur.
- **Mode scan**: ketuk `.qr-kotak` atau `.barcode-kotak` -> `bukaScan(salinan)` menambah `.scan` (fixed, latar putih) langsung ke `<dialog>` (bukan ke `.isl` karena `container-type` membuat containing block untuk elemen fixed). `navigator.wakeLock.request('screen')` bila ada; `ditutup` mencegah kunci bocor bila scan ditutup sebelum izin selesai; dilepas di `tutupScan()`, yang juga dipanggil `selesai()`, `tutup()`, dan `dlg.oncancel` (Esc menutup scan dulu).
- **Salin lengkap** (`popup.salinLengkap`): `"<bank> <nomor> a.n. <nama>"`.

## Cek config dan rilis (kiriman 20)
`periksa()` di `js/demo.js` (galat: tidak ada kartu, semua disembunyikan, nomor kosong, CSS beda versi dengan JS via `--kr-v`; saran: nomor berhuruf, bank kosong, nama >28 huruf, nomor kembar dalam kategori, barcode tanpa gambar, `tata` untuk elemen yang tidak ada, kontras teks <2.2:1, kategori kosong). Ditampilkan di grup "Cek config" dan dipakai `#unduh`: bila ada galat, `window.confirm` meminta persetujuan. `rilis.js` (Node, akar proyek) menaikkan/menyamakan/memeriksa `VERSI`, `--kr-v`, dan semua `?v=` di `index.html`, `demo.html`, `README.md`.

## Gambar produk, ornamen, warna per teks (kiriman 24)
`kartu[]`: `produkGambar`, `produkSkala` (persen, default 100); `ornamen[]` {`id, src, x, y, w` (persen), `opacity, putar, depan`}; `warnaTeks` (utama) dan `warna` {`produk, rekening, nama`} (hanya yang dipisah; dihapus bila kosong). Prioritas warna: `k.warna[tipe]` > warna elemen (`e.color`) > `warnaTeks` > default. Ornamen dirender sebagai `.el.el-ornamen` dengan `data-id="orn:<id>"` (z-index 0 atau 50) sehingga memakai mekanisme seret/klik elemen; `onSelect`/`onPindah` di `demo.js` menangani awalan `orn:`. `bagikan.js` menggambar `ornamen(false)` sebelum elemen dan `ornamen(true)` sesudahnya. Pintasan keyboard undo/redo dan tombol Duplikat/Hapus ada di `demo.js` / `#melayang`.

## Tata letak per kartu (kiriman 19)
Posisi elemen berasal dari tiga lapis: (1) desain bersama `cfg.desain.elemen` (atau `k.desain` bila ada), (2) penyesuaian kartu `k.tata[idElemen] = { x, y, w, h, size, align, hide, lock, color, ... }` (hanya kunci yang diubah), (3) `tukarPosisi` (Tukar atas/bawah). `elemenKartu(k, cfg)` di `js/kartu-rekening.js` menggabungkan ketiganya dan dipakai oleh `kartu()` (carousel dan pop-up) serta `js/bagikan.js` (PNG). `segarkan()` menghapus kunci kartu yang sudah tidak ada di config baru (mis. `tata` yang dibuang). Di editor (`js/demo.js`): `lingkup` ('kartu' | 'semua'), `elemenT()` adalah objek perantara (getter/setter) untuk kolom Posisi & ukuran dan seret: mode kartu menulis ke `k.tata`, mode semua menulis ke desain bersama dan menghapus kunci yang sama dari semua `k.tata`. `LAYOUT` (6 template berisi geometri per `tipe` elemen) + `geoTemplate()` (geometri pabrik `PRESET.dompet` ditimpa template, hanya untuk elemen bawaan) + `terapkanTata()` + `mini()` (pratinjau blok). "Default" = template Klasik (`{}`).

## Impor config (kiriman 19)
`bacaConfig(teks)` (BOM dibuang, ambil dari `{` pertama sampai `}` terakhir, tolak `__proto__`, `JSON.parse`, wajib ada `kartu[]`) dan `imporFile(file)` (FileReader) di `js/demo.js`. Setelah impor: `cfg = K.siapkan(o)`, pilihan direset, `ulang()` (masuk riwayat sehingga bisa diurungkan), draf localStorage ikut terbarui. Pemicu: tombol `#impor` + `<input type=file id=berkas hidden>` atau seret file ke `<aside>`.

## Tukar posisi (kiriman 17)
`tukarPosisi(list, k)` (diekspor di `window.KartuRekening`, dipakai `kartu()` dan `bagikan.js`) mengembalikan salinan elemen: dengan `k.tukarAtas` pasangan `produk`<->`logo`, dengan `k.tukarBawah` pasangan `nama`<->`jaringan` saling bertukar sisi (elemen kiri jadi rata kanan di tepi kanan pasangannya, dan sebaliknya). Salinan diberi `_tukar:true`; jaringan memakai `justify-content`/`object-position` sesuai `align`. Data desain tidak diubah. Editor menolak menyeret elemen yang posisinya sedang ditukar. `bagikan.js` menghormati `align` (logo kiri/kanan, teks `produk` dan `nama` rata kanan, lingkaran/gambar jaringan rata kiri/kanan).

## Pop-up detail (kiriman 15, diperingan dan ditata ulang di kiriman 16)
`popup(k)` di `js/kartu-rekening.js` mengisi satu `<dialog>` per widget. Struktur: `.isl-sombra` (bayangan panel, opsional) + `.isl` yang berisi `.isl-bg` (latar polos + `.isl-pil` overlay hitam) dan `.isl-isi` (konten, yang di-scroll). Urutan blok di `.isl-isi` (sekaligus urutan animasi masuk): `.isl-bar` (label kategori opsional + X), `.isl-kartu` (kartu dari `kartu(k, cfg)`, jarak bawah 30px), `.isl-nb` (label + `.roll` + `.isl-salin`), `.isl-meta` (kiri: Atas Nama lalu Bank; kanan atas: sub judul), `.isl-bawah` (kiri: "Catatan" + paragraf + "Scan untuk salin" di dasar; kanan: `.qr-kotak`), `.isl-aksi` (Bagikan, Unduh). Garis pemisah `border-top` antar blok. `.toast` di luar `.isl`.
- **Sub judul**: field `pesan` dengan format `Label : isi` (regex `^([^:]{1,24}):\s*(.+)$`); tanpa titik dua tampil sebagai isi tanpa label. **Catatan**: field `keterangan`, satu baris = satu paragraf.
- **Pengaturan**: global di `cfg.popup` (`tema, animasi, bayanganKartu, bayanganPanel, blur, angkaGulir, chip, info, sub, catatan, qr, bagikan, unduh`), per kartu `popupQR, popupInfo, popupSub, popupCatatan, popupBagikan, popupUnduh, popupBayangan`. Aturan: fitur tampil bila global `!== false` **dan** kartu `!== false` (`on(g, kk)` di `popup()`); nilai kosong dianggap menyala, sehingga config lama tetap utuh.
- **Gaya animasi** (`popup.animasi`): `island` (default), `halus` (fade + naik, 260 ms), `mati` (tanpa animasi; juga dipakai otomatis oleh `prefers-reduced-motion`). `angkaGulir` terpisah dari gaya animasi.
- **Island**: panel `translateY` dari pil ke posisi akhir; **hanya lapisan latar `.isl-bg` yang di-clip-path** (`inset(... round 18px)` → `inset(0 round 30px)`, 560 ms, `cubic-bezier(.2,1.1,.3,1)`); `.isl-pil` memudar; blok masuk bertahap (opacity + translateY + scale, delay 150 ms + 70 ms x indeks). Tidak ada animasi `filter`.
- **Aturan performa** (jangan dilanggar saat mengubah): tanpa `filter: drop-shadow` di dialog (bayangan = elemen `.isl-sombra` statis, hanya opacity yang dianimasikan), tanpa `filter: blur` pada animasi, tanpa `mask-image` di kolom angka, kartu di pop-up tanpa `backdrop-filter`, blur latar statis (bukan dianimasikan; yang memudar hanya `background-color` ::backdrop), tiap kolom angka satu node teks 20 baris (`white-space: pre`). PNG berbagi (`KartuBagikan`) dibuat **setelah animasi** (1100 ms lalu idle; 450 ms untuk gaya halus/mati) atau saat tombol ditekan lebih awal; skrip `bagikan.js` dan `qr.js` diprapemuat saat browser senggang dari `mount()`.
- **Mata di kartu (kiriman 17)**: bila `k.samar` dan `popup.mata !== false`, tombol `.mata-nomor` disisipkan sebagai anak terakhir `.el-rekening` pada kartu di pop-up dalam baris flex `.nomor-bar` (`align-items:center`, `gap:.55em`) berisi `.nomor-isi` (teks nomor) dan `.mata-nomor` (kotak 1.25em), sehingga ikon rata tengah dengan baris angka. Klik mengganti isi `.nomor-isi` menjadi nomor lengkap berkelompok dengan **semua grup bergaya `.akhir`** (tebal, 1.18em) lalu kembali ke simpul tersamar semula. Bila `.nomor-isi` lebih lebar dari ruangnya, `font-size` diset dalam persen agar muat (`pasKan()`). Selalu tersamar saat pop-up dibuka.
- **Putar ulang (kiriman 17)**: `popup.angkaInterval` (detik, default 3, 0 = mati, efektif minimal 1.5) memicu `putarSingkat()`: transisi dimatikan, kolom dikembalikan ke digit yang sama, reflow, lalu satu putaran penuh dengan `transition-delay` 28 ms x indeks. Tidak ada blur gerak (dibuang di kiriman 18). `popup.angkaBlur` (default **false**) menambah kelas `.fade` pada `.roll`; efek fade tepi (`.dg::before`, gradasi statis warna latar, bukan `mask-image`) hanya tampak selama `.gerak`. Interval dibersihkan di `selesai()` dan berhenti sendiri bila pop-up bukan yang aktif atau tab tersembunyi. 
- **Kode scan (kiriman 17)**: `k.kodeJenis` = `qr` (default, otomatis dari nomor) atau `barcode` (`k.barcodeGambar`, gambar unggahan di `.barcode-kotak`, selebar baris dengan keterangan "Scan barcode"). Barcode tanpa gambar kembali ke QR. Saklar `popup.qr` dan `popupQR` tetap menjadi on/off untuk keduanya.
- **Angka berputar (kiriman 22)**: tiap digit = `.dg` (tinggi 1.1em, overflow tersembunyi) berisi `.st` (`position:relative`). Saat berhenti `.st` hanya berisi satu angka biasa. Saat berputar (`putar()`), angka **tujuan tetap di posisi aslinya** dan angka-angka sebelumnya ditumpuk di atasnya dalam `.atas` (`position:absolute; bottom:100%`; pembukaan 10+digit baris, putar ulang 10 baris); strip mulai di `translateY(N*100%)` lalu meluncur ke `translateY(0%)` (1 s, `cubic-bezier(.33,1,.68,1)`, `transition-delay` 38/28 ms x indeks). Karena posisi akhir = posisi asli, `diam()` yang membuang `.atas` tidak mengubah apa pun yang terlihat. `will-change:transform` permanen agar tidak ada pergantian layer di akhir. `putarSingkat()` dilewati selama masih `bergerak`. Fade tepi opsional hanya saat `.gerak`. **Kerja berat (PNG) dijadwalkan setelah putaran pertama selesai** (`jadwalkanBerkas()` dipanggil dari `diam()`; tanpa putaran: setelah animasi buka) agar tidak membuat angka patah di akhir. Spasi grup 4 digit hanya tampilan; yang disalin nomor polos. Ukuran huruf `clamp(17px, (100cqw - 92px)/(--n*.62), 34px)`.
- **Tutup** (`tutup()`): X, Esc (`cancel` ditahan), klik latar; memutar animasi sesuai gaya lalu `dlg.close()`.
- **QR**: `skripQR()` lazy-load `js/qr.js`; isi = nomor polos; SVG satu `<path>`, margin 3 modul, latar putih. Ketuk QR juga menyalin.
- **Aksi**: Bagikan = `navigator.share({files, text})` bila didukung (teks disalin lebih dulu), jika tidak hanya menyalin teks; Unduh = menyimpan PNG. Bila ditekan sebelum PNG siap, gambar dibuat saat itu juga.

## Warna logo (kiriman 13)
`warnaLogo(k, cfg)` di `js/kartu-rekening.js` menghasilkan '' (asli) atau hex. `gambarLogo()` membuat `<img>` untuk warna asli, atau `<svg>` inline berisi `<filter>` (`feFlood` + `feComposite in=SourceAlpha`) dan `<image>` untuk warna solid; id filter unik (`kr-wN`). Dipakai di kartu (logo, watermark) dan pop-up. Alasan bukan CSS `mask-image`: mask butuh CORS untuk gambar lintas domain, filter tidak. `js/bagikan.js` menerima `o.warnaLogo` dan mewarnai lewat canvas `source-in` (`warnai()`); filter `brightness(0)` template Minimal dilewati bila warna solid.

## Editor: klik elemen ke kolom (kiriman 17)
Setiap input editor diberi `data-k=<kunci>`. Peta `FOKUS` (tipe elemen -> [grup, kunci]) di `js/demo.js`: nama, rekening, produk -> Data rekening; logo, jaringan, chip, watermark, nirkontak(`tanpaHiasan`) -> Tampilan kartu ini; selain itu -> Posisi & ukuran. `onSelect` membuka hanya grup itu, `panel()`, lalu `fokusKe(kunci)` (scroll ke tengah, fokus, kelas `.sorot` 1.8 detik). Saklar "Edit lewat klik" ada di `#melayang` (`position:sticky; top:12px; height:0`) di dalam `<main>`, jadi selalu terlihat di atas preview.

## Editor (kiriman 13)
- `daftar()` di `js/demo.js`: grup per kategori (`cfg.kategori`, termasuk yang kosong), baris kartu `draggable` dengan penanda atas/bawah. `pindah(k, target, sesudah, kat)` mengubah `k.kategori` dan posisi di array lalu `ulang()` (`cfg` diganti salinan baru oleh `siapkan`, jadi simpan indeks `pilih` lewat referensi objek). Menjatuhkan di judul grup = paling atas, di area grup = paling bawah.
- Ikon mata di tiap baris membalik `k.sembunyi` lalu `ulang()`.
- `kodeWarna()` menggantikan `<input type=color>` polos: kotak pemilih + kolom hex. `hex(v, pendek)` menormalkan (tambah `#`, huruf kecil, `#abc`→`#aabbcc` hanya saat `change`). Opsi `'kosong'` mengizinkan nilai '' (otomatis).

## Dependensi
Google Fonts (widget), JSZip 3.10.1 dari cdnjs (editor). Browser modern: container queries, `<dialog>`, `color-mix`, `roundRect`.
