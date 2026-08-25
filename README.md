# Do Not AI Me

Find out how AI companies can use your data — and take control.

Do Not AI Me is a consumer tool that helps people discover the real,
currently-available privacy and opt-out controls offered by major AI
companies (OpenAI, Anthropic, Google, Meta, Microsoft, Adobe, and Canva),
understand exactly what each control does and doesn't do, and act on it.

It is not a security product, a legal service, or a guarantee that AI
systems will stop using your data — it's a translator and a checklist.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it's put together

- **Next.js App Router + TypeScript + Tailwind CSS v4.**
- All company/control content lives in `src/lib/data/` (`companies.ts`,
  `controls.ts`, `protect-goals.ts`, `types.ts`) — never hardcoded in
  components. Adding a company or control is a data change, not a UI change.
- User selections and completion status persist to `localStorage` via
  `src/lib/store/AppStateProvider.tsx`. No account or backend is required to
  use the product.
- `src/app/methodology` documents how each control was verified, with a
  direct link to the official source and a last-verified date.

## Project structure

```
src/app/                 routes (landing, onboarding, results, action, dashboard, methodology, about)
src/components/ui/       shared primitives (Button, StatusBadge, ProgressBar, CompanyMark)
src/components/onboarding/  onboarding step UI
src/components/results/  results/plan page UI
src/components/action/   individual action detail UI
src/components/dashboard/  "My AI boundaries" dashboard UI
src/lib/data/            structured company + control content
src/lib/store/           localStorage-backed app state
```
