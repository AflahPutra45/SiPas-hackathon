# SYSTEM ARCHITECTURE DOCUMENT
# SISAKAIN — Arsitektur Sistem, Backend Bersama, Data, dan Integrasi

| Atribut | Keterangan |
|---|---|
| Sistem | SISAKAIN — Sistem Pemanfaatan Sisa Kain Berbasis Visi Komputer dan Katalog Produk Olahan |
| Dokumen | System Architecture & Integration Specification |
| Versi | 1.0 — Draft untuk review teknis |
| Tanggal | 20 Desember 2026 |
| Status | Rancangan arsitektur; belum menjadi keputusan stack final |
| Aplikasi | SISAKAIN Measure dan SISAKAIN Market |
| Prinsip utama | Dua frontend, satu backend domain, satu sumber data bersama |
| Pemilik | Tim SISAKAIN / MJS |

> Dokumen ini menjelaskan bagaimana dua website terhubung melalui backend, data, autentikasi, penyimpanan media, dan alur material-ke-produk. Nama endpoint, tabel, dan teknologi adalah rancangan awal, bukan API atau sistem yang sudah tersedia.

---

## 1. Tujuan Arsitektur

1. Memastikan SISAKAIN Measure dan SISAKAIN Market tidak berkembang sebagai dua website yang terpisah secara data.
2. Menjaga satu sumber kebenaran (*single source of truth*) untuk pengguna, material lot, hasil pengukuran, pola, produksi, produk, stok, dan pesanan.
3. Membuat alur yang dapat ditelusuri dari sisa kain sampai produk yang dipasarkan.
4. Memisahkan proses kamera/computer vision dari transaksi katalog agar perubahan pada satu aplikasi tidak merusak aplikasi lain.
5. Menetapkan kontrol akses, privasi, validasi, audit, dan strategi deployment.
6. Menyediakan arsitektur yang cukup sederhana untuk MVP tetapi dapat berkembang jika pilot berhasil.

---

## 2. Ruang Lingkup Sistem

### 2.1 Komponen Dalam Cakupan

- Website SISAKAIN Measure.
- Website SISAKAIN Market.
- Backend/API bersama.
- Autentikasi dan otorisasi.
- Database relasional.
- Penyimpanan file/gambar.
- Modul material dan pengukuran.
- Modul pola dan fit-check.
- Modul produksi dan output.
- Modul katalog, stok, dan order.
- Audit log dan observabilitas minimum.

### 2.2 Di Luar Cakupan MVP

- AR native penuh dan layanan depth/LiDAR.
- ERP/POS mitra.
- Payment gateway.
- Integrasi kurir.
- Marketplace multi-vendor dengan settlement otomatis.
- Microservices kompleks, event streaming, dan data warehouse.
- Pemotongan otomatis atau integrasi mesin produksi.

---

## 3. Gambaran Arsitektur Tingkat Tinggi

```mermaid
flowchart TB
  subgraph CLIENTS[Client Applications]
    MEASURE[Website 1: SISAKAIN Measure\nCamera UI, calibration, segmentation, fit-check UI]
    MARKET[Website 2: SISAKAIN Market\nCatalog, product detail, checkout, admin UI]
  end

  subgraph PLATFORM[Shared SISAKAIN Platform]
    WEBAPI[Backend API / Application Layer]
    AUTH[Authentication & Authorization]
    MATERIAL[Material & Measurement Domain]
    PRODUCTION[Pattern, Fit-check & Production Domain]
    COMMERCE[Catalog, Inventory & Order Domain]
    AUDIT[Audit & Activity Log]
  end

  subgraph DATA[Shared Data Layer]
    DB[(Relational Database)]
    STORAGE[(Object/File Storage)]
  end

  MEASURE --> WEBAPI
  MARKET --> WEBAPI
  WEBAPI --> AUTH
  WEBAPI --> MATERIAL
  WEBAPI --> PRODUCTION
  WEBAPI --> COMMERCE
  WEBAPI --> AUDIT
  MATERIAL --> DB
  PRODUCTION --> DB
  COMMERCE --> DB
  AUDIT --> DB
  MATERIAL --> STORAGE
  PRODUCTION --> STORAGE
  COMMERCE --> STORAGE
```

### 3.1 Prinsip Pemisahan

