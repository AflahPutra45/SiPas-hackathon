# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# SISAKAIN MEASURE — Website Pengukuran Sisa Kain

| Atribut | Keterangan |
|---|---|
| Produk | SISAKAIN Measure |
| Dokumen | Product Requirements Document — Measurement Website |
| Versi | 1.0 — Draft terpisah untuk validasi tim |
| Tanggal | 20 Desember 2026 |
| Status | Spesifikasi produk awal; beberapa keputusan teknis masih perlu dikonfirmasi |
| Induk sistem | SISAKAIN — Sistem Pemanfaatan Sisa Kain Berbasis Visi Komputer dan Katalog Produk Olahan |
| Platform | Aplikasi web responsif, dengan prioritas penggunaan melalui kamera ponsel |
| Pengguna utama | Operator konveksi, penjahit/pemeriksa pola, pengrajin, administrator |
| Ketergantungan | Backend, autentikasi, basis data, dan penyimpanan media bersama SISAKAIN |

> **Keputusan baseline MVP:** pengalaman kamera langsung (*live camera*) dengan marker kalibrasi planar. Pendekatan ini ditujukan untuk memberi pengalaman interaksi pengukuran yang menyerupai aplikasi Measure, tetapi bukan implementasi AR 3D penuh atau salinan kemampuan ARKit/LiDAR. Website akan mengakses kamera melalui browser, mengidentifikasi marker dan bidang kain, kemudian menampilkan estimasi ukuran pada overlay. Pilihan ini masih harus disetujui tim dan diuji pada perangkat target.

---

## 1. Ringkasan Produk

### 1.1 Tujuan Produk

SISAKAIN Measure adalah aplikasi web operasional yang membantu pengguna mengidentifikasi dan memperkirakan dimensi bidang sisa kain melalui kamera ponsel. Hasil pengukuran digunakan sebagai informasi awal untuk menilai apakah material dapat dipertimbangkan bagi pola produk tertentu. Sistem juga menyediakan pencatatan hasil pengukuran agar material dapat ditelusuri pada proses produksi dan katalog SISAKAIN.

Aplikasi ini tidak menggantikan penjahit atau operator. Hasil pengukuran dan rekomendasi kecocokan pola merupakan alat bantu keputusan. Pemeriksaan akhir dan persetujuan pemotongan tetap dilakukan oleh orang yang kompeten.

### 1.2 Masalah Pengguna

- Sisa kain memiliki ukuran dan bentuk yang beragam.
- Pemeriksaan dimensi secara manual berpotensi membutuhkan waktu dan menghasilkan pencatatan yang tidak konsisten.
- Luas kain tidak selalu menggambarkan apakah pola produk dapat ditempatkan pada material.
- Area cacat, arah serat, kelonggaran jahitan, dan bentuk pola dapat memengaruhi kelayakan penggunaan kain.
- Data hasil pemeriksaan sering kali perlu dihubungkan dengan batch material dan produk yang dihasilkan.

Masalah tersebut masih harus divalidasi melalui observasi dan wawancara dengan calon mitra. PRD ini menjelaskan solusi yang direncanakan, bukan bukti bahwa semua masalah telah ditemukan pada mitra tertentu.

### 1.3 Sasaran MVP

1. Pengguna dapat membuat catatan material/lot baru.
2. Pengguna dapat membuka kamera belakang ponsel melalui browser pada perangkat yang didukung.
3. Pengguna mendapat panduan penataan kain dan marker kalibrasi.
4. Sistem dapat mendeteksi marker, memeriksa kelayakannya, dan menentukan skala bidang.
5. Pengguna dapat mengambil frame, mengidentifikasi batas kain, dan mengoreksi poligon secara manual.
6. Sistem dapat menampilkan estimasi panjang, lebar bounding box, luas bidang, area cacat, dan luas bersih.
7. Pengguna dapat memilih pola digital awal dan menjalankan pemeriksaan kecocokan terbatas.
8. Penjahit dapat menyetujui, menolak, atau meminta pemeriksaan ulang.
9. Hasil tersimpan bersama metode pengukuran, konfigurasi marker, status kualitas, dan riwayat koreksi.
10. Pengguna tetap dapat memakai input manual sebagai fallback, dengan metode yang ditandai secara eksplisit.

