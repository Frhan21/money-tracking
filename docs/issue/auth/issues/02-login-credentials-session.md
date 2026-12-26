# 02 — Login email + password dan session

Status: ready-for-agent

## What to build

Provider Credentials NextAuth dengan session JWT berisi `userId`.

## Blocked by

01

## Acceptance criteria

- [x] `authorize` memvalidasi dengan `loginSchema` lalu mencocokkan hash
- [x] User yang di-soft-delete ditolak
- [x] Session JWT 7 hari, `session.user.id` terisi
- [ ] Test `bun test` untuk password salah dan user tanpa password
- [ ] Smoke test login
- [ ] `/code-review`

## Comments

2026-12-27: kode ada di `server/service/auth/`; lint dan build lolos. `.env.example` belum memuat
`NEXTAUTH_URL`, yang menurut `ARCHITECTURE.md §8` perlu diisi.