- **Frontend terpisah:** Measure dioptimalkan untuk operator dan penggunaan kamera; Market dioptimalkan untuk katalog, pembeli, dan admin.
- **Backend bersama:** kedua frontend menggunakan kontrak API yang sama.
- **Database bersama:** data material dan produk tidak disalin secara manual antarwebsite.
- **Domain boundaries:** fungsi pengukuran, produksi, dan perdagangan dipisahkan secara logis dalam modul backend.
- **Satu deployment backend pada MVP:** tidak perlu microservices sebelum ada kebutuhan skala atau tim yang cukup untuk mengelolanya.

---

## 4. Arsitektur Komponen

### 4.1 SISAKAIN Measure Frontend

Tanggung jawab:
- Akses kamera melalui browser.
- Menampilkan live preview dan overlay panduan.
- Mengambil frame setelah tindakan pengguna.
- Menampilkan hasil deteksi marker dan kalibrasi.
- Menampilkan dan mengedit poligon kain serta area cacat.
- Menampilkan dimensi dan luas.
- Memilih pola dan menampilkan hasil fit-check.
- Mengirim metadata pengukuran, geometri, dan snapshot yang disetujui ke backend.

Pemrosesan citra yang sensitif terhadap latensi sebaiknya dimulai di sisi klien jika performa perangkat cukup. Jika tidak, tim dapat memindahkan sebagian pemrosesan ke layanan backend, tetapi harus menilai beban jaringan, privasi gambar, dan latensi.

### 4.2 SISAKAIN Market Frontend

Tanggung jawab:
- Menampilkan katalog publik.
- Menampilkan detail produk.
- Menyediakan form pemesanan.
- Menyediakan dashboard admin untuk listing, stok, kategori, dan order.
- Menampilkan status order yang sesuai dengan backend.
- Tidak mengakses tabel internal material secara langsung; informasi publik hanya diberikan melalui API yang memfilter data sensitif.

### 4.3 Backend API

Tanggung jawab:
- Memvalidasi permintaan kedua frontend.
- Menerapkan autentikasi dan otorisasi.
- Menjalankan aturan bisnis dan validasi status.
- Mengelola transaksi database.
- Menghasilkan nomor order unik.
- Mengatur URL penyimpanan media.
- Mencatat audit log.
- Menyediakan data agregat yang diperlukan dashboard.

### 4.4 Database

Gunakan basis data relasional sebagai baseline karena relasi material, pengukuran, pola, batch produksi, produk, dan order membutuhkan integritas referensial serta transaksi.

PostgreSQL merupakan opsi yang direkomendasikan, tetapi bukan keputusan wajib. Pilihan final mempertimbangkan kemampuan tim, hosting, backup, dan dukungan deployment.

### 4.5 Object Storage

Digunakan untuk:
- Snapshot pengukuran yang disetujui.
- Foto produk.
- Thumbnail dan aset katalog.
- Dokumen pendukung yang aksesnya dibatasi.

File tidak boleh disimpan sebagai blob besar langsung dalam record transaksi tanpa alasan teknis. Database menyimpan metadata dan storage key. Akses file privat menggunakan kontrol akses atau URL bertanda tangan yang kedaluwarsa.

---

## 5. Alur Data Utama

### 5.1 Material sampai Produk

```mermaid
flowchart LR
  A[Material Source] --> B[Material Lot]
  B --> C[Measurement Session]
  C --> D[Fit Check]
  D --> E[Human Approval]
  E --> F[Production Batch]
  F --> G[Production Output]
  G --> H[Product Listing]
  H --> I[Order]
  I --> J[Order Fulfillment]
```

### 5.2 Definisi Tiap Tahap

1. **Material source:** pihak atau lokasi asal sisa kain, misalnya konveksi atau unit produksi.
2. **Material lot:** satu batch material yang diterima dan dicatat.
3. **Measurement:** satu sesi pengukuran atas material lot; satu lot dapat diukur lebih dari sekali.
4. **Fit-check:** pemeriksaan kecocokan pola terhadap geometri kain hasil pengukuran.
5. **Human approval:** persetujuan/penolakan penjahit atau pemeriksa pola.
6. **Production batch:** kegiatan pengolahan satu atau beberapa material menjadi produk.
7. **Production output:** produk yang dihasilkan, jumlahnya, massa kain yang digunakan, residu, dan status mutu.
8. **Product listing:** entri katalog publik yang dibuat dari produk yang telah lolos pemeriksaan.
9. **Order:** transaksi/permintaan pembeli atas satu atau beberapa produk.
10. **Fulfillment:** proses pemenuhan dan penutupan order.

