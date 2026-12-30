# AGENTS.md — Money Tracking and Planner

Aturan kerja agent untuk pengembangan aplikasi **Money Tracking and Planner**. Baca dokumen ini sebelum mengerjakan task apa pun.

## Sumber Kebenaran (baca dulu, sesuai kebutuhan)

| File                        | Isi                                                        |
| --------------------------- | ---------------------------------------------------------- |
| `docs/PRD.md`               | Tujuan, fitur (F-\*), aturan bisnis, alur utama            |
| `docs/ARCHITECTURE.md`      | Stack, alur data, struktur folder, auth, response API      |
| `prisma/schema.prisma`      | Skema database (kanonis)                                   |
| `docs/database/schema.dbml` | Versi visual skema, harus selaras dengan `schema.prisma`   |
| `docs/DESIGN-SYSTEM.md`     | Neobrutalism: token warna, komponen, layout mobile/desktop |

## YAGNI (WAJIB)

Proyek ini sekaligus bahan belajar. Kode yang sedikit dan jelas lebih baik daripada yang "siap untuk nanti".

- Kerjakan hanya yang diminta dan tercantum di PRD. Ide tambahan cukup disebut, jangan dibuat.
- Pakai yang sudah ada dulu: kode di repo, fitur platform, dependensi terpasang.
- Tanpa layer, wrapper, opsi, atau dependensi "untuk berjaga-jaga".
- Validasi input, cek kepemilikan data, keamanan, dan aksesibilitas tidak boleh dipangkas.
- Jelaskan singkat **alasan** tiap keputusan teknis agar bisa dipelajari.

## Workflow Agentic (WAJIB)

> Setiap task agentic — tanpa kecuali — wajib lewat 3 fase berurutan di bawah. **Jangan mulai menulis kode sebelum Fase 1 dan Fase 2 selesai.**

### Fase 1 — Planning (`grill`)

Selalu mulai dengan salah satu skill interview:

- `/grill-me` — interview relaks untuk sharpening rencana
- `/grill-with-docs` — sama, tapi sekalian bikin ADR + glossary (`domain-modeling`) sepanjang jalan
- `/grilling` — interview penuh dengan design tree multi-round

Aturan fase ini:

- Tentukan **feature-slug** (kebab-case) untuk task ini — ini nanti jadi nama folder di `docs/issue/`
- Fact finding itu tugas agent (baca codebase, cek env, cari dependensi), **jangan** ditanyakan ke user
- Fase 1 selesai hanya kalau frontier design tree sudah habis dan user mengonfirmasi shared understanding
- Output Fase 1: daftar keputusan yang sudah settled

### Fase 2 — Spec & Tickets (`to-spec` → `to-tickets`)

Setelah Fase 1 selesai, jalankan berurutan:

1. **`/to-spec`** — synthesize spec dari hasil interview (tanpa interview ulang). Tentukan seam testing dulu dan konfirmasi ke user. Spec ditulis ke `docs/issue/<feature-slug>/spec.md`
2. **`/to-tickets`** — pecah spec menjadi tracer-bullet tickets. Quiz granularity + blocking edges ke user, lalu tulis **satu file per ticket** ke `docs/issue/<feature-slug>/issues/<NN>-<slug>.md` (mulai `01`, urut dependency — blocker duluan)

Ticket harus **tracer-bullet vertikal**: potongan tipis tapi lengkap lintas layer (schema → API → UI → test), bukan horizontal per-layer. Isi file ticket: `What to build`, `Blocked by`, `Status: ready-for-agent`, checklist acceptance criteria.

### Fase 3 — Implementasi (`implement`)

Langsung implementasikan dari ticket + spec:

1. Ambil **frontier ticket** (semua blocker-nya sudah `resolved`) dari `docs/issue/<feature-slug>/issues/`
2. Kerjakan via `/implement` — panggil `/tdd` di seam yang sudah disepakati, jalankan typecheck sering, test suite penuh sekali di akhir. Test memakai `bun test` (bawaan Bun) untuk logika bisnis; sisanya diverifikasi lewat lint + build + smoke test
3. Setelah selesai, panggil `/code-review` untuk review hasil kerja, lalu perbaiki semua temuan
4. Update file ticket: `Status: resolved` + catat hasil di `## Comments` (atau `## Answer`)
5. Selesai — **jangan commit otomatis**. Tampilkan `git status` + `git diff --stat` plus ringkasan singkat hasil kerja, lalu tunggu user commit sendiri (lihat `## Git & GitHub (WAJIB)`)

Untuk banyak ticket yang bisa jalan paralel, `/implement-spec` (variant multi-agent + worktree per ticket) boleh dipakai; hasilnya tetap masuk ke branch yang sama.

### Struktur folder issue

