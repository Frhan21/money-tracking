# 02 — Route category dan register

Status: resolved

## What to build

Route category dan register memakai template yang sama. Lihat `../spec.md`.

## Blocked by

- 01

## Acceptance criteria

- [x] Category duplikat 409; service category tidak mengulang `safeParse`
- [x] Email atau username yang sudah terdaftar 409 lewat `AppError`, bukan pencocokan teks
- [x] Form register tetap menampilkan pesan error dari server

## Comments

- Smoke test lolos: category duplikat 409, email dan username ganda 409 dengan pesan masing-masing.
- Form register dicek dari kode dan response API (`error.message` dan `error.fields` tidak berubah), belum diklik di browser.
- Category duplikat tidak lagi ditolak 409 sejak [aturan-kategori](../../aturan-kategori/spec.md) melepas unique-nya.
