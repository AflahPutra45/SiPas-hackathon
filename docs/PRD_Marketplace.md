# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# SISAKAIN MARKET — Website Katalog dan Pemesanan Produk Olahan

| Atribut | Keterangan |
|---|---|
| Produk | SISAKAIN Market |
| Dokumen | Product Requirements Document — Marketplace Website |
| Versi | 1.0 — Draft terpisah untuk validasi tim |
| Tanggal | 20 Desember 2026 |
| Status | Spesifikasi produk awal; model operasional dan beberapa keputusan komersial belum final |
| Induk sistem | SISAKAIN — Sistem Pemanfaatan Sisa Kain Berbasis Visi Komputer dan Katalog Produk Olahan |
| Platform | Website responsif untuk publik, pembeli, dan admin |
| Pengguna utama | Pengunjung, pembeli, administrator katalog, pengelola pesanan, administrator sistem |
| Ketergantungan | Backend, autentikasi, basis data, dan penyimpanan media bersama SISAKAIN |

> **Asumsi baseline MVP:** SISAKAIN Market dimulai sebagai katalog produk dengan alur pemesanan tercatat dan konfirmasi manual oleh admin. Payment gateway, integrasi kurir, dan marketplace multi-vendor penuh belum termasuk MVP. Model kepemilikan barang, pihak yang memproduksi, serta pihak yang menerima pendapatan harus disepakati tim dan mitra sebelum implementasi komersial.

---

## 1. Ringkasan Produk

### 1.1 Tujuan Produk

SISAKAIN Market adalah website untuk menampilkan, mengelola, dan memasarkan produk yang benar-benar dihasilkan melalui pemanfaatan sisa kain. Website menyediakan informasi produk, foto aktual, harga, ukuran, stok, informasi material yang dapat dipertanggungjawabkan, dan mekanisme pemesanan.

Website ini merupakan jalur hilirisasi digital dari proses pemanfaatan material. Website tidak mengubah kain menjadi produk secara otomatis. Produksi, pemeriksaan mutu, pengemasan, dan pemenuhan pesanan tetap dilakukan oleh tim atau mitra produksi yang ditetapkan.

### 1.2 Pernyataan Produk

SISAKAIN Market membantu calon pembeli menemukan dan memesan produk olahan sisa kain melalui katalog digital yang transparan, sementara pengelola dapat mengelola listing, stok, dan pesanan serta menautkan produk ke batch material asal jika data tersebut tersedia.

### 1.3 Tujuan MVP

1. Menampilkan produk hasil olahan yang nyata dan telah lolos pemeriksaan mutu.
2. Menyediakan halaman detail produk yang lengkap dan jujur.
3. Memungkinkan admin membuat, mengubah, mengarsipkan, dan mengatur stok produk.
4. Memungkinkan pembeli mengirim pesanan melalui website.
5. Menghasilkan nomor pesanan dan riwayat perubahan status.
6. Mengurangi risiko overselling melalui aturan stok yang jelas.
7. Menautkan produk dengan batch material/produksi untuk keterlacakan internal.
8. Mencatat data kunjungan, permintaan, pesanan, pembayaran terverifikasi, dan penjualan selesai secara terpisah.

### 1.4 Non-Goals MVP

- Payment gateway dan rekonsiliasi pembayaran otomatis.
- Integrasi kurir dan pelacakan pengiriman otomatis.
- Aplikasi native.
- Program loyalitas, kupon kompleks, dan rekomendasi berbasis AI.
- Chat real-time internal.
- Multi-vendor onboarding dan settlement otomatis.
- Sinkronisasi stok dengan POS/ERP eksternal.
- Klaim dampak lingkungan otomatis dari setiap transaksi tanpa data massa dan metodologi.

---

## 2. Model Operasional dan Batas Produk

### 2.1 Model yang Diasumsikan untuk MVP

Model paling ringan untuk MVP adalah **katalog terkelola oleh satu administrator/organisasi**, dengan produk dimasukkan setelah diproduksi dan lolos pemeriksaan. Pemesanan diterima melalui website dan dikonfirmasi manual oleh admin.

Model ini tidak serta-merta berarti SISAKAIN merupakan pemilik seluruh produk. Kepemilikan bahan, produk, pembayaran, pembagian hasil, dan tanggung jawab pengiriman merupakan kesepakatan operasional yang harus ditetapkan dengan konveksi/pengrajin.

