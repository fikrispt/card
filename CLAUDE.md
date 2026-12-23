# CLAUDE.md: pintu masuk untuk AI

## Urutan baca (hemat token)
1. File ini.
2. `STATE.md`: kondisi terakhir dan tugas berikutnya.
3. Sesuai kebutuhan saja: `PRD.md` (apa dan kenapa), `ARCHITECTURE.md` (cara kerja), `CHANGELOG.md` (riwayat). Jangan baca seluruh source bila peta di ARCHITECTURE sudah cukup.

## Tentang pemilik (Fikri Saputra)
- Berbahasa Indonesia, gaya santai ("gw/lu", "bro"). Jawab dalam bahasa yang ia pakai, singkat.
- Menilai dari tampilan. Minta peran senior UI Web Designer: modern, minimalis, rapi, tidak kaku. Cek hasil secara visual (screenshot desktop dan HP) sebelum mengirim.
- Sering mengirim screenshot/video sebagai referensi. Ikuti referensi; jangan menambah bagian yang tidak diminta (kartu profil dan banner pernah ditolak).

## Aturan pengembangan
- Vanilla HTML/CSS/JS. Tanpa API key, layanan berbayar, atau backend. Library hanya open-source dari CDN.
- Kembangkan yang ada; jangan tulis ulang tanpa perlu. Fitur lama tidak boleh hilang tanpa diberitahukan.
- Struktur: tiap jenis file punya folder (`css/`, `js/`, `json/`, `html/`, `assets/<kategori>/`). Buat `json/` atau `html/` hanya bila ada isinya.
- `js/config.js` berisi data asli pemilik. **Jangan menimpanya** kecuali diminta. Sebelum mengubahnya, minta versi terbaru milik pemilik.
- Perubahan tampilan kartu di `js/kartu-rekening.js` harus disamakan di `js/bagikan.js` (PNG digambar terpisah).
- Animasi pop-up (`popup()`) wajib menghormati `prefers-reduced-motion`, dan penutupan selalu lewat `tutup()` (animasi keluar), bukan `dlg.close()` langsung.
- Performa pop-up: hanya animasikan `transform` dan `opacity`. Jangan menambah `filter` (blur/drop-shadow), `mask-image`, atau `backdrop-filter` yang dianimasikan, dan jangan menjalankan pekerjaan berat (canvas/PNG) saat animasi buka. Daftar lengkap di `ARCHITECTURE.md`.
- Jangan menggambar ulang logo merek; pemilik mengunggah file logonya.
- Posisi elemen kartu punya tiga lapis (desain bersama, `k.tata`, tukar posisi) dan HARUS dibaca lewat `elemenKartu(k, cfg)` di mana pun kartu digambar (carousel, pop-up, PNG). Jangan membaca `cfg.desain.elemen` langsung untuk menggambar. Editor menulis posisi lewat `elemenT()` sesuai lingkup (kartu ini / semua).
- Setiap pengaturan warna di editor memakai kolom kode hex (`#rrggbb`) plus pemilih (`kodeWarna()` di `js/demo.js`). Jangan menambah `<input type=color>` polos (permintaan pemilik).
- Data identitas (KTP, BPJS, PIN, OTP) tidak boleh dimasukkan ke proyek (situs statis bersifat publik).

## Aturan pengiriman
- Kirim **hanya file yang berubah**, dalam `Card.zip` (isi di dalam folder `Card/`, sesuai nama folder proyek pemilik), dengan struktur folder dipertahankan. Zip penuh hanya bila diminta.
- Setiap rilis yang mengubah JS atau CSS widget: jalankan `node rilis.js` (naikkan versi di semua tempat) dan `node rilis.js --cek` sebelum mengirim.
- Nama file `js/kartu-rekening.js` dan `css/kartu-rekening.css` tetap (keputusan pemilik). Setiap rilis yang menyentuh JS atau CSS widget: naikkan `VERSI` di JS, `--kr-v` di CSS, dan `?v=` di `index.html`/`demo.html` bersamaan. Beri tahu pemilik untuk mengunggah **semua** file widget yang berubah (JS dan CSS) ke hosting.
- Setiap ada perubahan: perbarui `STATE.md`, `CHANGELOG.md`, dan `PRS.md`, plus dokumen lain yang terdampak; sertakan dalam zip. Lakukan sebelum batas token tercapai.
- Jujur soal yang belum diuji.

## Cek minimum sebelum kirim
`node --check js/*.js`, lalu uji `index.html` dan `demo.html` di browser headless (Playwright bila tersedia), lebar ±390px dan desktop, lewat server lokal (`python3 -m http.server`).
