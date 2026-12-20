# Model bisnis dan biaya REKAIN LAB

[PRD](../PRD.md) · [Skenario uji](testing.md)

## Transaksi yang diuji

Hipotesis awalnya, REKAIN LAB membeli kain dari konveksi, membayar jasa mitra jahit dan menjual produk jadi kepada perusahaan. Pendapatan utama berasal dari penjualan produk. Tim perlu memastikan siapa yang menanggung risiko stok, bahan gagal dan pengerjaan ulang sebelum menyepakati harga.

| Tahap | Pihak yang mengambil keputusan | Bukti yang perlu disimpan |
| --- | --- | --- |
| Penerimaan | Operator dan pemasok menyepakati berat dan biaya lot | Bukti timbang dan harga beli |
| Produksi | Mitra menerima spesifikasi dan tarif | Contoh pola, kapasitas, tenggat dan tarif jahit |
| Pengadaan | Pembeli menyetujui variasi motif, jumlah, harga dan waktu kirim | Penawaran berversi dan konfirmasi |
| Pemenuhan | Operator memeriksa jumlah dan kondisi | Hasil pemeriksaan akhir dan bukti kirim |

Untuk uji pertama, tawarkan tote bag untuk seminar kepada satu penyelenggara acara. Tanyakan terlebih dahulu apakah variasi warna antartas diperbolehkan. Bila pembeli mensyaratkan warna seragam, tampilkan hanya stok yang memenuhi spesifikasi tersebut.

## Simulasi harga

Diagram awal memuat angka berikut tanpa satuan transaksi yang pasti. Untuk latihan, anggap seluruh biaya berikut dialokasikan ke **satu unit lulus**. Angka ini belum menjadi harga resmi.

| Komponen | Nilai |
| --- | ---: |
| Kain | Rp30.000 |
| Jasa jahit | Rp12.000 |
| Subtotal biaya tercatat | Rp42.000 |
| Harga dengan markup 20% | Rp50.400 |
| Selisih sebelum biaya lain | Rp8.400 |
| Margin atas harga jual | 16,67% |

Jika angka tersebut ternyata untuk satu batch, bagi total biaya dengan jumlah unit yang lolos pemeriksaan akhir. Contoh lain, Rp42.000 untuk 12 unit lulus menghasilkan Rp3.500 per unit.

## Aturan perhitungan

1. Jumlahkan bahan teralokasi, jahit, aksesori, pengemasan, transportasi yang ditanggung, pengerjaan ulang dan biaya produksi lain. Nilai kosong berarti belum diketahui. Nol berarti sudah diperiksa dan tidak ada biaya.
2. Jika dua batch memakai kain dari lot yang sama, bagi biaya bahan berdasarkan berat yang dialokasikan. Contoh pembagian 800 g dan 200 g dari 1.000 g seharga Rp30.000 menghasilkan Rp24.000 dan Rp6.000. Bila sisa batch utama dialihkan ke patchwork, pindahkan biaya terkait dari batch asal. Total alokasi tidak boleh melebihi biaya lot.
3. HPP aktual = total biaya batch / jumlah unit lulus. Bila pembagi nol, tampilkan “Belum tersedia”. Biaya unit gagal tetap masuk total batch.
4. Harga indikatif = HPP × (1 + markup). Margin = (harga jual − HPP) / harga jual × 100%. Harga untuk target margin 20% pada HPP Rp42.000 adalah Rp52.500. Harga jual harus positif dan target margin di bawah 100%.
5. Simpan rupiah sebagai bilangan bulat. Bulatkan harga akhir ke atas sekali per unit. Tampilkan persentase dua angka desimal. Tandai harga sementara selama biaya belum lengkap.

## Contoh penawaran

Pembeli meminta 20 tas. Stok lulus yang belum dicadangkan sebanyak 12 tas. Operator dapat menawarkan 12 tas seharga Rp604.800 dengan asumsi harga satuan Rp50.400. Delapan tas sisanya perlu jadwal baru atau persetujuan perubahan jumlah. Jangan menjanjikan tanggal kirim tanpa konfirmasi kapasitas. Konfirmasi akhir memerlukan biaya lengkap dan persetujuan pembeli atas versi penawaran yang berlaku.

## Bukti manfaat

Catat cara pemasok biasanya menangani kain sisa, biaya sebelumnya dan berat yang sebelumnya sudah dimanfaatkan. Bandingkan lot yang setara. Bedakan nilai penawaran, nilai pesanan terkonfirmasi, penjualan terkirim dan uang yang benar-benar diterima. Jangan mengubah angka pemanfaatan menjadi klaim emisi atau pengurangan limbah tanpa data pembanding.
