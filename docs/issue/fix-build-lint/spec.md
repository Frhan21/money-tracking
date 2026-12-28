# Spec — Perbaiki build dan lint

- Root layout berada di `app/(app)/layout.tsx`, sehingga impor `./globals.css` gagal dan halaman `(auth)` tidak
  punya `<html>`, `<body>`, maupun `globals.css`. Keputusan: kembalikan ke `app/layout.tsx` agar dipakai semua route.
- `useIsMobile` memanggil `setState` di dalam effect. Keputusan: pakai `useSyncExternalStore`, karena ukuran layar
  adalah state milik browser. Breakpoint 768px tidak berubah.

Testing: lint, build, dan cek HTML hasil build.
