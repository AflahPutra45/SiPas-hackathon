# REKAIN LAB · Spesifikasi produk

Tim produksi perlu mengetahui apakah sisa kain cukup untuk satu set pola. Pembeli perlu mengetahui produk mana yang benar-benar tersedia. Persetujuan penjahit dan pemeriksaan mutu memisahkan dua keputusan ini.

## Acuan versi kedua

Dokumen asli menggunakan nama SISAKAIN. Aplikasi mempertahankan merek REKAIN LAB. Ketiga berkas berikut menjadi acuan persyaratan. [Catatan implementasi](docs/release-v2.md) menjelaskan cakupan demo.

- [Measure](docs/PRD_Measurement.md) mengatur pengukuran, kalibrasi, bentuk bahan, kecocokan pola dan pemeriksaan penjahit.
- [Market](docs/PRD_Marketplace.md) mengatur publikasi produk, stok, pemesanan dan konfirmasi manual.
- [Arsitektur sistem](docs/SYSTEM_ARCHITECTURE.md) mendefinisikan integrasi, batas akses dan target penyimpanan.

## Kriteria penerimaan demo

| Tahap | Hasil yang harus dapat diperiksa |
| --- | --- |
| Ukur | Operator dapat membedakan ukuran manual dan hasil kamera. Jika penanda gagal dibaca, operator dapat mengulang atau beralih ke manual. |
| Pola | Kontur dan cacat membatasi penempatan setiap komponen beserta kampuh. Penjahit dapat menolak hasil dan mencatat alasan. |
| Produksi | Hasil ukur tidak menambah stok. Alokasi produk terkait lot dibatasi jumlah unit lulus mutu. |
| Publikasi | Produk baru memerlukan batch, foto dan pemeriksaan mutu. Prototipe tidak dapat dipesan. |
| Pesanan | Harga dan stok dicek kembali ketika dikirim. Pembatalan atau penolakan mengembalikan stok sekali. Pembeli hanya melihat pesanannya sendiri. |

## Sebelum uji komersial

Validasi ukuran dengan kain fisik, gunakan identitas akun tetap, uji pemulihan data dan tentukan aturan komersial bersama mitra. Simulasi tidak boleh dipakai untuk menagih pembeli.
