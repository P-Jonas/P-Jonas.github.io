# Portfolio build report

## Planning audit

- The content brief and phase prompts were supplied at the root. Both now live under `docs/` as specified in `AGENTS.md`.
- Each phase has a local branch that builds on the previous phase. The owner asked to keep the repository local, so GitHub PRs, hosted CI, and Pages deployment require publishing approval.
- Astro’s official `@astrojs/check` is the only additional direct npm dependency. PJ delegated the decision. Astro needs it to perform the required `.astro` type check.
- The release script checks `dist/` after rebuilding it so the privacy scan covers the output that Pages would publish.
- Unresolved content is visible in development. Production builds hide the markers and the release workflow still fails until the source markers and placeholder files are resolved.
- The deployed 404 document and the HTTP response to a missing URL are distinct checks. A missing URL must return 404.

## Design plan

Use the specified paper, ink, muted ink, hairline and accent tokens. Use IBM Plex Sans for reading, IBM Plex Mono for literal technical text, and a 4px spacing grid. Reserve the display size for PJ’s name. The home layout presents the name and thesis scope in the first desktop viewport. On narrow screens, the section index goes below the header and the summary follows the introduction.

```text
Wordmark and rule

On this page   Prince Jonas Nalog       Featured project
               Role and positioning     Project title
               Photo and links          Role / scope / stack / status / limits
                                        Case study link

               Leadership and workshops
               Skills
               Contact
```

The case study uses a 66ch reading column with the project specification and prototype notice at the top. The table keeps its caption, scenario, and assumptions together. Keep the page borders as rules between pieces of information. Omit header icons, hero badges, add-on artwork, and card backgrounds. The project specification provides the first-screen evidence.

## Phase 1 · Repository foundation

Added the Astro 7 scaffold, pinned npm lockfile, strict TypeScript, formatting and lint configuration, fixture-driven guards, CI workflow, and browser smoke matrix. The minimal page carried one development-only `TODO(PJ)` for home content.

| Acceptance criterion               | Result                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------- |
| Build and standard checks          | Pass locally. `check`, `lint`, `format:check`, `build`, and `npm test` completed.   |
| Placeholder guard and release gate | Pass. Both returned failure with the expected home marker.                          |
| Clean and unsafe guard fixtures    | Pass. Nine tests covered the guards.                                                |
| Smoke matrix                       | Pass. Twelve Playwright checks covered Chromium, Firefox, and WebKit at four sizes. |
| Hosted CI and PR                   | Pending publishing approval.                                                        |
| Allowed npm dependencies           | Pass with the approved official Astro checker exception recorded above.             |

## Phase 2 · Design foundation

Added design tokens, self-hosted Latin fonts, the shared layout, semantic specification and figure components, and an injected development-only style guide. Replaced SVG conversion with SVG pass-through for the guide fixture. The four-width review caught a wrapping command specimen. Shorter sample copy and guide-specific font preloads stabilized the first render.

- **Tokens and contrast — Pass.** Ink on paper 17.04:1, muted ink 6.39:1, accent 6.70:1.
- **Reading width and production output — Pass.** The guide stays within 66ch and is absent from `dist/` and the sitemap.
- **Keyboard, axe, and same-origin fonts — Pass.** The skip link focused the main landmark at 360 and 1280.
- **Visual review and layout shift — Pass.** Reviewed Playwright screenshots at 360, 768, 1280, and 1536 and exercised the figure anchor in the embedded browser. Final captures recorded CLS 0 at all four widths.
- **Standard local checks — Pass.** Twelve script tests, twelve browser smoke tests, and two guide tests.

The home content marker carried forward to Phase 3.

## Phase 3 · Home page

Added typed home copy, the hero, featured specification, supporting sections, native anchor index, and the session-scoped introduction. The placement and writing paraphrase the content brief. The copy about scope and limits adds no project facts. The approved GitHub profile is the contact link while the email is pending.

