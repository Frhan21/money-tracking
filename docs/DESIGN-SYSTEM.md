# DESIGN SYSTEM — Neobrutalism

Gaya: tegas, berwarna, jujur. Blok warna cerah, garis tebal, bayangan keras. Cocok untuk aplikasi
keuangan karena angka dan status langsung menonjol.

## 1. Aturan Dasar

1. Border solid **2px** di card, button, input, dan navigasi.
2. Bayangan keras **tanpa blur**: `4px 4px 0` (kecil: `2px 2px 0`).
3. Warna rata. Tanpa gradient, blur, atau transparansi.
4. Radius kecil (8px). Lingkaran hanya untuk tombol `+` dan avatar.
5. Elemen yang bisa diklik terasa "ditekan": geser 2px, bayangan mengecil.
6. Warna cerah untuk **sebagian kecil** layar (aksi, ringkasan, status). Sisanya netral agar tetap terbaca.

## 2. Token Warna

Menggantikan nilai di `app/globals.css`; nama variabel shadcn tetap, jadi komponen shadcn langsung ikut.

```css
:root {
  --background: #fdf6e3;        /* krem */
  --foreground: #111111;
  --card: #ffffff;
  --card-foreground: #111111;
  --popover: #ffffff;
  --popover-foreground: #111111;
  --primary: #ffd23f;           /* kuning: aksi utama */
  --primary-foreground: #111111;
  --secondary: #a7d8ff;         /* biru muda */
  --secondary-foreground: #111111;
  --muted: #f1ead6;
  --muted-foreground: #55524a;
  --accent: #d9c2ff;            /* ungu: goal */
  --accent-foreground: #111111;
  --destructive: #ff6b6b;
  --border: #111111;
  --input: #111111;
  --ring: #2563eb;
  --income: #7ee29a;
  --expense: #ff9b85;
  --warning: #ffb020;
  --shadow-color: #111111;
  --radius: 0.5rem;
}

.dark {
  --background: #17161c;
  --foreground: #f5f1e6;
  --card: #23212b;
  --card-foreground: #f5f1e6;
  --popover: #23212b;
  --popover-foreground: #f5f1e6;
  --primary: #ffd23f;
  --primary-foreground: #111111;
  --secondary: #a7d8ff;
  --secondary-foreground: #111111;
  --muted: #2d2a36;
  --muted-foreground: #b9b4a6;
  --accent: #d9c2ff;
  --accent-foreground: #111111;
  --destructive: #ff6b6b;
  --border: #f5f1e6;
  --input: #f5f1e6;
  --ring: #7db2ff;
  --income: #7ee29a;
  --expense: #ff9b85;
  --warning: #ffb020;
  --shadow-color: #000000;
}
```

Tambahkan juga:

```css
@theme inline {
  --color-income: var(--income);
  --color-expense: var(--expense);
  --color-warning: var(--warning);
  --shadow-brutal: 4px 4px 0 var(--shadow-color);
  --shadow-brutal-sm: 2px 2px 0 var(--shadow-color);
  --font-sans: var(--font-space-grotesk);
}
```

`--destructive` di shadcn sering dipakai sebagai warna teks; untuk tombol berbahaya pakai sebagai
**latar** dengan teks `#111111`.

**Teks di atas warna cerah selalu `#111111`**, di light maupun dark.

## 3. Tipografi

- Font: **Space Grotesk** (`next/font/google`, variabel `--font-space-grotesk`). Satu font saja.
- Wordmark: `MoneyPlan` bold rapat (`-0.04em`), huruf "o" berupa koin, dan "Plan" kuning di atas blok hitam yang miring.
- Judul: bold. Body: 16px (input juga 16px agar iOS tidak auto-zoom).
- Angka uang: `tabular-nums`, format `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })`.
- Saldo utama: 32px mobile, 40px desktop.

## 4. Komponen

