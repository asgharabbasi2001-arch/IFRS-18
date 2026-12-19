# IAS 1 to IFRS 18: a guide for finance teams in Pakistan

A small practice website that helps a finance team prepare for the move from IAS 1 to IFRS 18. It is **not professional advice**, and it is not connected with the IFRS Foundation.

| Page | What it does |
|---|---|
| Home | Says what IFRS 18 is, with four key facts |
| What changes | Explains the five main changes |
| Your dates | Shows your first IFRS 18 year and the comparative year, from your year-end month |
| Checklist | Eight suggested tasks to tick, with a count of tasks done |

There is no database and no sign-in. Checklist ticks are saved only in the visitor's own browser.

## How to run it on your computer

You need [Node.js](https://nodejs.org) version 20.9 or later.

1. Open this folder in a terminal. In GitHub Desktop, use **Repository > Open in Command Prompt** (or PowerShell).
2. The first time only, download the packages the site uses:

   ```
   npm install
   ```

3. Start the site:

   ```
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop the site.

Before you publish a change, run these two checks. Both should finish without errors.

```
npm run lint
npm run build
```

Stop the site before you run the build. The `dev` and `build` commands also switch off the anonymous usage statistics that Next.js collects from developers. That setting covers every Next.js project on your computer.

## How to change the colours

1. Open `app/globals.css`. The colours are the short list at the top.
2. Change the code after a name. For a navy blue theme, for example:

   ```css
   --brand: #1e3a5f;
   --brand-dark: #12263f;
   --soft: #eef3f9;
   ```

3. Save the file. The whole site updates.

| Name | Where it is used |
|---|---|
| `--brand` | Main colour: header, headings, ticks |
| `--brand-dark` | Footer and links |
| `--on-brand` | Text on top of the main colours |
| `--page` | Page background |
| `--soft` | Light background for highlighted boxes |
| `--text` | Normal text |
| `--muted` | Quieter text, such as notes and sources |
| `--line` | Borders |

Keep strong contrast between text and background so that the site stays easy to read.

## How to change the wording

The facts, sources and checklist tasks are in `lib/content.ts`. Introductions and notes are in each page's file inside `app`.

## Where the facts come from

Every fact about IFRS 18 comes from the IFRS Foundation's own free pages, read in December 2026. Each one also has its source link on the site.

| Fact | Source |
|---|---|
| Issued 9 April 2024 | [Supporting materials page][support] |
| Effective for annual periods beginning on or after 1 January 2027; earlier use allowed | [Standard page][standard]; [Project Summary][summary], page 15 |
| Replaces IAS 1 | [Standard page][standard]; [Project Summary][summary], pages 2 and 14 |
| Applied retrospectively, with the prior year restated; applies to interim statements in the first year | [Project Summary][summary], page 15 |
| Change 1: categories | [Project Summary][summary], pages 5, 6 and 8 |
| Change 2: two new subtotals; measurement does not change | [Project Summary][summary], pages 4, 5 and 8 |
| Change 3: management-defined performance measures | [Project Summary][summary], pages 9 to 11 |
| Change 4: grouping and operating expenses | [Project Summary][summary], pages 4 and 13 |
| Change 5: cash flow statement | [Project Summary][summary], page 14 |

Please note:

- The Project Summary was written by IFRS Foundation staff, who say it is not authoritative. The full standard needs an IFRS Digital subscription and was not used here.
- The checklist tasks are suggestions, not an official list.
- Whether, and from when, IFRS 18 applies in Pakistan has not been checked. Confirm this with SECP and ICAP.

[support]: https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/
[standard]: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/
[summary]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf
