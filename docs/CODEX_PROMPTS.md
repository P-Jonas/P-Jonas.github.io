# Codex prompts: portfolio build

These are the original launch phases. For visual design and motion changes after launch preparation, follow the current design system in [AGENTS.md](../AGENTS.md).

Eight phases. Give Codex **one phase at a time**. Review and merge each PR before starting the next.

## How to use

1. On GitHub, create a public repo named exactly `P-Jonas.github.io`.
2. Put `AGENTS.md` at the repo root and the `docs/` folder beside it. Commit to `main`.
3. Open the repo in Codex. Paste one phase prompt below, starting with the line "Read AGENTS.md...".
4. Review the PR and the phase report. Fix or ask for changes. Merge. Move to the next phase.
5. Do not skip phases. Each one assumes the previous one is merged.

Every prompt starts with the same line so Codex loads the rules first.

---

## Phase 1: Repository foundation

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/1-foundation. Follow AGENTS.md section 8 for workflow and the report.

Goal: a clean, tested, empty skeleton with the quality gates in place. No design yet.

Tasks
1. Scaffold Astro (latest stable, exact versions from the lockfile) with TypeScript strict, @astrojs/mdx and @astrojs/sitemap. Set site to https://P-Jonas.github.io, no base path.
2. Install only the dependencies allowed in AGENTS.md section 3. Configure ESLint (astro + typescript-eslint) and Prettier (with the Astro plugin).
3. Add every npm script from the AGENTS.md command table. Implement:
   - scripts/check-placeholders.mjs: scan src/ and public/ for "TODO(PJ)" and for any file name containing "placeholder". Print file and line. Exit 1 if any found.
   - scripts/check-privacy.mjs: scan dist/ and public/ for Philippine phone numbers, unapproved repository links under the owner's GitHub account, and forbidden asset names. Exit 1 on any hit.
   - node:test files for both scripts using fixtures (a fixture with a TODO(PJ), a fake phone number, and a private-repo URL must each fail; a clean fixture must pass).
4. Configure Playwright: projects chromium, firefox, webkit; viewports 360x740, 768x1024, 1280x800, 1536x864; webServer runs the built site with astro preview. Add @axe-core/playwright helper.
5. Add .github/workflows/ci.yml: on pull request and push to main, run npm ci, check, lint, format:check, build, test. (verify:release is NOT part of CI. It runs in the deploy workflow later.)
6. Add .nvmrc (current Node LTS), .editorconfig, .gitignore, and a short README.md (what this is, how to run, how to add a project).
7. Create a minimal src/pages/index.astro with one h1 and a visible line "TODO(PJ): home content" so the placeholder guard can be demonstrated.

Out of scope: styling, fonts, components, real content.

Acceptance criteria
- Fresh clone: npm ci && npm run build && npm test passes.
- npm run check:placeholders FAILS and names the TODO(PJ) in index.astro. (This is expected and correct.)
- check-privacy and check-placeholders each have passing and failing fixture tests.
- npm run verify:release exists and currently fails only because of the placeholder.
- CI is green on the PR.
- No dependency outside the allowed list.
- Playwright smoke test: page returns 200, lang="en", exactly one h1, no console errors, no third-party requests.
```

---

## Phase 2: Design foundation

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/2-design-foundation. Phase 1 is merged. Follow AGENTS.md section 8.

Goal: the design system and shared layout, proven on a dev-only style guide. No real page content yet.

Before coding, write a short design plan (token summary, layout concept with a small ASCII wireframe, principles) and check it against AGENTS.md section 5 and the "Forbidden" list. Revise any part that looks like a default you would produce for any developer portfolio, and say what you changed.

Tasks
1. src/styles/tokens.css: the color, type scale, spacing, grid and motion tokens from AGENTS.md section 5. base.css: reset, typography, links, focus ring, prose rules. utilities.css: container, reading column, 12-column grid helpers, visually-hidden.
2. Self-host IBM Plex Sans (400, 500, 600) and IBM Plex Mono (400) through Fontsource, latin subset only, font-display swap, preload the two most-used files. Add a size-adjusted fallback font stack to avoid layout shift.
3. Components: BaseLayout (head, SEO slots, skip link, main landmark), SiteHeader (name as wordmark text, no logo), Footer, SpecBlock (semantic dl, props for rows, a required "Limits" row option), Figure (image, caption, optional "Synthetic data" label), Prose wrapper.
4. A dev-only style guide route that shows: type scale, color tokens with computed contrast ratios, links and focus states, SpecBlock, Figure. It must NOT exist in dist/. Add a test that proves it.
5. Add tests described below.

Out of scope: home page content, case study, motion beyond focus states.

Acceptance criteria
- Tokens only: a test fails if a hex color appears in any CSS or Astro file outside tokens.css.
- A node test computes WCAG contrast for ink/paper, ink-muted/paper and accent/paper from tokens.css. Text pairs 4.5:1 or higher, accent as UI 3:1 or higher.
- Prose measure does not exceed 66ch. Verified by a Playwright test reading computed widths at 1280px.
- No layout shift when fonts load (CLS 0 on the style guide).
- Keyboard: skip link is the first tab stop and works. Focus ring visible on every interactive element.
- axe: zero violations on the style guide at 360 and 1280 px.
- Network test: only same-origin requests. Fonts come from the site itself.
- Style guide does not appear in dist/.
- Screenshots at 360, 768, 1280, 1536 reviewed by you. State in the report what you changed after reviewing them.
```

