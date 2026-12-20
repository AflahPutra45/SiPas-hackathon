# REKAIN LAB · Catatan versi kedua

## Implementasi

Measure dan Market menggunakan dua rute dalam satu aplikasi React. Keduanya menggunakan API Worker yang sama. Sesi browser mengidentifikasi ruang kerja. Admin dapat mengundang operator dan pemeriksa. API menyaring data berdasarkan peran dan kepemilikan pesanan. Pengunjung baru mendapat ruang demo sendiri.

D1 menyimpan sesi dan ruang kerja. Isi setiap ruang berupa satu dokumen JSON yang mencakup lot, riwayat, batch, produk dan pesanan. Penulisan memeriksa nomor versi agar dua permintaan tidak mengambil stok akhir yang sama. Bila terjadi konflik, perbarui tampilan sebelum mencoba lagi. Foto JPEG disimpan di R2. Implementasi demo mendukung satu batch per lot. Model relasional lengkap dan akun permanen dalam [arsitektur](SYSTEM_ARCHITECTURE.md) masih menjadi target.

Kamera membaca QR REKAIN-01 dan mengoreksi perspektif pada satu bidang. Ukur sisi kode yang dicetak, masukkan ukuran aktual dan letakkan sejajar dengan kain. Gunakan alas kontras dan pencahayaan merata. Periksa kontur sebelum menyimpan. Pencarian posisi pola bersifat heuristik. Penjahit tetap mengambil keputusan potong.

## Verifikasi

- Build TypeScript, Vite dan Worker berhasil. Dua belas tes otomatis lulus, termasuk kalibrasi sintetis, penghalang cacat, akses pembeli, reservasi dan perubahan stok. Tes API memakai SQLite lokal dan penyimpanan objek tiruan.
- Pada situs publik, lot katun 500 g dan sesi manual tetap terlihat setelah pemuatan ulang dengan status menunggu pemeriksaan. Katalog memuat tiga ilustrasi demo dengan stok tersedia dan habis.
- Uji kamera ponsel pada kain nyata, akurasi potong, foto produk aktual dan siklus pesanan lintas perangkat di hosting masih perlu dilakukan. Jangan gunakan data pelanggan nyata.
- Studio lama di /legacy tetap menggunakan penyimpanan browser sendiri. Tidak ada migrasi otomatis dari versi pertama.

## Arah tampilan

Meja ukur menempatkan pola dan cacat di atas kain agar operator bisa memeriksa hasil secara langsung. Market menampilkan ukuran, harga dan stok di katalog. Palet hijau tua, putih tulang dan jingga dipertahankan. Label teks membedakan simulasi, status dan keputusan.
