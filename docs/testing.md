> Arsip versi pertama untuk /legacy. Gunakan [PRD terkini](../PRD.md) dan [catatan versi kedua](release-v2.md) untuk Measure dan Market.

# Uji penerimaan dan demo

[PRD](../PRD.md) · [Aturan hitung](architecture.md) · [Model data](data-model.md)

Status awal seluruh skenario adalah **belum diuji pada aplikasi**. Gunakan data sintetis. Catat ID uji, commit, perangkat, hasil aktual, bukti dan status lulus atau gagal. Reset data contoh antarskenario independen.

## Kasus minimum

| ID | Kebutuhan | Tindakan | Hasil yang diharapkan |
| --- | --- | --- | --- |
| T01 | R01 | Simpan lot L01 seberat 1.000 g, tambah potongan dan muat ulang | Data tetap ada. Kode duplikat dan berat nol ditolak |
| T02 | R02 | Area 600 × 400 mm, pola 200 × 200 mm, tanpa batas dan jarak, dua komponen per set | 3 kolom × 2 baris, 6 komponen, 3 set. SVG menunjukkan 6 kotak |
| T03 | R02 | Ulangi T02 dengan batas 10 mm dan jarak 10 mm | 2 kolom × 1 baris, 2 komponen, 1 set |
| T04 | R02 | Area 300 × 200 mm, pola 200 × 300 mm, tanpa batas dan jarak. Coba rotasi dilarang lalu diizinkan kedua pihak | 0 lalu 1 komponen. Untuk dua komponen per set, hasil kedua belum menghasilkan set lengkap |
| T05 | R02 | Masukkan panjang kosong, negatif atau jarak negatif | Pesan kesalahan di kolom terkait. Hasil lama tidak dipakai untuk persetujuan |
| T06 | R03 | Tolak hasil muat karena noda. Coba tanpa alasan, lalu isi alasan | Penolakan pertama diblokir. Setelah alasan terisi, bahan masuk antrean timbang dan tidak dapat dijahit langsung |
| T07 | R04, R09 | Dari 1.000 g, catat 650 g produk utama dan 350 g sisa. Alihkan 200 g sisa menjadi patchwork lulus, sisakan 50 g aktif dan 100 g residu akhir | Pemanfaatan 85%, selisih 0 g. Transfer berulang dengan ID sama tidak menambah berat |
| T08 | R05 | Catat 14 unit dibuat, 12 lulus dan 2 ditahan | Hanya 12 unit tersedia. Tolak 13 lulus dan 2 ditahan dari 14 |
| T09 | R06 | Simulasikan satu unit lulus dengan biaya lengkap Rp42.000 dan markup 20% | Harga Rp50.400, margin 16,67%. Nol unit lulus tidak menghasilkan HPP aktual |
| T10 | R07, R08 | Minta 20 unit saat stok 12. Tawari 12 seharga Rp50.400 per unit | Total Rp604.800, stok belum berubah. Setelah persetujuan dan konfirmasi, tersedia 0. Klik ulang tidak membuat pesanan kedua |
| T11 | R08 | Batalkan pesanan T10 sebelum dikirim, lalu ulangi pembatalan | Stok kembali 12 dan tetap 12 |
| T12 | R08, R09 | Dari T10, kemas lalu kirim dengan referensi. Buka rincian | Cadangan 0, terkirim 12, stok tersedia 0. Lot asal dapat ditelusuri. Berat pemanfaatan tetap |
| T13 | R09 | Kurangi catatan residu akhir T07 menjadi 90 g tanpa mengubah saldo lain | Selisih 10 g terlihat. Laporan belum bisa difinalisasi |
| T14 | R07 | Periksa katalog pada lebar 360 dan 1280 px, lalu kirim jumlah nol | Biaya internal tersembunyi, label terbaca, pesan kesalahan dapat dicapai dengan keyboard |

## Urutan presentasi tiga menit

1. **0–40 detik.** Buka permintaan 20 tote bag. Tunjukkan lot asal dan foto contoh. Jelaskan mengapa stok perlu diverifikasi.
2. **40–90 detik.** Jalankan T02 dan T03. Tunjukkan perubahan kapasitas saat batas tepi diperhitungkan, lalu contoh penolakan mutu.
3. **90–135 detik.** Buka lot contoh T07. Ikuti perpindahan bahan ke patchwork dan jelaskan 50 g yang masih aktif.
4. **135–180 detik.** Gunakan batch siap jual terpisah T08–T10. Tunjukkan penawaran untuk 12 unit, konfirmasi dan penelusuran. Jelaskan bahwa harga serta berat merupakan simulasi.

Untuk uji lapangan, bandingkan hasil potong fisik dengan prediksi pada kain yang sama. Catat penyebab selisih seperti cacat, kampuh atau arah motif. Jangan menggabungkan hasil lot contoh dan data lapangan.