### 5.3 Aturan Keterlacakan

- Measurement wajib merujuk pada material lot.
- Fit-check wajib menyimpan versi pola dan versi algoritma.
- Persetujuan manusia wajib menyimpan identitas reviewer dan timestamp.
- Production batch mencatat material lot yang dipakai.
- Production output mencatat massa kain sisa yang benar-benar masuk ke produk dan massa residu.
- Product listing yang mengklaim asal material harus memiliki tautan ke production output/material lot.
- Order item menyimpan snapshot nama/SKU/harga saat transaksi agar perubahan katalog tidak mengubah riwayat order.
- Data internal mitra tidak otomatis ditampilkan ke pembeli.

---

## 6. Model Data Konseptual

Nama tabel dan field berikut adalah rancangan awal. Detail tipe data, index, constraint, dan migrasi ditentukan saat database dirancang.

### 6.1 Identitas dan Akses

| Entitas | Field inti | Catatan |
|---|---|---|
| `users` | id, name, email/phone, password_hash/provider_id, status, created_at | Akun pengguna |
| `roles` | id, role_name | Daftar peran |
| `user_roles` | user_id, role_id, scope_id | Relasi akun dan peran; scope dapat membatasi akses per lokasi |
| `workspaces` | id, name, source/partner_id, status | Opsional untuk memisahkan mitra/lokasi |

### 6.2 Material dan Pengukuran

| Entitas | Field inti | Catatan |
|---|---|---|
| `material_sources` | id, name, source_type, location, contact_ref, consent_status | Sumber material |
| `material_lots` | id, source_id, received_at, initial_weight_g, notes, condition, status | Batch kain |
| `measurements` | id, lot_id, method, marker_id, area_cm2, bbox_length_cm, bbox_width_cm, quality_status, measured_by, measured_at | Hasil pengukuran |
| `measurement_images` | id, measurement_id, storage_key, access_level, consent_ref | Snapshot pengukuran |
| `fabric_regions` | id, measurement_id, region_type, polygon_coordinates | Poligon kain atau area cacat |
| `calibration_configs` | id, marker_type, marker_size_mm, version, active | Konfigurasi marker |

### 6.3 Pola dan Produksi

| Entitas | Field inti | Catatan |
|---|---|---|
| `patterns` | id, product_type, name, version, seam_allowance, orientation_rules, status | Template pola |
| `pattern_pieces` | id, pattern_id, geometry, grainline, rotation_rules | Komponen pola |
| `fit_checks` | id, measurement_id, pattern_id, pattern_version, result, algorithm_version, created_at | Hasil pemeriksaan |
| `fit_reviews` | id, fit_check_id, reviewer_id, decision, reason, reviewed_at | Review manusia |
| `production_batches` | id, pattern_id, started_at, completed_at, producer_id, status | Kegiatan produksi |
| `production_materials` | production_batch_id, lot_id, used_weight_g | Relasi batch dengan lot dan massa terpakai |
| `production_outputs` | id, production_batch_id, product_id, quantity, material_weight_g, residue_weight_g, quality_status | Output produksi |

### 6.4 Katalog dan Pesanan

| Entitas | Field inti | Catatan |
|---|---|---|
| `categories` | id, name, slug, status | Kategori katalog |
| `products` | id, sku, name, category_id, description, price, stock, status, production_output_id | Master produk |
| `product_images` | id, product_id, storage_key, is_primary, alt_text | Media produk |
| `product_material_links` | product_id, lot_id, used_weight_g | Keterlacakan produk-ke-material; dapat diganti dengan relasi batch yang lebih sesuai |
| `orders` | id, order_number, buyer_name, buyer_contact, shipping_details, subtotal, shipping_cost, total, status, created_at | Header order |
| `order_items` | id, order_id, product_id, sku_snapshot, name_snapshot, quantity, unit_price_snapshot | Item order dan snapshot |
| `order_status_logs` | id, order_id, old_status, new_status, actor_id, reason, changed_at | Riwayat status |
| `inventory_movements` | id, product_id, order_id, movement_type, quantity, actor_id, created_at | Riwayat perubahan stok |
| `audit_logs` | id, actor_id, action, entity_type, entity_id, metadata, created_at | Audit umum |

