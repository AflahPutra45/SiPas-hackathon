> Arsip versi pertama untuk /legacy. Gunakan [PRD terkini](../PRD.md) dan [catatan versi kedua](release-v2.md) untuk Measure dan Market.

# Model data dan aturan status

[Arsitektur](architecture.md) · [PRD](../PRD.md)

Semua entitas memakai ID unik dan waktu pencatatan. Berat menggunakan gram, panjang menggunakan mm, biaya menggunakan rupiah. Foto bersifat opsional. Simpan riwayat keputusan agar perubahan dapat ditelusuri.

| Entitas | Kolom inti | Aturan |
| --- | --- | --- |
| Lot | id, supplier, receivedAt, inputG, costRp | Berat positif, satu kode penerimaan unik |
| Piece | id, lotId, type, widthMm, heightMm, rotationAllowed, photoRef | Satu lot dapat memiliki banyak potongan |
| Pattern | id, version, widthMm, heightMm, gapMm, edgeMm, piecesPerSet, rotationAllowed | Dimensi termasuk kampuh, komponen per set minimal satu |
| Match | id, pieceId, patternId, version, inputSnapshot, angle, count | Simpan ukuran saat simulasi agar hasil dapat diulang |
| Review | id, matchId, stage, decision, reviewer, reason, decidedAt | Tahap mutu atau mitra. Alasan wajib untuk penolakan |
| Batch | id, lotId, route, sku, made, passed, held, fabricG | Rute utama atau patchwork. Jumlah lulus dan ditahan harus sama dengan jumlah dibuat |
| Movement | id, lotId, pieceId, batchId, from, to, grams, operationId | Transfer positif, saldo sumber cukup, ID operasi unik. Referensi batch opsional sebelum produksi |
| Cost | id, batchId, category, amountRp, verified | Bedakan nilai kosong dan nol terverifikasi |
| Offer | id, requestId, version, batchId, qty, unitPriceRp, dueDate, approvedAt | Setiap revisi memerlukan persetujuan ulang |
| Request | id, company, contact, sku, requestedQty, needBy, status | Jumlah bulat positif, kontak fiktif untuk demo |
| Order | id, offerId, batchId, qty, state, shippingRef, shippedAt | Satu konfirmasi per penawaran aktif, satu batch per pesanan demo |

## Transisi

- **Kain** — Diterima → diukur → disimulasikan. Jika muat, lanjut ke pemeriksaan mutu, lalu persetujuan mitra. Bahan ditolak atau tidak muat masuk pemilahan setelah ditimbang. Catat alasan dan cegah alokasi ganda.
- **Produksi** — Disetujui → diproses → diperiksa. Unit lulus tersedia di katalog. Unit ditahan tetap dalam proses hingga diperbaiki atau dipilah. Patchwork menjalani pemeriksaan yang sama.
- **Permintaan** — Diajukan → ditawari → disetujui atau ditolak. Revisi membatalkan persetujuan versi lama. Permintaan belum mencadangkan stok.
- **Pesanan** — Dikonfirmasi → dikemas → dikirim. Pembatalan sebelum pengiriman mengembalikan cadangan satu kali. Setelah dikirim, transaksi terkunci untuk demo.

## Stok dan neraca bahan

Stok tersedia per batch = unit lulus − unit dicadangkan − unit terkirim. Unit berstatus dikonfirmasi atau dikemas masuk cadangan. Saat dikirim, pindahkan jumlah yang sama dari cadangan ke terkirim.

Timbang kain asal tanpa aksesori tambahan. Gunakan satu posisi terakhir untuk setiap gram bahan. Saldo aktif mencakup kain belum diproses, bahan dalam proses, unit ditahan dan residu menunggu pilah.

```text
selisih = masuk − (produk utama + patchwork + aktif + residu akhir)
pemanfaatan (%) = 100 × (produk utama + patchwork) / masuk
```

Contoh simulasi, 1.000 g masuk menghasilkan 650 g di produk utama, 200 g di patchwork, 50 g aktif dan 100 g residu akhir. Selisih 0 g dan pemanfaatan 85%. Residu yang kemudian menjadi patchwork hanya dihitung pada posisi akhirnya. Pengiriman produk tidak mengubah neraca produksi.

Jika selisih tidak nol, tampilkan peringatan dan tahan finalisasi laporan sampai diverifikasi. Lot dengan bahan aktif masih berstatus berjalan. Untuk banyak lot, bagi total gram termanfaatkan dengan total gram masuk. Hindari merata-ratakan persentase per lot.

Penelusuran dilakukan dari Order → Offer → Batch → Lot. Untuk melihat rincian per potongan, ikuti Movement → Piece → Match → Review. Jangan menampilkan data pemasok atau biaya internal di katalog pembeli.
