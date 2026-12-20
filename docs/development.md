# Panduan kerja tim

[Kontribusi](../CONTRIBUTING.md) · [Roadmap](roadmap.md)

## Pengaturan awal

Gunakan Git dan akun GitHub dengan akses ke repo. Contoh ini memakai branch Aflah. Fadia memakai `dev-fadia` setelah branch tersedia. Cek dahulu daftar branch remote.

```bash
git clone https://github.com/AflahPutra45/SiPas-hackathon.git
cd SiPas-hackathon
git fetch origin
git branch --remotes
git switch dev-aflah
```

Untuk anggota baru, tunggu hingga dokumentasi awal masuk ke main. Jika branch pribadi belum ada di remote maupun lokal, buat sekali dari main terbaru. Contoh untuk Fadia berikut hanya dijalankan saat membuat branch miliknya.

```bash
git fetch origin
git switch --no-track -c dev-fadia origin/main
git push -u origin dev-fadia
```

## Sebelum coding

Pastikan tidak ada pekerjaan lokal yang belum disimpan. Jika ada, commit perubahan yang memang siap atau simpan sementara sebelum berpindah branch.

```bash
git status --short
git switch dev-aflah
git fetch origin
git pull --ff-only origin dev-aflah
git merge origin/main
```

Jika pull menolak karena riwayat bercabang, periksa `git log --oneline --graph --all -20` dan koordinasikan perubahan sebelum menggabungkan branch remote pribadi. Jangan menimpa pekerjaan orang lain dengan force push.

## Pemeriksaan dan pengiriman

Pada tahap dokumentasi, periksa tautan relatif, render Mermaid di GitHub dan contoh angka. Contoh perubahan PRD berikut memakai nama file yang spesifik.

```bash
git add PRD.md
git diff --cached --check
git diff --cached
git commit -m "docs: clarify fabric matching rules"
git push origin dev-aflah
```

Setelah tahap fondasi selesai dan skrip berikut tersedia di package.json, gunakan `npm ci` saat instalasi atau ketika lockfile berubah, lalu `npm run dev` untuk menjalankan aplikasi. Jalankan pemeriksaan berikut sebelum mengirim perubahan aplikasi.

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Buka PR dari branch pribadi ke main. Setelah review dan merge, ulangi sinkronisasi sebelum tugas berikutnya. Pertahankan branch pribadi jika akan digunakan kembali. Tim disarankan memakai merge commit untuk branch jangka panjang.

## Jika terjadi konflik

Periksa `git status`. Buka setiap file yang berkonflik, diskusikan maksud kedua perubahan, lalu hapus penanda konflik setelah isi final disepakati. Jalankan `git add` untuk file yang selesai, periksa diff, lalu `git merge --continue`. Uji kembali dan push ke branch pribadi. Untuk membatalkan merge yang masih berjalan, gunakan `git merge --abort`.
