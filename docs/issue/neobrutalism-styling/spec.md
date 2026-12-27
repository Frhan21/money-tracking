# Spec — Fondasi styling neobrutalism + Button

## Masalah

`app/globals.css` masih memakai tema abu-abu bawaan shadcn, `--font-sans` menunjuk ke dirinya sendiri,
dan `components/ui/button.tsx` belum mengikuti `docs/DESIGN-SYSTEM.md`.

## Keputusan

- Token warna, radius, dan shadow (light + dark) mengikuti DESIGN-SYSTEM §2.
- Satu font, Space Grotesk (§3).
- `--sidebar-*` dan `--chart-*` menunjuk ke token design system.
- Outline fokus solid; animasi mati saat `prefers-reduced-motion` (§7).
- Button: nama variant dan size tetap, tinggi minimal 44px, gaya sesuai §4.
- Pengecualian §4: `ghost` dan `link` tanpa border dan shadow (aksi penekanan rendah).
- Keadaan `disabled` memakai `opacity-50`; design system tidak mengatur gaya disabled.

## Di luar cakupan

Toggle tema, Card/Input/Badge, layout mobile/desktop, `app/page.tsx`, metadata dan `lang`.

## Testing

Tidak ada logika bisnis, jadi tanpa `bun test`. Verifikasi: lint, build, dan smoke test di browser.
