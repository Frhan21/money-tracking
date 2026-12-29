# 05 — Route `category/[id]`

Status: resolved

## What to build

Lihat, ubah, dan hapus satu kategori dengan template response yang sama. Lihat `../spec.md`.

## Blocked by

- 02
- 04

## Acceptance criteria

- [x] GET, PATCH, dan DELETE membalas `{ message, data }` dengan status 200
- [x] ID bukan UUID, tidak ada, atau milik user lain: 404
- [x] Kategori dengan transaksi atau alokasi budget aktif tidak bisa dihapus: 409
- [x] Setelah data itu di-soft-delete, kategori bisa dihapus

## Comments

- Smoke test 59 cek (wallet, category, register) lolos di PostgreSQL lokal sementara; lint dan build lolos.
- Diperbaiki: `DELETE` mengirim `userId` dan `id` terbalik, sehingga selalu 404.
- Kunci tipe kategori dan kategori yang pernah dihapus dikerjakan di [aturan-kategori](../../aturan-kategori/spec.md).
