# 05 — Halaman register dan login

Status: resolved

## What to build

`app/(auth)/register` dan `app/(auth)/login` sesuai `docs/DESIGN-SYSTEM.md`.

## Blocked by

01, 02, 03

## Acceptance criteria

- [x] Form register memakai `registerSchema`, menampilkan error per field
- [x] Form login dengan tombol Google dan GitHub
- [x] `pages.signIn` diarahkan ke `/login`, pesan bentrok akun tampil
- [x] Label di semua input, bisa dinavigasi keyboard, nyaman di 360px
- [x] `proxy.ts` mengarahkan yang belum login ke `/login` (dipindah dari ticket 06)

## Comments

2026-12-27:

- `bun run lint` dan `bun run build` lolos.
- Diuji di Edge headless (1280px dan 360px, light dan dark): redirect ke `/login`, validasi per field,
  fokus ke field error pertama, password salah, pesan bentrok akun.
- **Belum diuji:** daftar sampai masuk (menulis ke database remote) dan login Google/GitHub.
- Temuan review diperbaiki: kelas link, fokus dan `required`, pesan error login, kegagalan login
  otomatis setelah daftar, banner error lama.