### 1.4 Di Luar Cakupan MVP

- AR 3D penuh seperti aplikasi native Apple Measure.
- Penggunaan wajib sensor LiDAR, ARKit, atau WebXR.
- Pengukuran kain yang digantung, terlipat tebal, menggulung, atau tidak berada pada satu bidang.
- Identifikasi otomatis semua jenis serat dan komposisi kain.
- Deteksi otomatis seluruh jenis cacat tekstil.
- Pengembangan pola jahit dari nol.
- Optimasi nesting universal untuk semua desain, bentuk, orientasi, dan jumlah komponen pola.
- Pemotongan otomatis, kendali mesin jahit, atau kendali mesin produksi.
- Klaim presisi industri sebelum validasi teknis.

---

## 2. Pengguna, Persona, dan Hak Akses

### 2.1 Persona

**Operator konveksi**
- Mendaftarkan sisa kain dan menjalankan proses pengukuran.
- Membutuhkan alur singkat, instruksi visual, dan hasil yang dapat dikoreksi.
- Dapat menghadapi variasi kualitas kamera, pencahayaan, latar, dan kondisi kain.

**Penjahit/pemeriksa pola**
- Menilai apakah semua komponen pola dapat dipotong dengan aturan teknis yang sesuai.
- Membutuhkan tampilan kontur kain, area cacat, seam allowance, dan arah serat jika relevan.
- Berwenang memberi persetujuan akhir terhadap rekomendasi sistem.

**Pengrajin/mitra produksi**
- Melihat informasi material yang tersedia dan hasil fit-check.
- Mencatat pemakaian material dan hasil produksi jika diberi hak akses.

**Administrator**
- Mengatur akun, marker, pola, dan konfigurasi dasar.
- Memantau catatan pengukuran dan aktivitas pengguna.

### 2.2 Hak Akses Minimum

| Aksi | Operator | Penjahit | Pengrajin | Admin |
|---|---:|---:|---:|---:|
| Membuat material lot | Ya | Ya | Terbatas | Ya |
| Memulai sesi kamera | Ya | Ya | Terbatas | Ya |
| Mengoreksi poligon kain | Ya | Ya | Tidak | Ya |
| Menandai area cacat | Ya | Ya | Tidak | Ya |
| Menjalankan fit-check | Ya | Ya | Terbatas | Ya |
| Menyetujui/menolak fit-check | Tidak | Ya | Jika kompeten dan diberi izin | Ya |
| Melihat riwayat pengukuran | Sesuai lokasi/akses | Sesuai penugasan | Sesuai material | Ya |
| Mengubah konfigurasi marker/pola | Tidak | Terbatas | Tidak | Ya |

Hak akses final harus mengikuti struktur mitra dan sistem autentikasi bersama SISAKAIN.

---

## 3. Prinsip dan Asumsi Teknis

### 3.1 Asumsi Kerja

| ID | Asumsi | Cara validasi |
|---|---|---|
| A-01 | Kain dibentangkan pada permukaan relatif datar | Uji SOP penataan kain |
| A-02 | Marker dan kain berada pada bidang yang sama | Uji posisi marker dan pemeriksaan operator |
| A-03 | Browser target mendukung akses kamera | Matriks uji perangkat/browser |
| A-04 | Website diakses melalui HTTPS | Uji deployment dan permission kamera |
| A-05 | Pengguna dapat melakukan koreksi manual | Uji kegunaan dengan operator |
| A-06 | Pola awal sudah dibuat dan diverifikasi penjahit | Pemeriksaan pola sebelum dimasukkan ke sistem |
| A-07 | Produk awal dibatasi pada satu kategori yang dipilih tim | Konfirmasi pengrajin/mitra |

### 3.2 Prinsip Desain