### 6.5 Aturan Integritas

- Foreign key harus diterapkan pada relasi inti.
- Stok tidak boleh kurang dari nol.
- Harga dan kuantitas order disimpan sebagai snapshot saat order dibuat.
- Perubahan status order harus tervalidasi berdasarkan state machine.
- Data pengukuran tidak boleh kehilangan metode dan versi konfigurasi.
- File privat tidak boleh memiliki URL publik permanen tanpa kontrol akses.
- Penghapusan material yang sudah digunakan dalam produksi harus dibatasi; gunakan arsip/soft delete bila diperlukan.
- Perubahan massa, biaya, atau stok harus menyimpan aktor dan waktu perubahan.

---

## 7. Kontrak API Konseptual

Endpoint di bawah ini merupakan rancangan REST. Belum ada endpoint yang boleh dianggap tersedia sebelum diimplementasikan.

### 7.1 Autentikasi dan Pengguna

| Method | Endpoint | Tujuan |
|---|---|---|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Profil dan role aktif |
| GET | `/api/users` | Admin mengelola pengguna (jika dibutuhkan) |

### 7.2 Material dan Pengukuran

| Method | Endpoint | Tujuan |
|---|---|---|
| POST | `/api/material-lots` | Membuat lot |
| GET | `/api/material-lots` | Daftar lot sesuai izin |
| GET | `/api/material-lots/{id}` | Detail lot |
| POST | `/api/material-lots/{id}/measurements` | Menyimpan hasil pengukuran |
| GET | `/api/measurements/{id}` | Detail pengukuran |
| PATCH | `/api/measurements/{id}` | Memperbarui field yang boleh dikoreksi |
| POST | `/api/measurements/{id}/images` | Menautkan snapshot yang telah diunggah |
| GET | `/api/patterns` | Daftar pola |
| POST | `/api/measurements/{id}/fit-checks` | Membuat hasil fit-check |
| POST | `/api/fit-checks/{id}/review` | Persetujuan/penolakan manusia |

### 7.3 Produksi dan Keterlacakan

| Method | Endpoint | Tujuan |
|---|---|---|
| POST | `/api/production-batches` | Membuat batch produksi |
| GET | `/api/production-batches/{id}` | Detail batch |
| POST | `/api/production-batches/{id}/materials` | Mengaitkan lot dan massa yang digunakan |
| POST | `/api/production-batches/{id}/outputs` | Mencatat output produksi dan residu |

### 7.4 Katalog dan Order

| Method | Endpoint | Tujuan |
|---|---|---|
| GET | `/api/public/products` | Katalog publik |
| GET | `/api/public/products/{slug}` | Detail produk publik |
| POST | `/api/orders` | Membuat order |
| GET | `/api/orders/{order_number}` | Melihat status order dengan mekanisme aman |
| GET | `/api/admin/orders` | Daftar order admin |
| PATCH | `/api/admin/orders/{id}/status` | Perubahan status order |
| POST | `/api/admin/products` | Membuat produk |
| PATCH | `/api/admin/products/{id}` | Mengubah produk |
| POST | `/api/admin/products/{id}/publish` | Publikasi produk |
| POST | `/api/admin/products/{id}/archive` | Arsip produk |

### 7.5 Aturan API

- Semua input divalidasi di server; validasi frontend bukan satu-satunya pengaman.
- Endpoint admin memerlukan autentikasi dan role.
- Endpoint publik hanya mengirim field yang memang boleh ditampilkan.
- Gunakan pagination untuk daftar.
- Gunakan format error konsisten.
- Terapkan rate limiting pada login, upload, dan pembuatan order.
- Operasi order dan stok harus berada dalam transaksi database.
- Endpoint pembuatan order perlu idempotency key atau perlindungan terhadap submit ganda.
- File upload perlu pemeriksaan tipe, ukuran, dan autentikasi.
- Versi API perlu dipertimbangkan jika kontrak berubah setelah frontend digunakan.

---

## 8. State Machine dan Aturan Bisnis

