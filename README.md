# Work Schedule

Generate on-site team rotation schedules, manage teams and holidays, and export print-ready PDFs.

Live app: [work-schedule.daviandrade.dev](https://work-schedule.daviandrade.dev)

---

## English

### What it does

- Build monthly on-site work schedules for regimes like Mon-Fri, Mon-Sat, and 7x7
- Manage teams, employees, and holidays in a mobile-first workspace
- Export clean, print-ready schedules as PDF
- Try the full generator right away without an account
- Sign in via [auth.daviandrade.dev](https://auth.daviandrade.dev) to save teams and schedules in Postgres
- Switch between English/Portuguese and light/dark themes, with WCAG 2.2 AA accessibility

### Key design choices

- **Shared auth hub:** Sessions come from `auth.daviandrade.dev` (Better Auth). Visitors can explore freely; only saving requires an account.
- **Pure schedule engine:** Rotation rules live outside the UI so calendars are deterministic, testable, and easy to export.
- **Dedicated PDF export:** `pdfmake` generates print layouts without blocking the interactive calendar.
- **Shared design system:** Consumes [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), authored by Davi Andrade, for shared UI primitives, theming, and WCAG 2.2 AA accessibility.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Tailwind CSS 4 · Drizzle ORM · Neon PostgreSQL · Better Auth · pdfmake · Vitest

### Run locally

```bash
git clone https://github.com/daviandradedev/work-schedule.git
cd work-schedule
pnpm install
cp .env.example .env.local
pnpm run db:migrate
pnpm run dev
```

Fill `DATABASE_URL` and the auth hub environment variables in `.env.local` before migrating, then open [http://localhost:3600](http://localhost:3600).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm run dev` | Start local dev server on port 3600 |
| `pnpm test` | Run unit and accessibility tests |
| `pnpm run lint` | Run ESLint |
| `pnpm run db:migrate` | Apply Drizzle migrations |
| `pnpm run build` | Run migrations and production build |

---

## Português

### O que faz

- Gera escalas mensais presenciais em regimes como seg-sex, seg-sáb e 7x7
- Gerencia equipes, pessoas e feriados em uma interface pensada primeiro para mobile
- Exporta escalas prontas para impressão em PDF
- Permite testar o gerador imediatamente sem precisar de conta
- Login opcional via [auth.daviandrade.dev](https://auth.daviandrade.dev) para salvar equipes e escalas no Postgres
- Alternância de idioma (PT/EN), tema claro/escuro e acessibilidade WCAG 2.2 AA

### Principais decisões

- **Auth hub compartilhado:** As sessões vêm de `auth.daviandrade.dev` (Better Auth). Visitantes usam o gerador livremente; apenas salvar exige login.
- **Motor de escala isolado:** As regras de revezamento ficam fora da UI para manter o cálculo previsível e testável.
- **Exportação PDF dedicada:** O `pdfmake` gera o PDF de impressão sem travar o calendário interativo.
- **Design system compartilhado:** Consome [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), criado por Davi Andrade, para componentes compartilhados, temas e acessibilidade WCAG 2.2 AA.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Tailwind CSS 4 · Drizzle ORM · Neon PostgreSQL · Better Auth · pdfmake · Vitest

### Rodar localmente

```bash
git clone https://github.com/daviandradedev/work-schedule.git
cd work-schedule
pnpm install
cp .env.example .env.local
pnpm run db:migrate
pnpm run dev
```

Preencha `DATABASE_URL` e as variáveis do auth hub no `.env.local` antes de rodar as migrations e abra [http://localhost:3600](http://localhost:3600).

### Scripts

| Comando | Descrição |
| --- | --- |
| `pnpm run dev` | Sobe o servidor local na porta 3600 |
| `pnpm test` | Roda testes unitários e de acessibilidade |
| `pnpm run lint` | Roda ESLint |
| `pnpm run db:migrate` | Aplica as migrations do Drizzle |
| `pnpm run build` | Aplica migrations e gera o build de produção |
