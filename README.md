# Rekening Card

Widget kartu rekening dan e-wallet: tumpukan kartu yang bisa di-scroll, kategori, pop-up detail (nomor berputar, salin, QR, bagikan, unduh), dan editor visual. Vanilla HTML/CSS/JS tanpa backend.

## Pasang
Unggah folder ke hosting HTTPS (mis. GitHub Pages), lalu di web mana pun:

```html
<meta name="viewport" content="width=device-width,initial-scale=1">
<div id="kartu-rekening"></div>
<script src="https://USERNAME.github.io/REPO/js/kartu-rekening.js" data-target="#kartu-rekening"></script>
```

## Atur isi
1. Buka `demo.html`, pilih kartu, ubah pengaturan di panel kiri.
2. Klik **Unduh .zip**, ekstrak ke folder proyek, timpa file lama, unggah ulang. Unggah **JS dan CSS sekaligus**; bila tampil banner kuning "versi CSS beda", file `css/kartu-rekening.css` di hosting belum terbarui. Saat menyematkan di web lain, pakai `<script src=".../js/kartu-rekening.js?v=19" data-target="#id">` (naikkan angkanya tiap rilis).

Ukuran ideal gambar latar kartu: 1810 × 1000 px.

## Tata letak dan impor
- **Tata letak** (grup di editor): pilih "Kartu ini saja" (default) atau "Semua kartu", lalu pilih salah satu dari 6 template posisi, atau "Kembalikan ke posisi default". Menggeser elemen di preview mengikuti pilihan yang sama.
- **Impor config.js** (tombol ⭱ di kiri atas, atau seret file ke panel kiri): memuat lagi `config.js` hasil unduhan editor untuk dilanjutkan. Bisa diurungkan dengan ↶.

## Perhatian
Semua isi situs statis bisa dilihat siapa saja. Jangan memasukkan data identitas, PIN, atau OTP.

Dokumentasi pengembangan: mulai dari [CLAUDE.md](CLAUDE.md).