| Komponen     | Gaya                                                                                   |
| ------------ | -------------------------------------------------------------------------------------- |
| Button       | `border-2 shadow-brutal-sm`, tinggi 44px; `active:translate-x-0.5 active:translate-y-0.5 active:shadow-none` |
| Card         | `bg-card border-2 rounded-lg shadow-brutal p-4`                                        |
| Card ringkas | Sama, dengan latar `primary` / `income` / `expense` dan teks hitam                      |
| Input/Select | `bg-card border-2`, tinggi 44px; fokus memakai ring biru                                |
| Badge        | `border-2 rounded-md text-xs font-bold`                                                 |
| Progress     | Track `border-2` tinggi 16px, isi warna rata. Budget: hijau < 80%, kuning 80–100%, merah > 100% + teks "Lewat" |
| Bottom sheet | Mobile: form naik dari bawah, border atas 2px                                           |
| Dialog       | Desktop: card di tengah dengan `shadow-brutal`                                          |
| Empty state  | Ikon lucide besar, satu kalimat, satu tombol aksi                                       |
| Loading      | Skeleton kotak `bg-muted border-2`                                                      |
| Error        | Card `bg-expense`, pesan, tombol "Coba lagi"                                            |

## 5. Layout Mobile (default)

Navigasi berupa **bar melayang** di bawah: 4 menu + tombol `+` bulat besar di tengah yang sedikit
menonjol. Wallet, Kategori, Pengaturan, dan Keluar ada di menu avatar.

```
┌──────────────────────────┐
│ Halo, Budi          (B)  │
│ ┌──────────────────────┐ │
│ │ TOTAL SALDO     [kng]│▓│
│ │ Rp 4.250.000         │▓│
│ └──────────────────────┘▓│
│ ┌─────────┐ ┌─────────┐  │
│ │▲ Masuk  │ │▼ Keluar │  │
│ │+5,0 jt  │ │−1,2 jt  │  │
│ └─────────┘ └─────────┘  │
│ Budget bulan ini         │
│ Makan    ███████░░░ 70%  │
│ Transaksi terbaru        │
│ Kopi            −Rp18rb  │
│                          │
│ ┌──────────────────────┐ │
│ │ ⌂    ⇄   (+)   ◔   ◎ │ │
│ │Home Trans     Budget Goal
│ └──────────────────────┘ │
└──────────────────────────┘
```

- Bar: `fixed`, jarak 12px dari tepi, `border-2 shadow-brutal`, menghormati `env(safe-area-inset-bottom)`.
- Konten diberi padding bawah agar tidak tertutup bar.
- Menu aktif diberi latar `primary`, bukan hanya beda warna ikon.

## 6. Layout Desktop (≥ 1024px, `lg:`)

Dashboard biasa: sidebar kiri, header dengan tombol **+ Transaksi**, konten grid. Bar bawah hilang.

```
┌───────────┬──────────────────────────────────────────────────┐
│ MoneyPlan │ Dashboard                  [+ Transaksi]    (B)  │
│           ├──────────────┬──────────────┬────────────────────┤
│ Dashboard │ Total saldo  │ Masuk        │ Keluar             │
│ Transaksi ├──────────────┴──────────────┼────────────────────┤
│ Budget    │ Transaksi terbaru (tabel)   │ Budget bulan ini   │
│ Goals     │                             ├────────────────────┤
│ Wallet    │                             │ Goals              │
│ Kategori  │                             │                    │
│ Setelan   │                             │                    │
└───────────┴─────────────────────────────┴────────────────────┘
```

## 7. Aksesibilitas

- Kontras teks ≥ 4.5:1 di kedua tema.
- Target sentuh minimal 44×44px.
- Pemasukan/pengeluaran dibedakan dengan tanda `+` / `−` dan ikon, bukan warna saja.
- Fokus keyboard selalu terlihat (`ring`); tombol ikon punya `aria-label`.
- Animasi pendek, dimatikan saat `prefers-reduced-motion`.
