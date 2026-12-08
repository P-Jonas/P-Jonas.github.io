# AGENTS.md

Project rules for the personal developer portfolio of Prince Jonas Nalog ("PJ").
Static site, deployed to GitHub Pages at `https://P-Jonas.github.io`.

Read this file fully at the start of every session. Then read `docs/CONTENT_BRIEF.md`, then the phase prompt you were given from `docs/CODEX_PROMPTS.md`.

---

## 1. Purpose

- Owner: a BS Computer Science student (ICCT Colleges, Cainta Campus), expecting to graduate in 2027 and open to internships and junior developer roles.
- Readers: **recruiters** (decide in about 30 seconds) and **engineers** (check whether the work is real and understood).
- The one impression to leave: **reliable and trustworthy**. Earn it with specific, verifiable, honestly scoped content. Never with adjectives.
- Voice: calm, precise, confident. First person, plain verbs, sentence case, short sentences. English only.

## 2. Content integrity (overrides every other rule)

1. **Never invent** experience, qualifications, achievements, dates, numbers, statistics, quotes, testimonials, links, or project details. If a fact is not in `docs/CONTENT_BRIEF.md` or confirmed by PJ, it does not go on the site as fact.
2. **Missing content** is written as `TODO(PJ): <what is needed>`. In development it must render visibly (outlined, impossible to miss). In production it must never ship.
3. `npm run check:placeholders` fails if `TODO(PJ)` or a file named `*placeholder*` exists under `src/` or `public/`. `npm run verify:release` runs it, and the deploy workflow runs `verify:release`. Unfinished content therefore cannot be published.
4. **Facts about the repo** (stack, structure, file names) may be read from the public repo `P-Jonas/dt-system-portfolio` and recorded in `docs/REPO_FINDINGS.md`. Mark each finding `unconfirmed` until PJ confirms it. Only confirmed findings may appear on the site.
5. **Never link to or name** the private thesis repository. Never include a phone number, home address, real student data, the campus photo, or the school logo.
6. **Claims that must stay accurate**:
   - The thesis was a **team project**. PJ's part is stated in the brief. Never imply PJ built it alone.
   - Simulation results are **simulation results**, not measured campus outcomes. Always show the scenario and the stated assumptions next to the numbers.
   - The thesis app is **not deployed** and is a **student thesis prototype, not an official ICCT service**.
   - No skill levels, no percentages, no "expert", "proficient", "senior", "passionate", "cutting-edge", "rockstar".
7. When unsure, **ask in your report instead of guessing**.

## 3. Stack

- Astro (latest stable, exact versions pinned via lockfile) + TypeScript strict + MDX content collections.
- Plain CSS with design tokens (custom properties). No Tailwind, no CSS-in-JS, no UI kit.
- Self-host the licensed, Latin-subset Geist Sans, Geist Mono, and Geist Pixel WOFF2 assets.
- Use small, progressively enhanced scripts for theme selection, section highlighting, entrance motion, the halftone interaction, and the contribution calendar.
- Allowed dependencies: `astro`, `@astrojs/check`, `@astrojs/mdx`, `@astrojs/sitemap`, `typescript`, `eslint` (+ `eslint-plugin-astro`, `typescript-eslint`), `prettier` (+ `prettier-plugin-astro`), `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`. **Anything else needs a one-line justification in your report and PJ's approval.**
- No analytics, trackers, cookies, third-party browser requests, or contact backend. Scheduled build-time requests to GitHub for public activity are allowed.

### Commands (all must exist and pass)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build into `dist/` |
| `npm run check` | `astro check` and TypeScript |
| `npm run lint` / `npm run format:check` | ESLint / Prettier |
| `npm test` | Script tests (node:test) then Playwright (e2e, responsive, axe) |
| `npm run lhci` | Lighthouse CI against the built site |
| `npm run check:placeholders` | Fails on any `TODO(PJ)` or placeholder file |
| `npm run check:privacy` | Fails on phone numbers, private repo URLs, forbidden assets in `dist/` and `public/` |
| `npm run verify:release` | placeholders + privacy + check + lint + build + test + lhci |

## 4. Repository layout

```
AGENTS.md
docs/            CONTENT_BRIEF.md, CODEX_PROMPTS.md, REPO_FINDINGS.md, LAUNCH_CHECKLIST.md
scripts/         check-placeholders.mjs, check-privacy.mjs (+ node:test files)
src/
  assets/        images (screenshots, photo) processed by Astro
  components/    SiteHeader, SectionIndex, SpecBlock, Figure, ResultsTable, ...
  content/       projects/*.mdx  (collection schema in src/content.config.ts)
  data/site.ts   all non-project copy, typed. Single source of truth
  layouts/       BaseLayout.astro
  pages/         index.astro, projects/[slug].astro, 404.astro
  styles/        tokens.css, base.css, utilities.css
tests/           Playwright specs
.github/workflows/  ci.yml, deploy.yml
```

