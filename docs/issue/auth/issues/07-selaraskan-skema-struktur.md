# 07 — Selaraskan skema dan struktur dengan dokumen

Status: ready-for-agent

## What to build

Hilangkan perbedaan antara kode dan dokumen. Untuk tiap poin, putuskan dulu: kode yang diubah atau
dokumennya.

## Blocked by

Tidak ada. Sebaiknya diputuskan sebelum migrasi di-commit.

## Acceptance criteria

- [ ] Tabel `sessions`: tidak dipakai kode, sedangkan session memakai JWT
- [ ] Kolom `refresh_token`, `access_token`, `access_token_expires` di `accounts`: tidak dipakai,
      dan `ARCHITECTURE.md §6` serta komentar di `schema.prisma` menyatakan token tidak disimpan
- [ ] `docs/database/schema.dbml` selaras dengan `schema.prisma`
- [ ] Layer `server/repository` dan `server/dto` (`ARCHITECTURE.md §1`: dua layer saja)
- [ ] `server/service` vs `server/services`, lokasi `authOptions`, path `/api/v1/auth/register`
- [ ] Kode tak terpakai: tipe `SessionMode`, `userService` (`getAll` mengambil semua user, jangan
      diekspos lewat route)