---

## Phase 3: Home page

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/3-home. Phases 1-2 are merged. Follow AGENTS.md section 8.

Goal: the home page structure and content, using only the brief.

Layout concept
- At 1024px and wider: two columns. Left: name (display size), "CS Student → Full-Stack Developer", the positioning statement, a small photo, and links (GitHub, email). Right: a compact SpecBlock summarizing the thesis prototype (Role, Scope, Stack, Status, Limits) with a plain text link to the case study. A recruiter sees proof, scope and limits without scrolling at 1280x800.
- Below 1024px: one column in the same order. No hamburger menu.
- Then, in order: Leadership and workshops, Skills (grouped by evidence), Contact.
- SectionIndex: a sticky, left-aligned list of the sections. Anchor links work with no JavaScript. With JavaScript, the current section gets aria-current and a 2px accent rule. At small widths it becomes a simple row under the header.

Tasks
1. Create src/data/site.ts (typed) holding all home copy from the brief. Any missing item is a TODO(PJ) string that renders visibly in dev (outlined, labeled) and is caught by check:placeholders.
2. Build Hero, ProjectSummary (SpecBlock), ExperienceItem, SkillsList, Contact sections and SectionIndex as small components.
3. Implement the single orchestrated load sequence from AGENTS.md section 5 (Motion): name, statement, project block, 900ms total, first load per session only, disabled under reduced motion.
4. Add JSON-LD Person with only verified fields (name, url, sameAs GitHub).
5. Photo uses src/assets/photo-placeholder.svg for now.

Out of scope: the case study page content, CV link, scroll reveals.

Acceptance criteria
- All copy comes from src/data/site.ts. Nothing hard-coded in components.
- Every sentence traces to the brief or is a TODO(PJ). List any sentence you wrote that is not a direct restatement, and flag it.
- Exactly one h1. Headings ordered. Landmarks: header, nav, main, footer.
- With JavaScript disabled: every anchor and link works and the page reads correctly.
- Keyboard order matches visual order. aria-current updates when scrolling (Playwright test).
- Reduced motion test: no animation runs and content is visible immediately.
- axe: zero violations at 360, 768, 1280. No horizontal scroll at 320px.
- Network: same-origin only. No console errors.
- Screenshot review at four widths, with the anti-template self-audit in the report.
```

---

## Phase 4: Case study page

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/4-case-study. Phases 1-3 are merged. Follow AGENTS.md section 8.

Goal: the thesis case study page, honest about role, scope and limits.

Step 1: repo findings (before writing any page)
Using GitHub, read the PUBLIC repo P-Jonas/dt-system-portfolio only. Create docs/REPO_FINDINGS.md listing what you observed: stack and versions, folder structure, user roles, main workflows, how tests are run (if any), and what the README claims. Mark EVERY finding "unconfirmed". Do not copy README prose. Do not use these findings on the site until PJ confirms them in the PR review.

Step 2: build
1. Content collection in src/content.config.ts with a Zod schema. Required fields: title, summary, role, team, stack, status, dataNote, limitations, repoUrl. The build must fail if any is missing, especially limitations.
2. src/content/projects/drug-test-scheduling.mdx and the dynamic route projects/[slug].astro.
3. Page structure (use these headings, in this order, no numbering):
   - Title and a one-sentence summary
   - A SpecBlock: Role, Team, Scope, Stack, Status, Data, Limits, Source code
   - Notice, near the top: "Student thesis prototype. Not an official ICCT service."
   - Problem and constraints
   - What I built and tested (PJ's part only, as written in the brief)
   - How the system fits together (inline SVG diagram, only from CONFIRMED findings; otherwise omit and leave a TODO(PJ))
   - Simulation comparison (ResultsTable)
   - Screenshots (Figure, each labeled "Synthetic data"; use TODO(PJ) until PJ supplies images)
   - How I tested it
   - How I used AI tools (the exact wording in the brief)
   - Limits and what I would do next (only from the brief; otherwise TODO(PJ))
   - Source code (link to the public repo)
4. ResultsTable component: semantic table with caption, scope="col" and scope="row", mono tabular numerals, and REQUIRED props `scenario` and `limitations` rendered directly under the table. TypeScript must refuse to compile without them. All numeric values are TODO(PJ) until PJ provides figures that match the final manuscript.
5. Prose may restate brief facts without a flag. Any sentence that adds a fact, number, date or outcome not in the brief or confirmed findings must carry a TODO(PJ).

Out of scope: other projects, motion, new sections.

Acceptance criteria
- Schema rejects a project missing limitations (test with a bad fixture).
- ResultsTable fails type-check without scenario and limitations (compile-time test).
- No sentence claims sole authorship, deployment, measured outcomes or ICCT endorsement. A Playwright test searches page text for forbidden phrases from the brief ("deployed", "live", "in use", "built the entire", "official") and passes only if each appears only in a negation or the notice.
- One h1, ordered h2s, table has caption and header scopes, every image has meaningful alt text, every screenshot shows the "Synthetic data" label.
- External link to the repo uses rel="noopener" and points only to dt-system-portfolio.
- axe: zero violations at 360, 768, 1280.
- Report lists every unconfirmed REPO_FINDINGS item and every TODO(PJ).
```

