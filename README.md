# Mazen Younis — Engineering Portfolio

A bilingual, static engineering portfolio with six documented projects, a professional profile, experience, technical skills, research in progress and downloadable CVs.

## Preview locally

Unzip the archive and open `index.html` in a browser. Keep all folders together. No build, external fonts, package installation or server is required.

For an optional local HTTP preview, open Terminal in this folder and run:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080/`. The German homepage is at `/de/`.

## Publish to the existing GitHub Pages repository

1. Keep a backup of the current website or create a preview branch.
2. Replace the contents at the root of `Mazen-younis/mazen-younis.github.io` with the contents of this folder (not the enclosing folder).
3. Keep the existing GitHub Pages setting: `main`, root directory, when ready to publish.
4. Commit the changes and inspect the deployed English and German homepages, all six case studies in both languages and the CV download links.

Nothing in this archive automatically deploys the site.

## Structure

- `index.html`, `de/index.html`: English and German homepages.
- `projects/`, `de/projects/`: six case studies per language.
- `styles.css`: shared visual system, responsive layout and reduced-motion behavior.
- `script.js`: reading progress, accessible mobile menu, language switching and project filtering.
- `assets/img/`: original illustrations, portrait and technical evidence.
- `assets/cv/`: original English and German CV PDFs.
- `assets/favicon.svg`, `assets/social-preview.png`: updated visual identity and social-sharing graphic.
- `robots.txt`: existing crawler instructions.
- `build_site.py`: a guard that deliberately exits; the former generator was outdated and must not overwrite the current pages.

## Maintenance

Edit the static HTML, CSS and JavaScript directly. Keep matching English and German routes and retain all relative paths. Do not execute the old generator from another archive. Existing concept illustrations are not actual experimental outputs; original hardware photos and plots are retained. The industrial source code is not published here; the master's research is in progress, and MoveMates is not described as an App Store release.

## Redesign notes

A warm neutral canvas, ink-blue typography and a structured editorial catalogue replace the previous dark/lime theme, italic accent headlines and orbital artwork. The original portrait introduces the engineer, followed by a concise text-only biography and then the work catalogue. Navigation follows About, Work, Experience in both languages. Language switching follows the visible section rather than a potentially stale URL anchor, including the hero, philosophy and research sections. All technical project images are displayed at their original aspect ratios; captions are outside the artwork. Case studies have a consistent report layout and linked contents. No third-party font or JS library is required.

## Original redesign validation (before this refinement)

- All 14 HTML pages were checked at widths 1440, 1024, 768, 390 and 320 px in headless Chromium (70 page/viewport combinations), using a local rendering harness that embedded the exact stylesheet, script and images because direct browser navigation to local files/localhost was restricted in the test environment.
- 442 relative file and fragment references resolve; no missing images or horizontal page overflow were detected. Both homepage filters were exercised with all five category values. Mobile menu open/Escape and homepage hash preservation were tested. No JavaScript exceptions were reported by this harness.
- Original main headings, paragraphs, lists, quotations and figure captions were compared to the supplied source (whitespace normalized); the original project illustrations, evidence, portrait and CV files are byte-identical.
- External services, actual downloads through a deployed server, real-device Safari/Firefox rendering and GitHub Pages deployment have not been independently tested. Preview locally and check the deployed site before making this your permanent public version.

## Refinement validation

- About precedes Work in both homepages; all 14 pages use About, Work, Experience navigation. Section numbering and spacing were updated. The portrait remains only in the hero.
- Verified all 442 relative file/fragment references, all original page links, professional copy and byte-identical assets against the supplied archive.
- Rechecked all 14 pages at 1440, 390 and 320 px (42 rendering combinations) using the Chromium embedded-asset harness. Project filters and mobile navigation passed; no detected horizontal overflow, broken images or JavaScript exceptions.
- Checked the actual href selected by language-switch clicks for seven homepage sections in both directions at 1440 and 390 px (28 checks), including a stale #work anchor with the visitor scrolled back to the hero.
- Direct local file navigation remains blocked by the test environment. Cross-document navigation in Safari and the live deployment require local confirmation.
