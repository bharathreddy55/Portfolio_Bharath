# Allampati Bharath Kumar Reddy — Engineering portfolio

Static HTML, CSS and JavaScript served by Vercel. No package install, build command or framework is required.

## Structure

- `index.html` contains the introduction, skills, education, contact actions, metadata and accessible dialog shell.
- `script.js` holds the project and credential records, renders reusable cards and case studies, and draws the copper torus knot. Keep these records local and trusted, since the templates render HTML.
- `styles.css` handles the layout, palette, responsive navigation and reduced motion.
- `Photos/gatelabs-results.png` is the GateLabs browser test's results panel with fixture answers and simulated Firebase. It contains no student data.
- `Bharath_Allampati_Resume.pdf` is the linked resume. The nine linked credentials are under `Certificates/`.

## Evidence for featured projects

- [SeatSync](https://github.com/bharathreddy55/SeatSync) documents inventory row locks, session checks, idempotent demo payments, notification delivery and PostgreSQL tests. The seat entity also has a version field.
- [ResearchAgent](https://github.com/bharathreddy55/Research-Agent) documents the workflow and event recovery. Its [seven synthetic fixtures](https://github.com/bharathreddy55/Research-Agent/tree/main/evaluation/v1) check evidence handling, not factual accuracy.
- [GateLabs](https://github.com/bharathreddy55/GateLabs) documents exam rules, review and optional AI. The [exam browser test](https://github.com/bharathreddy55/GateLabs/blob/main/tests/exams.browser.mjs) captures the result breakdown when GATELABS_REVIEW_SCREENSHOTS points at an existing directory.
- [Smart Queue Alert](https://github.com/bharathreddy55/Smart-Queue-Alert-System) documents a single-image notebook prototype. It does not establish real-time monitoring or measured accuracy.

## Preview and release

Serve the repository root locally, for example with `python -m http.server 8080 --bind 127.0.0.1` if Python is installed. Open http://127.0.0.1:8080/ in a browser. Keep filenames and letter case intact.

Run `node --check script.js` and `git diff --check`. There are no configured lint, build, type-check or test scripts. Check mobile navigation, keyboard focus on dialog close, PDF downloads, contact actions and demo destinations before publishing.

The existing Vercel project tracks the GitHub main branch. After review and approval, include the new GateLabs screenshot with the source files when committing. Push to main and check the production URL against that commit. No Vercel configuration changes are required.