Copy lives in `src/data/site.ts` and `src/content/`, never hard-coded inside components.

## 5. Design system

The redesign uses a compact editorial layout with deliberate whitespace, monochrome surfaces, restrained green accents, and an original PJ pixel monogram. The former layout in the original phase prompts is historical. Preserve project role, scope, status, and limits as structured information.

- Centralize light and dark semantic color tokens in `tokens.css`. Text needs 4.5:1 contrast and control boundaries or focus indicators need 3:1. Keep hex colors out of component CSS. The three-state theme follows system appearance by default, with explicit choices stored locally.
- Use Geist Sans for content, Geist Mono for labels and technical strings, and Geist Pixel for the monogram. Load fonts from local assets.
- Center the main container at 800px maximum with a comfortable left-aligned reading measure. Use thin dividers and small numbered section headings. Reserve a restrained surface treatment for the flagship project.
- Use semantic `<dl>` project specifications with an explicit limits row. Preserve tables, captions, labeled figures, and descriptive links. Green highlights indicate links, focus, and selected controls. A status remains plain text.
- Use a short session entrance, theme and navigation feedback, and a pointer-aware decorative halftone. Gate animated or tracked effects on reduced-motion and fine-pointer preferences. Content and links work without JavaScript.
- Render GitHub activity only from verified public snapshots. Retrieval happens at build time. All page assets and requests remain same-origin.

### Forbidden (the templated site list)

Avoid gradients except for halftone texture construction, glassmorphism, glows, floating shapes, drop-shadow card grids, fake dashboards or terminals, emoji greetings, stock illustrations, fake metrics or testimonials, skill ratings, marquees, cursor replacement, scrolling overrides, cookie banners, newsletter boxes, and large filled CV buttons.

## 6. Non-functional requirements

- **Accessibility**: WCAG 2.2 AA. Semantic landmarks, one `h1` per page, ordered headings, skip link, full keyboard operation, visible focus, descriptive alt text (decorative images `alt=""`), tables with captions and header scope, reflow at 320 CSS px and 400% zoom, works with forced colors, respects reduced motion.
- **Responsive**: mobile-first, tested at 360, 375, 390, 768, 1024, 1280, 1440, and 1536 px.
- **Performance**: PJ approved a mobile Lighthouse performance floor of 90 on every run and a median of at least 95 across three runs per page. Accessibility, best practices, and SEO each require 95 on every run. LCP 2.0s or less, CLS 0. Total JS 20KB gzip or less. Images via Astro `<Image>` (AVIF/WebP), explicit dimensions, lazy-load below the fold.
- **SEO**: one title and description per page, canonical URL, Open Graph and Twitter tags, sitemap, `robots.txt`, JSON-LD `Person` with only verified fields.
- **Privacy and security**: no secrets, no third-party origins (a test blocks them), `rel="noopener"` on external links, no phone number or address anywhere.
- **Works without JavaScript**: navigation, content and links all function with JS disabled.

## 7. Code standards

- TypeScript strict. No `any` without a comment. Components are small, typed, and take content through props.
- Semantic HTML before ARIA. Use ARIA only to fill a real gap.
- CSS: tokens only, low specificity, no `!important`, logical properties where natural, mobile-first media queries. Watch for selector collisions on section spacing.
- Conventional commits (`feat:`, `fix:`, `test:`, `chore:`, `docs:`). One branch per phase: `phase/<n>-<name>`. Never force-push `main`.
- Do not add features, pages, or sections that the current phase prompt does not ask for.

## 8. Workflow for every phase

1. Restate the plan in 5 lines or fewer, then build.
2. Use the available frontend-design and web-design-guidelines skills for design decisions. Check the work visually in the browser and with Playwright screenshots at 360, 768, 1280 and 1536 px. Fix what looks generic or crowded.
3. Run `npm run check && npm run lint && npm run format:check && npm run build && npm test`. Fix failures. Do not weaken or delete tests to pass.
4. Write the **phase report**:
   - What changed (files and why).
   - How it was verified (commands and results, screenshots reviewed).
   - Acceptance criteria, each marked pass or fail.
   - Open `TODO(PJ)` items, listed.
   - Anti-template self-audit against section 5 "Forbidden", one line per item.
   - Deviations from the prompt, and decisions you need from PJ.
5. Open a PR to `main` titled `Phase <n>: <name>`. Do not merge. PJ reviews and merges.

## 9. Definition of done (every phase)

All acceptance criteria pass, all commands in step 3 are green, the report is complete, no unlisted dependency was added, and nothing on the site is a claim that is not in the brief.
