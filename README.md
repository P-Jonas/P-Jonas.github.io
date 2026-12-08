# Prince Jonas Nalog’s developer portfolio

An Astro and TypeScript portfolio with a home page, an MDX thesis case study, and a custom 404. The static build is configured for the user GitHub Pages site.

## Run locally

Use Node 26 LTS, the version in `.nvmrc`, and install the locked dependencies. Node 24.15 or a later Node 24 release also works.

```sh
npm ci
npx playwright install
npm run dev -- --port 4322
```

Open [the local site](http://127.0.0.1:4322/) and [the component style guide](http://127.0.0.1:4322/style-guide/). Development shows outlined notes wherever content needs PJ’s input.

The theme defaults to system appearance. The three controls in the masthead let visitors select Light, Dark, or System. Manual settings are stored in the browser. The Geist font subsets come from [Vercel’s official Geist distribution](https://github.com/vercel/geist-font), version 1.9.2, and are served locally under the included [SIL Open Font License](src/assets/fonts/LICENSE.txt).

On Ubuntu, use `npx playwright install --with-deps` to install browser system libraries. The PDF privacy check uses Poppler’s `pdftotext`. Install `poppler-utils` on Ubuntu, `brew install poppler` on macOS, or use the copy bundled by Git for Windows when present. You can set `PDFTOTEXT` to the absolute executable path. Lighthouse uses a system Chrome installation or the binary specified by `CHROME_PATH`.

## Verify changes

```sh
npm run check
npm run lint
npm run format:check
npm run build
npm run check:privacy
npm test
npm run lhci
```

The build writes `dist/`. Playwright starts a preview on port 4321 and runs Chromium, Firefox and WebKit at 360, 768, 1280 and 1536 CSS px. The style-guide tests use the dev server on port 4322. Lighthouse reports are saved locally.

## Maintain content

Edit home, contact, and metadata copy in `src/data/site.ts`. Place the reviewed CV at `public/cv/PJ-Nalog-CV.pdf`. Its link appears when the file exists and displays the type and size.

Create a second project under `src/content/projects/` with an MDX filename that becomes its URL slug. Follow the fields in `src/content.config.ts` and `src/content/project-schema.mjs`. Add a title, summary, role, team, scope, stack, status, data note, limitations, notice, source URL, and screenshot label. For projects with a comparison, include a caption, column headings, scenario, limitations, and strategy values. Start the MDX body headings at level 2. The home summary is required for the featured entry. Add a home link only when that project should be featured. Store any supplied images under `src/assets/` and list the image, alt text and caption in the MDX frontmatter. Screenshots use synthetic data and display the “Synthetic data” label.

## GitHub activity

The contribution calendar is an optional post-launch enhancement. The launch build uses the GitHub profile link.

The site builds a calendar from a local snapshot of the previous 365 complete UTC days. The refresh command uses [GitHub’s authenticated GraphQL API](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql) and stores public aggregate day counts only. Pages runs the refresh on approved `main` builds and weekly. A failed or skipped refresh retains a valid cached snapshot. The interface shows the update date, marks snapshots older than seven days as cached, and switches to a profile link when no snapshot newer than 45 days exists. Browsers make no GitHub request to load the calendar.

To enable the feed, add a repository Actions secret named `CONTRIBUTIONS_TOKEN` in **Settings → Secrets and variables → Actions**. Use a fine-grained, public-read GitHub token from a separate account with no access to any of PJ’s non-public repositories. Grant no write permissions or additional repository access. The fetch rejects the portfolio owner as the API viewer and rejects collections that report restricted contributions. Keep private-contribution visibility disabled on the public profile if GitHub reports restricted totals. You can also set the token in your local shell environment and run `npm run refresh:contributions`. Keep the token in the secret store or shell and keep the generated `.cache/contributions.json` outside Git.

## Deploy and roll back

The portfolio is served over HTTPS from the `main` branch through GitHub Pages. [Live portfolio](https://p-jonas.github.io/)

Use the [launch checklist](docs/LAUNCH_CHECKLIST.md) to confirm the content, privacy, and GitHub settings. Review the local portfolio changes and run `npm run verify:release` before publishing. After publishing is approved, a push to `main` or a manual workflow run checks the release, uploads `dist/`, deploys to Pages, and checks the live URLs.

To roll back a deployed change, revert its commit on `main` and push the revert. The workflow verifies and deploys the resulting build through the same gates. Review targets and acceptance results in the [phase report](docs/PHASE_REPORT.md).