### 2.2 Alternatif Model Bisnis

| Model | Keterangan | Konsekuensi sistem |
|---|---|---|
| Katalog satu pengelola | Satu admin mengelola listing dan pesanan seluruh produk | Cocok untuk MVP; role dan stok lebih sederhana |
| Platform perantara | Pengrajin/mitra memiliki produk, SISAKAIN memfasilitasi pemasaran | Memerlukan data penjual, komisi, dan pembagian tanggung jawab |
| Produsen/penjual langsung | Tim atau entitas SISAKAIN mengelola produksi dan stok | Memerlukan kontrol produksi, biaya, persediaan, dan pemenuhan lebih besar |

**Keputusan terbuka:** tim harus memilih model operasional aktual. PRD ini menggunakan katalog satu pengelola untuk tahap awal dan tidak mengasumsikan kemampuan multi-vendor.

---

## 3. Pengguna dan Persona

### 3.1 Pengunjung Publik

- Melihat produk dan informasi umum tanpa harus membuat akun.
- Membutuhkan navigasi sederhana, foto aktual, harga, ukuran, dan status ketersediaan.

### 3.2 Pembeli

- Memilih produk, memasukkan jumlah, dan mengirim pesanan.
- Membutuhkan kejelasan harga, stok, kontak, ongkos kirim, dan status pesanan.
- Untuk MVP, pembeli dapat menggunakan checkout tamu agar hambatan transaksi rendah.

### 3.3 Admin Katalog

- Memasukkan produk setelah produksi dan pemeriksaan mutu.
- Mengelola foto, deskripsi, kategori, harga, stok, dan status publikasi.
- Membutuhkan peringatan data yang belum lengkap dan hubungan produk ke batch produksi.

### 3.4 Pengelola Pesanan

- Meninjau pesanan baru, memastikan stok, menghubungi pembeli, mengonfirmasi pembayaran di luar sistem bila diperlukan, dan memperbarui status pemenuhan.

### 3.5 Admin Sistem

- Mengelola akun, role, kategori, konfigurasi, audit log, dan pemulihan data.

---

## 4. Alur Pengguna

### 4.1 Alur Penjelajahan Produk

```mermaid
flowchart TD
  A[Pembeli membuka website] --> B[Melihat katalog]
  B --> C[Memilih kategori / mencari produk]
  C --> D[Membuka detail produk]
  D --> E{Produk tersedia?}
  E -- Tidak --> F[Tampilkan status habis / tidak dapat dipesan]
  E -- Ya --> G[Pilih jumlah]
  G --> H[Masukkan data kontak dan pengiriman]
  H --> I[Review pesanan]
  I --> J[Kirim pesanan]
  J --> K[Nomor pesanan dibuat]
  K --> L[Menunggu konfirmasi admin]
```

### 4.2 Alur Admin

```mermaid
flowchart TD
  A[Admin login] --> B[Dashboard admin]
  B --> C{Pilih pekerjaan}
  C --> D[Kelola produk]
  C --> E[Kelola pesanan]
  D --> F[Tambah/edit listing]
  F --> G[Validasi foto, harga, stok, status mutu]
  G --> H[Publikasikan / simpan draft]
  E --> I[Periksa stok dan detail order]
  I --> J{Dapat dipenuhi?}
  J -- Tidak --> K[Hubungi pembeli / tolak pesanan]
  J -- Ya --> L[Konfirmasi pesanan dan instruksi pembayaran]
  L --> M[Verifikasi pembayaran secara manual]
  M --> N[Proses dan kirim/serahkan]
  N --> O[Tandai selesai]
```

---

## 5. Kebutuhan Fungsional

Prioritas: **Must** = wajib untuk MVP; **Should** = penting tetapi dapat menyusul; **Could** = pengembangan lanjutan.

### 5.1 Katalog dan Navigasi

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| CAT-01 | Pengunjung dapat melihat daftar produk aktif | Must | Hanya listing yang berstatus published dan sesuai aturan stok ditampilkan |
| CAT-02 | Pengunjung dapat membuka detail produk | Must | Foto, nama, deskripsi, harga, ukuran, stok/status, dan informasi pemesanan terlihat |
| CAT-03 | Pengunjung dapat mencari produk berdasarkan nama | Should | Hasil yang relevan tampil atau empty state ditampilkan |
| CAT-04 | Pengunjung dapat memfilter berdasarkan kategori | Should | Produk sesuai kategori tampil |
| CAT-05 | Pengunjung dapat memfilter ketersediaan | Should | Produk tersedia/habis dapat dibedakan |
| CAT-06 | Website responsif untuk ponsel dan desktop | Must | Konten tidak terpotong pada ukuran layar target |
| CAT-07 | Produk habis tidak dapat dipesan | Must | Tombol order dinonaktifkan atau status habis tampil jelas |
| CAT-08 | Listing prototipe/non-sale dapat dibedakan | Should | Produk demo tidak dianggap stok jual |

