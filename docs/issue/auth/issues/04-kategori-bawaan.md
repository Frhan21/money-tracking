# 04 — Kategori bawaan untuk akun baru

Status: resolved

## What to build

Saat user dibuat (register atau OAuth), kategori pemasukan dan pengeluaran bawaan ikut dibuat.

## Blocked by

01, 03

## Acceptance criteria

- [x] Daftar kategori bawaan disepakati
- [x] User dan kategori dibuat dalam satu transaksi (`ARCHITECTURE.md §6`)
- [x] Berlaku untuk register dan OAuth
- [x] Smoke test

## Comments

- Daftarnya ada di `lib/default-categories.ts`: 3 pemasukan dan 7 pengeluaran.
- Dibuat lewat nested create Prisma di `createUser` dan `createOAuthUser`, jadi satu transaksi dengan user.
- Diuji lewat service di PostgreSQL lokal sementara: register dan OAuth masing-masing mendapat 10 kategori; saat
  satu kategori gagal dibuat, user juga tidak tersimpan. Belum ada test otomatis karena butuh database.
- Hanya berlaku untuk akun baru.
