# Progres Lakuang Textile

| Tahap | Status dan bukti |
| --- | --- |
| 1. Acuan dan kebutuhan | Laporan PassBuy diperiksa. Struktur lima bab dan tata letak A4, margin, logo sampul, serta pola penomoran diikuti. Data bisnis dikembangkan untuk Lakuang Textile. |
| 2. Arsitektur dan perancangan | Laravel 12, React, Tailwind, Chart.js, REST sesi, skema 17 tabel, dan aturan harga, stok, serta status. |
| 3. Backend dan basis data | Migration, seeder 11 kain, autentikasi, snapshot harga, pencadangan, verifikasi, pembatalan, dan audit tersedia. |
| 4. Website pelanggan | Beranda, katalog, detail, akun, keranjang, checkout, pesanan, pembayaran, profil, dan halaman informasi dapat dibuka. |
| 5. Panel admin | Dashboard, katalog, persediaan, pesanan, pembayaran, pengiriman, pelanggan, laporan, pengaturan, dan audit. |
| 6. Integrasi | Build Vite berhasil. React terhubung ke backend dan basis data uji. |
| 7. Pengujian | Skrip penerimaan, hasil terperinci, dan pembatasan pengujian tercatat pada docs. |
| 8. Diagram | Paket 35 diagram SVG dan PNG di docs/diagram. Sumber pembuatnya ada pada scripts/diagrams.py. |
| 9. Screenshot | 30 screenshot Chromium aktual, termasuk tablet dan ponsel, ada pada docs/screenshots. |
| 10. Laporan | DOCX dan PDF, 66 halaman, tersedia pada docs. Microsoft Word membuka DOCX dengan 66 halaman pada pratinjau. |
| 11. Audit | Struktur Word, output PDF, skema dan hubungan diagram, build, serta hasil uji dibandingkan. |

## Keputusan dan keterbatasan

- Packagist tidak dapat dijangkau. Versi dependensi berasal dari cache dan paket vendor lokal. Tidak ada kode bisnis PassBuy yang dipakai.
- MySQL menjadi target instalasi. MySQL lokal tidak berjalan pada port bawaan dan proses terisolasi gagal membuka berkas InnoDB. Pengujian memakai SQLite, sehingga konkurensi native MySQL belum diverifikasi.
- Foto katalog adalah ilustrasi kain hasil generasi, sebagian berupa potongan dan varian warna dari ilustrasi yang sama. Stok, warna, rincian teknis, dan panjang roll awal adalah data demo yang dapat diubah melalui admin.
- Pembayaran hanya simulasi. Ongkos dan resi dimasukkan admin. Deposit, refund, dan integrasi ekspedisi tidak termasuk alur yang diterapkan.
- Penerapan publik belum dilakukan. Ikuti README untuk instalasi MySQL dan demo lokal.
- Daftar isi, gambar, dan tabel mengikuti pagination dokumen saat dihasilkan. Perubahan layout Word setelah penyuntingan dapat menggeser nomor halaman.