### 5.2 Manajemen Produk

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| PRD-01 | Admin dapat membuat listing | Must | Sistem memvalidasi field wajib |
| PRD-02 | Admin dapat mengubah listing | Must | Perubahan disimpan dan timestamp diperbarui |
| PRD-03 | Admin dapat menyimpan sebagai draft | Must | Draft tidak muncul di katalog publik |
| PRD-04 | Admin dapat mempublikasikan listing | Must | Listing tampil jika semua syarat publikasi terpenuhi |
| PRD-05 | Admin dapat menyembunyikan/mengarsipkan produk | Must | Produk tidak dapat dipesan setelah diarsipkan |
| PRD-06 | Produk memiliki foto aktual | Must | Foto merepresentasikan produk nyata; foto mockup diberi label prototipe |
| PRD-07 | Produk memiliki SKU/ID unik | Must | SKU tidak boleh duplikat |
| PRD-08 | Admin dapat mengatur stok | Must | Stok integer non-negatif atau aturan unit sesuai jenis produk |
| PRD-09 | Admin dapat menautkan produk ke batch produksi/material | Should | Relasi internal tersimpan dan dapat dilihat role berwenang |
| PRD-10 | Admin dapat mencatat informasi perawatan | Should | Panduan yang benar tampil pada detail produk |
| PRD-11 | Admin dapat mencatat bahan/komposisi jika diketahui | Should | Field dapat ditinggalkan sebagai “tidak diketahui”; sistem tidak mengarang komposisi |

### 5.3 Detail Produk

Informasi minimum:
- SKU/ID produk.
- Nama produk.
- Kategori.
- Deskripsi.
- Foto aktual dari beberapa sudut bila tersedia.
- Dimensi produk jadi.
- Harga dan mata uang.
- Stok atau status ketersediaan.
- Status produksi dan kualitas internal.
- Informasi bahan/komposisi hanya jika diketahui.
- Informasi perawatan.
- Informasi variasi warna/pola bila memang tersedia.
- Informasi asal material yang telah disetujui untuk publikasi.
- Estimasi waktu pemenuhan jika produk dibuat sesuai pesanan.

Tidak semua informasi internal seperti ID lot, identitas konveksi, atau foto proses wajib ditampilkan kepada publik. Admin menentukan informasi yang layak dibuka dan memiliki izin.

### 5.4 Pemesanan

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| ORD-01 | Pembeli memilih produk dan jumlah | Must | Jumlah harus positif dan tidak melebihi stok/ketentuan produk |
| ORD-02 | Pembeli memasukkan nama dan kontak | Must | Field wajib divalidasi |
| ORD-03 | Pembeli memasukkan informasi pengiriman atau metode pengambilan | Must | Pilihan dan detail yang dibutuhkan tercatat |
| ORD-04 | Sistem membuat nomor pesanan unik | Must | Nomor tidak duplikat dan dapat dicari admin |
| ORD-05 | Sistem menyimpan snapshot harga saat order dibuat | Must | Perubahan harga katalog tidak mengubah order lama |
| ORD-06 | Status awal pesanan menunggu konfirmasi | Must | Status `PENDING_CONFIRMATION` terlihat di admin |
| ORD-07 | Admin mengonfirmasi/menolak/membatalkan order | Must | Perubahan status dan alasan tercatat |
| ORD-08 | Sistem memiliki aturan reservasi stok | Must | Tidak terjadi overselling saat pesanan bersamaan |
| ORD-09 | Pembeli menerima ringkasan nomor order | Must | Ringkasan berhasil ditampilkan setelah order dibuat |
| ORD-10 | Pembeli dapat mengecek status order | Should | Status dapat diakses dengan mekanisme aman |
| ORD-11 | Pembayaran otomatis | Could / out of MVP | Membutuhkan payment gateway dan rekonsiliasi |
| ORD-12 | Integrasi kurir dan tracking | Could / out of MVP | Fase berikutnya |

