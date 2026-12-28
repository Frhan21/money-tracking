# 01 — Template response dan route wallet

Status: resolved

## What to build

`AppError`, objek `api`, dan `requireUserId()`, lalu dipakai di semua route wallet. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] Test `lib/api-response.test.ts` lolos
- [x] CRUD wallet membalas `{ message, data }` dengan status 201 untuk create, 200 untuk lainnya
- [x] Tanpa login 401; input salah 400 dengan `fields`
- [x] ID bukan UUID, tidak ada, atau milik user lain: 404
- [x] Service wallet tidak mengulang `safeParse`

## Comments

- `bun test` 7 lolos, `tsc --noEmit` bersih, smoke test 39 cek lolos di PostgreSQL lokal sementara.
- Review: saldo awal di atas batas `Decimal(15,2)` semula 500, sekarang 400. Urutan argumen `(id, userId)` diseragamkan.
- `bun run lint` dan `bun run build` gagal karena file di luar task ini: `hooks/use-mobile.ts` dan
  `app/(app)/layout.tsx` (impor `./globals.css` yang tidak ada di folder itu).
- Build dan lint sudah lolos setelah `docs/issue/fix-build-lint`.