1. **Planar measurement first.** Sistem mengukur bidang kain pada satu permukaan, bukan jarak objek bebas dalam ruang 3D.
2. **Human-in-the-loop.** Pengguna dapat mengoreksi kontur; penjahit menyetujui keputusan fit-check.
3. **Fail safely.** Jika marker, frame, atau segmentasi tidak layak, sistem harus menampilkan “perlu diulang/perlu review”, bukan menghasilkan ukuran yang tampak pasti.
4. **Transparent method.** Setiap hasil diberi label `CAMERA_ASSISTED` atau `MANUAL_INPUT`.
5. **No false precision.** Tampilkan satuan, pembulatan, dan indikator kualitas; jangan menampilkan desimal berlebihan.
6. **Minimal image retention.** Video langsung tidak dikirim atau disimpan terus-menerus. Hanya frame yang dipilih dan disetujui pengguna yang disimpan bila diperlukan.

### 3.3 Rekomendasi Marker

- Gunakan marker fidusial persegi yang memiliki ID dan geometri yang dapat dideteksi.
- Ukuran fisik marker harus diketahui, diukur ulang, dan disimpan sebagai konfigurasi.
- Rekomendasi prototipe awal dapat memakai sisi luar 100 mm, tetapi ukuran final harus ditetapkan setelah uji keterbacaan dan jarak kamera.
- Marker sebaiknya dicetak pada bahan kaku, datar, dan matte.
- Marker tidak boleh tertutup, melengkung, atau berada pada ketinggian/bidang yang berbeda dari kain.
- Sistem harus memeriksa ukuran marker dalam frame, sudut, blur, dan kelengkapan deteksi.

---

## 4. Alur Pengguna Utama

```mermaid
flowchart TD
  A[Buka SISAKAIN Measure] --> B[Login / pilih lokasi kerja]
  B --> C[Buat atau pilih material lot]
  C --> D[Tampilkan panduan penataan kain]
  D --> E[Pengguna memberi izin kamera]
  E --> F{Kamera tersedia?}
  F -- Tidak --> G[Gunakan input manual]
  F -- Ya --> H[Live camera preview]
  H --> I[Deteksi marker]
  I --> J{Marker valid?}
  J -- Tidak --> K[Tampilkan instruksi koreksi]
  K --> H
  J -- Ya --> L[Kalibrasi perspektif dan skala]
  L --> M[Ambil frame]
  M --> N[Deteksi kandidat kontur kain]
  N --> O[Pengguna koreksi poligon dan area cacat]
  O --> P[Hitung dimensi dan luas]
  P --> Q[Pilih pola produk]
  Q --> R[Fit-check terbatas]
  R --> S{Hasil pemeriksaan}
  S -- Muat --> T[Review penjahit]
  S -- Tidak muat --> U[Simpan hasil tidak muat]
  S -- Perlu review --> V[Review manual]
  T --> W[Simpan catatan pengukuran]
  U --> W
  V --> W
  G --> W
```

### 4.1 Alur Normal

1. Operator membuat atau memilih material lot.
2. Sistem menampilkan instruksi untuk membentangkan kain, menyingkirkan benda yang menutupi kain, dan menempatkan marker.
3. Operator memberi izin kamera.
4. Sistem menampilkan live preview dan memilih kamera belakang bila tersedia.
5. Sistem mendeteksi marker dan memberi status kalibrasi.
6. Setelah marker dinyatakan valid, operator mengambil frame.
7. Sistem menampilkan kandidat kontur kain.
8. Operator memperbaiki titik poligon dan menandai area yang tidak layak.
9. Sistem menghitung dimensi dan luas.
10. Operator memilih pola.
11. Sistem menjalankan pemeriksaan kecocokan sesuai batas algoritma.
12. Penjahit meninjau dan memberi keputusan.
13. Hasil disimpan ke material lot.

### 4.2 Alur Gagal dan Fallback

- Kamera ditolak/tidak tersedia: tawarkan input ukuran manual, tetapi beri label metode manual.
- Marker tidak terdeteksi: minta pengguna memperbaiki pencahayaan, jarak, sudut, dan posisi marker.
- Marker terlalu kecil/blur/terpotong: jangan melanjutkan pengukuran otomatis.
- Kain berlipat atau tidak planar: minta pengguna meratakan kain; jika tidak memungkinkan, batasi ke pengukuran manual dan tandai sebagai pengecualian.
- Kontur otomatis tidak tepat: pengguna mengoreksi poligon.
- Algoritma fit-check tidak menemukan solusi dalam ruang pencarian MVP: tampilkan “tidak ditemukan penempatan dalam aturan uji” atau “perlu review”, bukan klaim matematis universal.

