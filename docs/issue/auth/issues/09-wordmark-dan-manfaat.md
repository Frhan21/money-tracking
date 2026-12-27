# 09 — Wordmark dan manfaat aplikasi di halaman auth

Status: resolved

## What to build

Panel kuning di login dan register menjelaskan aplikasinya: wordmark MoneyPlan yang berkarakter dan
empat manfaat (wallet, transaksi, budget, goal) yang bergantian dengan transisi. Benda yang keluar
dari dompet maskot ikut berganti sesuai manfaatnya.

## Blocked by

08

## Acceptance criteria

- [x] Wordmark tetap memakai Space Grotesk (DESIGN-SYSTEM §3: satu font)
- [x] Isi manfaat hanya fitur yang ada di PRD (F-03, F-05, F-06, F-07)
- [x] Bisa dipilih lewat sentuhan dan keyboard; memilih menghentikan pergantian otomatis
- [x] Pergantian otomatis hanya satu putaran, dan berhenti saat form mulai diisi
- [x] Login tetap muat tanpa scroll di 360×740
- [x] `prefers-reduced-motion`: tidak berganti sendiri, tetap bisa dipilih

## Comments

2026-12-27:

- Lint, typecheck, dan build lolos. Diuji di Edge headless (360×740, 1024×700, 1440×810, dark, reduced motion).
- Garis di bawah ikon aktif sekaligus menjadi timer (`onAnimationEnd`), jadi tidak perlu `setTimeout`, dan
  otomatis tidak berjalan saat reduced motion.
- Login 740/740 di 360×740. Saat pesan error OAuth tampil, tingginya lebih 84px dan halaman bergulir.
- Belum diuji: Safari/Firefox dan ponsel asli.
- Ikon situs dibuat dari maskot: `app/icon.svg` adalah sumbernya; `favicon.ico` (16/32/48) dan `apple-icon.png` (180) adalah hasil rendernya.
