# REKAIN LAB — Product Requirements Document

Versi 0.1 · 20 Desember 2026 · Draf MVP untuk Sustainable Industry Hack 2026

## 1. Keputusan yang dibantu

Sisa kain dari konveksi memiliki ukuran, motif dan kondisi yang beragam. Untuk menjawab permintaan perusahaan, operator perlu membedakan kain yang secara geometris cukup, kain yang layak dijahit, dan produk jadi yang siap dijual. Jika ketiganya tercampur, tim bisa menjanjikan lebih banyak barang daripada yang tersedia.

REKAIN LAB menghubungkan pemeriksaan kain, produksi oleh mitra dan penawaran B2B. **Satuan keberhasilan demo adalah satu permintaan perusahaan yang bisa ditelusuri kembali sampai ke kain asalnya.**

Fokus B2B dan alur pemilahan mengikuti keputusan tim serta diagram kerja “Membeli Bahan Baku 25.000”. Pembelian kain oleh REKAIN LAB, kepemilikan stok dan pembayaran jasa jahit masih merupakan asumsi komersial. Lihat [model bisnis](docs/business-model.md).

## 2. Pengguna dan tugas

| Pengguna | Keputusan | Informasi yang diperlukan |
| --- | --- | --- |
| Pemasok konveksi | Kain mana yang dapat diserahkan? | Jenis, kondisi, berat dan bukti penerimaan |
| Operator REKAIN LAB | Pola mana yang layak diuji dan berapa harga yang bisa ditawarkan? | Ukuran, hasil simulasi, mutu, biaya dan stok |
| Mitra jahit atau pemeriksa | Apakah kain bisa diproses? | Foto, arah serat, pola, spesifikasi dan alasan penolakan |
| Pembeli perusahaan | Apakah produk memenuhi kebutuhan pengadaan? | Spesifikasi, jumlah siap jual, harga indikatif dan tenggat yang dikonfirmasi |

Pada demo, operator mencatat keputusan pemasok dan mitra. Pembeli memiliki tampilan katalog tersendiri. Pergantian tampilan pada satu perangkat hanya untuk simulasi.

## 3. Alur utama

```mermaid
flowchart TD
    A["Terima dan timbang kain"] --> B["Foto dan ukur area layak"]
    B --> C{"Pola muat?"}
    C -->|Ya| D{"Lolos mutu dan disetujui mitra?"}
    D -->|Ya| E["Jahit produk utama"]
    C -->|Tidak| F["Timbang dan pilah residu"]
    D -->|Tidak| F
    E -->|Sisa potong| F
    F -->|Layak| G["Jahit patchwork"]
    F -->|Tidak layak| H["Catat residu akhir"]
    G --> I["Periksa produk jadi"]
    E --> I
    I -->|Lulus| J["Katalog B2B"]
    I -->|Gagal| K["Tahan untuk perbaikan atau pilah ulang"]
    J --> L["Permintaan dan penawaran"]
    L --> M["Konfirmasi, kemas dan kirim"]
```

## 4. Kebutuhan wajib untuk demo (P0)

