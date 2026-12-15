# Portfolio redesign verification

December 14, 2026 (America/New_York). Manual checks and source inspection, not a full accessibility certification or a user study.

## Local checks

- Both HTML pages: one H1, unique IDs, valid local link destinations and fragments, all referenced assets present, valid UTF-8 without replacement characters.
- Browser previews inspected at desktop width (1280 CSS pixels), phone (390), narrow reflow (320), and tablet (768). No horizontal document overflow on the checked pages. Both the homepage and scheduler notes were checked at 320.
- Native GymRAG and Marketplace disclosures opened by pointer and keyboard (Enter/Space). All three product screenshots loaded, with dimensions checked against the decoded browser images. Secondary images are intentionally lazy-loaded inside initially closed disclosures.
- Dark view survives reload and navigation between pages. Light view checked visually; dark view checked on desktop/tablet and narrow notes layout. Temporary viewport override reset after checking.
- Keyboard focus styles and skip link inspected in source. The theme button is hidden until script initialisation; all content and navigation use static HTML. No-JavaScript fallback is established by source inspection, not by a separate disabled-JavaScript browser run.
- Navigation from homepage to scheduler notes and back verified. Contact points to `mailto:yma23@cornell.edu`.
- Theme JavaScript passes `node --check`; `git diff --check` passes. HTML, CSS, JavaScript, SVG, and Markdown formatted with Prettier.
- Existing resume and product image files preserved. Correct intrinsic dimensions replace the previous inaccurate image attributes.

## Text contrast

Calculated WCAG relative-luminance ratios against the page background. Normal text threshold: 4.5:1. These calculations cover the main text, secondary text, and accent tokens, not every possible rendered state or the content of screenshots.

| Presentation              | Main text | Secondary text | Accent |
| ------------------------- | --------: | -------------: | -----: |
| Light, background #f6f4ef |   13.86:1 |         5.52:1 | 6.47:1 |
| Dark, background #201f1c  |   13.74:1 |         7.58:1 | 7.73:1 |

## External destinations

HTTP GET checks returned 200 for RecruitDrop, Cornell Marketplace, Kerra, the three public project repositories, the GitHub profile, and LinkedIn. This checks availability, not each third-party app’s complete functionality.

GymRAG’s Render demo exceeded the 35-second read timeout. Its availability is unverified; the portfolio explicitly labels it as potentially slow or unavailable and provides an independent screenshot and source link. No change to the GymRAG application was made as part of this portfolio task.

## Limitations

No Lighthouse score, conversion gain, hiring outcome, or claim that visitors will stop perceiving AI involvement is asserted. The research report explains the design judgement and a short task-based way to get fresh feedback. Public scheduler notes summarise already recorded local Phase 4 checks; the scheduler suite was not rerun for this static-site change.

## Deployment review

GitHub Pages built the first redesign commit successfully. A returning-browser check then caught new HTML paired with cached old CSS and JavaScript. Both pages now version their stylesheet and script URLs (`20261214-1`) so existing browser caches cannot mix the two designs. Bump that version on future asset changes.
