# Riwayat Pengembangan — Auth (register & login)

Disusun **setelah** kode ditulis (2026-12-27), dari `git log`, isi file yang belum di-commit, nama
migrasi, dan waktu ubah file. Diskusi saat membuatnya tidak terekam di repo, jadi alasan di balik
keputusan tidak ditulis di sini kalau tidak terlihat dari kode.

## Titik awal (sudah di-commit)

| Waktu (WIB)      | Commit    | Isi                                                         |
| ---------------- | --------- | ----------------------------------------------------------- |
| 2026-12-25 22:09 | `4130a69` | Initial commit dari Create Next App                         |
| 2026-12-25 23:31 | `3afa057` | Setup aplikasi                                              |
| 2026-12-26 01:21 | `52941d1` | Skema database inti, PRD, ARCHITECTURE, DESIGN-SYSTEM, DBML |

## Pengerjaan auth (belum di-commit)

Waktu file adalah **waktu terakhir diubah**, bukan waktu dibuat. Waktu migrasi diambil dari namanya
(UTC, dikonversi ke WIB).

| Waktu (WIB) | Yang dikerjakan                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------- |
| 26/12 10:17 | `server/dto/user.dto.ts`: tipe `User`, `CreateUser`, `UpdateUser`                                  |
| 26/12 10:23 | `server/service/user.service.ts`: `getAll`, `findById`                                            |
| 26/12 10:50 | `lib/validation/auth.ts`: schema zod register dan login                                           |
| 26/12 11:38 | Migrasi `add_session_auth`: tabel `Session`, kolom token di `accounts`                            |
| 26/12 13:19 | `server/repository/user.repository.ts`: query user dan account                                    |
| 26/12 18:08 | `types/next-auth.d.ts`: `session.user.id` dan `token.userId`                                      |
| 26/12 18:09 | `server/service/auth/auth.service.ts`: hash password, register, login, login OAuth                |
| 26/12 18:10 | `app/api/auth/[...nextauth]/route.ts`                                                             |
| 26/12 19:00 | Migrasi `change_sessions_table_name`: `Session` dibuat ulang sebagai `sessions`                   |
| 26/12 19:08 | Migrasi `snake_case_auth_columns`: nama kolom jadi snake_case (drop lalu tambah kolom)            |
| 26/12 19:20 | `app/api/v1/auth/register/route.ts`                                                               |
| 27/12 00:04 | `server/service/auth/auth.config.ts`: provider Google, GitHub, Credentials dan callback           |

Dependensi yang ditambahkan: `bcryptjs`, `zod`.

## Fase workflow (`AGENTS.md`)

| Fase                       | Status                                                                   |
| -------------------------- | ------------------------------------------------------------------------ |
| 1 — Planning (`grill`)     | Tidak ada catatannya di repo                                             |
| 2 — Spec & tickets         | Tidak ada saat coding; [spec](spec.md) dan `issues/` disusun belakangan  |
| 3 — Implementasi (`/tdd`)  | Sebagian; belum ada file test                                            |
| 3 — `/code-review`         | Tidak ada catatannya                                                     |

## Hasil verifikasi (2026-12-27)

- `bun run lint`, `bunx tsc --noEmit`, `bun run build`: lolos.
- Test: belum ada.
- Smoke test (register, login, OAuth terhadap database): belum dijalankan.
- Status penerapan migrasi di database: tidak dicek.

## Temuan saat menelusuri

Belum diperbaiki. Masing-masing masuk ke ticket yang disebut.

| Temuan                                                                                                   | Ticket                                            |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Password minimal 6 karakter, PRD F-01 minta 8                                                             | [01](issues/01-register-email-password.md)        |
| User yang sudah di-soft-delete lolos cek duplikat, lalu gagal di unique constraint (500)                  | [01](issues/01-register-email-password.md), [03](issues/03-login-oauth.md) |
| Email tidak dinormalkan (huruf besar/kecil dianggap akun berbeda)                                        | [01](issues/01-register-email-password.md)        |
| Bentrok email OAuth hanya `return false`, belum ada pesan yang jelas (F-02)                              | [03](issues/03-login-oauth.md)                    |
| Kategori bawaan belum dibuat (F-04)                                                                      | [04](issues/04-kategori-bawaan.md)                |
| Belum ada halaman, `proxy.ts`, dan cek user masih aktif                                                  | [05](issues/05-halaman-register-login.md), [06](issues/06-proteksi-route-logout.md) |
| Tabel `sessions` dan kolom token tidak dipakai, bertentangan dengan `ARCHITECTURE.md §6`                 | [07](issues/07-selaraskan-skema-struktur.md)      |
| Layer `repository`/`dto` dan lokasi file berbeda dari `ARCHITECTURE.md`                                  | [07](issues/07-selaraskan-skema-struktur.md)      |
