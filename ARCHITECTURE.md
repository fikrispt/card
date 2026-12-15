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

## Pop-up detail (kiriman 15, diperingan dan ditata ulang di kiriman 16)
`popup(k)` di `js/kartu-rekening.js` mengisi satu `<dialog>` per widget. Struktur: `.isl-sombra` (bayangan panel, opsional) + `.isl` yang berisi `.isl-bg` (latar polos + `.isl-pil` overlay hitam) dan `.isl-isi` (konten, yang di-scroll). Urutan blok di `.isl-isi` (sekaligus urutan animasi masuk): `.isl-bar` (label kategori opsional + X), `.isl-kartu` (kartu dari `kartu(k, cfg)`, jarak bawah 30px), `.isl-nb` (label + `.roll` + `.isl-salin`), `.isl-meta` (kiri: Atas Nama lalu Bank; kanan atas: sub judul), `.isl-bawah` (kiri: "Catatan" + paragraf + "Scan untuk salin" di dasar; kanan: `.qr-kotak`), `.isl-aksi` (Bagikan, Unduh). Garis pemisah `border-top` antar blok. `.toast` di luar `.isl`.
- **Sub judul**: field `pesan` dengan format `Label : isi` (regex `^([^:]{1,24}):\s*(.+)$`); tanpa titik dua tampil sebagai isi tanpa label. **Catatan**: field `keterangan`, satu baris = satu paragraf.
- **Pengaturan**: global di `cfg.popup` (`tema, animasi, bayanganKartu, bayanganPanel, blur, angkaGulir, chip, info, sub, catatan, qr, bagikan, unduh`), per kartu `popupQR, popupInfo, popupSub, popupCatatan, popupBagikan, popupUnduh, popupBayangan`. Aturan: fitur tampil bila global `!== false` **dan** kartu `!== false` (`on(g, kk)` di `popup()`); nilai kosong dianggap menyala, sehingga config lama tetap utuh.
- **Gaya animasi** (`popup.animasi`): `island` (default), `halus` (fade + naik, 260 ms), `mati` (tanpa animasi; juga dipakai otomatis oleh `prefers-reduced-motion`). `angkaGulir` terpisah dari gaya animasi.
- **Island**: panel `translateY` dari pil ke posisi akhir; **hanya lapisan latar `.isl-bg` yang di-clip-path** (`inset(... round 18px)` → `inset(0 round 30px)`, 560 ms, `cubic-bezier(.2,1.1,.3,1)`); `.isl-pil` memudar; blok masuk bertahap (opacity + translateY + scale, delay 150 ms + 70 ms x indeks). Tidak ada animasi `filter`.
- **Aturan performa** (jangan dilanggar saat mengubah): tanpa `filter: drop-shadow` di dialog (bayangan = elemen `.isl-sombra` statis, hanya opacity yang dianimasikan), tanpa `filter: blur` pada animasi, tanpa `mask-image` di kolom angka, kartu di pop-up tanpa `backdrop-filter`, blur latar statis (bukan dianimasikan; yang memudar hanya `background-color` ::backdrop), tiap kolom angka satu node teks 20 baris (`white-space: pre`). PNG berbagi (`KartuBagikan`) dibuat **setelah animasi** (1100 ms lalu idle; 450 ms untuk gaya halus/mati) atau saat tombol ditekan lebih awal; skrip `bagikan.js` dan `qr.js` diprapemuat saat browser senggang dari `mount()`.
- **Angka berputar**: tiap digit = `.dg` (tinggi 1.1em) berisi `.st` (satu node teks 20 baris: 0-9 dua kali); `translateY(-(10+digit)*1.1em)` dengan `transition-delay` 38 ms x indeks. Spasi tiap 4 digit hanya tampilan; yang disalin nomor polos. Ukuran huruf `clamp(17px, (100cqw - 92px)/(--n*.62), 34px)`.
- **Tutup** (`tutup()`): X, Esc (`cancel` ditahan), klik latar; memutar animasi sesuai gaya lalu `dlg.close()`.
- **QR**: `skripQR()` lazy-load `js/qr.js`; isi = nomor polos; SVG satu `<path>`, margin 3 modul, latar putih. Ketuk QR juga menyalin.
- **Aksi**: Bagikan = `navigator.share({files, text})` bila didukung (teks disalin lebih dulu), jika tidak hanya menyalin teks; Unduh = menyimpan PNG. Bila ditekan sebelum PNG siap, gambar dibuat saat itu juga.

## Warna logo (kiriman 13)
`warnaLogo(k, cfg)` di `js/kartu-rekening.js` menghasilkan '' (asli) atau hex. `gambarLogo()` membuat `<img>` untuk warna asli, atau `<svg>` inline berisi `<filter>` (`feFlood` + `feComposite in=SourceAlpha`) dan `<image>` untuk warna solid; id filter unik (`kr-wN`). Dipakai di kartu (logo, watermark) dan pop-up. Alasan bukan CSS `mask-image`: mask butuh CORS untuk gambar lintas domain, filter tidak. `js/bagikan.js` menerima `o.warnaLogo` dan mewarnai lewat canvas `source-in` (`warnai()`); filter `brightness(0)` template Minimal dilewati bila warna solid.

## Editor (kiriman 13)
- `daftar()` di `js/demo.js`: grup per kategori (`cfg.kategori`, termasuk yang kosong), baris kartu `draggable` dengan penanda atas/bawah. `pindah(k, target, sesudah, kat)` mengubah `k.kategori` dan posisi di array lalu `ulang()` (`cfg` diganti salinan baru oleh `siapkan`, jadi simpan indeks `pilih` lewat referensi objek). Menjatuhkan di judul grup = paling atas, di area grup = paling bawah.
- Ikon mata di tiap baris membalik `k.sembunyi` lalu `ulang()`.
- `kodeWarna()` menggantikan `<input type=color>` polos: kotak pemilih + kolom hex. `hex(v, pendek)` menormalkan (tambah `#`, huruf kecil, `#abc`→`#aabbcc` hanya saat `change`). Opsi `'kosong'` mengizinkan nilai '' (otomatis).

## Dependensi
Google Fonts (widget), JSZip 3.10.1 dari cdnjs (editor). Browser modern: container queries, `<dialog>`, `color-mix`, `roundRect`.