---

## 5. Kebutuhan Fungsional

Prioritas: **Must** = wajib untuk MVP; **Should** = penting tetapi dapat menyusul; **Could** = pengembangan lanjutan.

### 5.1 Material Lot

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| MAT-01 | Operator dapat membuat material lot | Must | ID unik dan waktu pembuatan tersimpan |
| MAT-02 | Lot menyimpan sumber material dan catatan kondisi | Must | Form memvalidasi field wajib yang disepakati |
| MAT-03 | Lot dapat menyimpan massa awal dalam gram | Should | Nilai numerik positif dan satuan konsisten |
| MAT-04 | Lot memiliki status operasional | Must | Status tersedia, diperiksa, dipakai, diarsipkan |
| MAT-05 | Pengguna dapat membuka detail lot | Must | Informasi material dan pengukuran terkait tampil |

### 5.2 Kamera Langsung

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| CAM-01 | Meminta izin kamera setelah tindakan pengguna | Must | Permission browser muncul setelah tombol mulai ditekan |
| CAM-02 | Menampilkan live preview | Must | Preview berjalan pada perangkat yang didukung |
| CAM-03 | Memilih kamera belakang bila tersedia | Must | `facingMode: environment` digunakan sebagai preferensi; fallback tersedia |
| CAM-04 | Menghentikan kamera setelah sesi selesai | Must | Semua media track dihentikan saat keluar/selesai |
| CAM-05 | Menampilkan panduan overlay | Must | Panduan marker dan penataan kain terlihat jelas |
| CAM-06 | Mengambil/bekukan frame | Must | Frame dapat dianalisis tanpa stream terus-menerus |
| CAM-07 | Menangani kamera ditolak/tidak tersedia | Must | Pesan jelas dan fallback manual muncul |
| CAM-08 | Memilih kamera lain | Should | Pengguna dapat mengganti kamera tanpa kehilangan lot |
| CAM-09 | Menilai kualitas frame dasar | Should | Sistem memberi peringatan blur, gelap, atau marker tidak utuh |

### 5.3 Kalibrasi dan Transformasi

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| CAL-01 | Mendeteksi marker yang didukung | Must | ID dan empat sudut ditemukan pada sampel uji |
| CAL-02 | Menggunakan ukuran fisik marker dari konfigurasi | Must | Nilai marker dapat dilihat admin dan tidak hard-coded tersembunyi |
| CAL-03 | Menghitung transformasi perspektif bidang | Must | Empat sudut marker dipetakan ke koordinat fisik |
| CAL-04 | Menolak marker yang tidak layak | Must | Marker terpotong, terlalu kecil, blur, atau tertutup ditolak |
| CAL-05 | Menampilkan status kalibrasi | Must | Belum dikalibrasi/berhasil/gagal/perlu ulang |
| CAL-06 | Menyimpan versi konfigurasi kalibrasi | Should | Setiap pengukuran dapat ditelusuri ke konfigurasi |
| CAL-07 | Membandingkan marker kedua untuk validasi konsistensi | Could | Dapat ditambahkan setelah baseline stabil |

**Transformasi:** empat titik marker digunakan untuk menghitung homography dari koordinat citra ke koordinat bidang fisik. Titik poligon kain kemudian diproyeksikan ke koordinat bidang tersebut. Homography valid untuk bidang planar; teknik ini tidak mengoreksi lipatan, permukaan melengkung, kain bertumpuk, atau variasi kedalaman.

### 5.4 Segmentasi Kain dan Koreksi Manual

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| SEG-01 | Sistem menghasilkan kandidat batas kain | Must | Kontur awal terlihat di atas frame |
| SEG-02 | Pengguna dapat menambah titik poligon | Must | Titik baru dapat ditempatkan dan disimpan |
| SEG-03 | Pengguna dapat memindah/menghapus titik | Must | Bentuk poligon berubah sesuai edit |
| SEG-04 | Pengguna dapat menandai area cacat | Must | Area cacat disimpan sebagai region terpisah |
| SEG-05 | Luas bersih dihitung setelah area cacat dikeluarkan | Must | Perhitungan mengurangi seluruh region cacat valid |
| SEG-06 | Pengguna dapat mengulang deteksi | Should | Kontur kandidat dapat dibuat ulang tanpa membuat lot baru |
| SEG-07 | Model khusus deteksi cacat tekstil otomatis | Could / out of MVP | Hanya setelah dataset tersedia dan diuji |

