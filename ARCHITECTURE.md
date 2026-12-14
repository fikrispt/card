# ARCHITECTURE

## Peta file
| File | Isi |
|---|---|
| `index.html` | Halaman tampil; memuat widget |
| `demo.html`, `js/demo.js`, `css/demo.css` | Editor |
| `js/kartu-rekening.js` | Widget: default, render, carousel, kategori, pop-up, share |
| `js/bagikan.js` | `window.KartuBagikan(opsi)` → Blob PNG; dimuat saat pop-up pertama dibuka |
| `js/config.js` | `window.KartuRekeningConfig` (data + desain) |
| `css/kartu-rekening.css` | Style widget (di dalam Shadow DOM) |
| `assets/images/latar.svg`, `assets/icons/salin.svg` | Sisa versi awal; `latar.svg` hanya untuk preset Klasik lama. Jangan hapus tanpa izin |
| `PRS.md` | Ringkasan singkat (nama yang diminta pemilik) |

## Alur
1. `<script data-target="#id">` → `base` dihitung dari URL script → muat `config.js` bila belum ada.
2. `mount(host, config, opt)` → `siapkan()` mengisi default (config lama tetap terbaca) → Shadow DOM → teks, tab, kartu, titik, `<dialog>`.
3. `pos`/`target` adalah indeks di dalam kategori aktif (`grup`); callback memakai indeks global `kartu[]`. Loop hanya bila >2 kartu per kategori.
4. Pop-up dibuka → `bagikan.js` menyiapkan PNG lebih dulu agar `navigator.share` dipanggil langsung saat diketuk; cadangan: unduh PNG + salin teks.
5. Editor: ubah `cfg` → `api.segarkan()` (tanpa pasang ulang) atau `ulang()` (struktur berubah) → draf localStorage → unduh zip berisi `js/config.js` + gambar baru di `assets/images/`.

## API (`window.KartuRekening`)
`mount`, `siapkan`, `kartu`, `GAYA`, `FONT`, `PRESET`, `base`.
`mount` opsi: `start`, `editing`, `bingkai` (dialog di dalam preview HP), `onChange(i)`, `onSelect(i, elemenId)`, `onPindah(i, id, x, y)`. Kembalian: `ke(i)`, `segarkan(cfg)`, `tandai(id)`.
Kartu `sembunyi` hanya ikut tampil bila `editing:true` (diredupkan, berlabel). Untuk pengunjung kartu itu tidak masuk `grup`, titik, maupun tab kategori; `ke(i)` mengabaikannya. Bila kartu `start` tersembunyi, dipakai kartu tampil pertama di kategori yang sama.

## Skema config
- `loop`, `efek`, `tema` (auto|gelap|terang), `kategori[]` (urutan tab), `popup.tema`, `warnaLogo` {`mode` asli|solid, `warna` #rrggbb} (berlaku untuk kartu `logoMode:'ikut'`).
- `kartu[]`: `nama, bank, rekening` (string, jaga nol depan), `pesan, kategori` (mengandung "wallet" → label nomor HP), `gaya` (hijau|navy|toska|biru|oranye|ungu|hitam|kustom|gambar), `c1, c2, latarGambar, redup, warnaTeks, chip, produk, varian, tampilBank` (logo|teks), `logo, logoUkuran, jaringan, watermark, tanpaHiasan, samar, awal, akhir, logoMode` (ikut|asli|solid), `logoWarna` (#rrggbb, dipakai bila solid), `sembunyi` (bool). Urutan kartu di dalam kategori = urutan array `kartu[]`.
- `desain`: `bg, radius, shadow, border, template` (''|minimal|glass), `elemen[]` {`id, tipe, x, y, w` (%), `h, size` (cqw), `color, align, font, weight, hide, lock`}. Posisi elemen berlaku untuk semua kartu.
- `section`: `tipe` (transparan|solid|gradasi|gambar|pola) dan atributnya.
- `teks`: `rata, ikon`, `label|judul|sub|bantu|desk` {`tampil, isi, font, ukuran, warna, spasi, jarak`}.

Kunci yang tidak ada di config diisi default. Kode juga masih menerima `kartu[].desain` dan preset lama (`kaca`, `klasik`) walau tidak ada di editor.

## Warna logo (kiriman 13)
`warnaLogo(k, cfg)` di `js/kartu-rekening.js` menghasilkan '' (asli) atau hex. `gambarLogo()` membuat `<img>` untuk warna asli, atau `<svg>` inline berisi `<filter>` (`feFlood` + `feComposite in=SourceAlpha`) dan `<image>` untuk warna solid; id filter unik (`kr-wN`). Dipakai di kartu (logo, watermark) dan pop-up. Alasan bukan CSS `mask-image`: mask butuh CORS untuk gambar lintas domain, filter tidak. `js/bagikan.js` menerima `o.warnaLogo` dan mewarnai lewat canvas `source-in` (`warnai()`); filter `brightness(0)` template Minimal dilewati bila warna solid.

## Editor (kiriman 13)
- `daftar()` di `js/demo.js`: grup per kategori (`cfg.kategori`, termasuk yang kosong), baris kartu `draggable` dengan penanda atas/bawah. `pindah(k, target, sesudah, kat)` mengubah `k.kategori` dan posisi di array lalu `ulang()` (`cfg` diganti salinan baru oleh `siapkan`, jadi simpan indeks `pilih` lewat referensi objek). Menjatuhkan di judul grup = paling atas, di area grup = paling bawah.
- Ikon mata di tiap baris membalik `k.sembunyi` lalu `ulang()`.
- `kodeWarna()` menggantikan `<input type=color>` polos: kotak pemilih + kolom hex. `hex(v, pendek)` menormalkan (tambah `#`, huruf kecil, `#abc`→`#aabbcc` hanya saat `change`). Opsi `'kosong'` mengizinkan nilai '' (otomatis).

## Dependensi
Google Fonts (widget), JSZip 3.10.1 dari cdnjs (editor). Browser modern: container queries, `<dialog>`, `color-mix`, `roundRect`.