### 8.1 Measurement Status

Status yang disarankan:
- `DRAFT`
- `CAPTURED`
- `CALIBRATED`
- `NEEDS_CORRECTION`
- `MEASURED`
- `FIT_CHECKED`
- `REVIEW_REQUIRED`
- `APPROVED`
- `REJECTED`
- `ARCHIVED`

Transisi status harus mencegah hasil yang belum terkalibrasi dianggap sebagai pengukuran kamera yang valid.

### 8.2 Product Status

- `DRAFT`
- `PUBLISHED`
- `SOLD_OUT`
- `ARCHIVED`
- `PROTOTYPE_NOT_FOR_SALE`

Produk prototipe tidak boleh menerima order kecuali admin mengubahnya ke status yang dapat dijual setelah pemeriksaan.

### 8.3 Order Status

- `PENDING_CONFIRMATION`
- `CONFIRMED`
- `AWAITING_PAYMENT`
- `PAYMENT_VERIFIED`
- `PROCESSING`
- `READY_FOR_DELIVERY`
- `COMPLETED`
- `REJECTED`
- `CANCELLED`

Transisi yang tidak valid harus ditolak oleh backend. Contoh: order tidak dapat menjadi `COMPLETED` sebelum status pemrosesan/pemenuhan yang diwajibkan selesai.

---

## 9. Keamanan, Privasi, dan Tata Kelola Data

### 9.1 Autentikasi dan Otorisasi

- Gunakan mekanisme autentikasi yang dikelola dengan benar.
- Password harus di-hash menggunakan algoritma yang sesuai; jangan pernah menyimpan plaintext.
- Terapkan role-based access control.
- Tambahkan scope/lokasi jika pengguna hanya boleh melihat data mitra tertentu.
- Pembeli hanya dapat melihat order miliknya melalui token/identitas aman; jangan hanya mengandalkan ID yang mudah ditebak.

### 9.2 Privasi Kamera dan Foto

- Live video diproses pada perangkat bila memungkinkan.
- Kamera hanya aktif selama sesi dan dihentikan setelah selesai.
- Snapshot hanya disimpan setelah pengguna mengonfirmasi.
- Informasi lokasi, wajah, dokumen, atau aktivitas personal yang tidak diperlukan harus dihindari dari frame.
- Foto internal mitra tidak boleh digunakan untuk katalog publik tanpa izin.

### 9.3 Privasi Pembeli dan Mitra

- Kumpulkan data pembeli seminimal mungkin.
- Batasi akses kontak dan alamat.
- Catat dasar izin penggunaan data mitra.
- Tetapkan masa retensi dan prosedur penghapusan.
- Jangan mempublikasikan nama mitra atau asal material yang bersifat rahasia tanpa persetujuan.

### 9.4 Kontrol Teknis

- HTTPS untuk seluruh lingkungan selain localhost development.
- Input validation dan output encoding.
- Proteksi CSRF sesuai strategi autentikasi.
- Proteksi XSS, SQL injection, IDOR, dan upload berbahaya.
- Rate limiting.
- Audit log.
- Backup dan uji restore.
- Secret disimpan dalam environment/secret manager, bukan repository.
- Pisahkan environment development, staging, dan production/demo.

---

## 10. Deployment dan Lingkungan

### 10.1 Lingkungan

| Environment | Tujuan | Data |
|---|---|---|
| Development | Pekerjaan harian developer | Data dummy/sintetis |
| Staging | Integrasi dan UAT sebelum demo | Data uji yang disetujui |
| Demo/Production | Demonstrasi kepada juri/mitra dan pilot terbatas | Data aktual dengan izin |

Jangan memakai data pribadi atau data produksi rahasia pada development tanpa izin.

### 10.2 Komponen Deployment

- Hosting frontend Measure.
- Hosting frontend Market.
- Backend/API.
- Database.
- Object storage.
- Domain dan HTTPS.
- Monitoring/logging dasar.
- Backup database dan file.

Frontend dapat berada pada subdomain berbeda, misalnya `measure.<domain>` dan `market.<domain>`, sementara API berada pada `api.<domain>`. Nama domain final belum ditetapkan.

### 10.3 CI/CD Minimum