### 5.5 Pengukuran

Sistem menampilkan:
- Panjang dan lebar bounding box dalam cm.
- Luas poligon kain dalam cm².
- Luas area cacat yang ditandai.
- Luas bersih setelah area cacat dikeluarkan.
- Metode pengukuran.
- Status kualitas pengukuran.
- Tanggal, operator, dan referensi marker.

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| MEA-01 | Mengubah koordinat poligon ke skala fisik | Must | Hasil dapat dibandingkan dengan pengukuran referensi |
| MEA-02 | Menghitung bounding box | Must | Panjang/lebar tampil dalam cm |
| MEA-03 | Menghitung luas poligon | Must | Luas tampil dalam cm² |
| MEA-04 | Menghitung luas bersih | Must | Area cacat dikeluarkan dari luas bidang |
| MEA-05 | Menampilkan indikator kualitas | Must | Pengukuran valid/perlu review/gagal terlihat |
| MEA-06 | Menyimpan metode otomatis atau manual | Must | Sumber ukuran tidak tertukar |
| MEA-07 | Mengizinkan koreksi dimensi manual dengan catatan | Should | Perubahan tercatat dalam riwayat |

**Catatan:** luas yang lebih besar daripada luas pola tidak berarti pola pasti dapat dipotong. Kesesuaian bentuk dan penempatan pola harus diuji secara terpisah.

### 5.6 Pencocokan Pola (Fit-check)

Setiap pola digital harus memiliki:
- ID, nama, kategori produk, dan versi.
- Geometri setiap komponen pola.
- Seam allowance yang telah ditentukan.
- Grainline/orientasi kain jika relevan.
- Aturan rotasi yang diizinkan.
- Catatan validasi penjahit.

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| FIT-01 | Memilih pola yang tersedia | Must | Nama dan versi pola tampil |
| FIT-02 | Memeriksa semua komponen pola | Must | Tidak ada komponen wajib yang dilewati |
| FIT-03 | Memperhitungkan seam allowance | Must | Geometri pemeriksaan sesuai konfigurasi pola |
| FIT-04 | Mematuhi orientasi dan batas rotasi | Must | Rotasi terlarang tidak digunakan |
| FIT-05 | Menampilkan status MUAT/TIDAK MUAT/PERLU REVIEW | Must | Status disertai alasan ringkas |
| FIT-06 | Menampilkan overlay posisi pola | Should | Pengguna dapat meninjau posisi hasil pencarian |
| FIT-07 | Penjahit dapat menyetujui/menolak | Must | Status reviewer dan alasan tersimpan |
| FIT-08 | Optimasi nesting kompleks | Could | Bukan syarat MVP |

Definisi status:
- **MUAT:** ditemukan penempatan seluruh komponen dalam batas aturan algoritma; tetap menunggu persetujuan penjahit.
- **TIDAK MUAT:** tidak ditemukan penempatan dalam ruang pencarian MVP. Ini bukan bukti bahwa tidak ada konfigurasi apa pun di luar ruang pencarian.
- **PERLU REVIEW:** citra, geometri, area cacat, atau kualitas hasil tidak cukup meyakinkan.

### 5.7 Riwayat dan Ekspor

| ID | Requirement | Prioritas | Acceptance criteria |
|---|---|---|---|
| HIS-01 | Menyimpan hasil pengukuran | Must | Record memiliki ID dan timestamp |
| HIS-02 | Menampilkan riwayat per material lot | Must | Semua sesi pengukuran terkait dapat dibuka |
| HIS-03 | Menyimpan versi pola dan algoritma | Should | Hasil lama dapat ditafsirkan sesuai versi saat diuji |
| HIS-04 | Mengekspor ringkasan pengukuran | Could | PDF/CSV ditambahkan jika dibutuhkan mitra |

