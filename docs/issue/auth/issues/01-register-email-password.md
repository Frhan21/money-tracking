# 01 — Register dengan email dan password

Status: ready-for-agent

## What to build

Endpoint register yang memvalidasi input, menolak duplikat, dan menyimpan user dengan password
ter-hash.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] `registerSchema` memvalidasi nama, email, username, password, konfirmasi password
- [x] Password di-hash bcrypt cost 12, `passwordHash` tidak ikut di respons
- [x] 201 sukses, 400 validasi, 409 email/username sudah dipakai
- [ ] Password minimal 6 karakter, berisi huruf dan angka
- [ ] Email/username milik user yang di-soft-delete menghasilkan 409, bukan 500
- [ ] Email disimpan dan dicari dalam huruf kecil
- [ ] Test `bun test` untuk schema dan duplikat
- [ ] Smoke test terhadap database
- [ ] `/code-review`

## Comments

2026-12-27: endpoint sudah ada (`app/api/v1/auth/register/route.ts`); lint dan build lolos.