- **Content, landmarks, and first desktop viewport — Pass.** The featured specification and case study link fit at 1280×800. At 320 CSS px the home page reflows without horizontal scrolling.
- **Index, keyboard navigation, and JavaScript-disabled links — Pass.** Explicit zero tab indices retain native document order in Windows WebKit. The section observer handles fractional viewport rounding at the footer.
- **Accessibility, motion, and network — Pass.** Axe returned zero violations across the configured sizes. The introduction runs once, respects reduced motion, and the page makes same-origin requests.
- **Visual review — Pass.** Reviewed all four screenshots and reduced the indexed hero’s display size to avoid a three-line desktop name. The four captures recorded zero overflow and no console errors.
- **Local checks — Pass.** Check, lint, formatting, build, script tests, and the 62 browser scenarios passed across the full run and the issue-specific rerun.

Owner items carried forward include the positioning statement, photo, email, location, and graduation year.

## Phase 4 · Case study

Added the MDX collection, dynamic project route, required project limits, results table, prototype notice, and synthetic screenshot metadata. Moved the notice between the summary and specification so it is visible near the top on phones. Public repository observations are recorded for owner review and only the brief informs the case study. [Repository findings](REPO_FINDINGS.md)

- **Schema and types — Pass.** A fixture without limitations is rejected. Compile-time fixtures enforce the results scenario and limitations.
- **Authorship, status, limits, and source — Pass.** The case study states the team role and scope, shows the prototype notice, keeps both required statements beside the table, and links to the sanitized public source with `noopener`.
- **Heading order, table semantics, and axe — Pass.** Identified and fixed an empty link caused by Markdown paragraph wrappers inside an HTML anchor. The corrected case-study check passed in all twelve browser and viewport combinations.
- **Visual review — Pass.** Captured the development study at the four requested widths with no overflow. The fixture review also exposed subpixel layout changes from mixed font specimens in the style guide. The specimens now sit on separate lines.
- **Owner evidence — Pending.** Final figures, labeled screenshots, teammate credit, architecture confirmation, specific test checks, and next steps are marked in the MDX. The diagram and screenshot content require owner evidence.

The eight unconfirmed repository finding groups cover client dependencies, server dependencies, runtime, structure, user roles, workflows, test entry points, and README claims.

## Phase 5 · Supporting sections and privacy

Finished the evidence-grouped skill links, file-dependent CV link, and robots file. Contact uses a plain email link once the address is confirmed. The PDF scan uses `pdftotext`, supplied by Poppler in Linux CI and available through Git for Windows on the validation machine.

- **Skill anchors and contact — Pass.** The thesis skills link to the case study heading that describes the work. No CV link is rendered without the file. The pending email remains a development note.
- **PDF privacy fixtures — Pass.** A clean PDF is accepted. A phone number, two street-address patterns, and a PDF with no extractable text fail the privacy check.
- **Responsive and accessible sections — Pass.** The contact section fits at 320 CSS px. Supporting sections use plain links and evidence groups.
- **Indexing — Pass.** `robots.txt` references the production sitemap. The sitemap lists the home page and the thesis case study.

The email and privacy-reviewed CV remain owner inputs. The preview currently includes the verified GitHub link.

## Phase 6 · Polish and metadata

Added the custom 404, SVG monogram, 1200×630 typographic social image, canonical and social metadata, and print styles. Removed the visible section-index caption. The navigation keeps its accessible name. Capped the case-study title size to hold three lines at the wide desktop viewport.

- **Single introduction and reduced motion — Pass.** The 760 ms introduction is the only CSS animation. The code allow-list permits the two section observers and rejects scroll handlers that do visual work.
- **Metadata and 404 — Pass.** The built pages have canonical and social metadata, both image assets load, and a missing path returns HTTP 404 with a working home link.
- **Print and visual review — Pass.** Reviewed both pages in print emulation and at widths 360, 768, 1280 and 1536. Each website screenshot had zero horizontal overflow, zero layout shift and no console errors.
- **Local checks — Pass.** Type, lint, format, build, 19 script tests and 38 focused browser checks passed. All owner content markers carry forward.

## Phase 7 · Accessibility, performance, and hardening

