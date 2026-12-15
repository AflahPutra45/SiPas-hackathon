# SiPas-hackathon

**SisaPas** · Sustainable Industry Hack 2026

Bisakah sisa panel plastik daur ulang memenuhi pesanan berikutnya? SisaPas dirancang untuk membantu operator membandingkan jumlah komponen yang muat dan biaya pemotongan sebelum memakai panel baru.

**Status proyek** — Branch `dev-aflah` berisi panduan dan skill Codex. Implementasi aplikasi belum disertakan.

## Alur yang akan diuji

1. Operator mencocokkan ketebalan, motif, mutu, dan izin rotasi dengan pesanan.
2. Aplikasi menghitung kapasitas panel dari ukuran komponen, jarak potong, dan batas tepi. Susunan seragam dibandingkan dengan susunan yang memutar sebagian komponen 90°.
3. Operator membandingkan biaya yang bisa dihindari dengan tambahan waktu kerja, biaya proses, dan nilai alternatif sisa panel. Setelah produksi, operator mencatat berat komponen yang lolos pemeriksaan mutu.

## Mulai di Codex

```bash
git clone --branch dev-aflah https://github.com/AflahPutra45/SiPas-hackathon.git
cd SiPas-hackathon
```

Buka folder proyek di Codex dan mulai sesi baru. Ketik `$` untuk memilih skill dari [`.agents/skills/`](.agents/skills/). Kalau repo sudah ada di komputer, jalankan `git fetch origin` lalu `git switch dev-aflah`.

| Skill | Contoh prompt |
| --- | --- |
| [`$diagram-design`](.agents/skills/diagram-design/SKILL.md) | `$diagram-design Buat flowchart HTML dari alur keputusan pada README.` |
| [`$floorplan`](.agents/skills/floorplan/SKILL.md) | `$floorplan Buat blueprint aplikasi berdasarkan README. Tandai modul yang masih direncanakan.` |
| [`$graphify`](.agents/skills/graphify/SKILL.md) | `$graphify Petakan relasi konsep dalam README.md. Abaikan .agents dan .venv.` |
| [`$security-audit-kill`](.agents/skills/security-audit-kill/SKILL.md) | `$security-audit-kill Periksa berkas yang akan di-commit dan aturan .gitignore.` |
| [`$antislop`](.agents/skills/antislop/SKILL.md) | `$antislop Tinjau layar perbandingan panel. Tandai tombol yang belum berfungsi dan teks yang membingungkan operator.` |

Untuk pemeriksaan khusus, pilih `$antislop-ui`, `$antislop-copywriting`, `$antislop-human`, `$antislop-layoutmobile`, `$antislop-code`, atau `$antislop-pixel`. Lihat [dependensi Python dan browser](.agents/skills/antislop-pixel/requirements.txt) sebelum menjalankan skrip pengukuran visual.

Floorplan membutuhkan Node.js 18+. Gunakan Python 3.11.5–3.14 untuk skrip diagram dan Graphify. Graphify memakai Bash (Git Bash di Windows) dan memasang `graphifyy==0.9.130` di `.venv` saat pertama dipanggil. Siapkan akses internet untuk instalasi. Untuk ekspor diagram, ikuti [panduan format keluaran](.agents/skills/diagram-design/references/export.md).

## Sumber dan lisensi

- [Diagram Design](https://github.com/cathrynlavery/diagram-design/tree/649625125295c9befca4151a6c06838d2f735fd4) dan [Floorplan](https://github.com/haydenschmitty/floorplan/tree/94f81b463b7617e06d873ac71323ce71644c8399) menggunakan lisensi MIT. Lisensi aset tambahan tersedia di direktori masing-masing.
- [Graphify](https://github.com/Graphify-Labs/graphify/tree/27692ddcecec0e183315329e8f418a7c1ff62244) menggunakan Apache-2.0. Versi Codex di sini menyesuaikan instalasi Python agar dependensinya terpisah dari sistem.
- `security-audit-kill` adalah checklist lokal untuk konfigurasi dan isi commit. Alamat `cloudflare/security-audit-kill` mengembalikan 404 saat penyiapan. Skill lokal ini tidak berasal dari Cloudflare dan tidak menjalankan audit aktif.
- [Anti-slop v4.1.1](https://github.com/miqdadbadjuber/anti-slop/tree/823aa67efe896817bc6699769dd778f0dea04059) menggunakan [lisensi MIT](.agents/skills/antislop/LICENSE). Lisensi referensi tambahan tersedia di folder antislop-ui dan antislop-human.
