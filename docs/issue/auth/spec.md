# Spec — Auth (register & login)

Disusun dari `docs/PRD.md`, `docs/ARCHITECTURE.md`, dan kode yang ada, bukan dari interview. Keputusan
dan seam testing di bawah **belum dikonfirmasi**. Kronologinya ada di [history.md](history.md).

## Tujuan

Pengguna bisa mendaftar dan masuk, lewat email + password atau Google/GitHub, lalu hanya melihat
datanya sendiri.

## Cakupan

- F-01: register (nama, username, email, password minimal 6 karakter berisi huruf dan angka) dan login email + password.
- F-02: login Google dan GitHub; akun baru dibuat otomatis; email yang sudah dipakai cara lain
  ditolak dengan pesan jelas.
- Akun baru mendapat kategori bawaan (PRD §6, F-04).

Di luar cakupan: lupa password, verifikasi email, menautkan beberapa cara login, logout dari semua
perangkat.

## Keputusan

| Keputusan                                               | Alasan                                                               |
| ------------------------------------------------------- | -------------------------------------------------------------------- |
| NextAuth v4, session JWT tanpa adapter, berlaku 7 hari  | Provider Credentials di v4 hanya mendukung JWT; datanya keuangan     |
| Password di-hash bcrypt cost 12                         | Password tidak boleh bisa dibaca balik                               |
| Schema zod di `lib/validation`                          | Satu sumber validasi untuk form dan API                              |
| Tidak menggabungkan akun berdasarkan email              | Email register tidak diverifikasi, jadi berisiko pengambilalihan akun |
| Google ditolak jika `email_verified` false              | Alasan yang sama                                                     |

## Alur

- Register: `POST /api/v1/auth/register` → `registerSchema` → `auth.service.register` → Prisma.
  Respons: 201 `{ data }`, 400 `{ error: { message, fields } }`, 409 jika email/username sudah dipakai.
- Login: `/api/auth/[...nextauth]` → `authOptions` → `auth.service.login` / `loginOAuth`.

`ARCHITECTURE.md` menulis path register `/api/register` dan tanpa layer repository; kode berbeda.
Penyelarasannya ada di [ticket 07](issues/07-selaraskan-skema-struktur.md).

## Seam testing (usulan)

- `registerSchema` / `loginSchema`: aturan input.
- `auth.service`: duplikat email/username, password salah, bentrok email OAuth.
- Sisanya: lint, build, dan smoke test.

## Halaman login dan register (dikonfirmasi 2026-12-27)

- Acuan desain: `docs/DESIGN-SYSTEM.md`.
- Dua panel di desktop (panel kuning di kiri, form di kanan); di mobile panel menjadi header.
- Setelah register, pengguna langsung login dan masuk ke `/`.
- Validasi form memakai schema zod yang sama dengan API.
- `pages.signIn` dan `pages.error` ke `/login`; `proxy.ts` mengarahkan yang belum login ke `/login`.
