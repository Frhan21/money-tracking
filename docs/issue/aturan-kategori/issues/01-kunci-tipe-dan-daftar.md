# 01 — Kunci tipe kategori dan daftar tanpa transaksi terhapus

Status: resolved

## What to build

PATCH kategori menolak ganti tipe selama kategori masih dipakai, dan GET kategori tidak memuat transaksi
yang sudah dihapus. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] Ganti nama saja berhasil, baik kategori sudah dipakai maupun belum
- [x] Ganti tipe berhasil jika kategori belum dipakai
- [x] Ganti tipe ditolak 409 jika ada transaksi atau alokasi budget aktif
- [x] Setelah semua pemakainya di-soft-delete, tipe bisa diganti lagi
- [x] Kategori milik user lain: 404
- [x] `getAll` tidak memuat transaksi terhapus

## Comments

- Semua kriteria diuji lewat service di PostgreSQL lokal sementara.
- `getAll` memuat 5 transaksi terbaru per kategori, diurutkan dari `transactionDate` (tanggal transaksi terjadi),
  bukan `createdAt` (waktu data diinput).
