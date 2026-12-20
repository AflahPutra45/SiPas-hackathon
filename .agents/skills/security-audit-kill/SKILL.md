---
name: security-audit-kill
description: Periksa kebersihan konfigurasi dan kesiapan commit SiPas secara defensif saat diminta. Skill lokal, independen dari Cloudflare.
---

# Pemeriksaan sebelum commit

1. Tentukan cakupan dari permintaan. Secara default baca daftar nama berkas dengan
   `git status --short` dan `git diff --cached --name-only`.
2. Gunakan `git check-ignore -v --no-index .env .env.local` untuk memastikan
   konfigurasi lokal diabaikan. Periksa nama berkas yang sudah terlacak dengan
   `git ls-files` untuk mengenali berkas lingkungan, kunci privat, atau hasil
   analisis lokal yang ikut masuk. Jangan tampilkan atau salin isi rahasia.
3. Bila manifest dependensi berubah, cocokkan keberadaan lockfile dengan
   pengelola paket proyek. Laporkan bila belum ada manifest.
4. Ringkas setiap pemeriksaan dengan status lulus, perlu tindakan, atau belum
   diuji. Beri bukti berupa nama berkas dan saran perbaikan. Jangan ubah berkas,
   jalankan kode proyek, hubungi layanan eksternal, atau lakukan pengujian aktif.