---

## Phase 5: Leadership, skills, contact, CV, privacy hardening

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/5-supporting-sections. Phases 1-4 are merged. Follow AGENTS.md section 8.

Goal: finish the supporting sections and lock down privacy.

Tasks
1. Leadership and workshops: finalize ExperienceItem content from the brief only (Project Manager role, two 2024 workshops). Short, factual, no adjectives.
2. Skills: grouped by evidence exactly as in the brief. Skills used in the thesis link to the matching case study section by anchor. No levels, no bars, no logos.
3. Contact: GitHub link, email as mailto: (address from data file; TODO(PJ) until PJ confirms), no form. Visible text states what the email is for in one plain sentence (taken from data file).
4. CV: add support for a CV link that renders ONLY when public/cv/PJ-Nalog-CV.pdf exists. Name the file in the link text with its size and type, for example "CV (PDF, 120 KB)". Do not create a CV file. Add a check in check:privacy that scans the PDF's extractable text for phone numbers and street-address patterns, and fails if found.
5. Extend check:privacy tests with new fixtures (PDF with a phone number fails; clean PDF passes).
6. Add robots.txt and confirm the sitemap lists only real pages.

Out of scope: motion, new pages, LinkedIn (not yet).

Acceptance criteria
- Without the CV file, no CV link and no dead link exist in the DOM.
- With a fixture CV that has a phone number, check:privacy fails. With a clean one it passes.
- Email is a plain mailto link, keyboard accessible, no JavaScript needed.
- No LinkedIn icon, link or placeholder anywhere.
- Contact section works at 320px with no overflow.
- axe: zero violations at all widths. Playwright test verifies skill anchors land on real headings.
```

---

## Phase 6: Motion, polish, meta

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/6-polish. Phases 1-5 are merged. Follow AGENTS.md section 8.

Goal: refine details so the site feels deliberate. Remove before adding.

Tasks
1. Review the load sequence from Phase 3. Tune timing so it reads as one settled movement. Confirm it is the ONLY non-user-triggered motion on the site.
2. Typography pass: check rag, widows and orphans (text-wrap balance/pretty), heading sizes at all four widths, tabular numerals in the results table, consistent link treatment.
3. Spacing pass: fix any selector collisions in section spacing. Confirm consistent rhythm.
4. Favicon: a simple "PJ" monogram as SVG (no gradient). Social image: a static, typographic Open Graph image (name, title, nothing else). Generate it at build time or commit one. No stock imagery.
5. 404 page: says what happened and offers a link home, in the site's voice.
6. Print stylesheet for the home and case study pages: single column, links shown as text, no section index.
7. Copy pass: read every sentence in src/data/site.ts and the MDX. Remove filler. Check sentence case. Remove any arrow appended to a link. Flag any sentence that sounds like marketing.
8. Take screenshots at 360, 768, 1280, 1536 for home and case study. Compare against the Forbidden list in AGENTS.md. Remove one decorative element that is not earning its place, and report what it was.

Out of scope: new features or sections.

Acceptance criteria
- Reduced motion: no animation anywhere (Playwright test with reducedMotion: "reduce").
- No other CSS animation, transition longer than 150ms, or scroll listener doing visual work. A test greps for `animation`, `transition` and `IntersectionObserver` and checks each hit against an allow-list.
- Favicon and OG image present. Meta tags verified in a test (title, description, canonical, og:title, og:description, og:image, twitter:card).
- 404 page returns correctly in preview and links home.
- Print preview of both pages fits in a readable single column (screenshot via Playwright print emulation).
- CLS 0 and no console errors.
- Report includes the anti-template self-audit with one line per forbidden item.
```