### 5.5 Model Checkout MVP

1. Pembeli membuka detail produk.
2. Pembeli menentukan jumlah.
3. Sistem memeriksa ketersediaan awal.
4. Pembeli mengisi nama, kontak, metode pengiriman/pengambilan, dan alamat jika diperlukan.
5. Sistem menampilkan ringkasan produk, kuantitas, harga, dan catatan biaya yang sudah diketahui.
6. Pembeli mengirim pesanan.
7. Sistem membuat order dengan nomor unik dan status `PENDING_CONFIRMATION`.
8. Admin mengecek stok, waktu produksi/pemenuhan, biaya kirim, dan detail pesanan.
9. Admin menghubungi pembeli melalui kanal yang disepakati dan memperbarui status.
10. Pembayaran diverifikasi manual di luar sistem untuk MVP.
11. Setelah pembayaran terverifikasi, admin memproses pesanan.
12. Pesanan ditandai selesai setelah diserahkan/dikirim dan proses selesai.

**Penting:** sistem harus menyampaikan bahwa pesanan belum otomatis berarti pembayaran berhasil atau barang sudah dikirim.

### 5.6 Status Pesanan

| Status | Makna | Perubahan oleh |
|---|---|---|
| `PENDING_CONFIRMATION` | Order baru, menunggu admin | Sistem |
| `CONFIRMED` | Stok/detail telah dikonfirmasi | Admin |
| `AWAITING_PAYMENT` | Instruksi pembayaran diberikan | Admin |
| `PAYMENT_VERIFIED` | Pembayaran diverifikasi secara manual | Admin berwenang |
| `PROCESSING` | Pesanan diproses/disiapkan | Admin/pengelola |
| `READY_FOR_DELIVERY` | Siap diserahkan/dikirim | Admin/pengelola |
| `COMPLETED` | Pesanan selesai | Admin/pengelola |
| `REJECTED` | Pesanan tidak dapat dipenuhi | Admin |
| `CANCELLED` | Pesanan dibatalkan | Pembeli/admin sesuai aturan |

Semua perubahan status harus dicatat dalam `order_status_logs` dengan aktor, waktu, status sebelumnya, status baru, dan alasan bila relevan.

### 5.7 Aturan Stok

- Stok tidak boleh negatif.
- Sistem harus menentukan kapan stok direservasi: saat order dibuat atau setelah admin mengonfirmasi. Rekomendasi MVP: lakukan pemeriksaan ketika order dibuat dan reservasi sementara dengan masa kedaluwarsa; bila mekanisme kedaluwarsa belum dibuat, admin harus mengonfirmasi segera dan sistem perlu mencegah pemesanan ganda secara transaksional.
- Jika order ditolak/dibatalkan, reservasi dikembalikan.
- Jika order selesai, stok dikurangi permanen sesuai jumlah yang dipenuhi.
- Perubahan stok manual harus disertai alasan dan audit log.
- Untuk produk satuan unik, jumlah stok umumnya 1; sistem tetap harus mendukung kuantitas sesuai aturan produk.

---

## 6. Informasi Dampak dan Keterlacakan

SISAKAIN Market dapat menampilkan informasi asal material hanya jika data tersedia dan pemilik data memberikan izin.

### 6.1 Relasi Material-ke-Produk

Satu produk dapat menggunakan material dari satu atau lebih lot. Satu lot dapat menghasilkan beberapa produk. Hubungan ini disimpan melalui tabel penghubung produk-material atau relasi ke batch produksi.

Data internal yang dapat dicatat:
- ID batch produksi.
- ID material lot asal.
- Massa kain yang benar-benar dipakai per produk atau batch.
- Massa residu.
- Jumlah produk layak jual.
- Status pemeriksaan mutu.

### 6.2 Klaim Publik

Jangan menampilkan klaim seperti “100% zero waste”, “menyelamatkan X kg limbah”, atau “mengurangi X kg CO₂” tanpa data yang dapat diaudit. Jika informasi dampak ditampilkan, gunakan definisi yang jelas dan hanya angka yang berasal dari catatan aktual.

---

## 7. Kebutuhan Admin

### 7.1 Dashboard

Dashboard minimum menampilkan:
- Jumlah produk draft, published, habis, dan diarsipkan.
- Pesanan baru yang menunggu konfirmasi.
- Pesanan yang menunggu pembayaran verifikasi manual.
- Pesanan dalam proses dan selesai.
- Peringatan stok rendah jika ambang stok dikonfigurasi.

