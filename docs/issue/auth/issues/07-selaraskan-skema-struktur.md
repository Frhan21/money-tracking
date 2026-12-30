# 07 — Selaraskan skema dan struktur dengan dokumen

Status: ready-for-agent

## What to build

Hilangkan perbedaan antara kode dan dokumen. Untuk tiap poin, putuskan dulu: kode yang diubah atau
dokumennya.

## Blocked by

Tidak ada. Sebaiknya diputuskan sebelum migrasi di-commit.

## Acceptance criteria

- [x] Tabel `sessions`: tidak dipakai kode, sedangkan session memakai JWT
- [x] Kolom `refresh_token`, `access_token`, `access_token_expires` di `accounts`: tidak dipakai,
      dan `ARCHITECTURE.md §6` serta komentar di `schema.prisma` menyatakan token tidak disimpan
- [x] `docs/database/schema.dbml` selaras dengan `schema.prisma`
- [x] Layer `server/repository` dan `server/dto` (`ARCHITECTURE.md §1`: dua layer saja)
- [x] `server/service` vs `server/services`, lokasi `authOptions`, path `/api/v1/auth/register`
- [ ] Kode tak terpakai: tipe `SessionMode`, `userService` (`getAll` mengambil semua user, jangan
      diekspos lewat route)

## Comments

- `sessions` dan kolom token dihapus dari skema. Migrasi: `20261230050332_drop_sessions_and_oauth_tokens`, sudah diuji
  di PostgreSQL lokal sementara dan belum diterapkan ke database development.
- Layer dan struktur folder: dokumennya yang disesuaikan dengan kode.
- Tipe `SessionMode` dihapus. Sisa: `userService` belum diputuskan.
