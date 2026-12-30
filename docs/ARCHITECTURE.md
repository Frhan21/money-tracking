# ARCHITECTURE — Money Tracking and Planner

Dokumen arsitektur sistem.

## 1. Prinsip

1. **YAGNI** — buat yang dibutuhkan fitur sekarang. Abstraksi, library, dan folder baru menyusul saat
   benar-benar perlu.
2. **Service dan repository** — tampilan/route memanggil service (aturan bisnis), service memanggil
   repository (query Prisma). Tipe data di antara keduanya ada di DTO.
3. **Data milik user** — setiap query dibatasi `userId` dari session.
4. **Satu sumber validasi** — schema Zod dipakai form dan API.
5. **Server Component default** — `"use client"` hanya untuk bagian yang interaktif.

## 2. Stack

| Lapis       | Pilihan                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| Framework   | Next.js 16 App Router, React 19, TypeScript strict                         |
| Styling     | Tailwind CSS v4 + shadcn/ui (style `base-nova`, Base UI), lucide-react     |
| Data client | axios + TanStack Query (untuk mutasi dan refresh data di client)           |
| Auth        | NextAuth **v4** — Credentials, Google, GitHub; session JWT tanpa adapter   |
| Database    | PostgreSQL + Prisma 7 (`prisma-client` generator, `@prisma/adapter-pg`)    |
| Validasi    | zod                                                                        |
| Password    | bcryptjs                                                                   |
| Runtime     | Bun (package manager dan test runner)                                      |

Versi persisnya ada di `package.json`. Dipasang saat fiturnya dikerjakan: `next-themes` (light/dark).

## 3. Alur Data

```
Baca:  Server Component ─────────────────────────────► server/service ──► server/repository ──► Prisma ──► PostgreSQL

Tulis: Client form ──► app/api/v1/* (cek session, zod) ──► server/service ──► server/repository ──► Prisma ──► PostgreSQL
```

Aturan:

1. Route handler tipis: ambil session, parse Zod, panggil service, kembalikan JSON. Query Prisma
   hanya ada di `server/repository`.
2. Aturan bisnis dan cek kepemilikan ada di `server/service`. Repository ikut memfilter `userId` di query-nya.
3. Service menerima `userId` sebagai argumen; `userId` dari body atau query string tidak dipercaya.
4. `passwordHash` tidak boleh sampai ke client. Repository user memakai `omit`, kecuali pencarian lewat email
   atau username yang dipakai saat login dan register.
5. Setelah mutasi dari client, panggil `router.refresh()` agar Server Component mengambil data baru.

## 4. Struktur Folder

Tanpa folder `src/`. Folder dan file dibuat saat dipakai; yang bertanda `(menyusul)` belum ada.

```
app/
├── (auth)/login, register
├── (app)/               # butuh login
│   ├── page.tsx         # dashboard (/)
│   ├── transactions/    # (menyusul)
│   ├── budgets/         # (menyusul)
│   ├── goals/           # (menyusul)
│   ├── wallets/         # (menyusul)
│   ├── categories/      # (menyusul)
│   └── settings/        # (menyusul)
├── api/
│   ├── auth/[...nextauth]/route.ts
│   └── v1/
│       ├── auth/register/route.ts
│       ├── wallet|category|transaction/     # route.ts dan [id]/route.ts
│       ├── budget/plans|allocations/        # route.ts dan [id]/route.ts
│       └── goal/                            # (menyusul)
└── generated/prisma/    # hasil prisma generate, jangan diedit
components/
├── ui/                  # shadcn
└── auth|layout/         # komponen aplikasi
server/
├── service/             # aturan bisnis per fitur
│   └── auth/            # authOptions NextAuth, login/register, requireUserId
├── repository/          # query Prisma per fitur
└── dto/                 # tipe data yang keluar-masuk service dan repository
lib/
├── prisma.ts            # Prisma Client
├── api-response.ts      # objek `api` untuk response
├── api-utils.ts         # objek `utils`: parseBody, parseId
├── app-error.ts         # AppError
├── default-categories.ts # kategori bawaan untuk akun baru
├── utils.ts             # cn
├── format.ts            # format Rupiah dan tanggal (menyusul)
└── validation/          # schema zod
hooks/                   # custom hook React
types/                   # tambahan tipe (session NextAuth)
proxy.ts                 # redirect ke /login (Next 16: pengganti middleware.ts)
prisma/                  # schema.prisma, migrations/
```

## 5. Model Data

```
users ──< accounts
users ──< wallets ──< transactions >── categories
  │          └──────< contributions >── goals
  ├──< categories ──< budget_allocations >── budget_plans
  ├──< transactions
  ├──< budget_plans
  └──< goals
```

- Kolom dan index: `prisma/schema.prisma`; versi visual: `docs/database/schema.dbml`.
- **Soft delete:** kecuali `accounts`, semua query memfilter `deletedAt: null`, termasuk relasi yang
  di-`include` dan agregasi. `onDelete: Cascade` tidak berlaku untuk soft delete, jadi data anak ikut
  di-soft-delete lewat query (contoh: hapus budget plan beserta alokasinya).
- **Uang:** `Decimal(15,2)`. Jumlahkan di database (`aggregate`/`groupBy`), jangan lewat `number`
  berkali-kali. Service mengubah `Decimal` ke `number` (`toNumber()`) sebelum dikirim ke client.
- **Tanggal:** kolom tanggal bertipe `DATE`; Prisma membacanya sebagai tengah malam UTC, jadi format
  dengan `timeZone: "UTC"`. Client mengirim tanggal sebagai `YYYY-MM-DD` tanpa jam, supaya harinya
  tidak bergeser karena zona waktu.
