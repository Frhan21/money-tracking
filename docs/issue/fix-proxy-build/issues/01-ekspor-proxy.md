# 01 — Ekspor proxy agar build lolos

Status: resolved

## What to build

Ubah ekspor di `proxy.ts`. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] `bun run build` lolos
- [x] Halaman terlindungi tetap redirect tanpa session
- [x] Route yang dikecualikan matcher tidak di-redirect

## Comments

- `bun run lint` dan `bun run build` lolos.
- `next start`: `/` dan `/dashboard` 307 ke halaman sign-in; `/login`, `/register` 404 (halamannya belum ada, tidak di-redirect); `/api/v1/category` 401.
- Review standar dan spec: tanpa temuan.
