# Spec — Perbaiki build gagal di proxy.ts

`bun run build` gagal: "proxy.ts must export a function". Analisis statis Next 16 hanya mengenali
default export langsung atau specifier bernama `proxy`, bukan `export { default } from`.

Keputusan: ekspor ulang sebagai `proxy`. Matcher dan perilaku auth tidak berubah.

Testing: build, lalu smoke test redirect pada server production.