1. Perubahan kode masuk ke version control.
2. Pull request/review dilakukan sebelum merge ke branch utama.
3. Build dan lint berjalan otomatis jika pipeline tersedia.
4. Unit/integration test dijalankan.
5. Deploy ke staging.
6. UAT dan smoke test.
7. Deploy demo/production dengan prosedur rollback.

---

## 11. Observabilitas dan Audit

Log minimum yang dibutuhkan:
- Login berhasil/gagal tanpa menyimpan password.
- Pembuatan dan perubahan material lot.
- Sesi pengukuran dan metode yang dipakai.
- Perubahan poligon/area cacat dan hasil fit-check.
- Persetujuan/penolakan penjahit.
- Pencatatan produksi dan massa material.
- Pembuatan/perubahan/publikasi produk.
- Perubahan stok.
- Pembuatan dan perubahan status order.
- Kegagalan API dan error integrasi.

Log tidak boleh menyalin informasi pribadi berlebihan atau menyimpan gambar sensitif di dalam teks log.

---

## 12. Kebutuhan Non-Fungsional Sistem

| Kategori | Kebutuhan |
|---|---|
| Konsistensi | Satu sumber data untuk material, produk, stok, dan order |
| Ketersediaan | Backend dan database tersedia selama sesi uji/demo yang dijadwalkan |
| Performa | Target respons disepakati setelah hosting dan volume uji diketahui; operasi katalog harus terasa responsif |
| Keamanan | Akses role dan data privat diverifikasi melalui test case |
| Integritas | Transaksi order/stok atomik dan foreign key untuk relasi inti |
| Maintainability | Modul dan kontrak API terdokumentasi; hindari duplikasi business logic di dua frontend |
| Portabilitas | Frontend diuji pada perangkat target; kamera tidak boleh diklaim kompatibel universal tanpa matriks tes |
| Backup | Database dan media memiliki jadwal backup serta uji pemulihan |
| Auditability | Perubahan penting menyimpan aktor dan timestamp |
| Extensibility | Modul pembayaran/kurir dapat ditambahkan tanpa merombak domain material |

---

## 13. Strategi Pengujian Integrasi

### 13.1 Pengujian Antar-Modul

1. Material lot dibuat melalui Measure.
2. Hasil pengukuran disimpan melalui API.
3. Fit-check disimpan bersama versi pola.
4. Reviewer memberi keputusan.
5. Production batch mengaitkan lot dan massa terpakai.
6. Production output mencatat produk dan residu.
7. Admin Market membuat listing yang terkait output produksi.
8. Pembeli membuat order.
9. Admin mengubah status order.
10. Dashboard menampilkan jumlah material, produk, dan pesanan secara konsisten.

### 13.2 Skenario Uji Penting

- Measure tidak dapat mengakses API: hasil lokal tidak boleh hilang sebelum pengguna diberi pilihan retry/simpan draft.
- Upload gambar gagal: metadata pengukuran tidak boleh menunjuk storage key yang tidak ada.
- Produk tidak memiliki output produksi atau status mutu: publikasi harus mengikuti kebijakan produk yang telah disepakati.
- Stok berubah saat checkout bersamaan: hanya jumlah yang tersedia boleh dikonfirmasi.
- User tanpa role admin memanggil endpoint admin: backend menolak.
- Pembeli mencoba membuka order lain: backend menolak.
- Snapshot harga lama dibuka setelah harga katalog berubah: order lama tetap menunjukkan harga saat dibuat.

### 13.3 Uji Keterlacakan

Pilih satu contoh alur dari material lot sampai produk dan pastikan:
- Sumber material tercatat.
- Hasil pengukuran terkait dengan lot yang benar.
- Versi pola dan hasil fit-check dapat ditelusuri.
- Massa kain yang dipakai dan residu dicatat.
- Produk listing merujuk pada output produksi yang sesuai.
- Data internal yang sensitif tidak ikut tampil di halaman publik.

---

## 14. Roadmap Teknis yang Disarankan

