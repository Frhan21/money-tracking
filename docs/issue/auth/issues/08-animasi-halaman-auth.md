# 08 — Ilustrasi, ikon, dan animasi halaman auth

Status: resolved

## What to build

Halaman login dan register yang lebih hidup, mobile lebih dulu: maskot dompet beranimasi, ikon di
input dan tombol, form sebagai sheet, dan transisi halus antara Masuk dan Daftar.

## Blocked by

05

## Acceptance criteria

- [x] Login muat tanpa scroll di 360×740
- [x] Maskot bereaksi pada fokus, password, dan error, tanpa JavaScript tambahan
- [x] Pindah Masuk/Daftar memakai transisi, bukan lompat
- [x] Password bisa ditampilkan/disembunyikan
- [x] `prefers-reduced-motion` mematikan gerakan
- [x] Tanpa dependensi baru; warna dan border tetap mengikuti DESIGN-SYSTEM

## Comments

2026-12-27:

- Lint, typecheck, dan build lolos. Diuji di Edge headless (360×740 dan 1440×810, dark, reduced motion).
- Login muat tanpa scroll; saat pesan error OAuth tampil, tingginya lebih 22px.
- Next menyimpan halaman sebelumnya tersembunyi di DOM. Karena itu id memakai `useId`, dan error serta
  password yang ditampilkan direset saat halaman disembunyikan.
- Gerak otomatis berhenti dalam 5 detik setelah dimulai; sesudahnya maskot hanya bereaksi pada form.
- Belum diuji: Safari/Firefox, ponsel asli, dan tombol Back setelah login berhasil (bfcache).
