> Arsip versi pertama untuk /legacy. Gunakan [PRD terkini](../PRD.md) dan [catatan versi kedua](release-v2.md) untuk Measure dan Market.

# Arsitektur MVP

[PRD](../PRD.md) · [Model data](data-model.md) · [Pengujian](testing.md)

Rancangan awal menggunakan React, TypeScript dan Vite. SVG menggambar pola. IndexedDB menyimpan data demo pada satu browser. Pilihan ini memungkinkan tim menguji alur dengan data sintetis sebelum menyiapkan layanan bersama. Belum ada aplikasi yang terpasang pada tahap dokumentasi ini.

```mermaid
flowchart TD
    A["Layar operator"] --> B["Layanan aplikasi"]
    C["Katalog demo"] --> D["Data publik produk"]
    D --> B
    C -->|Permintaan| B
    B --> E["Pencocokan pola"]
    B --> F["Produksi dan neraca bahan"]
    B --> G["Biaya dan pesanan"]
    E --> H["Pratinjau SVG"]
    B --> I["Repositori data"]
    I --> J["IndexedDB"]
```

## Batas modul yang disarankan

| Lokasi | Tanggung jawab |
| --- | --- |
| `src/features/inventory` | Lot, identitas potongan, dimensi, arah serat dan foto |
| `src/features/matching` | Fungsi murni untuk menghitung posisi potong dan menggambar SVG dari hasil yang sama |
| `src/features/production` | Pemeriksaan mutu, persetujuan mitra, batch dan pemindahan residu |
| `src/features/costing` | Alokasi biaya, HPP dan harga indikatif |
| `src/features/orders` | Katalog, permintaan, versi penawaran, cadangan dan pengiriman |
| `src/features/impact` | Rekonsiliasi berat per lot dan penelusuran ke pengiriman |
| `src/data` | Penyimpanan, transaksi, migrasi versi dan data contoh |

## Kontrak pencocokan untuk R02

Gunakan milimeter bulat. W dan H adalah lebar dan tinggi area persegi panjang bebas cacat yang dikonfirmasi operator. w dan h adalah dimensi satu komponen **termasuk kampuh**. e adalah batas per sisi dan g adalah jarak antarbagian. Dimensi harus positif, sedangkan e dan g minimal nol. Tolak nilai kosong, tidak bulat atau tidak terhingga.

```text
usableWidth  = max(0, W - 2*e)
usableHeight = max(0, H - 2*e)
columns = floor((usableWidth + g) / (w + g))
rows    = floor((usableHeight + g) / (h + g))
pieces  = columns * rows
sets    = floor(pieces / piecesPerSet)
```

Jika kain dan pola sama-sama mengizinkan rotasi, hitung ulang dengan w dan h tertukar. Pilih jumlah komponen terbesar. Bila seri, pilih 0°. Uji ini membandingkan dua susunan seragam dan belum menjamin hasil optimal untuk pola campuran.

- Kembalikan orientasi, baris, kolom, jumlah komponen, set lengkap dan koordinat. Untuk indeks mulai nol, posisi kiri atas adalah `x = e + kolom × (w + g)` dan `y = e + baris × (h + g)` dengan dimensi setelah rotasi.
- Status “Muat” berarti minimal satu komponen muat. Tampilkan “Set belum lengkap” jika jumlahnya belum cukup untuk satu produk. Tahan komponen tunggal sebagai persediaan sampai ada keputusan operator.
- Jika semua orientasi menghasilkan nol, tampilkan “Tidak muat untuk pola ini”. Operator dapat mencoba pola lain sebelum mengalihkan bahan ke residu. Simulasi tidak mengurangi stok.
- Untuk potongan tidak beraturan, gunakan hanya area layak yang sudah diukur. Jangan menggunakan batas terluar foto sebagai ukuran potong.

## Integritas alur

Simpan persetujuan, alokasi dan perubahan status terkait dalam satu transaksi. Periksa ulang stok saat konfirmasi. Gunakan ID operasi unik untuk mencegah pengurangan ganda saat klik berulang. Jika penyimpanan gagal, pertahankan input dan tampilkan tindakan coba lagi.

Pisahkan data sintetis dari data lapangan. Demo lokal tidak menyediakan isolasi pengguna. Jangan masukkan kontak asli, foto sensitif atau informasi kontrak. Sebelum uji multipengguna, pindahkan transaksi stok ke server, terapkan autentikasi dan pembatasan akses per organisasi, serta uji akses silang. Supabase merupakan kandidat untuk fase tersebut.