| Tahap | Pekerjaan | Output |
|---|---|---|
| Fondasi | Konfirmasi model operasional, role, stack, domain, dan data minimum | Keputusan arsitektur yang disetujui |
| Backend dasar | Auth, role, material lot, product, order, audit | API dan database awal |
| Measure MVP | Kamera, marker, kalibrasi, segmentasi terbantu, penyimpanan hasil | Alur pengukuran dapat diuji |
| Pattern/production | Pola awal, fit-check terbatas, review, production batch/output | Keterhubungan material ke produksi |
| Market MVP | Katalog, detail, admin listing, checkout order, stok manual terkontrol | Alur pemesanan demo |
| Integrasi | Hubungkan lot, measurement, production output, listing, order | Demo ujung-ke-ujung |
| Validasi | Uji perangkat, akurasi, keamanan, kegunaan, dan operasional | Test report dan daftar perbaikan |

Urutan dapat dijalankan paralel jika kapasitas tim mencukupi, tetapi integrasi backend dan data model harus disepakati sejak awal.

---

## 15. Pembagian Tanggung Jawab Teknis

| Peran | Tanggung jawab utama |
|---|---|
| Product Owner/Project Lead | Ruang lingkup, prioritas, validasi mitra, pengambilan keputusan |
| Computer Vision Lead | Kamera, marker, kalibrasi, segmentasi, pengukuran, evaluasi |
| Frontend Lead | UI Measure dan Market, aksesibilitas, integrasi API |
| Backend/Database Lead | API, skema data, autentikasi, role, transaksi, audit |
| Business/Research Lead | BMC, wawancara, harga, biaya, pasar, dampak |
| Textile/Production Expert | SOP kain, pola, seam allowance, mutu, persetujuan fit-check |
| QA/Documentation | Test plan, test case, bug log, dokumentasi, bukti demo |

Satu anggota dapat memegang beberapa tanggung jawab bila kompetensinya memadai. Namun, setiap domain harus memiliki penanggung jawab yang jelas.

---

## 16. Keputusan Arsitektur yang Masih Terbuka

| ID | Keputusan | Rekomendasi awal |
|---|---|---|
| SA-Q01 | Framework frontend | Pilih stack yang paling dikuasai tim; konsisten untuk dua website |
| SA-Q02 | Backend framework | Pilih teknologi yang dapat dikelola tim dan mendukung REST API |
| SA-Q03 | Database | PostgreSQL atau relational DB setara |
| SA-Q04 | Object storage | Gunakan storage terpisah dari database |
| SA-Q05 | Domain/deployment | Subdomain Measure, Market, dan API bila memungkinkan |
| SA-Q06 | Pemrosesan computer vision | Mulai dari browser/client; pindahkan jika performa tidak cukup |
| SA-Q07 | Autentikasi | Backend sebagai sumber kebenaran role dan session |
| SA-Q08 | Buyer account | Guest checkout MVP; akun dapat ditambahkan kemudian |
| SA-Q09 | Payment | Konfirmasi manual MVP |
| SA-Q10 | Retensi foto | Tetapkan berdasarkan izin mitra dan tujuan audit |
| SA-Q11 | Multi-tenant/workspace | Tambahkan scope jika lebih dari satu mitra/lokasi menggunakan sistem |
| SA-Q12 | Observabilitas | Log terstruktur, audit log, monitoring dasar |

---

## 17. Definition of Done Sistem Terintegrasi

Sistem SISAKAIN dapat dianggap terintegrasi untuk demonstrasi apabila:

1. Dua frontend dapat diakses melalui URL masing-masing.
2. Keduanya menggunakan backend dan identitas data yang sama.
3. Autentikasi dan role berlaku konsisten.
4. Material lot dapat dibuat dan dilihat sesuai izin.
5. Measurement dan fit-check tersimpan pada lot yang benar.
6. Penjahit dapat memberi keputusan review.
7. Production batch dapat mengaitkan lot dan mencatat massa kain yang dipakai.
8. Production output dapat menghasilkan record produk.
9. Produk dapat dipublikasikan oleh admin Market setelah syarat listing dipenuhi.
10. Pembeli dapat membuat order.
11. Update stok dan status order konsisten.
12. Audit log tersedia untuk aktivitas penting.
13. Satu alur material-ke-produk-ke-order dapat didemonstrasikan.
14. Hak akses publik dan privat telah diuji.
15. Data simulasi dibedakan dari data aktual.

---

## 18. Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 20 Desember 2026 | Pemisahan dokumen arsitektur dari PRD induk; menetapkan dua frontend, backend bersama, model data konseptual, API, keamanan, deployment, integrasi, dan keputusan terbuka. |