### 7.2 Manajemen Kategori

- Admin dapat membuat dan mengubah kategori.
- Kategori yang sudah dipakai produk tidak boleh dihapus tanpa aturan migrasi/arsip.
- Slug kategori harus unik.

### 7.3 Manajemen Media

- Foto produk harus dioptimalkan untuk web.
- Foto memiliki alt text atau deskripsi aksesibilitas.
- Foto internal proses produksi tidak otomatis menjadi foto publik.
- Penghapusan foto tidak boleh merusak catatan order/produk yang sudah ada tanpa mekanisme penggantian.

---

## 8. Kebutuhan Non-Fungsional

| Area | Requirement |
|---|---|
| Responsif | Katalog dan checkout dapat digunakan pada ponsel dan desktop |
| Performa | Daftar produk memakai pagination/lazy loading bila jumlah produk bertambah |
| Keamanan | Admin harus login; pembeli tidak boleh mengakses order milik orang lain |
| Privasi | Kontak dan alamat pembeli hanya dapat diakses role yang berwenang |
| Integritas transaksi | Order menyimpan snapshot harga dan item ketika dibuat |
| Stok | Update order dan stok harus transaksional untuk mencegah overselling |
| Aksesibilitas | Label form, kontras, fokus keyboard, dan pesan validasi jelas |
| SEO dasar | URL produk dan metadata yang dapat dibagikan untuk katalog publik |
| Audit | Perubahan produk, harga, stok, dan status order tercatat |
| Backup | Data katalog, order, dan media memiliki kebijakan backup |

---

## 9. Keamanan dan Privasi

- Jangan menyimpan data kartu pembayaran karena payment gateway belum termasuk MVP.
- Kontak, alamat, dan detail pesanan hanya ditampilkan kepada admin/pengelola yang berwenang.
- Gunakan HTTPS.
- Password harus disimpan dalam bentuk hash yang sesuai, bukan plaintext.
- Terapkan validasi server-side pada seluruh form dan endpoint.
- Batasi tipe, ukuran, dan jumlah file gambar yang diunggah.
- Cegah akses IDOR: pembeli tidak boleh membuka pesanan pembeli lain hanya dengan mengganti ID URL.
- Gunakan audit log untuk perubahan harga, stok, dan status order.
- Tetapkan masa retensi dan prosedur penghapusan data pribadi.
- Jangan mempublikasikan informasi mitra, sumber kain, atau proses produksi tanpa izin.

---

## 10. Pengujian dan Acceptance Criteria

### 10.1 Pengujian Katalog

- Produk published tampil.
- Draft/arsip tidak tampil secara publik.
- Foto dan harga sesuai data admin.
- Stok nol menonaktifkan pemesanan.
- Filter kategori dan pencarian bekerja jika fitur tersebut termasuk release.

### 10.2 Pengujian Produk Admin

- Admin dapat membuat, mengubah, menyimpan draft, mempublikasikan, dan mengarsipkan produk.
- SKU duplikat ditolak.
- Harga negatif dan stok negatif ditolak.
- Produk tidak dapat dipublikasikan bila field wajib atau foto aktual yang disyaratkan belum tersedia.

### 10.3 Pengujian Pesanan

- Pembeli dapat membuat order dengan data valid.
- Data tidak valid menghasilkan pesan yang dapat dipahami.
- Order mendapatkan nomor unik.
- Snapshot harga tetap sama meskipun harga katalog diubah setelah order dibuat.
- Pesanan tidak melebihi stok.
- Perubahan status tercatat.
- Order yang ditolak/dibatalkan mengikuti aturan pengembalian reservasi stok.
- Pembeli tidak dapat mengakses order pihak lain.

### 10.4 Pengujian Kegunaan

Minta calon pembeli melakukan tugas: mencari produk, memahami detail, dan mengirim permintaan pesanan. Catat waktu, kegagalan, pertanyaan, dan bagian yang membingungkan. Jangan menganggap kunjungan halaman sebagai bukti niat beli atau penjualan.

---

## 11. Metrik Produk

