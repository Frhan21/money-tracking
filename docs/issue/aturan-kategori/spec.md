# Spec — Aturan kategori

Tiga aturan kategori di PRD §5 belum sesuai dengan kode. Spec ini mencatat keputusannya.
Urutan kejadiannya ada di [history](history.md).

## Keputusan

- **Tipe terkunci selama dipakai.** Mengganti tipe ditolak (409) jika kategori masih punya transaksi atau
  alokasi budget aktif. Tipe transaksi mengikuti kategorinya, jadi tanpa kunci ini transaksi lama ikut
  berubah dari pengeluaran menjadi pemasukan. Mengganti nama selalu boleh.
- **Tanpa unique di `categories` dan `budget_allocations`.** Unique lama ikut menghitung baris yang sudah
  di-soft-delete, sehingga data yang pernah dihapus tidak bisa dibuat lagi. Unique hanya dipertahankan
  untuk kebutuhan autentikasi (`users`, `accounts`, `sessions`).
- **Membuat lagi = baris baru.** Baris lama tidak dipulihkan, jadi `createCategory` tetap `create` biasa.
- **Daftar kategori tidak memuat transaksi terhapus.**

## Konsekuensi yang diterima

Satu pengguna bisa punya dua kategori yang sama persis, misalnya karena tombol simpan terklik dua kali.
Memasang unique lagi nanti berarti data gandanya harus dibereskan dulu.

Database juga tidak lagi mencegah kategori yang sama dialokasikan dua kali di satu budget plan. PRD §5
melarangnya, jadi service budget harus menolaknya (409) saat alokasi ditambahkan.

## Alternatif yang tidak dipilih

- Unique hanya untuk baris aktif (partial index): masih fitur preview di Prisma 7, dan nama kategori
  dianggap tidak perlu seketat itu.
- Memulihkan baris lama saat dibuat lagi: menambah logika di service tanpa manfaat yang jelas.

## Testing

Service dijalankan terhadap PostgreSQL lokal sementara. Belum ada test otomatis untuk service kategori.
