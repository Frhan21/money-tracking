# Spec — API transaksi

CRUD transaksi dengan filter per bulan, kategori, dan wallet (PRD F-05). Spec ini mencakup API; halamannya
belum dibuat.

## Endpoint

Semua endpoint butuh login. Bentuk response mengikuti [api-response](../api-response/spec.md).

| Method & path                     | Fungsi                                  | Sukses |
| --------------------------------- | --------------------------------------- | ------ |
| `GET /api/v1/transaction`         | Daftar transaksi satu bulan, bisa difilter | 200 |
| `POST /api/v1/transaction`        | Catat transaksi                         | 201    |
| `GET /api/v1/transaction/[id]`    | Detail satu transaksi                   | 200    |
| `PATCH /api/v1/transaction/[id]`  | Ubah sebagian field                     | 200    |
| `DELETE /api/v1/transaction/[id]` | Hapus (soft delete)                     | 200    |

### Filter daftar (query string)

| Parameter    | Wajib | Format    |
| ------------ | ----- | --------- |
| `month`      | Ya    | `YYYY-MM` |
| `walletId`   | Tidak | UUID      |
| `categoryId` | Tidak | UUID      |

Contoh: `/api/v1/transaction?month=2026-12&walletId=<uuid>`. Beberapa filter digabung dengan AND.

### Body

Semua field opsional saat `PATCH`; field yang tidak dikirim tidak berubah.

| Field                    | Aturan                                                                    |
| ------------------------ | ------------------------------------------------------------------------- |
| `walletId`, `categoryId` | UUID milik user yang login                                                |
| `name`                   | Minimal 3 karakter                                                        |
| `amount`                 | Lebih dari 0, maksimal 9.999.999.999.999,99 (batas kolom `Decimal(15,2)`) |
| `description`            | Boleh tidak dikirim. Saat `PATCH`, `null` menghapus catatan               |
| `transactionDate`        | `YYYY-MM-DD`, tanpa jam                                                   |

## Keputusan

- **`month` wajib dan dikirim client.** Daftar dimuat per bulan (PRD §7). Server tidak menebak "bulan ini",
  karena bulan menurut UTC bisa berbeda dengan WIB.
- **Rentang bulan memakai `gte` awal bulan dan `lt` awal bulan berikutnya**, jadi jumlah hari per bulan tidak
  perlu dihitung. Batasnya dihitung dalam UTC, sama dengan cara Prisma membaca kolom `DATE`.
- **Filter opsional langsung ditulis di `where`.** Prisma 7 mengabaikan field bernilai `undefined`, jadi cukup
  satu query. Akibatnya `userId` tidak boleh `undefined`: nilainya selalu dari `requireUserId()`.
- **Tanggal tanpa jam.** Timestamp ditolak, karena 29 Desember pukul 06.00 WIB masih 28 Desember di UTC.
- **Diurutkan dari `transactionDate`, lalu `createdAt`, keduanya terbaru dulu.** `transactionDate` tidak
  menyimpan jam, jadi `createdAt` menentukan urutan di hari yang sama.
- **Pemilik wallet dan kategori dicek di service** saat membuat dan mengubah. Foreign key hanya menjamin
  barisnya ada, bukan siapa pemiliknya.
- **Daftar dan detail memuat `category` (`name`, `type`) dan `wallet` (`name`).** Tipe pemasukan/pengeluaran
  hanya ada di kategori. Dipilih dengan `select` supaya kolom lain, termasuk saldo awal, tidak ikut terkirim.
- **`amount` dikirim sebagai `number`**, sama seperti `initialBalance` di wallet. Nilai `Decimal(15,2)` masih
  bisa diwakili `number` dengan tepat; penjumlahan tetap dilakukan di database.

## Error

| Status | Kapan                                                                              |
| ------ | ---------------------------------------------------------------------------------- |
| 400    | Filter atau body tidak valid                                                       |
| 401    | Belum login                                                                        |
| 404    | Transaksi, wallet, atau kategori tidak ada, sudah dihapus, atau milik user lain     |

Filter dengan `walletId` atau `categoryId` milik user lain menghasilkan daftar kosong, bukan error.

## Testing

Route handler dijalankan terhadap PostgreSQL lokal sementara. Belum ada test otomatis di repo.

## Di luar cakupan

- Halaman transaksi.
- Saldo wallet saat ini (F-03) serta total pemasukan dan pengeluaran bulanan (F-08).
- Pencarian nama, filter nominal, dan pagination: tidak ada di PRD.
