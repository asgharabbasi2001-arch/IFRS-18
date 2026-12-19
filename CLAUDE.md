@AGENTS.md

# IFRS 18 transition site

A small Next.js and TypeScript practice site that helps finance teams in Pakistan move from IAS 1 to IFRS 18. The owner is a chartered accountant with no coding background, so explain things in plain language.

## Commands

- `npm run dev`: run the site at http://localhost:3000
- `npm run lint` and `npm run build`: both must pass before work is called done. Stop the dev server before building.

## Where things are

- `app/`: the four pages (Home, What changes, Your dates, Checklist), the shared layout and `globals.css`
- `components/`: header, footer, source links, year-end picker, checklist
- `lib/content.ts`: IFRS 18 facts, their sources and the checklist tasks
- `lib/dates.ts`: works out the first IFRS 18 year and the comparative year

## Rules

- **Colours:** define them only as variables at the top of `app/globals.css`. Everywhere else, use those names, such as `var(--brand)`.
- **Facts:** use only the IFRS Foundation's own pages (ifrs.org), and give every fact its source in `lib/content.ts`. Never add one from memory. Keep the source table in `README.md` in step.
- **Pakistan:** local adoption of IFRS 18 has not been verified. Do not state it as fact; keep the advice to check with SECP and ICAP.
- **Privacy:** no database, sign-in, secrets, `.env` files, analytics or web fonts. Checklist ticks stay in the browser (`localStorage`).
- **Checklist ids:** keep a task's `id` when rewording it, or visitors lose their saved tick.
- **Footer:** keep the notice that this is a practice site and not professional advice on every page.
- **Code:** keep it plain and readable, with short comments where a non-programmer needs them. Pages must read well on a phone.
- **Git:** do not commit or push. The owner does this with GitHub Desktop.
