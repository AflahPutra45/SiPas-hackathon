> Arsip versi pertama untuk /legacy. Gunakan [PRD terkini](../PRD.md) dan [catatan versi kedua](release-v2.md) untuk Measure dan Market.

# Roadmap pengembangan dan bukti lomba

[PRD](../PRD.md) · [Uji penerimaan](testing.md)

Urutan berikut adalah usulan pengerjaan. Setiap tahap menghasilkan bukti yang bisa diperiksa tim.

| Tahap | Pekerjaan | Syarat selesai |
| --- | --- | --- |
| 0 · Sinkronisasi | Tinjau PR dokumentasi, gabungkan setelah disetujui, buat branch anggota dari main terbaru | Dua anggota dapat menarik perubahan dan mengirim PR percobaan |
| 1 · Fondasi | Inisialisasi React, Vite dan TypeScript, kunci dependensi, buat CI untuk lint, tipe, tes dan build | Instalasi dari clone baru berhasil. PR yang sengaja gagal terlihat di CI sebelum diperbaiki |
| 2 · Kelayakan kain | Buat formulir lot, simulasi pola, SVG dan keputusan mitra | T01–T06 lulus dan satu pola diperiksa pada kain fisik |
| 3 · Produksi | Catat aliran residu, unit lulus, biaya dan laporan lot | T07–T09 serta T13 lulus |
| 4 · Pengadaan | Buat katalog, permintaan, penawaran, reservasi dan pengiriman | T10–T12 serta T14 lulus |
| 5 · Validasi | Rekam demo, bandingkan proses awal dengan hasil pilot dan dokumentasikan keterbatasan | Tim dapat mengulang demo dan menunjukkan bukti untuk setiap klaim |

## Pekerjaan yang bisa berjalan paralel

- Jalur perhitungan menyiapkan fungsi pencocokan, HPP dan neraca dengan data uji tetap.
- Jalur tampilan membuat formulir, pratinjau SVG dan katalog memakai struktur data yang sama.
- Sepakati nama kolom, satuan dan contoh hasil dari [model data](data-model.md) sebelum integrasi. Tentukan pemilik pekerjaan ketika tim membagi tugas.

## Bukti untuk juri

Mengacu pada Buku Pedoman Peserta, Bab 5, bobot berikut bersifat indikatif.

| Kriteria | Bobot | Bukti yang perlu dikumpulkan |
| --- | ---: | --- |
| Kemudahan adopsi dan implementasi | 35% | Rekaman operator menyelesaikan tugas, waktu proses awal dan waktu saat uji, catatan kesulitan |
| Dampak ekonomi sirkular | 35% | Bukti timbang, praktik awal pemasok, catatan biaya lengkap dan bukti transaksi jika ada |
| Capaian tingkat kesiapan teknologi | 30% | Versi commit, hasil uji, demonstrasi berulang dan catatan validasi mitra sesuai target tahap lomba |

Periksa kembali kesesuaian masalah tekstil dengan kebutuhan mitra lomba sebelum mengunci proposal. Klaim kesiapan teknologi mengikuti bukti yang tersedia.