Pisahkan metrik berikut:
- Jumlah listing draft, published, dan sold out.
- Jumlah pengunjung halaman katalog.
- Jumlah product detail views.
- Jumlah klik/tindakan mulai checkout.
- Jumlah pesanan dibuat.
- Jumlah pesanan dikonfirmasi.
- Jumlah pembayaran yang diverifikasi.
- Jumlah pesanan selesai.
- Nilai penjualan neto dari order selesai.
- Rasio pembatalan dan penolakan.
- Kontribusi per unit setelah biaya variabel jika data biaya tersedia.

Kunjungan, minat, pesanan, pembayaran, dan penjualan selesai merupakan metrik yang berbeda dan tidak boleh digabung.

---

## 12. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Tidak ada produk nyata saat demo | Katalog tidak membuktikan hilirisasi | Siapkan produk fisik dan foto aktual |
| Stok tidak akurat | Pembeli memesan barang yang tidak tersedia | Stok dikelola admin dan perubahan diaudit |
| Peran penjual belum jelas | Konflik kepemilikan dan pendapatan | Tetapkan perjanjian operasional dengan mitra |
| Tidak ada pembeli | Website hanya menjadi etalase | Uji produk dan kanal penjualan sejak awal |
| Foto tidak mewakili barang | Ekspektasi pembeli salah | Foto aktual dan standar pengambilan gambar |
| Klaim dampak berlebihan | Kredibilitas proposal turun | Publikasikan hanya angka yang terukur |
| Data pembeli bocor | Risiko privasi dan reputasi | Kontrol akses dan minimisasi data |
| Pesanan bersamaan melebihi stok | Overselling | Transaksi stok atomik dan reservasi |
| Biaya produksi tidak diketahui | Harga jual tidak berkelanjutan | Catat biaya bahan, tenaga, kemasan, dan kanal |

---

## 13. Acceptance Criteria MVP / Definition of Done

SISAKAIN Market siap didemonstrasikan apabila:

1. Pengunjung dapat membuka katalog publik.
2. Produk aktual dapat ditampilkan dengan foto, detail, harga, dan status stok.
3. Admin dapat membuat dan mengubah listing.
4. Draft tidak muncul di katalog publik.
5. Produk habis tidak dapat dipesan.
6. Pembeli dapat mengirim pesanan dengan informasi minimum.
7. Sistem menghasilkan nomor pesanan unik.
8. Admin dapat melihat dan mengelola pesanan.
9. Status pesanan dan perubahan stok tercatat.
10. Snapshot harga saat order dibuat tersimpan.
11. Pembeli tidak dapat melihat data pesanan pengguna lain.
12. Produk dapat ditautkan ke batch produksi/material jika data tersedia.
13. Minimal satu produk nyata dapat ditunjukkan dalam demo, atau jika hanya prototipe, statusnya secara jelas diberi label non-sale.
14. Tim dapat membedakan jumlah pesanan, pembayaran terverifikasi, dan penjualan selesai.

---

## 14. Keputusan Terbuka

| ID | Pertanyaan | Rekomendasi awal |
|---|---|---|
| MK-Q01 | Apakah SISAKAIN menjadi perantara atau pemilik/penjual produk? | Gunakan satu pengelola katalog untuk MVP; kesepakatan komersial harus dibuat terpisah |
| MK-Q02 | Siapa yang memproduksi barang? | Tetapkan pengrajin/penjahit/mitra produksi |
| MK-Q03 | Siapa yang menerima pembayaran? | Tetapkan sesuai kepemilikan produk dan perjanjian |
| MK-Q04 | Apakah pembeli perlu akun? | Checkout tamu untuk MVP |
| MK-Q05 | Apakah pembayaran online wajib? | Tidak untuk baseline MVP; konfirmasi manual |
| MK-Q06 | Apakah pengiriman diatur oleh admin atau mitra? | Tentukan pada pilot |
| MK-Q07 | Produk awal apa yang dijual? | Satu atau beberapa produk yang benar-benar sudah diproduksi |
| MK-Q08 | Informasi asal material apa yang boleh dipublikasikan? | Hanya data yang disetujui pemilik material |
| MK-Q09 | Bagaimana stok produk custom/pesanan khusus dicatat? | Pisahkan made-to-stock dan made-to-order bila keduanya dipakai |
| MK-Q10 | Apakah platform multi-vendor diperlukan? | Tidak untuk MVP kecuali ada kebutuhan nyata |

---

## 15. Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 20 Desember 2026 | Pemisahan spesifikasi katalog dan pemesanan dari PRD induk; baseline katalog satu pengelola, checkout tamu, konfirmasi manual, stok, audit, dan keterlacakan produk. |
