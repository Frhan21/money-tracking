# 01 — Fondasi token dan Button neobrutalism

Status: resolved

## What to build

Token, font, dan shadow sesuai design system di `app/globals.css` dan `app/layout.tsx`,
lalu Button bergaya neobrutalism. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] Token light dan dark sesuai DESIGN-SYSTEM §2
- [x] Space Grotesk terpakai di halaman
- [x] Utility `shadow-brutal`, `shadow-brutal-sm`, `bg-income`, `bg-expense`, `bg-warning` bekerja
- [x] Semua variant Button sesuai spec, tinggi minimal 44px, fokus keyboard terlihat
- [x] `bun run lint` lolos; `bun run build` lolos (lihat Comments)

## Comments

- Diverifikasi di Edge headless: light, dark, lebar 500px, tinggi 44px, font Space Grotesk, ring fokus
  3px, efek tekan 2px. Halaman contoh sudah dihapus.
- Temuan review diperbaiki: `outline-none` menjadi `outline-hidden` agar fokus tetap terlihat di mode
  forced-colors.
- Alias `--chart-*` / `--sidebar-*` hanya ikut dark bila `.dark` ada di `<html>`. Toggle tema nanti
  harus memasang class di sana.
- `bun run build` sempat gagal pada `proxy.ts`; diperbaiki di `docs/issue/fix-proxy-build/`.
