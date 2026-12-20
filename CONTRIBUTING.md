# Berkontribusi ke REKAIN LAB

Mulai dari [panduan development](docs/development.md). Gunakan satu branch pribadi per anggota dan satu topik aktif per PR. Perubahan berikutnya pada branch yang sama ikut masuk ke PR yang masih terbuka.

## Sebelum mulai

1. Pilih kebutuhan di [PRD](PRD.md) dan tentukan bukti selesai dari [skenario uji](docs/testing.md).
2. Sinkronkan branch pribadi dengan main. Koordinasikan perubahan pada kontrak data, konfigurasi, lockfile dan komponen bersama.
3. Gunakan hanya data sintetis untuk contoh publik. Jangan commit kredensial, berkas lingkungan lokal atau data kontak mitra.

## Sebelum merge

- Pilih awalan commit sesuai perubahan, misalnya `feat: add fabric intake`, `fix: prevent duplicate reservations` atau `docs: revise demo steps`.
- Periksa diff dan isi [template PR](.github/pull_request_template.md). Sertakan hasil aktual dan sebutkan pemeriksaan yang belum dijalankan.
- Minta rekan tim meninjau perubahan dan tunggu hasil pemeriksaan yang tersedia. Jika ada konflik, selesaikan di branch pribadi.
- Gabungkan melalui PR setelah disetujui. Hindari push langsung ke main. Jika ada regresi, buat PR perbaikan atau revert yang merujuk commit terkait.

Aturan ini merupakan kesepakatan kerja yang diusulkan. Proteksi branch dan pemeriksaan otomatis perlu dikonfigurasi terpisah.
