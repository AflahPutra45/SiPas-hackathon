# Pedoman agen REKAIN LAB

Gunakan [PRD](PRD.md) untuk memahami produk dan [panduan development](docs/development.md) untuk alur Git. Nama SiPas pada URL atau riwayat Git merupakan identitas lama.

## Saat mulai

- Periksa branch aktif, status Git, instruksi lokal dan file yang berkaitan dengan tugas. Pertahankan pekerjaan pengguna yang belum di-commit.
- Kerjakan perubahan pada branch yang diminta. Jangan push langsung ke main, melakukan force push atau merge tanpa instruksi pengguna.
- Batasi perubahan pada tugas saat ini. Pertahankan file pihak ketiga di `.agents/skills` kecuali tugas memang memperbarui skill.
- Periksa manifest dan skrip yang benar-benar tersedia sebelum menjalankan perintah. Pisahkan status yang sudah diimplementasikan dari rancangan.

## Aturan produk

- Gunakan Bahasa Indonesia untuk antarmuka operator. Tampilkan satuan cm untuk kain, mm untuk penanda, gram dan rupiah. Jangan menyatakan estimasi sebagai stok siap jual.
- Gunakan fungsi perhitungan yang sama untuk angka dan posisi SVG. Pisahkan komponen muat, set lengkap dan unit lulus pemeriksaan.
- Ikuti [arsitektur](docs/SYSTEM_ARCHITECTURE.md) untuk saldo bahan, cadangan dan riwayat keputusan. Jangan menghitung patchwork dua kali.
- Pisahkan data pembeli dari biaya internal. Gunakan data contoh sintetis. Jangan menyimpan rahasia dalam kode atau log.

## Saat selesai

Jalankan pengujian yang relevan dengan [kasus penerimaan](PRD.md). Jika mengubah rumus atau status, perbarui contoh uji dan dokumen terkait. Laporkan file yang berubah, hasil pemeriksaan, keterbatasan dan status push secara akurat.
