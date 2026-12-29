# 01 — API transaksi

Status: resolved

## What to build

CRUD transaksi milik user yang login, dengan filter per bulan, wallet, dan kategori. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] Transaksi bisa dibuat tanpa catatan
- [x] `userId` di body diabaikan; pemiliknya selalu user dari session
- [x] Wallet atau kategori milik user lain ditolak 404 saat membuat dan mengubah
- [x] Nominal 0, nominal di atas batas kolom, dan tanggal yang tidak valid ditolak 400
- [x] Daftar hanya memuat bulan yang diminta, termasuk hari terakhirnya, dan urut dari yang terbaru
- [x] Filter wallet dan kategori bekerja; tanpa `month` ditolak 400
- [x] `PATCH` hanya mengubah field yang dikirim; catatan lama tidak ikut terhapus
- [x] Transaksi milik user lain: 404 saat dibaca, diubah, dan dihapus
- [x] Transaksi yang dihapus hilang dari daftar dan detail; menghapusnya lagi 404

## Comments

- Semua kriteria diuji lewat route handler di PostgreSQL lokal sementara, dengan session diganti user uji.
  Login sungguhan dan respons 401 tidak ikut diuji.
- `bunx tsc --noEmit`, `bun run lint`, `bun test` (7 test), dan `bun run build` lolos. Test itu belum mencakup
  transaksi.
- Masih terbuka: tipe `Transactions` di `server/dto/transaction.dto.ts` belum memuat `category` dan `wallet`,
  padahal response daftar dan detail sudah mengirimnya. Perlu dilengkapi sebelum dipakai halaman transaksi.
