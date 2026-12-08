# Launch checklist

The release check reports unresolved items by source file. Keep each marker until the information is confirmed or the brief permits an explicit omission.

## Content to resolve before launch

- [x] `src/data/site.ts` — Use the approved positioning, introduction, public email, LinkedIn, Rizal location, availability, and “Expected 2027.”
- [x] `src/assets/pj-portrait.webp` and `src/components/Hero.astro` — Use the supplied portrait with descriptive alt text. The draft photo has been removed.
- [x] `public/cv/PJ-Nalog-CV.pdf` — Prepare the public PDF from the supplied CV. Review the rendering, searchable text, metadata, and public links.
- [x] `src/content/projects/drug-test-scheduling.mdx` — Credit the academic thesis team without individual names.
- [x] `src/content/projects/drug-test-scheduling.mdx` — Describe the architecture supported by Chapter 3 and the team’s local verification from Chapter 4 and Appendix B.
- [x] `src/content/projects/drug-test-scheduling.mdx` — Use the three means from Table 4.3. Keep the scenario and assumptions beside the results.
- [x] `src/content/projects/drug-test-scheduling.mdx` — Use the administrator dashboard from manuscript Figure 4.1 with descriptive alt text and the visible “Synthetic data” label.
- [x] `src/content/projects/drug-test-scheduling.mdx` — Keep PJ’s verified manual checks separate from the team’s automated checks. Attribute the proposed follow-up simulation to the thesis.
- [x] Owner approved the portfolio wording, including the team attribution, prototype status, and simulation wording.
- [x] Review the built pages and confirm the public links and approved assets. The local Pages smoke check passed.
- [x] Owner approved revised mobile performance criteria. Each page needs a minimum of 90 on every run and a median of at least 95 across three runs. All other release gates retain their existing requirements.
- [x] Pass `npm run verify:release` under the approved criteria. Both pages scored 96 or higher in every mobile run, with a median of 100. [Launch verification](PHASE_REPORT.md#phase-12--official-launch)

## GitHub settings and release

- [x] Check tracked planning documents for private contact details and review the local Git author and committer email metadata.
- [x] Approve public launch once the release gate and privacy audit pass.
- [ ] Create or confirm the public user Pages repository named `P-Jonas.github.io` and publish the verified production branch as `main`.
- [ ] In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
- [ ] In **Settings → Pages**, enable **Enforce HTTPS** once available.
- [ ] If **Settings → Environments → github-pages** has reviewer or branch protections, allow the approved `main` deployment or approve its run there.
- [ ] Confirm the deployment job and live smoke job pass. Open the live URL on a phone and laptop and verify the case study link, mail link, CV, and error page.

## Optional after launch

- [ ] Add the `CONTRIBUTIONS_TOKEN` Actions secret when ready, then verify the first calendar refresh. Until then the site uses the GitHub profile link. [GitHub activity setup](../README.md#github-activity)
- [ ] Open the owner-supplied LinkedIn profile in a signed-in browser. LinkedIn blocked automated public verification.
