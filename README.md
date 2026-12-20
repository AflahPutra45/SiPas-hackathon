# REKAIN LAB

**Sustainable Industry Hack 2026 · Pengolahan kain sisa untuk pesanan B2B**

Sebuah perusahaan memerlukan 20 tas untuk acara internal. Dari stok kain sisa yang tersedia, berapa tas yang benar-benar bisa dijanjikan, berapa harganya, dan berapa gram kain yang masuk ke produk jadi? REKAIN LAB dirancang untuk membantu operator menjawab ketiganya dengan bukti dari setiap tahap produksi.

[**Buka prototipe REKAIN LAB**](https://rekain-lab.ulum-sapi.chatgpt.site)

Aplikasi frontend React, TypeScript dan Vite memakai IndexedDB di browser. Semua pengguna bisa mencoba peran operator dan pembeli. Gunakan data fiktif. Perubahan hanya berlaku di perangkat ini. Pilih **Data demo** untuk memulihkan contoh. Nama SiPas tetap dipakai pada URL GitHub.

## Menjalankan aplikasi

Gunakan Node.js 24 dan npm. Di direktori utama jalankan `npm ci` lalu `npm run dev`. Jalankan `npm test` untuk memeriksa aturan hitung dan stok. Gunakan `npm run build` untuk pemeriksaan TypeScript dan build produksi, lalu `npm run preview` untuk meninjau hasil.

## Coba demo

1. Di Studio pola, ganti Tote bag ke Pouch. Perhatikan jumlah set dan persentase luas terpakai.
2. Jalankan Cek mutu. Setelah disetujui, buka lot di Inventaris untuk mencatat hasil jahit, berat dan biaya. Bahan ditolak masuk pemilahan patchwork.
3. Di Pesanan, buka PO-001. Ajukan 12 unit dari permintaan 20 unit. Konfirmasikan persetujuan simulasi, kemas, lalu isi referensi pengiriman. Cek stok di Katalog B2B.
4. Buka Dampak untuk membedakan berat produk dan residu dari luas pola simulasi.

Satu lot demo mewakili satu area kain dan satu rute produksi. Pemisahan beberapa batch dari satu lot, sinkronisasi antarpengguna, pengukuran kamera dan transaksi eksternal belum tersedia. Lihat [pemeriksaan rilis](docs/release.md).

## Mulai dari sini

| Kebutuhan | Dokumen |
| --- | --- |
| Memahami pengguna, batas MVP dan kriteria penerimaan | [PRD](PRD.md) |
| Memeriksa alur produksi dan perhitungan biaya | [Model bisnis](docs/business-model.md) |
| Merancang modul dan algoritma pencocokan | [Arsitektur](docs/architecture.md) |
| Menyepakati struktur data dan status | [Model data](docs/data-model.md) |
| Memilih pekerjaan berikutnya dan bukti lomba | [Roadmap](docs/roadmap.md) |
| Menyiapkan branch, sinkronisasi dan konflik | [Panduan development](docs/development.md) |
| Menjalankan simulasi dan memeriksa hasil | [Skenario uji](docs/testing.md) |
| Menyiapkan kontribusi | [Kontribusi](CONTRIBUTING.md) · [Pedoman agen](AGENTS.md) · [Template PR](.github/pull_request_template.md) |

## Alur yang akan didemokan

Operator menerima kain, mencatat ukuran area layak potong, lalu mencoba pola. Mitra meninjau hasil yang muat. Potongan yang tidak lolos ditimbang dan diseleksi untuk patchwork. Setelah pemeriksaan akhir, operator menerbitkan stok layak jual di katalog dan menanggapi permintaan perusahaan.

Mulai dengan [contoh pengujian](docs/testing.md). Semua angka pada contoh merupakan simulasi.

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

