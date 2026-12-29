# Spec — Template response API

Setiap route menulis ulang cek session, validasi, pesan, dan `catch`, sehingga bentuk error dan statusnya
tidak konsisten. Semua route di `/api/v1` memakai satu template.

## Keputusan

- Sukses: `{ message, data }`. Hapus mengembalikan `data: null` agar cara destructuring-nya sama.
- Gagal: `{ error: { message, fields? } }`.
- Response dikumpulkan di objek `api` (`lib/api-response.ts`): `found`, `created`, `updated`, `deleted`, `error`.
  Pesan sukses dibentuk dari label, misalnya "Wallet berhasil dibuat".
- Pembacaan input dipisah ke objek `utils` (`lib/api-utils.ts`): `parseBody`, `parseId`. Bukan di `lib/utils.ts`,
  karena file itu milik shadcn (`cn`) dan bisa ikut terkirim ke client.
- Service melempar `AppError(status, message, fields?)`; route menangkapnya dengan `api.error(error)`.
- Prisma P2002 menjadi 409 dan P2025 menjadi 404. Error lain dicatat di log server dan dibalas 500 dengan
  pesan umum, supaya detail internal tidak bocor.
- `requireUserId()` terpisah dari `api` karena mengimpor NextAuth dan database.
- Input divalidasi sekali di server, yaitu di route. Service tidak mengulang `safeParse`.
- Wallet yang masih punya transaksi atau kontribusi aktif tidak bisa dihapus (409).
- Kategori yang masih punya transaksi atau alokasi budget aktif tidak bisa dihapus (409).

## Testing

Seam: `lib/api-response.ts` dan `lib/api-utils.ts`, dengan `bun test`. Route dan query diverifikasi lewat smoke test.

## Di luar cakupan

Dikerjakan di [aturan-kategori](../aturan-kategori/spec.md):

- Kunci tipe kategori dan membuat lagi kategori yang pernah dihapus (PRD §5).
- `categoryRepository.getAll` yang memuat transaksi terhapus.