```
docs/issue/
└── <feature-slug>/          # kebab-case, satu folder per task/fitur
    ├── spec.md              # output /to-spec
    ├── map.md               # output /wayfinder (kalau dipakai)
    └── issues/
        ├── 01-<slug>.md     # ticket — blocker duluan
        ├── 02-<slug>.md
        └── 03-<slug>.md
```

## Git & GitHub (WAJIB)

> Agent **tidak boleh** melakukan aksi tulis ke git/GitHub secara otomatis. Berlaku di semua fase, tanpa kecuali.

### Dilarang (tanpa persetujuan eksplisit user di percakapan itu)

- `git commit` (termasuk `-a` / `--amend`) — setelah selesai, hanya tampilkan `git status` + `git diff --stat` dan tunggu user commit sendiri
- `git push`, `git push --force`, `--force-with-lease` — tanpa kecuali
- `git reset --hard`, `git rebase`, `git cherry-pick`, `git revert` pada branch yang sudah di-push atau `production`
- `gh issue create/comment/close`, `gh pr create/merge/review`, `gh label create` (CLI maupun MCP)
- Push workflow CI/CD, trigger deploy, menyalakan GitHub Action
- Membuat tag / release / `npm run release` tanpa persetujuan eksplisit

### Boleh (read-only)

`git status`, `git diff`, `git log`, `git show`, `git remote -v`, `git branch`, `git blame`; `gh issue view`, `gh pr view`, `gh repo view`, `gh api` (GET); fetch URL publik.

### Kalau sebuah langkah butuh commit/push

Berhenti dan minta persetujuan. Sebutkan command persisnya, branch tujuan, dan isi perubahan. Contoh: "Saya siap commit `feat: skema database keuangan` ke branch `main` (12 file). Lanjut?" — "melanjutkan workflow" **bukan** izin commit.

### Lain-lain

- Jangan pernah commit file sensitif: `.env`, `.env.*` (kecuali `.env.example`), kredensial, token, `*.key`
- Kalau user minta commit, pakai Conventional Commits

## Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript (strict)
- **UI**: Tailwind CSS v4 + shadcn/ui (`base-nova`, Base UI), lucide-react, gaya neobrutalism, light/dark
- **Data**: Server Component untuk membaca; axios + TanStack Query untuk mutasi di client
- **Auth**: NextAuth **v4** (Credentials + Google + GitHub), JWT tanpa adapter
- **DB**: PostgreSQL + Prisma 7 (`prisma-client` + `@prisma/adapter-pg`), config di `prisma7.config.ts`
- **Validasi & password**: zod, bcryptjs
- **Ditambah saat fiturnya dikerjakan**: next-themes

## Commands

| Command                   | Description                           |
| ------------------------- | ------------------------------------- |
| `bun run dev`             | Dev server localhost:3000             |
| `bun run build`           | Production build (termasuk typecheck) |
| `bun run lint`            | ESLint                                |
| `bun test`                | Test logika bisnis                    |
| `bunx prisma generate`    | Regenerate Prisma Client              |
| `bunx prisma migrate dev` | Migrasi ke DB dev                     |

## Project Structure

Struktur lengkap: `docs/ARCHITECTURE.md §4`. Tanpa folder `src/`.

```
app/              # routes: (auth), (app), api
components/       # ui/ (shadcn) + komponen aplikasi
server/
  service/        # aturan bisnis + cek kepemilikan; auth/ berisi config NextAuth dan requireUserId
  repository/     # query Prisma
  dto/            # tipe data yang keluar-masuk service dan repository
lib/              # prisma.ts, api-response.ts, api-utils.ts, app-error.ts, default-categories.ts, utils.ts, validation/
hooks/            # custom hook React
types/            # tambahan tipe (session NextAuth)
proxy.ts          # redirect route yang butuh login (Next 16)
prisma/           # schema.prisma, migrations/
```

## Architecture Patterns

```
Baca:  Server Component → server/service → server/repository → Prisma → PostgreSQL
Tulis: Client form → app/api (session + zod) → server/service → server/repository → Prisma → PostgreSQL
```

Aturan batas layer (tidak boleh dilanggar):

1. Route handler tipis: session → parse zod → service → JSON (lewat `api` dan `utils` di `lib/`). Query Prisma hanya di `server/repository`.
2. Aturan bisnis dan cek kepemilikan ada di `server/service`, bukan hanya di `proxy.ts`. Kalau dilanggar, service melempar `AppError`.
3. `userId` selalu dari session, tidak pernah dari input client.
4. Semua query memfilter `deletedAt: null` (soft delete).
5. Jangan kirim `passwordHash` atau objek `Decimal` mentah ke client.
6. Satu sumber validasi: schema zod di `lib/validation` dipakai form dan route.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
