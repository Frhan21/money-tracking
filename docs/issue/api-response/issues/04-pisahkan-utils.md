# 04 — Pisahkan pembacaan input ke `utils`

Status: resolved

## What to build

Pindahkan `parseBody` dan `parseId` dari objek `api` ke objek `utils` di `lib/api-utils.ts`. Lihat `../spec.md`.

## Blocked by

- 01

## Acceptance criteria

- [x] `api` hanya berisi pembuat response
- [x] Semua route memakai `utils.parseBody` dan `utils.parseId`; perilakunya tidak berubah
- [x] Test ikut dipisah ke `lib/api-utils.test.ts`

## Comments

- `bun test`, lint, dan build lolos.
