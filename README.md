# REKAIN LAB

Studio pengolahan sisa kain untuk tim produksi dan pembeli B2B. Tim mengukur kain, memeriksa pola dan mencatat hasil produksi. Pembeli dapat memesan produk yang diterbitkan pengelola.

[Buka Measure](https://rekain-lab.ulum-sapi.chatgpt.site/measure) · [Buka Market](https://rekain-lab.ulum-sapi.chatgpt.site/market) · [PRD](PRD.md) · [Panduan tim](docs/development.md)

## Demo dua perangkat

1. Buka Measure. Daftarkan lot dengan data fiktif. Gunakan ukuran manual atau cetak penanda QR dan izinkan kamera. Periksa kontur, tandai cacat, pilih pola dan simpan sesi.
2. Buka Lot kain. Periksa usulan pola dan tuliskan alasan keputusan. Catat hasil produksi dan jumlah yang lulus pemeriksaan.
3. Di Produk, lengkapi SKU, foto produk aktual, jumlah, harga dan rincian mutu. Gunakan draf bila produk belum siap. Tiga produk ilustrasi tersedia untuk simulasi tanpa foto.
4. Di Pengaturan, bagikan **URL katalog** ke perangkat pembeli. Tautan langsung Market pada browser baru membuka ruang demo sendiri. Simpan tautan undangan operator dan pemeriksa untuk tim internal.
5. Ajukan pesanan simulasi. Buka Pesanan di Measure dan klik Perbarui. Periksa jumlah dan ubah status. Pembeli bisa mengikuti perubahan di Pesanan saya.

Gunakan data fiktif. Demo tidak memproses uang. Data versi lama tetap terpisah di [studio lama](https://rekain-lab.ulum-sapi.chatgpt.site/legacy).

## Pengembangan lokal

Pakai Node.js 24. Jalankan dari akar repositori.

```sh
npm ci
npm test
npm run build
npm run dev
```

Buka /measure dan /market di alamat Vite. Server lokal menggunakan SQLite dan penyimpanan foto di memori yang kosong kembali setiap kali server berhenti. Build menghasilkan Worker di dist/server, dengan aset tertanam. Gunakan npm run dev untuk pengujian lokal. Untuk hosting sediakan binding D1 DB dan R2 BUCKET serta terapkan migrasi drizzle. Sesuaikan ID proyek hosting untuk instalasi terpisah.

## Mulai di Codex

Contoh untuk Aflah. Anggota lain memakai branch masing-masing setelah tersedia di GitHub.

```bash
git clone --branch dev-aflah https://github.com/AflahPutra45/SiPas-hackathon.git
cd SiPas-hackathon
```

Buka folder proyek di Codex dan mulai sesi baru. Ketik `$` untuk memilih skill dari [`.agents/skills/`](.agents/skills/). Untuk salinan yang sudah ada, ikuti [panduan sinkronisasi](docs/development.md).

| Skill | Contoh prompt |
| --- | --- |
| [`$diagram-design`](.agents/skills/diagram-design/SKILL.md) | `$diagram-design Buat flowchart HTML dari alur keputusan pada README.` |
| [`$floorplan`](.agents/skills/floorplan/SKILL.md) | `$floorplan Buat blueprint aplikasi berdasarkan README. Tandai modul yang masih direncanakan.` |
| [`$graphify`](.agents/skills/graphify/SKILL.md) | `$graphify Petakan relasi konsep dalam README.md. Abaikan .agents dan .venv.` |
| [`$security-audit-kill`](.agents/skills/security-audit-kill/SKILL.md) | `$security-audit-kill Periksa berkas yang akan di-commit dan aturan .gitignore.` |
| [`$antislop`](.agents/skills/antislop/SKILL.md) | `$antislop Tinjau layar pencocokan pola kain. Tandai tombol yang belum berfungsi dan teks yang membingungkan operator.` |

Untuk pemeriksaan khusus, pilih `$antislop-ui`, `$antislop-copywriting`, `$antislop-human`, `$antislop-layoutmobile`, `$antislop-code`, atau `$antislop-pixel`. Lihat [dependensi Python dan browser](.agents/skills/antislop-pixel/requirements.txt) sebelum menjalankan skrip pengukuran visual.

Floorplan membutuhkan Node.js 18+. Gunakan Python 3.11.5–3.14 untuk skrip diagram dan Graphify. Graphify memakai Bash (Git Bash di Windows) dan memasang `graphifyy==0.9.130` di `.venv` saat pertama dipanggil. Siapkan akses internet untuk instalasi. Untuk ekspor diagram, ikuti [panduan format keluaran](.agents/skills/diagram-design/references/export.md).

## Sumber dan lisensi

- [Diagram Design](https://github.com/cathrynlavery/diagram-design/tree/649625125295c9befca4151a6c06838d2f735fd4) dan [Floorplan](https://github.com/haydenschmitty/floorplan/tree/94f81b463b7617e06d873ac71323ce71644c8399) menggunakan lisensi MIT. Lisensi aset tambahan tersedia di direktori masing-masing.
- [Graphify](https://github.com/Graphify-Labs/graphify/tree/27692ddcecec0e183315329e8f418a7c1ff62244) menggunakan Apache-2.0. Versi Codex di sini menyesuaikan instalasi Python agar dependensinya terpisah dari sistem.
- `security-audit-kill` adalah checklist lokal untuk konfigurasi dan isi commit. Alamat `cloudflare/security-audit-kill` mengembalikan 404 saat penyiapan. Skill lokal ini tidak berasal dari Cloudflare dan tidak menjalankan audit aktif.
- [Anti-slop v4.1.1](https://github.com/miqdadbadjuber/anti-slop/tree/823aa67efe896817bc6699769dd778f0dea04059) menggunakan [lisensi MIT](.agents/skills/antislop/LICENSE). Lisensi referensi tambahan tersedia di folder antislop-ui dan antislop-human.

