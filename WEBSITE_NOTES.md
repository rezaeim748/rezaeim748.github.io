# Website maintenance

The website uses the existing AcademicPages/Jekyll theme. The user authorized publishing this update on 2026-12-15.

- Homepage: `_pages/about.md`
- Project cards: `_data/projects.json`; detailed pages: `_portfolio/`
- CV page: `_pages/cv.md`; approved general PDF: `files/CV_Mohammadreza_Rezaei.pdf`
- Courses and teaching: `_pages/teaching.html`
- Navigation: `_data/navigation.yml`
- Contact: `_pages/contact.md`
- Responsive additions: `assets/css/portfolio.css`

Keep project titles and claims consistent with the resume pipeline catalog. Do not copy private Living Lab files or application-specific cover letters/transcripts into this public site. The downloadable CV was copied unchanged from `output/main/CV.pdf` on 2026-12-15 with user approval.

Build: `bundle install`, then `bundle exec jekyll build --strict_front_matter`. Preview with `bundle exec jekyll serve`. The workflow builds on pushes and pull requests but does not deploy. Keep the repository's existing GitHub Pages publishing settings, or review them before publishing. Template sample material was backed up outside this website under the workspace's `tmp/website-template-backup/`.


## Validation (2026-12-15)

Production Jekyll build passed with strict front matter. Generated-site audit checked 494 local/same-domain asset and page links with no missing targets or sample identities. Browser checks passed for all11primary/project routes, keyboard theme switching, loaded images, CVdownload, desktop1440px and mobile390px; no page JavaScript errors. Light/dark and mobile screenshots reviewed. Evidence is kept outside the published repository in tmp/website-review/.

The user-supplied portrait is stored unchanged at images/profile.jpg and selected in _config.yml. Publishing authorized on 2026-12-15.


## Readability update (2026-12-15)

Distinct heading/subheading/body typography, colored section labels, shorter homepage with three featured cards and a link to all six, and a section navigation bar. Body emphasis removed. About now includes the user portrait directly in its introduction rather than relying on the theme sidebar; image loading verified at desktop/mobile sizes. Strict Jekyll build,490local/same-domain links and browser checks passed.
