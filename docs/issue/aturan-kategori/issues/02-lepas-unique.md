# 02 — Lepas unique dari kategori dan alokasi budget

Status: resolved

## What to build

Kategori dan alokasi budget yang pernah dihapus bisa dibuat lagi sebagai baris baru. Lihat `../spec.md`.

## Blocked by

Tidak ada.

## Acceptance criteria

- [x] `schema.prisma` tidak punya `@@unique` selain untuk autentikasi
- [x] `schema.dbml` dan PRD §5 selaras dengan `schema.prisma`
- [x] SQL index baru berhasil diterapkan di PostgreSQL lokal sementara
- [x] Kategori dan alokasi yang dihapus bisa dibuat lagi
- [x] `budget_allocations` punya index terpisah untuk `budget_plan_id` dan `category_id`
- [x] File migrasi dibuat dan diterapkan ke database development

## Comments

- Migrasi: `20261228083551_remove_unique_cat_allocation`. Isinya hanya mengganti index, tanpa mengubah tabel
  atau data. `prisma migrate status` menyatakan database development sudah sesuai.
- Index dibuat terpisah karena index gabungan `[categoryId, budgetPlanId]` tidak membantu pencarian per
  `budgetPlanId`, padahal membuka satu budget plan mencari alokasinya lewat kolom itu.
