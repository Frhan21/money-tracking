# 01 — Root layout dan useIsMobile

Status: resolved

## What to build

Kembalikan root layout ke `app/layout.tsx` dan ganti effect di `hooks/use-mobile.ts`. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] `bun run lint` dan `bun run build` lolos
- [x] `/`, `/login`, dan `/register` punya `<html>`, `<body>`, dan `globals.css`

## Comments

- Lint, build, dan `bun test` lolos; HTML hasil build ketiga halaman sudah dicek.
- `useIsMobile` belum diuji di browser: pemakainya, `components/ui/sidebar.tsx`, belum dipasang di halaman mana pun.
