> Arsip versi pertama untuk /legacy. Gunakan [PRD terkini](../PRD.md) dan [catatan versi kedua](release-v2.md) untuk Measure dan Market.

# Pemeriksaan prototipe REKAIN LAB

[Demo publik](https://rekain-lab.ulum-sapi.chatgpt.site) · [Arahan visual](../DESIGN.md) · [Kriteria produk](../PRD.md)

## Hasil teknis

- PASS · Node.js 24 menjalankan enam kelompok uji. Termasuk susunan pola pada 750 kombinasi dimensi, rotasi, tepi, harga, neraca dan stok.
- PASS · TypeScript dan build Vite menghasilkan halaman serta aset statis.
- PASS · Uji browser mengubah pola tote bag menjadi pouch, menyimpan perubahan dan mencatat penolakan karena noda. Lot masuk pemilahan.
- PASS · PO-001 meminta 20 unit. Penawaran 12 unit pada Rp50.400 menghasilkan Rp604.800. Konfirmasi membuat stok tersedia nol. Pengiriman tetap menampilkan RK-001.
- PASS · Menu dan penambahan lot RK-004 berfungsi pada lebar 360 px. Studio juga ditinjau pada 768 px dan desktop.

## Anti-slop · Pemeriksaan antarmuka

### Fungsi, konten dan akses

| Pemeriksaan | Hasil dan bukti |
| --- | --- |
| R02 Bahasa | PASS · Instruksi menggunakan kata kerja operator dan satuan bahan. |
| R03 Responsif | PASS · Formulir turun ke bawah meja pada 360 px dan 768 px. |
| R17 Angka | PASS · Stok berasal dari lot contoh dan status pesanan. |
| R18 Testimoni | PASS · Tidak ada kutipan pengguna. |
| R23 Aset | PASS · Warna sesuai arahan, nama berbentuk teks, pola SVG mengikuti masukan. |
| R24 Navigasi | PASS · Lima tujuan membuka lima layar berbeda. |
| R25 Kontras | PASS · Teks utama #153e33 dan teks sekunder #53665f berada di permukaan putih atau putih tulang. Jingga hanya penanda visual. |
| R26 Kontrol | PASS · Tombol memanggil tindakan, stok kosong dan simpan tanpa perubahan dinonaktifkan. |
| R27 Status | PASS · Ada pesan muat, pencarian kosong, ukuran salah dan hasil simpan. |
| R28 FAQ | Tidak berlaku · Tanpa FAQ. |
| R32 Keyboard | PASS · Input, tombol dan dialog native. Escape menutup dialog. Fokus memiliki garis luar. |
| R33 Implementasi | PASS · Komponen dan gaya berada di source aplikasi. |
| R34 Tema | Tidak berlaku · Satu tema terang. |
| R35 Verifikasi | PASS · Build dan uji browser tercatat di atas. |
| R36 Klaim | PASS · Angka berupa simulasi lokal. Tidak ada klaim pengurangan emisi. |
| R37 Arahan | PASS · Studio tekstil hijau tua, putih tulang dan jingga dipilih pemilik produk. |
| R38 Data | PASS · Label Data demo dan pemasok contoh terlihat. |
| R39 Semantik | PASS · Label input, nama tombol ikon, status dan navigasi menggunakan elemen semantik. |
| R40 Media | PASS · Font lokal, SVG dalam meja berukuran tetap dan foto opsional dibatasi 2 MB. |

### Tujuan elemen visual

| Aturan | Hasil dan bukti |
| --- | --- |
| R01 | PASS · Warna solid memisahkan bahan dan meja. |
| R04 | PASS · Gunting, penggaris dan bentuk produk menjelaskan fungsi. |
| R06 | PASS · DM Sans untuk label dan angka. |
| R07 | PASS · Titik hanya pada bidang kerja. |
| R08 | PASS · Tombol tindakan memakai kata kerja tanpa panah dekoratif. |
| R09 | PASS · Label demo membuka kontrol pemulihan. |
| R10 | PASS · Permukaan solid. |
| R12 | PASS · Garis batas memisahkan bagian. |
| R13 | PASS · Tanpa efek pendar. |
| R14 | PASS · Pilihan produk menampilkan bentuk pola dan mengubah ukuran. |
| R19 | PASS · Hasil berubah langsung, tanpa animasi masuk. |
| R22 | PASS · Gambar potong sesuai jumlah dan orientasi aktual simulasi. |

### Komposisi

- PASS · ENERGY 2, RHYTHM 2, MOTION 1 sesuai arahan awal.
- PASS · Skala visual mengikuti tugas, warna kain dominan dan kontrol tenang.
- PASS · Fokus studio pada potongan, layar lain pada transaksi atau hasil.
- PASS · Ruang memisahkan dimensi kain, pola dan jarak.
- PASS · Jingga menandai navigasi dan arah pola.
- PASS · Garis jahit dan bentuk tekstil menjadi motif khas.
- PASS · Keputusan awal tercatat dalam DESIGN.md.

### Kualitas

- C1 PASS · Susunan dua kolom menjaga input dan simulasi berdampingan.
- C2 PASS · Pemilihan pola, inventaris dan pemenuhan pesanan berfungsi lokal.
- C3 PASS · Tiap layar berhubungan dengan keputusan operasional.
- C4 PASS · Tata letak bertumpuk di layar sempit dan menampilkan pesan saat data tidak valid.
- C5 PASS · Nilai contoh dapat dilacak ke data demo.
- R05 PASS · Tugas utama langsung terbuka tanpa halaman promosi.
- R11 PASS · Radius input lebih kecil dari panel.
- R15 PASS · Tindakan spesifik seperti Cek mutu dan Buat penawaran.
- R16 PASS · Teks menyebut hasil terukur.
- R20 PASS · Pola, notasi ukuran dan arah potong mencirikan studio kain.
- R21 PASS · Tema terang mengikuti arahan.
- R29 PASS · Hijau dan putih tulang dengan aksen jingga. Variasi warna kain membedakan bahan.
- R30 PASS · Tata letak mengikuti meja dan perangkat potong.
- R31 PASS · Alasan visual ada dalam DESIGN.md.

## Batas pengujian

Pemeriksaan ini mencakup prototipe lokal. Belum ada validasi fisik hasil potong, uji lapangan mitra, audit aksesibilitas eksternal atau uji paralel lintas perangkat. Skenario PRD lain tetap perlu diverifikasi sebelum penggunaan operasional.
