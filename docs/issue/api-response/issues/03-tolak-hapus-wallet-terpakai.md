# 03 — Tolak hapus wallet yang masih dipakai

Status: resolved

## What to build

Aturan PRD §5: wallet yang masih dipakai data aktif tidak bisa dihapus. Lihat `../spec.md`.

## Blocked by

- 01

## Acceptance criteria

- [x] Wallet dengan transaksi atau kontribusi aktif: 409
- [x] Setelah data itu di-soft-delete, wallet bisa dihapus

## Comments

- Smoke test lolos: transaksi aktif 409, kontribusi aktif 409, setelah keduanya di-soft-delete 200.
