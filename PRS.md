# PRS: Rekening Card

## Aturan pengiriman file (wajib untuk asisten berikutnya)
- Kirim **hanya file terbaru/yang diubah**, dalam satu zip bernama **`Rekening Card.zip`**.
- Isi zip mempertahankan struktur folder (mis. `js/demo.js`) agar tinggal ditimpa.
- File yang tidak berubah tidak disertakan. Jangan timpa `js/config.js` (data rekening milik pemilik) kecuali diminta.
- PRS.md wajib diupdate dan dikirim sebelum token mencapai limit.

## Struktur
`index.html`, `demo.html`, `README.md`, `PRS.md`, `css/`, `js/`, `assets/{icons,images}/`.
`html/` dan `json/` dibuat hanya bila ada isinya.

## Arsitektur
- `js/kartu-rekening.js`: widget (Shadow DOM; API `mount`, `siapkan`, `kartu`, `PRESET`).
- `js/config.js`, terpisah per bagian: `kartu[]` (data akun; opsional `desain`/`popup` per akun), `desain` (kartu), `section`, `popup`, `tema`, `loop`.
- Config lama tetap terbaca; kunci yang belum ada diisi default oleh `siapkan()`.
- `js/demo.js`, `css/demo.css`, `demo.html`: editor. JSZip 3.10.1 dan Google Fonts dari CDN.
- Tema auto membaca warna latar/teks website, tanpa bergantung framework.

## Desain
Default "Dompet": desain kartu mengikuti referensi (produk kiri atas, logo bank kanan atas, chip, nirkontak, nomor tersamar, nama, logo jaringan kanan bawah). Tampilan tetap tumpukan dengan scroll halus. Pemilik tidak mau kartu profil, judul/banner, atau layout daftar.
Kunci: `kartu[].produk|varian|gaya|chip|logo|jaringan`, `desain.masker`. Logo bank dan jaringan diunggah pemilik.

## Keputusan terbaru (menggantikan yang lama)
- Kartu selalu di tengah (vertikal dan horizontal) di `index.html`.
- Pop-up modern minimalis, hanya putih/hitam; `popup.tema`: auto|terang|gelap. Mode ikut/global/custom dihapus.
- `demo.html`: kiri pengaturan (daftar kartu, toggle "Edit lewat klik", grup lipat), kanan preview. Pilihan kartu sinkron dengan scroll dan klik.
- Template, pengaturan shadow/border, teks tambahan, dan desain khusus per kartu tidak lagi ada di editor.

## Fitur per kartu
`tampilBank` (logo|teks, diikuti pop-up), `logoUkuran` (%), `watermark`, `samar`, `awal`, `akhir` (angka terlihat). Widget mengikuti lebar wadahnya (container units).
demo.html: pengaturan di KIRI, preview Desktop/Mobile di kanan.

## Teks section dan gambar kartu
`cfg.teks`: rata, ikon, label|judul|sub|bantu|desk {tampil, isi, font, ukuran, warna ('' = ikut tema), spasi, jarak}.
Kartu gambar: `gaya:"gambar"`, `latarGambar`, `redup`; `warnaTeks`, `tanpaHiasan`.

## Layout section
Judul, tumpukan kartu (tepi memudar, tidak terpotong), indikator titik, teks bantu berbentuk pill. Jarak vertikal 48/28/20px; `jarak` menambah di atasnya.

## UI lanjutan
`desain.template`: ''(Gradient)|minimal|glass. `efek`: miring & kilau (mouse). Pop-up SELALU di tengah, desktop maupun HP (keputusan pemilik: jangan bottom sheet, jari sulit menjangkau). Toast + status "Tersalin".

## Kategori
`cfg.kategori` (urutan tab) dan `kartu[].kategori`. Tab segmented di atas tumpukan, hanya kategori berisi kartu. Kategori mengandung "wallet" memakai label "nomor HP".
`js/config.js` kini berisi data asli pemilik (disimpan sebagai string agar nol di depan tidak hilang). Jangan ditimpa dengan data contoh.

## Progres terakhir (12 Des 2026)
Diuji di Chromium headless: posisi tengah, pop-up, sinkron pilihan kartu, seret elemen, undo, edit langsung, unduh zip.
Belum diuji: HP asli, upload gambar, tombol salin, embed di web lain.
