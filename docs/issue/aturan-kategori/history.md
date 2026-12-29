# Riwayat Pengembangan — Aturan kategori

Dikerjakan 2026-12-28 sampai 2026-12-29 dan belum di-commit. Keputusan akhirnya ada di [spec](spec.md).

## Urutan pengerjaan

| Langkah | Yang terjadi                                                                                                  |
| ------- | ------------------------------------------------------------------------------------------------------------- |
| 1       | Saat merapikan route kategori, tiga aturan PRD §5 ditemukan belum ada di kode                                 |
| 2       | Unique kategori dipertanyakan. Penyebab masalahnya: unique ikut menghitung baris yang sudah di-soft-delete     |
| 3       | Partial unique index dan pemulihan baris lama dipertimbangkan, lalu dipilih melepas unique                     |
| 4       | Kunci tipe dan filter transaksi terhapus ditulis; pengecekan menemukan tiga bug di kunci tipe                  |
| 5       | Ketiga bug diperbaiki, `isUsed` ditambahkan di repository                                                     |
| 6       | Unique dilepas dari `categories` dan `budget_allocations` di `schema.prisma`                                   |
| 7       | Service diuji di PostgreSQL lokal sementara; PRD dan DBML disamakan                                           |
| 8       | Index gabungan `budget_allocations` dipecah dua supaya pencarian per `budget_plan_id` terbantu                |
| 9       | Migrasi `20261228083551_remove_unique_cat_allocation` dibuat dan diterapkan                                   |
| 10      | `@types/bun` dipasang dan file test tidak lagi dikecualikan di `tsconfig.json`, karena editor menandai `bun:test` |
| 11      | `getAll` diurutkan dari `transactionDate` terbaru; sebelumnya yang terambil 5 transaksi terlama               |

## Bug yang ditemukan dan diperbaiki

| Bug di `updateCategory`                                  | Akibat                              | Perbaikan                                |
| -------------------------------------------------------- | ----------------------------------- | ---------------------------------------- |
| Argumen `findById` terbalik (`userId, id`)               | Semua PATCH dibalas 404             | Urutan `id, userId`                      |
| `type` yang tidak dikirim dianggap berbeda               | Ganti nama saja dibalas 409         | Bandingkan hanya jika `type` dikirim     |
| Tidak mengecek apakah kategori sudah dipakai             | Kategori baru tidak bisa ganti tipe | `categoryRepository.isUsed`              |

TypeScript tidak menangkap bug pertama karena `id` dan `userId` sama-sama `string`.

## Hasil verifikasi

- `bunx tsc --noEmit`, `bun run lint`, `bun test` (7 test): lolos. Test itu belum mencakup service kategori.
- `bun run build`: lolos, termasuk typecheck file test.
- 13 cek service kategori di PostgreSQL lokal sementara: lolos dengan index lama maupun dengan file migrasi baru.
  Dengan index lama, membuat lagi data yang dihapus gagal (P2002); dengan index baru, berhasil.
- Migrasi sudah diterapkan ke database development (`prisma migrate status`: up to date).

## Masih terbuka

| Hal                                                                                               | Ticket / waktu                          |
| ------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Satu kategori hanya boleh sekali di satu budget plan (PRD §5). Database tidak mencegahnya, jadi dicek di service budget | Saat F-06 dikerjakan |
