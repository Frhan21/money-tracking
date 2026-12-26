# 03 — Login Google dan GitHub

Status: ready-for-agent

## What to build

Login OAuth yang membuat akun baru otomatis dan menolak email yang sudah dipakai cara login lain.

## Blocked by

02

## Acceptance criteria

- [x] Provider Google dan GitHub terpasang
- [x] Akun lama dikenali lewat `(provider, providerAccountId)`
- [x] Akun baru: user dan account dibuat, `username` otomatis
- [x] Google tanpa `email_verified` ditolak
- [ ] Penolakan karena bentrok email menampilkan pesan jelas (F-02)
- [ ] User yang di-soft-delete ditolak dengan rapi, bukan gagal di unique constraint
- [ ] Test `bun test` untuk bentrok email
- [ ] Smoke test kedua provider
- [ ] `/code-review`

## Comments

2026-12-27: callback ada di `server/service/auth/auth.config.ts`. `username` otomatis diambil dari
bagian depan email, jadi bisa berisi titik yang tidak lolos aturan username di `registerSchema`.