---

## 6. Data yang Disimpan

Setiap hasil pengukuran minimal menyimpan:

| Kelompok | Field |
|---|---|
| Identitas | measurement_id, material_lot_id, operator_id |
| Waktu | captured_at, measured_at, created_at |
| Metode | measurement_method (`CAMERA_ASSISTED` / `MANUAL_INPUT`) |
| Perangkat | device/browser metadata minimum yang diperlukan |
| Marker | marker_id, physical_size_mm, calibration_version |
| Geometri | fabric_polygon, defect_regions, coordinate_system |
| Hasil | bbox_length_cm, bbox_width_cm, gross_area_cm2, defect_area_cm2, net_area_cm2 |
| Kualitas | quality_status, quality_flags, confidence/quality metrics jika tersedia |
| Fit-check | pattern_id, pattern_version, fit_result, algorithm_version |
| Review | reviewer_id, review_status, review_reason, reviewed_at |
| Media | storage_key untuk frame yang disimpan dengan persetujuan |

Gambar video langsung tidak disimpan. Penyimpanan snapshot dilakukan hanya setelah pengguna memilih simpan/konfirmasi dan sesuai izin mitra.

---

## 7. Kebutuhan Non-Fungsional

| Area | Requirement |
|---|---|
| Kompatibilitas | Uji pada browser/perangkat target yang benar-benar tersedia; jangan menyatakan universal compatibility tanpa hasil tes |
| Keamanan kamera | Akses kamera memerlukan HTTPS/secure context dan izin eksplisit pengguna |
| Privasi | Kamera hanya aktif selama sesi; semua track dihentikan setelah selesai |
| Performa | Preview dan interaksi overlay harus tetap responsif pada perangkat target; target numerik ditetapkan setelah baseline perangkat diukur |
| Akurasi | Toleransi dimensi dan luas harus ditetapkan bersama penjahit/domain expert sebelum uji penerimaan |
| Aksesibilitas | Tombol memiliki label, kontras memadai, instruksi tidak hanya mengandalkan warna |
| Ketahanan | Kegagalan deteksi tidak boleh menghapus lot atau hasil sebelumnya |
| Audit | Koreksi manual dan keputusan reviewer disimpan |
| Skalabilitas | Algoritma berat dapat dipisahkan sebagai worker/service bila performa browser tidak memadai |

---

## 8. UX dan Layar

### 8.1 Layar Minimum

1. **Login/akses kerja:** autentikasi dan pemilihan lokasi atau workspace bila diperlukan.
2. **Dashboard pengukuran:** ringkasan lot dan sesi terbaru.
3. **Buat material lot:** sumber, catatan, kondisi, massa awal jika diketahui.
4. **Instruksi penataan:** visual posisi kain, marker, kamera, dan batasan bidang datar.
5. **Live camera:** preview, overlay panduan, status marker, tombol capture, dan tombol batal.
6. **Review kontur:** gambar diam, poligon kain, penanda cacat, tool edit.
7. **Hasil pengukuran:** panjang, lebar, luas, luas bersih, kualitas, metode.
8. **Pilih pola:** daftar pola dan versi.
9. **Hasil fit-check:** overlay, status, alasan, dan tindakan review.
10. **Persetujuan penjahit:** setuju/tolak/perlu pemeriksaan ulang beserta alasan.
11. **Detail material:** seluruh pengukuran, fit-check, dan hubungan produksi.

### 8.2 Prinsip Interaksi

- Tombol mulai kamera harus dipicu tindakan pengguna.
- Selalu tampilkan status kamera aktif.
- Berikan petunjuk tekstual dan visual untuk memperbaiki frame.
- Jangan menampilkan hasil tanpa satuan.
- Tampilkan bahwa hasil adalah estimasi.
- Status “perlu review” harus dianggap hasil yang valid, bukan error tersembunyi.
- Sediakan pembatalan dan pengambilan ulang.

---

## 9. Strategi Pengujian dan Validasi

### 9.1 Dataset Uji Awal

