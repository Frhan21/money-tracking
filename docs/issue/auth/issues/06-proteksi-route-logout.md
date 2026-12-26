# 06 — Proteksi route dan logout

Status: ready-for-agent

## What to build

Halaman aplikasi hanya bisa dibuka setelah login, dan pengguna bisa keluar.

## Blocked by

05

## Acceptance criteria

- [ ] `proxy.ts` mengarahkan yang belum login ke `/login`
- [ ] `requireUserId()` mengecek session dan user masih aktif (`deletedAt` kosong)
- [ ] Tombol logout
- [ ] Smoke test: akses tanpa login, login, logout