- **Nilai turunan** (saldo wallet, total goal, realisasi budget) dihitung saat dibaca, tidak disimpan.

## 6. Auth

### Session

- Session berupa JWT terenkripsi di cookie httpOnly (`sameSite=lax`, `secure` saat HTTPS). Ini bawaan
  NextAuth. Tidak ada tabel session.
- JWT dipakai karena provider Credentials di NextAuth v4 hanya mendukung strategi ini.
- Masa berlaku **7 hari** (`session.maxAge`), karena datanya keuangan. Diperpanjang setiap kali client
  memanggil endpoint session (`SessionProvider` / `useSession`); `getServerSession` di Server Component
  tidak memperpanjang cookie.
- Logout menghapus cookie. JWT yang sudah tersalin tetap berlaku sampai kedaluwarsa. Karena itu
  `requireUserId()` juga mengecek user masih ada dan `deletedAt` kosong.

### Refresh token

- **Aplikasi ini tidak punya refresh token sendiri.** Perpanjangan session sudah ditangani NextAuth.
- **Token Google/GitHub tidak disimpan**, karena aplikasi tidak memanggil API mereka setelah login.
  Jika nanti perlu (misal membaca Google Calendar), baru tambahkan kolom token di `accounts`.

### Aturan login

| Cara        | Aturan                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------- |
| Register    | Hash password (bcrypt, cost 12), buat user dan kategori bawaan dalam satu transaksi.          |
| Credentials | Cocokkan email dan password. User yang sudah dihapus ditolak.                                 |
| OAuth lama  | Cari `accounts` dengan `(provider, providerAccountId)`. Ketemu: masuk sebagai user itu.        |
| OAuth baru  | Email belum ada: buat user, account, dan kategori bawaan. `username` dibuat otomatis.          |
| Bentrok     | Email sudah ada tapi account belum: **tolak**. Tidak ada penggabungan otomatis lewat email.   |

Penggabungan lewat email berisiko pengambilalihan akun, karena email saat register tidak diverifikasi
dan provider GitHub bawaan tidak memeriksa status verifikasi. Google: tolak jika `email_verified` false.

### Kerangka `server/service/auth/auth.config.ts`

Versi ringkas; kode lengkapnya ada di file tersebut.

```ts
export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/login", error: "/login" },
  providers: [
    GoogleProvider({
      clientId: process.env.OAUTH_GOOGLE_ID!,
      clientSecret: process.env.OAUTH_GOOGLE_SECRET!,
    }),
    GithubProvider({
      clientId: process.env.OAUTH_GITHUB_ID!,
      clientSecret: process.env.OAUTH_GITHUB_SECRET!,
    }),
    CredentialsProvider({/* validasi loginSchema, lalu panggil login() dari auth.service.ts */}),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!account || account.provider === "credentials") return true;
      // tolak jika email kosong, atau email Google belum terverifikasi
      // cari atau buat user sesuai tabel di atas; false kalau bentrok
      const allowed = await loginOAuth(account.provider, account.providerAccountId, user.email, user.name);
      return allowed || "/login?error=AccountExists";
    },
    async jwt({ token, user, account }) {
      // `account` hanya terisi saat login. Untuk OAuth, user.id dan token.sub adalah ID dari
      // provider, jadi ambil ID user kita dari tabel accounts.
      if (account) {
        token.userId =
          account.provider === "credentials"
            ? user.id
            : (await userRepository.findByAccount(account.provider, account.providerAccountId))!.userId;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.userId; // tipe ditambah lewat module augmentation
      return session;
    },
  },
};
```

`session.user.id` adalah satu-satunya sumber `userId`. `proxy.ts` hanya untuk redirect; pengecekan
session tetap dilakukan di route dan service.

### Callback URL di dashboard provider

- Google: `http://localhost:3000/api/auth/callback/google`
- GitHub: `http://localhost:3000/api/auth/callback/github`

GitHub OAuth App hanya menerima satu callback URL, jadi buat app terpisah untuk production.

## 7. Response API

```ts
{ message: string, data: ... }                 // sukses (2xx); hapus: data null
{ error: { message: string, fields?: {...} } } // gagal
```

Status: 400 validasi, 401 belum login, 404 tidak ada atau bukan milik user, 409 konflik, 500 lainnya.

Jangan menulis `Response.json` langsung di route. Pakai objek `api` di `lib/api-response.ts` (`api.created("Wallet", wallet)`,
`api.error`) dan `utils` di `lib/api-utils.ts` untuk input (`utils.parseBody`, `utils.parseId`). Service melempar `AppError(status, pesan)` dan route menangkapnya dengan `api.error(error)`.

## 8. Environment

Disimpan di `.env.local` (dibaca Next.js dan `prisma7.config.ts`). Contoh variabel: `.env.example`
(`DATABASE_URL`, `AUTH_*`, `OAUTH_GOOGLE_*`, `OAUTH_GITHUB_*`).

NextAuth 4.24 memakai `AUTH_SECRET` jika `NEXTAUTH_SECRET` kosong, tetapi alamat aplikasi tetap dibaca dari
`NEXTAUTH_URL` (bukan `AUTH_URL`), jadi variabel itu perlu diisi.

## 9. Kualitas

- `bun run lint` dan `bun run build` harus lolos.
- Hitungan uang (saldo, budget, goal) diberi test kecil dengan `bun test`, tanpa dependensi tambahan.
