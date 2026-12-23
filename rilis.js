#!/usr/bin/env node
/* Menjaga versi aset tetap sama di semua tempat, supaya tidak terjadi "JS baru + CSS lama" di hosting.
   Tempat yang dijaga: VERSI di js/kartu-rekening.js, --kr-v di css/kartu-rekening.css, dan semua ?v=N di index.html, demo.html, README.md.

   Pakai (butuh Node.js):
     node rilis.js          naikkan versi 1 angka di semua tempat
     node rilis.js 25       set versi ke 25
     node rilis.js --cek    hanya periksa semua tempat sama (keluar dengan kode 1 bila beda)
*/
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const baca = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const tulis = (f, s) => fs.writeFileSync(path.join(dir, f), s);

const JS = 'js/kartu-rekening.js', CSS = 'css/kartu-rekening.css';
const RE_JS = /(var VERSI = ')(\d+)(')/;
const RE_CSS = /(:host\{--kr-v:)(\d+)(\})/;
const RE_Q = /(\?v=)(\d+)/g;
const DOK = ['index.html', 'demo.html', 'README.md'].filter((f) => fs.existsSync(path.join(dir, f)));

function kumpulkan() {
  const temu = [];
  const j = RE_JS.exec(baca(JS)); temu.push([JS, j ? j[2] : null]);
  const c = RE_CSS.exec(baca(CSS)); temu.push([CSS, c ? c[2] : null]);
  DOK.forEach((f) => { const s = baca(f); let m; const re = new RegExp(RE_Q.source, 'g'); while ((m = re.exec(s))) temu.push([f, m[2]]); });
  return temu;
}

function periksa() {
  const temu = kumpulkan();
  const kosong = temu.filter((t) => t[1] == null);
  if (kosong.length) { console.error('Tidak ditemukan penanda versi di: ' + kosong.map((t) => t[0]).join(', ')); return { ok: false }; }
  const nilai = [...new Set(temu.map((t) => t[1]))];
  if (nilai.length > 1) {
    console.error('Versi TIDAK sama:');
    temu.forEach((t) => console.error('  ' + t[0] + ' -> ' + t[1]));
    return { ok: false };
  }
  return { ok: true, versi: Number(nilai[0]), jumlah: temu.length };
}

const arg = process.argv[2];
const awal = periksa();

if (arg === '--cek') {
  if (awal.ok) console.log('OK: versi ' + awal.versi + ' sama di ' + awal.jumlah + ' tempat.');
  process.exit(awal.ok ? 0 : 1);
}
if (!awal.ok) { console.error('Perbaiki dulu (jalankan: node rilis.js <angka> untuk menyamakan).'); if (!/^\d+$/.test(arg || '')) process.exit(1); }

const baru = /^\d+$/.test(arg || '') ? Number(arg) : awal.versi + 1;
tulis(JS, baca(JS).replace(RE_JS, '$1' + baru + '$3'));
tulis(CSS, baca(CSS).replace(RE_CSS, '$1' + baru + '$3'));
DOK.forEach((f) => tulis(f, baca(f).replace(RE_Q, '$1' + baru)));

const sesudah = periksa();
if (!sesudah.ok) process.exit(1);
console.log('Versi ' + (awal.ok ? awal.versi : '?') + ' -> ' + baru + ' di ' + sesudah.jumlah + ' tempat.');
console.log('Unggah SEMUA file widget yang berubah (js/ dan css/) ke hosting, lalu muat ulang dengan Ctrl+F5.');