| ID | Kemampuan | Kriteria penerimaan |
| --- | --- | --- |
| R01 | Penerimaan kain | Operator membuat lot berkode unik berisi pemasok, jenis, tanggal dan berat masuk positif. Setiap potongan punya ID, ukuran area layak, izin rotasi dan foto opsional. Data tetap ada setelah halaman dimuat ulang. |
| R02 | Ukur dan cocokkan pola | Operator memasukkan ukuran manual dalam mm. Sistem menampilkan jumlah komponen, orientasi, status muat dan pratinjau 2D berskala. Nilai kosong atau tidak valid menghasilkan pesan spesifik. |
| R03 | Pemeriksaan sebelum jahit | Hanya hasil muat yang masuk pemeriksaan mutu. Persetujuan mitra mencatat pemeriksa dan waktu. Penolakan wajib memiliki alasan dan mengarahkan kain ke penimbangan. |
| R04 | Pemilahan residu | Operator menimbang sisa potong atau bahan ditolak dan memisahkan bagian untuk patchwork dari residu akhir. Satu alokasi tidak dapat dikonsumsi dua kali. |
| R05 | Produksi dan pemeriksaan akhir | Operator mencatat unit dibuat, lulus, ditahan dan berat kain asal pada produk lulus. Hanya unit lulus menambah stok. Berlaku untuk produk utama dan patchwork. |
| R06 | Biaya dan harga | Operator melihat rincian biaya, HPP per unit lulus, markup, margin dan peringatan biaya yang belum diisi. Jika belum ada unit lulus, HPP aktual belum tersedia. |
| R07 | Katalog dan permintaan B2B | Pembeli melihat SKU, spesifikasi, stok dan harga indikatif, lalu memasukkan perusahaan, kontak, jumlah positif dan tanggal kebutuhan. Sistem memberi nomor permintaan. Biaya internal tidak tampil. |
| R08 | Penawaran dan pemenuhan | Operator dapat menawar jumlah lebih kecil dengan persetujuan pembeli. Konfirmasi mencadangkan stok. Pengiriman membutuhkan jumlah, tanggal dan referensi. Pembatalan sebelum kirim melepaskan cadangan. |
| R09 | Ringkasan dampak | Dashboard memperlihatkan berat masuk, kain dalam produk utama dan patchwork, sisa aktif, residu akhir dan selisih per lot. Penelusuran dari pesanan menampilkan lot asal tanpa menghitung ulang berat produksi. |

Aturan penghitungan ada di [arsitektur](docs/architecture.md) dan [model data](docs/data-model.md). Setiap kebutuhan punya [contoh uji](docs/testing.md).

## 5. Batas versi pertama

- Pola uji berupa komponen persegi panjang. Dua lembar badan tas membentuk satu set. Tali dan aksesori disediakan terpisah. Kapasitas set tetap perlu verifikasi mitra.
- Foto membantu pemeriksaan visual. Operator mengukur area layak secara manual dan memasukkan dimensi. Arah serat atau motif dapat melarang rotasi.
- Demo menggunakan data sintetis pada satu browser. Satu baris pesanan mengacu pada satu SKU dari satu batch. Pencatatan persetujuan dan pengiriman dilakukan manual.
- **P1** mencakup akun mitra, penyimpanan bersama, pesanan lintas batch, dokumen PO dan ekspor laporan. **P2** mencakup kalibrasi foto, pola tidak beraturan dan pratinjau 3D. Pembayaran daring serta iklan katalog di luar MVP.

## 6. Mutu dan bukti keberhasilan

| Aspek | Target uji yang diusulkan | Cara memeriksa |
| --- | --- | --- |
| Kemudahan penggunaan | Operator menyelesaikan satu lot hingga keputusan mitra tanpa dibantu pengembang | Catat waktu, kesalahan dan langkah yang memerlukan bantuan |
| Kebenaran | Seluruh kasus P0 pada panduan uji lulus | Simpan hasil aktual dan versi commit |
| Tampilan | Formulir dan katalog dapat dipakai pada lebar 360 px dan 1280 px | Periksa label, fokus keyboard dan status berbasis teks |
| Kinerja | Simulasi satu potongan dan 20 pola selesai dalam 1 detik di perangkat demo | Catat perangkat dan waktu dari klik sampai hasil terlihat |
| Ketertelusuran | Semua unit terkirim pada skenario demo memiliki batch dan lot asal | Buka detail pengiriman dan cocokkan catatan produksi |

Target di atas belum merupakan hasil pengujian. Bandingkan pemanfaatan dengan praktik awal mitra sebelum menyimpulkan adanya pengurangan limbah.

## 7. Keputusan sebelum uji lapangan

1. Siapa pemilik bahan dan penanggung biaya bila lot ditolak? Minta pemasok menyetujui satu contoh transaksi.
2. Berapa kampuh, toleransi cacat dan batas rotasi tiap pola? Minta mitra menyetujui sampel potongan fisik.
3. Berapa jumlah minimum, variasi warna yang diterima dan tenggat pengadaan? Uji dengan satu permintaan tertulis dari calon pembeli.
4. Siapa yang berwenang menyetujui mutu dan bagaimana residu akhir ditangani? Dokumentasikan keputusan bersama mitra.