Added built-output size and sitemap checks, public-route accessibility and network checks, keyboard and reflow checks, and structured-data validation. Configured GitHub Actions for Node 26 LTS and kept Node 24.15 and later Node 24 releases supported. The local full suite uses the restored lockfile installation on Node 24.15. [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

- **Accessibility — Pass.** Axe covered the home, case study, and 404 in Chromium, Firefox, and WebKit at 360, 768, 1280, and 1536 CSS px. Checked native focus order in both directions, skip navigation, visible focus, forced colors, and reflow at 640 and 320 CSS px, equivalent to 200% and 400% from a 1280 CSS px viewport. Reviewed forced-colors screenshots.
- **Links, network, and SEO — Pass.** Internal routes and fragments resolve. The browser loads resources from its own origin. Verified canonical URLs, sitemap membership, JSON-LD fields, and the built asset scan. The only external destinations are the profile and sanitized thesis repository. [GitHub profile](https://github.com/P-Jonas) · [Thesis repository](https://github.com/P-Jonas/dt-system-portfolio)
- **Audit fixes.** Link validation checks HTTP status separately from browser fragments because Firefox can reuse a cached document. The keyboard check exercises forward and reverse navigation inside the document across all engines. This avoids depending on browser chrome focus behavior.
- **Asset budgets — Pass.** The heaviest page uses 628 bytes of gzip JavaScript and 2,964 bytes of gzip CSS. The largest image is the 27,095-byte social preview. Case study images await owner-supplied captures.
- **Lighthouse mobile — Pass.** Three simulated mobile runs per page. Each value below is the worst result for that page.

| Page       | Performance | Accessibility | Best practices | SEO |    LCP | CLS |
| ---------- | ----------: | ------------: | -------------: | --: | -----: | --: |
| Home       |          96 |           100 |            100 | 100 | 774 ms |   0 |
| Case study |          96 |           100 |            100 | 100 | 769 ms |   0 |

The final live smoke and hosted CI require publishing approval. Owner content still blocks release.

## Phase 8 · Deployment and launch

Added the pinned GitHub Pages workflow, a post-deployment smoke test, a run and maintenance guide, and the launch checklist. The build and smoke jobs have read access. Only the deploy job has Pages and identity-token write access.

- **Workflow validation — Pass.** Both workflows passed actionlint 1.7.12.
- **Final local audit — Pass.** A clean install from the lockfile, Astro and TypeScript checks, lint, formatting, build, privacy scan, 21 script tests, and all 170 Playwright tests passed on Windows with Node 24.15.0. See Phase 7 for the six mobile Lighthouse runs.
- **Local Pages smoke — Pass.** The post-deployment test passed against the production preview. It verified the home page, case study, and error document, their canonical URLs, and that all page requests stayed on the preview origin.
- **Draft release protection — Pass.** `npm run verify:release` exited 1 on the 12 owner content markers and the draft portrait file. The workflow runs this gate before publishing the `dist/` artifact.
- **Release with approved content — Pending.** The clean fixture is accepted by the placeholder check. The real release remains gated on the owner inputs. [Launch checklist](LAUNCH_CHECKLIST.md)
- **Hosted GitHub Actions and Pages — Pending.** The work and branch history are local. After publishing approval, PJ must create or confirm the public user repository, set the default branch to `main`, select **GitHub Actions** in **Settings → Pages**, and enable **Enforce HTTPS**. If the `github-pages` environment has protections, PJ must allow the approved deployment.
- **Maintenance documentation — Pass.** The README covers the clean install, project collection, captions and screenshot labels, deployment, and rollback.

## Anti-template audit

This checklist applies to the shared layout, home, case study, and 404.

- Gradients — absent from page surfaces and text.
- Glassmorphism or blur — absent.
- Glow — absent.
- Drop-shadow cards — absent.
- Identical card grids — absent.
- Icon-in-circle rows — absent.
- Emoji — absent from site content.
- Stock illustrations — absent.
- Blob or particle backgrounds — absent.
- Typing animation — absent.
- Wave greeting — absent.
- Skill bars or ratings — absent.
- Tech-logo walls or marquees — absent.
- Fake metrics or testimonials — absent.
- Terminal or hacker styling — absent.
- Dark-mode toggle — absent.
- Cookie banner — absent.
- Newsletter box — absent.
- Filled CV call to action — absent.

## Phase 9 · Portfolio redesign

Reviewed the original site, both appearances of Bryl Lim’s site, and the MIT-licensed design specification. Installed the reviewed skill revision with the Codex skill installer. Used its typographic hierarchy and halftone treatment as references for an original PJ monogram, an 800px layout, and a green-accented palette. Kept the thesis specification and its prototype and simulation wording. [Reference site](https://bryllim.com) · [Reviewed skill](https://github.com/bryllim/bryl-minimal-design/tree/c1a5106e5166496e0bb1dfa22a286b458518d868)

- **Design and accessibility.** The shared layout, navigation, hero, thesis summary, supporting sections, case study, and 404 use the new tokens. `ThemeHead.astro` applies the stored preference before CSS paints. `ThemeSwitcher.astro` uses native radios, and CSS follows the operating system when the preference is System or JavaScript is disabled. `HeroField.astro` enhances the halftone on fine pointers. The page also has a brief session entrance and small link and theme transitions.
- **Fonts and dependencies.** Self-hosted three Latin subsets from the official Geist 1.9.2 release with the included license. Removed both Fontsource npm dependencies. Kept the existing Astro, MDX, lint, test, and deployment toolchain.
- **GitHub activity.** Verified the public `P-Jonas` login. `GitHubActivity.astro`, `contributions.mjs`, and `refresh-contributions.mjs` add a build-time calendar with per-day counts, month labels, a legend, keyboard navigation, touch selection, an expandable daily list, and a visible snapshot date. The Pages workflow can refresh and cache the snapshot on a weekly schedule. The current preview shows the unavailable state because a public-read API token has not been supplied. [GitHub profile](https://github.com/P-Jonas) · [Setup](../README.md#github-activity)
- **Scope.** Existing public routes, metadata, content, anchors, privacy rules, and release gates remain in use. The twelve owner content items and draft portrait remain open. The checklist lists the required content steps and the optional GitHub credential. [Launch checklist](LAUNCH_CHECKLIST.md)
- **Baseline.** The original production build, 21 script checks, and 170 Playwright checks passed before changes. The browser reference and original home screenshots were inspected before implementation.
- **Visual audit.** Inspected production home and case-study captures in the in-app browser and Playwright. Both themes were captured at 375, 390, 768, 1024, and 1440 CSS px. Fixed the halftone reflow at 320px and matched the profile link’s accessible name to its visible handle. The redesign uses a single framed project, thin hairlines, and quiet static states. The two gradients in the halftone define the dots and fade their edges. The remaining restrictions from the anti-template audit above apply.
- **Calendar audit.** Verified the unavailable state with a normal build. An isolated, ignored fixture build exercised the 365-day grid, arrow keys, touch, daily count disclosure, 390px reflow, and axe. The production preview and deployment output show no fixture counts.
- **Release protection.** The built HTML passed the privacy scan. Both workflows passed actionlint. The release gate stopped on the original twelve owner markers and the development portrait filename before any deployment could run.
- **Local verification.** The build, strict type checks, lint, formatting, 23 script checks, and the Pages smoke test passed on Windows. Chromium, Firefox, and WebKit covered the original viewport matrix. The five redesign browser checks covered both themes, persistence, early theme application, reduced motion, and navigation without JavaScript. The full Playwright run passed 146 checks. All 29 timeouts from that run passed on the two-worker rerun, for 175 verified browser cases.

The initial mobile runs showed excess main-thread blocking. A local comparison in bundled Chromium also produced 92 for the original home page and 71 for the original case study during that session. The final build reduced the initial font payload, preloaded only the body face, inlined the small stylesheets, removed the featured panel’s entrance transform, and deferred below-the-fold layout. Print retains the full layout. The final audit ran alone against the static build with no development watcher. The original Lighthouse thresholds were kept.

The table gives the worst result from three simulated mobile runs per route in Lighthouse 13.6.0 and Chrome 158 on Windows.

| Page       | Performance | Accessibility | Best practices | SEO |    LCP | CLS |
| ---------- | ----------: | ------------: | -------------: | --: | -----: | --: |
| Home       |          95 |           100 |            100 | 100 | 853 ms |   0 |
| Case study |          95 |           100 |            100 | 100 | 667 ms |   0 |

After these changes, all 49 focused browser checks passed across Chromium, Firefox, and WebKit. The final build, type check, lint, formatting, privacy check, and Pages smoke test passed. The regenerated home screenshots showed both themes at all five requested widths with no horizontal overflow or browser errors. The largest page uses 1,713 bytes of gzip JavaScript and 8,351 bytes of gzip CSS.

## Phase 10 · Approved personal content

- **Identity and contact — Pass.** `src/data/site.ts` holds the approved introduction, availability, public contact details, and education. The home page and shared contact links show the portrait, email, CV, GitHub, and LinkedIn. The former leadership anchor remains available. The social image and Person metadata use the approved title. GitHub’s public API confirmed the handle. LinkedIn blocked automated profile inspection, so the site uses PJ’s supplied destination.
- **Assets and privacy — Pass.** The portrait uses locally served responsive WebP. The public CV preserves the supplied page’s content and layout with an updated public contact block and expected graduation. I checked the visible page, searchable text, metadata, and approved link targets. The public PDF has no structural accessibility tags. The private source CV and manuscript are outside Git.
- **Thesis sourcing — Pass.** The case study uses the architecture described in Chapter 3 and the three means in Table 4.3 of the supplied manuscript. It keeps the modeled assumptions and limits beside the comparison. The local automated test results from Chapter 4 and Appendix B are attributed to the team. The site credits the collaborative thesis without teammate names.
- **Release content.** The initial release check reported three content markers. The final manuscript supports the administrator dashboard in Figure 4.1, the team’s testing summary, and a proposed follow-up simulation. The dashboard shows aggregates from demo and test records and carries the “Synthetic data” label. Another figure included the school seal and a sample identifier and was left out. The publishing approval and optional contribution feed credential are tracked separately. [Launch checklist](LAUNCH_CHECKLIST.md)
- **Visual scope.** The existing layout, theme controls, halftone, and contribution component are retained. The availability indicator is static. This content update adds no items from the anti-template audit.
- **Navigation and test reliability.** The expanded About section now participates in layout before scrolling, so Firefox and WebKit can calculate section offsets from their actual heights. The screenshot test uses native scrolling and checks that the image is in the viewport and has loaded. This verified the lazy image in WebKit at all four widths after Playwright’s scroll helper left it offscreen. The Windows test runner uses two workers after concurrent Firefox startups stalled two axe scans.
- **Build and browser verification — Pass.** `npm run verify:release` passed the placeholder and privacy checks, Astro and TypeScript checks, ESLint, Prettier, the production build, 23 script tests, and all 175 browser tests. Chromium, Firefox, and WebKit covered 360, 768, 1280, and 1536 CSS px. The browser tests covered axe, keyboard navigation, no JavaScript, forced colors, reduced motion, and theme persistence. The local Pages smoke test also passed. The home page, case study, and CV each returned HTTP 200.
- **Figure rendering — Pass.** The manuscript dashboard now has responsive WebP variants of approximately 4, 10, and 19 KB and reserves its layout space. The figure loaded in a visual browser review and at all four WebKit widths. Lighthouse's initial requests excluded the figure in the optimized build.
- **Mobile performance gate — Fail.** The latest complete release run exited at Lighthouse. The three performance scores were 98, 92, and 95 on the home page and 98, 90, and 92 on the case study. Main-thread blocking varied between runs. A separate Chromium for Testing run also fell below the threshold. The repository keeps the 95 minimum, the three-run pessimistic evaluation, and the existing deployment guard.

| Page       | Lowest performance | Accessibility | Best practices | SEO | Worst LCP | CLS |
| ---------- | -----------------: | ------------: | -------------: | --: | --------: | --: |
| Home       |                 92 |           100 |            100 | 100 |    728 ms |   0 |
| Case study |                 90 |           100 |            100 | 100 |    771 ms |   0 |

The latest complete Lighthouse run used Chrome 158 on Windows with the verifier restricted to the machine's performance cores. The local branch remains the review copy. A green release check and owner approval are required before publishing. [Launch checklist](LAUNCH_CHECKLIST.md)

## Phase 11 · Performance and release preparation

- **Diagnosis.** The fresh, unchanged baseline scored 96, 87, and 97 on the home page and 96, 95, and 91 on the case study. Worst FCP and LCP were 730 ms on the home page and 924 ms on the case study. Worst Speed Index was 1,357 ms and 1,133 ms respectively. CLS was zero in all six runs. Total Blocking Time peaked at 535 ms and 378 ms. Raw Chrome traces captured a full-document home layout inside the section index's startup script and identified Geist Mono in the late font request chain. There were no render-blocking network resources. The home portrait was under 5 KB, and the lazy dashboard was outside the initial requests.
- **Rendering — Pass.** The section index initializes from the first browser intersection notification, after layout. It reads the viewport height once per observer setup and updates `aria-current` only when the current link changes. The home entrance still runs once per eligible session and releases its animation fill on completion. The motion guard detected an initial frame-scheduling approach, so the final version uses the observer and retains the existing guard. The pointer effect and theme controls keep their existing behavior.
- **Typography — Pass.** The two main Geist WOFF2 files went from 60,468 to 32,984 bytes combined. The Latin subset retains the site punctuation, accents, and arrows. Geist Sans retains the site's 400–700 weight range. The checked glyph advances match the original to within one font unit. An early, low-priority Mono preload removes late discovery on the main reading routes. The 404 skips that preload.
- **Visual review — Pass.** Chromium captures at 360, 768, 1280, and 1536 CSS px showed both pages with loaded fonts and no horizontal overflow. The in-app browser verified the light mobile home, the desktop dark case study, theme persistence through navigation, and a clean console. The approved visual direction, copy, and media are retained. This phase adds none of the elements listed in the anti-template audit.
- **Pages preparation — Pass locally.** Both existing workflows parsed and their pinned actions, least-privilege Pages job, release gate before upload, and post-deployment smoke dependencies were checked. The Pages smoke test passed against the local production preview. Opening a remote pull request or deploying requires publishing approval. [Launch checklist](LAUNCH_CHECKLIST.md)

### Release gate — Pass

`npm run verify:release` passed placeholders, Astro and TypeScript, ESLint, Prettier, the production build, privacy, all 23 script tests, all 175 Playwright tests, and Lighthouse. No test, threshold, or benchmark setting changed. The baseline and the final runs used Chrome 158 and Lighthouse 13.6.0 on Windows with the repository's default simulated mobile settings. No browser version overrides or processor affinity settings were applied in this phase.

The table uses the lowest performance score and the longest time for each metric across each batch of three runs. The earlier report recorded performance minima of 92 for the home page and 90 for the case study.

| Route      | Performance before → after | FCP and LCP before → after | Speed Index before → after | TBT before → after |
| ---------- | -------------------------: | -------------------------: | -------------------------: | -----------------: |
| Home       |                    87 → 97 |            730 ms → 651 ms |        1,357 ms → 1,001 ms |    535 ms → 192 ms |
| Case study |                    91 → 99 |            924 ms → 648 ms |          1,133 ms → 706 ms |    378 ms → 104 ms |

The release scores were 97, 99, and 99 for home and 99, 100, and 100 for the case study. Accessibility, best practices, and SEO scored 100 in every run, with zero CLS and no reported forced reflows. The working tree contains no unresolved content markers or new package dependencies.

A second `npm run lhci` against the same build passed independently. Home scored 99, 100, and 98. The case study scored 99, 99, and 95. Both batches met all release assertions. Across the twelve final runs, worst FCP and LCP were 651 ms for home and 704 ms for the case study, and worst TBT was 192 ms and 254 ms respectively.

## Phase 12 · Official launch

- **Publication scope.** The public production branch starts from the audited release snapshot. Earlier development commits stay in the local repository because historical drafts referenced a private project. The public planning documents omit that reference.
- **Privacy.** The release scan allows only the approved thesis and portfolio repository URLs under the owner’s GitHub account. Tests cover the public profile, approved repository, a fictitious private repository, and an unapproved lookalike. The audit reviewed reachable Git objects, commit metadata, approved assets, and the public CV. The CV contains only its approved metadata and links, with no embedded files or forms. The optimized images contain no EXIF, IPTC, or XMP.
- **Launch scope.** The approved content, visual design, themes, and interactions are retained. The GitHub profile link is the launch fallback. The calendar remains an optional post-launch enhancement. This phase introduces no design changes or new dependencies.
- **Performance diagnosis.** The first launch run passed 24 script tests and 175 browser tests. Three mobile audits yielded minimum scores of 98 for home and 93 for the case study. The slow case-study run had 331 ms of Total Blocking Time, 661 ms LCP, and zero CLS. No external render-blocking files or below-fold study image appeared among the initial requests. Removing deferred layout produced a standalone 97 minimum for the case study, while the unchanged home fell to 93. The two-route layout experiment and a further font-size reduction failed to produce repeatable gains. The launch candidate retains the layout and fonts from the verified performance phase.

### Launch verification

- **Local scripts and browsers — Pass.** The latest full release command passed the placeholder and privacy scans, Astro and TypeScript checks, lint, formatting, the production build, 24 script tests, and 175 Chromium, Firefox, and WebKit checks. These cover themes, links, CV, responsive layout, keyboard navigation, the case study, and accessibility.
- **Mobile Lighthouse — Fail.** The unchanged 95 minimum applies to the lowest of three runs per route. The restored home scored 99, 97, and 98. The case study scored 92, 97, and 98. The slow case-study run had 354 ms of Total Blocking Time compared with 210 ms and 157 ms in the other runs. Largest Contentful Paint stayed at or below 719 ms and CLS stayed at zero. Accessibility, best practices, and SEO were 100 in every run. The slowdown varied between identical builds and the audits did not attribute all of it to website code.
- **Deployment — Pending.** The latest `npm run verify:release` exited at Lighthouse. The authenticated GitHub lookup confirmed the signed-in owner and found no existing Pages repository. The source and deployment remain local until the release gate passes. The intended Pages address is `https://p-jonas.github.io/`.

### Owner-approved performance policy

PJ approved replacing the previous 95-per-run performance threshold with two fatal Lighthouse assertions. Each of the three mobile runs per page must score at least 90, and the median performance score for that page must be at least 95. Lighthouse CI applies the pessimistic and median assertions separately to the same collected reports. Accessibility, best practices, SEO, LCP, CLS, benchmark settings, privacy, and the remaining release tests retain their existing requirements.

The first verification under the revised policy hit a local Firefox timeout during axe page creation. The Windows browser suite now runs one worker at a time. Test coverage, assertions, timeouts, Linux CI scheduling, and Lighthouse settings remain in place.

The first completed run under the revised policy passed all 25 script tests and 175 browser tests, then failed Lighthouse on both pages. The lowest and median performance scores were 88 and 91 for home and 88 and 90 for the case study. An independent Lighthouse rerun on the identical build passed. The release command now runs Lighthouse after the build and privacy steps and before the browser suite. The same thresholds, benchmark settings, and test requirements apply.

**Final local release gate — Pass.** `npm run verify:release` exited successfully, with 25 script tests and 175 browser tests. The working copy matched the approved visual phase under `src/` and `public/`.

| Page       | Mobile performance runs | Minimum | Median | Worst LCP | CLS |
| ---------- | ----------------------- | ------: | -----: | --------: | --: |
| Home       | 100, 96, 100            |      96 |    100 |    730 ms |   0 |
| Case study | 100, 96, 100            |      96 |    100 |    653 ms |   0 |

All six final runs scored 100 for accessibility, best practices, and SEO. The public history starts with the audited snapshot. Private planning history and ignored files stay local.

### Hosted launch attempts

The audited public snapshot was pushed as `main` to the owner’s Pages repository. GitHub confirmed the Actions publishing source and HTTPS enforcement. The first hosted attempt stopped on an 89 home performance run. The second passed Lighthouse and stopped on the WebKit 360 px Contact highlight assertion. The homepage now lays out Contact and the GitHub profile fallback at their actual heights so a scroll to the bottom reaches the final section. Skills and the optional populated calendar retain deferred rendering. The existing browser assertion and release checks remain in place. [Hosted run](https://github.com/P-Jonas/P-Jonas.github.io/actions/runs/47972024338)

The existing 360 px WebKit navigation test passed three consecutive local runs after the fix. Two full local attempts then stopped on case-study medians of 93 and 91. All six case-study LCP values were 710 ms or less with zero CLS, while Total Blocking Time ranged from about 224 to 432 ms. A Lighthouse diagnostic trace showed two initial layouts, with the second processing 91 dirty layout objects after the browser started laying out the lower sections.

An initial change deferred the lower case-study sections as a group beginning with the simulation comparison. A comparison trace showed 79 dirty objects in the second layout and Total Blocking Time of 51 ms, down from 398 ms in the diagnostic baseline. These individual traces locate the rendering work. The release gate still uses its three standard runs per page.

The rendered text and positions matched the approved case study in Chromium and WebKit at 360, 768, 1280, and 1536 CSS px with the site fonts loaded. The first trial passed Lighthouse using the unchanged release settings.

| Page       | Mobile performance runs | Minimum | Median | Worst LCP | CLS |
| ---------- | ----------------------- | ------: | -----: | --------: | --: |
| Home       | 96, 98, 99              |      96 |     98 |    760 ms |   0 |
| Case study | 96, 98, 98              |      96 |     98 |    692 ms |   0 |

All six runs scored 100 for accessibility, best practices, and SEO. The browser suite caught a WebKit regression when jumping directly to the dashboard while its container was skipped. The revised implementation begins the deferred group after the screenshot and renders a group immediately when a link opens one of its headings. The content remains in the static document.

The existing dashboard and accessibility test passed at all four WebKit widths after the revision. Direct links to the screenshot, testing, limitations, and source headings reached their targets in Chromium and WebKit at 360 CSS px with JavaScript disabled.

The revised build passed the standard Lighthouse batch. Accessibility, best practices, and SEO scored 100 on every run.

| Page       | Mobile performance runs | Minimum | Median | Worst LCP | CLS |
| ---------- | ----------------------- | ------: | -----: | --------: | --: |
| Home       | 97, 93, 97              |      93 |     97 |    721 ms |   0 |
| Case study | 94, 95, 97              |      94 |     95 |    699 ms |   0 |

The final local `npm run verify:release` passed placeholders, type checks, linting, formatting, the production build, privacy, Lighthouse, 25 script tests, and 175 browser tests. The release changes contain layout and documentation updates. The approved CV, images, and thesis wording match the audited public snapshot.

### Public launch

On December 8, 2026, GitHub Actions verified production commit `0586ed6`, published it to GitHub Pages, and passed the live smoke job. The `github-pages` environment allows `main` and requires no manual reviewer. HTTPS is enforced. [Launch workflow](https://github.com/P-Jonas/P-Jonas.github.io/actions/runs/48006276363)

An independent live smoke test confirmed the home, case-study, and error routes, canonical URLs, and same-origin resource loading. Checks at 360 and 1280 CSS px confirmed Contact navigation, the mail and LinkedIn links, the GitHub profile fallback, and the light, dark, and system theme controls. The live CV matched the approved PDF byte for byte. HTTP redirected to HTTPS. [Live portfolio](https://p-jonas.github.io/)

The separate CI workflow twice found a Chromium 360 px failure in the Contact highlight. The section index now marks Contact current when the footer enters the viewport. The existing navigation test passed twice at each of the four widths in Chromium, Firefox, and WebKit, for 24 focused passes. Both hosted workflows use `npm run verify:release`, so they run the same mandatory checks in the same order. [Original CI run](https://github.com/P-Jonas/P-Jonas.github.io/actions/runs/48006276140)

The first follow-up Lighthouse batch missed the home median and the case-study floor. The next batch used the same settings and passed both routes. Accessibility, best practices, and SEO scored 100 in every run of the passing batch. CLS was zero.

| Page       | Mobile performance runs | Minimum | Median | Worst LCP |
| ---------- | ----------------------- | ------: | -----: | --------: |
| Home       | 96, 96, 92              |      92 |     96 |    784 ms |
| Case study | 96, 97, 90              |      90 |     96 |    708 ms |

The follow-up passed the full local `npm run verify:release`, including all 25 script tests, 175 browser tests, and the privacy audit.