Bangun sampel yang mencakup variasi:
- Warna kain terang dan gelap.
- Tekstur polos dan bermotif.
- Bentuk persegi, memanjang, dan tidak beraturan.
- Kain tipis dan lebih tebal sesuai sampel mitra.
- Kondisi pencahayaan berbeda tetapi masih dalam SOP.
- Frame dengan marker utuh, kecil, miring, blur, dan sebagian tertutup.

Jumlah sampel ditentukan berdasarkan akses material dan kemampuan pengujian. Contoh target 30 sampel dapat dipakai untuk pilot awal, tetapi bukan angka wajib dan bukan dasar klaim statistik populasi.

### 9.2 Protokol Pengukuran

1. Ukur dimensi sampel dengan alat ukur referensi yang disepakati.
2. Catat kondisi kain dan bentuknya.
3. Ambil citra melalui website dengan prosedur yang sama.
4. Catat ukuran sistem sebelum koreksi manual.
5. Catat hasil setelah koreksi operator.
6. Bandingkan terhadap referensi.
7. Ulangi pengukuran untuk sebagian sampel guna melihat repeatability.
8. Catat kegagalan, alasan pengulangan, dan waktu yang dibutuhkan.

### 9.3 Metrik

- **MAE panjang/lebar:** rata-rata nilai absolut selisih estimasi dan referensi dalam cm.
- **Percentage error:** selisih relatif terhadap ukuran referensi; hati-hati ketika nilai referensi sangat kecil.
- **Area error:** selisih luas estimasi dengan luas referensi.
- **Calibration success rate:** proporsi frame yang menghasilkan kalibrasi valid.
- **Manual correction rate:** proporsi sesi yang membutuhkan koreksi poligon.
- **False-fit rate:** proporsi hasil “MUAT” yang ditolak penjahit atau gagal pada uji potong.
- **Measurement time:** waktu dari mulai sesi sampai hasil tersimpan.
- **Repeatability:** variasi hasil ketika sampel sama diukur berulang dengan prosedur sama.

### 9.4 Kriteria Kelulusan

Nilai ambang numerik tidak boleh ditentukan sembarang. Tim harus:
1. Meminta penjahit menetapkan toleransi ukuran untuk pola awal.
2. Mengukur baseline metode manual.
3. Menetapkan ambang error dan tingkat false-fit yang dapat diterima sebelum uji utama.
4. Mencatat seluruh hasil, termasuk hasil yang gagal.
5. Memisahkan hasil sebelum dan setelah koreksi manual.

Pengukuran hanya dapat dianggap tervalidasi pada ruang kondisi dan perangkat yang benar-benar diuji.

### 9.5 Uji Kegunaan

Amati operator menjalankan tugas tanpa bantuan berlebihan. Ukur:
- Persentase tugas selesai.
- Waktu penyelesaian.
- Jumlah kesalahan dan pengulangan.
- Bagian instruksi yang membingungkan.
- Persepsi kemudahan dan kepercayaan terhadap hasil.

---

## 10. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Kain tidak planar | Ukuran bias | SOP kain harus dibentangkan; tolak kondisi yang tidak memenuhi |
| Marker tidak terbaca | Pengukuran gagal | Marker matte/kaku, panduan jarak, indikator kualitas |
| Marker dan kain beda bidang | Skala salah | Instruksi penempatan pada permukaan sama; inspeksi visual |
| Distorsi lensa | Error sistematis | Uji kamera target dan koreksi kalibrasi bila diperlukan |
| Latar tidak kontras | Segmentasi gagal | Gunakan alas kontras dan koreksi poligon manual |
| Lipatan/bayangan | Kontur salah | Panduan pencahayaan dan status perlu review |
| Fit-check memberi false-fit | Material terbuang | Batasi pola, verifikasi manusia, utamakan status perlu review |
| Ponsel/browser tidak kompatibel | Fitur kamera tidak berjalan | Matriks kompatibilitas dan fallback manual |
| Foto mengandung informasi mitra | Risiko privasi | Simpan hanya bila disetujui, kontrol akses, retensi terbatas |
| Scope terlalu luas | Prototipe tidak selesai | Satu jenis produk, satu set pola, satu alur pilot |

---

## 11. Integrasi dengan SISAKAIN Market