---

## Phase 7: Accessibility, performance, test hardening

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/7-hardening. Phases 1-6 are merged. Follow AGENTS.md section 8.

Goal: prove the non-functional requirements. Fix what fails. Do not lower any threshold.

Tasks
1. Accessibility: axe on every page at 360, 768, 1280, 1536. Keyboard-only walkthrough test of home and case study (every interactive element reachable, order matches visual order, no traps). 200% and 400% zoom (320 CSS px) reflow check with no horizontal scroll. Forced-colors emulation screenshot review. Landmarks and heading outline test.
2. Performance: configure Lighthouse CI (mobile, simulated throttling, 3 runs) with hard assertions: performance, accessibility, best-practices and SEO each 0.95 or higher; LCP 2000ms or less; CLS 0. Add bundle budgets: total JS 20KB gzip or less, CSS 25KB gzip or less, each image under 200KB after optimization except the largest case study figure (under 400KB).
3. Cross-browser: run the full Playwright suite on chromium, firefox and webkit.
4. Network and security: a test intercepts all requests and fails on any non-same-origin request. Check security-relevant HTML: external links have rel="noopener", no inline event handlers, no mixed content.
5. Link checking: all internal links resolve. External links are listed in the report (do not hit external sites in CI).
6. Structured data and SEO validation tests (canonical, sitemap entries, JSON-LD parses and contains only verified fields).
7. Fix every failure at its cause. Document any threshold you could not meet and why. Do not suppress or skip tests.

Out of scope: new features.

Acceptance criteria
- npm test and npm run lhci pass locally and in CI.
- A written accessibility summary in the report: what was tested, what failed, what was fixed.
- Report includes Lighthouse scores for home and case study, plus bundle sizes.
- No test was skipped, loosened or deleted. If a test was changed, say why.
```

---

## Phase 8: Deployment and launch

```
Read AGENTS.md and docs/CONTENT_BRIEF.md in full before doing anything. You are on branch phase/8-deploy. Phases 1-7 are merged. Follow AGENTS.md section 8.

Goal: a safe deploy pipeline and a launch checklist PJ can follow. The site must not deploy while any TODO(PJ) or privacy issue remains.

Tasks
1. .github/workflows/deploy.yml: on push to main and manual dispatch. Steps: checkout, setup Node from .nvmrc, npm ci, npm run verify:release, then upload the dist/ Pages artifact and deploy with the official GitHub Pages actions. Minimal permissions (contents read, pages write, id-token write). Pin third-party actions to full commit SHAs.
2. Because verify:release includes check:placeholders, the workflow must FAIL while any TODO(PJ) remains. Demonstrate this once with the current state and describe it in the report. Do not bypass it.
3. Post-deploy smoke test: Playwright against the live URL that checks 200 on home, case study and 404, correct canonical URLs, and that no third-party request occurs.
4. docs/LAUNCH_CHECKLIST.md with checkboxes:
   - Every TODO(PJ) resolved (list the current ones from the repo).
   - Simulation figures match the submitted manuscript, and the required wording sits next to them.
   - Screenshots use synthetic data and carry the label.
   - Email, photo, location decision and positioning statement confirmed.
   - CV privacy-reviewed (no phone, no address), added at public/cv/PJ-Nalog-CV.pdf.
   - PJ read every sentence aloud and can explain each claim in an interview.
   - Teammates credit decision made.
   - Repo is public, the private repo is not referenced anywhere.
   - GitHub Pages enabled with source "GitHub Actions", HTTPS enforced.
   - Live URL checked on a phone and a laptop.
   - How to add LinkedIn later (data file field, one commit).
5. Add a short section to README.md: how to add a second project (collection schema fields, required limitations, how screenshots are labeled) and how to roll back (revert the commit and let the workflow redeploy).

Out of scope: custom domain, analytics, new features.

Acceptance criteria
- deploy.yml passes validation (actionlint or equivalent) and is least-privilege.
- With unresolved TODO(PJ) items, the deploy job fails at verify:release with a clear message. With all resolved, it succeeds.
- Launch checklist is complete, accurate to the repo, and lists current open TODO(PJ) items by file.
- README instructions work when followed literally on a fresh clone.
- Report states exactly which steps PJ must do manually in GitHub settings.
```
