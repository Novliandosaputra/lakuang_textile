# Lakuang Textile

E-commerce kain hijab dan fashion dengan pembelian ecer per meter dan grosir per roll. Laboratorium MPPL Novliando Saputra (241011700558), Universitas Pamulang, 2026.

## Instalasi MySQL

Prasyarat PHP 8.2+ dengan BCMath dan PDO MySQL, Composer, Node.js 22, npm serta MySQL 8. Jalankan dari folder ini.

```powershell
composer install
npm ci
Copy-Item .env.example .env
php artisan key:generate
mysql -u root -p -e "CREATE DATABASE lakuang_textile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
# Sesuaikan DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD di .env.
php artisan migrate --seed
npm run build
php artisan serve --host=127.0.0.1 --port=8010
```

Buka `http://127.0.0.1:8010`. Jika memakai Laragon, arahkan document root ke `public`. Aset hasil build dilayani dari folder tersebut. Pastikan `storage`, `bootstrap/cache`, dan `public/uploads` dapat ditulis oleh PHP. Untuk pengembangan UI dengan hot reload, jalankan `npm run dev` di terminal lain.

## Demo lokal dan pengujian

| Peran | Email | Kata sandi |
| --- | --- | --- |
| Pelanggan | customer@lakuang.test | LakuangDemo!2026 |
| Admin | admin@lakuang.test | LakuangDemo!2026 |

Seeder hanya membuat akun tersebut pada APP_ENV local atau testing. Jangan menggunakan akun demo pada situs publik. Bukti pembayaran bersifat simulasi, tanpa transfer uang. Stok, panjang roll, detail teknis, warna, dan gambar awal bersifat demonstrasi. Gambar dibuat dari ilustrasi kain yang dihasilkan untuk proyek ini dan dapat diganti melalui admin.

MySQL adalah konfigurasi bawaan. Untuk demo alternatif, buat berkas SQLite kosong pada `database/local.sqlite`, atur `DB_CONNECTION=sqlite` dan `DB_DATABASE` ke path absolut berkas tersebut, lalu jalankan perintah berikut jika PDO SQLite belum aktif pada PHP:

```powershell
php -d extension=pdo_sqlite artisan migrate --seed
Set-Location public
php -d extension=pdo_sqlite -S 127.0.0.1:8011 ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php
```

Dengan server berjalan, uji menggunakan Python dan Chromium. Skrip mengubah data demo, mengambil screenshot, dan menghasilkan PDF cetak penjualan. Gunakan basis data uji yang dibuat khusus.

```powershell
python -m pip install playwright pillow
python -m playwright install chromium
$env:LAKUANG_DEMO_URL='http://127.0.0.1:8011'
python tests/demo.py
```

## Cara kerja

- Katalog menyajikan produk aktif. Stok tersimpan dalam meter desimal. Roll berlaku per variasi dan disimpan dalam yard.
- Checkout menyalin nama, warna, panjang roll, harga satuan, dan subtotal ke baris pesanan. Laravel memvalidasi ulang stok di dalam transaksi. UUID checkout unik per akun.
- Admin mengonfirmasi ongkir. Pelanggan mengunggah bukti privat. Verifikasi admin mengaktifkan pemrosesan. Penolakan mengizinkan unggah ulang.
- Pesanan dibatalkan sebelum pembayaran terverifikasi. Pembatalan mencatat mutasi kebalikan satu kali.
- Admin mengisi resi saat mengirim. Pelanggan mengonfirmasi penerimaan dan admin menutup pesanan.
- Pendapatan dashboard adalah subtotal barang dari pesanan yang pembayarannya terverifikasi. Ongkir tidak masuk pendapatan barang. Cetak invoice dan PDF penjualan memakai dialog cetak browser.
- Foto unggahan katalog bersifat publik dan bukti pembayaran diunduh melalui endpoint dengan pemeriksaan pengguna. Perubahan penting admin tercatat di Audit Log.
- Ongkir dan resi diperbarui manual. Tidak ada integrasi bank, ekspedisi, atau deployment publik.

Dokumentasi ada dalam `docs`. Diagram dibuat ulang dengan `python scripts/diagrams.py` dan tersedia sebagai SVG yang dapat diedit serta PNG resolusi tinggi.