SISAKAIN Measure tidak bertanggung jawab atas transaksi penjualan. Modul ini menyediakan data material dan pengukuran yang dapat digunakan oleh proses produksi.

Alur integrasi:

`material_lot` → `measurement` → `fit_check` → `production_batch` → `production_output` → `product_listing`.

Ketentuan:
- Hanya hasil produksi yang telah diperiksa yang dapat ditautkan sebagai produk siap tayang.
- Informasi material yang ditampilkan kepada pembeli harus sesuai data yang diketahui.
- Tidak semua data internal lot harus dibuka ke publik.
- Hubungan material ke produk harus menyimpan massa kain yang benar-benar dipakai, bukan hanya estimasi luas.
- Produk dapat menggunakan lebih dari satu lot material; satu lot juga dapat menghasilkan beberapa produk.

---

## 12. Acceptance Criteria MVP / Definition of Done

MVP Measurement dinyatakan siap didemonstrasikan jika:

1. Operator dapat membuat material lot.
2. Kamera live berjalan pada setidaknya perangkat target yang disepakati.
3. Pengguna dapat menyelesaikan izin kamera atau menerima fallback yang jelas.
4. Marker valid dapat dideteksi dan menghasilkan status kalibrasi.
5. Frame dapat diambil dan ditinjau.
6. Kontur kain dapat dihasilkan dan dikoreksi.
7. Area cacat dapat ditandai.
8. Dimensi dan luas tampil dalam satuan yang benar.
9. Metode pengukuran dan status kualitas tersimpan.
10. Pola awal dapat dipilih dan diperiksa sesuai batas algoritma.
11. Penjahit dapat menyetujui/menolak hasil.
12. Hasil terhubung dengan material lot yang benar.
13. Kegagalan deteksi tidak menghasilkan ukuran yang seolah-olah valid.
14. Video kamera tidak disimpan otomatis.
15. Tim memiliki laporan pengujian yang memisahkan hasil otomatis, koreksi manual, dan pengukuran referensi.

---

## 13. Keputusan Terbuka

| ID | Pertanyaan | Rekomendasi awal |
|---|---|---|
| M-Q01 | Apakah marker kalibrasi diterima di alur kerja mitra? | Uji pada calon mitra sebelum dibekukan |
| M-Q02 | Marker apa dan berapa ukuran finalnya? | Marker persegi fidusial; ukuran ditentukan dari uji jarak kamera |
| M-Q03 | Perangkat/browser target? | Daftar perangkat yang tersedia pada tim/mitra |
| M-Q04 | Produk dan pola pertama? | Satu produk kecil seperti pouch, jika disetujui pengrajin |
| M-Q05 | Toleransi ukuran berapa? | Ditentukan penjahit sebelum uji |
| M-Q06 | Siapa yang boleh menyetujui fit-check? | Penjahit atau pemeriksa pola yang ditetapkan |
| M-Q07 | Apakah foto disimpan? | Hanya frame yang dikonfirmasi dan diizinkan |
| M-Q08 | Seberapa banyak pemrosesan dilakukan di browser? | Uji performa; hindari streaming video ke server |
| M-Q09 | Apakah input manual boleh dipakai untuk pilot? | Ya, tetapi harus dibedakan dari hasil kamera |

---

## 14. Referensi Teknis Awal

1. MDN Web Docs. (n.d.). *MediaDevices: getUserMedia() method*. https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
2. OpenCV. (n.d.). *OpenCV documentation*. https://docs.opencv.org/
3. Google AI Edge. (n.d.). *Image Segmenter — MediaPipe*. https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter
4. Google AI Edge. (n.d.). *Interactive Segmenter — MediaPipe*. https://developers.google.com/edge/mediapipe/solutions/vision/interactive_segmenter

Referensi ini merupakan titik awal eksplorasi. Pemilihan library dan kompatibilitas versi harus diuji pada implementasi aktual. Model segmentasi umum tidak otomatis merupakan model khusus kain.

---

## 15. Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 20 Desember 2026 | Pemisahan spesifikasi SISAKAIN Measure dari PRD induk; baseline live camera + marker kalibrasi planar, segmentasi dengan koreksi operator, fit-check terbatas, validasi, dan acceptance criteria. |
