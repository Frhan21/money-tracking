# PRD — Money Tracking and Planner

Dokumen kebutuhan produk.

## 1. Ringkasan

Aplikasi web untuk mencatat dan merencanakan keuangan pribadi: pengguna punya beberapa **wallet**,
mencatat **pemasukan** dan **pengeluaran** per **kategori**, menyusun **budget plan**, dan menabung
untuk sebuah **goal**. Dirancang **mobile first**, lalu menyesuaikan ke desktop.

## 2. Tujuan

1. Mencatat satu transaksi secepat mungkin dari HP.
2. Terlihat sekilas: saldo sekarang, uang habis ke mana, dan apakah masih sesuai rencana.
3. Proyek belajar fullstack: auth, CRUD, relasi database, UI responsif. Kode dijaga sederhana (YAGNI).

## 3. Pengguna

Hanya satu jenis pengguna. Setiap orang hanya bisa melihat dan mengubah datanya sendiri. Tidak ada
admin, role, atau berbagi data antar pengguna.

## 4. Kebutuhan Fungsional

| ID   | Fitur            | Detail                                                                                                                    |
| ---- | ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| F-01 | Register & login | Nama, username, email, password (minimal 6 karakter, berisi huruf dan angka). Login dengan email + password.                                      |
| F-02 | Login OAuth      | Google dan GitHub. Akun baru dibuat otomatis. Jika email sudah dipakai cara login lain, login ditolak dengan pesan jelas. |
| F-03 | Wallet           | CRUD wallet (cash, bank, e-wallet, investasi, lainnya) dengan saldo awal. Menampilkan saldo saat ini.                     |
| F-04 | Kategori         | CRUD kategori pemasukan/pengeluaran. Akun baru langsung mendapat kategori bawaan.                                         |
| F-05 | Transaksi        | CRUD transaksi: nama, nominal, wallet, kategori, tanggal, catatan opsional. Filter per bulan, kategori, dan wallet.       |
| F-06 | Budget plan      | Rencana pemasukan per periode (mingguan/bulanan/tahunan), dibagi dengan persentase per kategori. Tampilkan rencana vs realisasi. |
| F-07 | Goal             | Target nominal dengan deadline opsional. Kontribusi diambil dari sebuah wallet. Progress ditampilkan.                     |
| F-08 | Dashboard        | Total saldo, pemasukan dan pengeluaran bulan ini, progress budget, progress goal, transaksi terbaru.                      |
| F-09 | Tema             | Light dan dark; default mengikuti perangkat.                                                                              |
| F-10 | UI               | Mobile first. Setiap daftar punya state loading, error, dan kosong.                                                       |

**Di luar ruang lingkup:** transfer antar wallet, transaksi berulang, multi mata uang, export,
notifikasi, upload struk, lupa password, verifikasi email, menautkan beberapa cara login ke satu akun,
logout dari semua perangkat.

## 5. Aturan Bisnis

- Mata uang hanya Rupiah (IDR). Semua nominal harus lebih dari 0 (saldo awal boleh 0).
- Tipe transaksi mengikuti tipe kategorinya. Tipe kategori terkunci selama masih
  dipakai data aktif (transaksi atau alokasi budget).
- **Saldo wallet** = saldo awal + pemasukan − pengeluaran − kontribusi goal. Hanya data yang belum
  dihapus yang dihitung. Saldo boleh minus.
- **Terkumpul di goal** = jumlah kontribusinya. Goal dibatalkan atau dihapus: kontribusinya ikut
  di-soft-delete, sehingga uangnya kembali ke saldo wallet.
- **Budget:** jatah kategori = rencana pemasukan × persentase. Total persentase maksimal 100%. Hanya
  kategori pengeluaran. Realisasi = pengeluaran kategori itu pada periode kalender yang sedang berjalan
  (minggu mulai Senin, bulan, atau tahun), dibatasi tanggal mulai dan selesai plan.
- Satu kategori hanya boleh sekali di satu budget plan, supaya realisasinya tidak terhitung dua kali. Alokasi
  yang sudah dihapus tidak dihitung.
- Wallet atau kategori yang masih dipakai data aktif tidak bisa dihapus.
- Nama kategori tidak harus unik: satu pengguna boleh punya beberapa kategori dengan nama dan tipe yang sama.
- Hapus = soft delete. Membuat lagi kategori atau alokasi yang pernah dihapus menghasilkan baris baru.

## 6. Alur Utama

**Daftar & masuk**

1. Isi form di `/register` (atau tekan tombol Google/GitHub di `/login`).
2. Server memvalidasi dan membuat user beserta kategori bawaan.
3. Masuk ke dashboard. Jika belum punya wallet, tampilkan ajakan membuat wallet pertama.

**Catat transaksi**

1. Tekan tombol `+`.
2. Pilih pemasukan/pengeluaran, nominal, kategori, wallet. Tanggal default hari ini.
3. Simpan; saldo dan progress budget ikut diperbarui.

**Menabung untuk goal**

1. Buat goal (nama, target, deadline opsional).
2. Tambah kontribusi: nominal dan wallet asal.
3. Progress bertambah, saldo wallet berkurang. Jika target tercapai, goal bisa ditandai selesai.

## 7. Kebutuhan Non-Fungsional

| Aspek         | Target                                                                             |
| ------------- | ---------------------------------------------------------------------------------- |
| Keamanan      | Password di-hash, cookie httpOnly, validasi di server, cek kepemilikan tiap request |
| Aksesibilitas | Kontras teks ≥ 4.5:1, navigasi keyboard, label di semua input                      |
| Responsif     | Nyaman mulai lebar 360px; layout dashboard di ≥ 1024px                             |
| Performa      | Daftar transaksi dimuat per bulan, bukan seluruh riwayat                           |

## 8. Model Data

Lihat `prisma/schema.prisma` (sumber kebenaran) dan `docs/database/schema.dbml` (visual).

Tabel: `users`, `accounts`, `wallets`, `categories`, `transactions`, `budget_plans`, `budget_allocations`,
`goals`, `contributions`.
