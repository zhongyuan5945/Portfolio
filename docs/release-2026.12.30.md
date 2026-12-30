# Portfolio — 2027 New Year Update

## Release identity

- Final version/tag: `v2026.12.30+build.2`; package and lockfile version: `2026.12.30+build.2`. The initial `v2026.12.30` tag remains preserved.
- Release date: 2026-12-30 (Europe/Paris).
- Branch and remote: `main`, `https://github.com/zhongyuan5945/Portfolio.git`.
- Versioning follows the existing calendar-versioned tags (`v2026.10.14`, `v2026.11.05`), rather than introducing a conflicting Semantic Versioning sequence. Build metadata identifies the second production build after a narrow-screen URL wrapping issue was discovered during extended live validation. The old placeholder package version `0.0.1` is synchronized with this release.
- Release scope and history: [CHANGELOG](../CHANGELOG.md#v20261230build2---2026-12-30).
- The annotated release tag identifies the exact release commit. Deployment must be confirmed against that commit before publication is considered complete.

## Pre-release validation

- `npm run check`: passed, including 37 projects, 36 Bonprint shop galleries, 43 videos, preserved direct project links, curated ordering, responsive gallery reveal counts and multilingual content.
- `npm run check:media`: 854/854 resource checks passed, including effective ImageKit image/GIF/video URLs and video metadata. This verifies resource responses, not every frame of every film.
- `npm run build`: passed with Vite 6.3.5. The existing SPA `404.html` is present in the production output.
- Production-build preview in headless Chrome: 190/190 assertions passed after the narrow-screen correction. Home and the restored Arts visuels overview were checked at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS pixels in French, English and Chinese. No horizontal overflow or uncaught browser exceptions occurred.
- Independent, photography and game gallery expansion/collapse was checked at 375, 768 and 1440 pixels: independent states, no duplicate cards and restoration of default counts passed. Mobile menu open/close and native mobile touch navigation on the Hero passed.
- Hero original square ratio, unique H1, mobile text above the GIF, configured internal Dessins link and the 2027 gallery image passed. Phone, tablet and desktop screenshots were visually inspected, including the Isshin double-image composition.
- Project-detail, About and Photos overflow checks also passed in all three languages at 320, 768 and 1440 pixels. Animation overview order passed: Dior — Fall 2027, Christian Dior’s Night in Color, Dry, Dance Battle. Moved animation entries are absent from Univers ludiques.
- Isshin Ramen: twelve image entries, four case-study sections and the existing lightbox passed. Both homepage images share the original project link. Bonprint retains its project ID and original shop content.
- Dior MP4: native muted, inline, autoplaying loop without controls passed; playback time advanced and playback paused offscreen. All three official Instagram iframe embeds initialized, with one embed script; original-post links remained present and language switching did not duplicate the script.
- About: animation text in all three languages and the localized Chinese biography name 钟源 passed. Existing education and work records are retained.
- Source review: relative imports resolve with correct filename case; no duplicate project IDs, incomplete localized translation entries (98 checked), front-end debug statements or credential patterns were found in release candidates. Generated reports, browser profiles, build output and dependencies remain ignored.
- No dependency upgrades, routing architecture, workflow, Vite base, DNS, domain or HTTPS setting changes are included.

## Limits of validation

The repository defines `check`, `check:media` and `build`; it does not define `lint` or `test`, so those commands were not invented or reported as passing. Browser checks use desktop Chrome viewport emulation, not physical iOS/Android devices or every browser. Third-party Instagram content and media controls inside cross-origin frames remain subject to Instagram availability, consent and login policies; iframe initialization and fallback/original links were checked, not every interaction inside Instagram. Resource auditing does not constitute a manual visual review of all historical artwork or playback of all 43 external videos.

Three original Isshin A3 design URLs currently require the already-configured ImageKit 3200-pixel full-size fallback for successful delivery; the supplied source paths are retained and the effective gallery/lightbox URLs pass the audit. No artwork was downloaded and republished.

## Deployment and rollback reference

Existing workflow: [Deploy Vite to GitHub Pages](https://github.com/zhongyuan5945/Portfolio/actions/workflows/deploy.yml), triggered by a normal push to `main`. It builds with Node 20, runs the portfolio check and Vite build, verifies `404.html`, uploads the Pages artifact and deploys to the existing `github-pages` environment.

The existing Pages configuration is retained: custom domain `zhongyuan.fr`, enforced HTTPS, workflow deployment and Vite base `/`. There is no CNAME file in this checkout; the custom domain is maintained in the existing Pages settings. OVH and DNS settings are untouched.

Previous stable production release:

- Tag: `v2026.11.05`.
- Commit: `452ffbf0b90c28384faabccf8579a71f6e3b6691`.
- Successful deployment: [run 42020326878](https://github.com/zhongyuan5945/Portfolio/actions/runs/42020326878).

If a later rollback is authorized, preserve history: create a normal revert commit for the release commit identified by `v2026.12.30+build.2` (and the initial `v2026.12.30` feature commit if reverting the full update), then push that commit through the same deployment workflow (or through a PR if protection is subsequently enabled). Verify the successful Pages run and live assets afterward. Do not reset or force-push `main`, delete tags, overwrite releases, change domain/DNS or proactively roll back. Any subsequent commits must be reviewed before reverting a release.

The GitHub Release and final release report record the published commit, successful deployment run and live verification. Local machine-generated audit reports and screenshots are intentionally excluded from Git.

## Corrective production build

Extended production checks found that the existing Dance Battle description’s unbroken demo URL created 35 pixels of horizontal overflow at 320 pixels. The shared description now uses `overflow-wrap: anywhere`, retaining all text and typography. This is a separate corrective commit; neither the first release commit nor its published tag is rewritten. Final deployment and release use the new annotated tag `v2026.12.30+build.2`. To restore the previous stable site fully, revert the corrective commit first and the initial feature commit second through normal commits, then use the existing Pages workflow.
