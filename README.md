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

## Guest previews

Keep the `Tours/` directory beside the HTML file. Preview media loads when a visitor opens a tour. To open a specific preview directly, use `?tour=seatsync#seatsync` or substitute another project ID.

- SeatSync, GateLabs and AetherCast use their public guest demos. The videos and posters are from their respective `docs/demo`, `public/demo` and `docs/tour` folders.
- The Limitless gallery and album screenshots use the [local library sample photos](https://github.com/bharathreddy55/Limitless/blob/main/public/demo/CREDITS.md). AuraHabit shows a sample reading routine in offline guest mode.
- ResearchAgent uses three synthetic cases from the version 1 evaluation set. Smart Queue Alert applies the notebook thresholds to sample counts. Neither preview sends requests to a model or cloud service.

## Reproducing the project results

- [SeatSync CI](https://github.com/bharathreddy55/SeatSync/actions/runs/51037414150) passed the PostgreSQL integration job at `9fc22cf68`. The two-worker scenario is in `SeatReservationIntegrationTests`. It is a correctness check, not a throughput benchmark.
- In Research-Agent at `416d8bb28`, run `mvn -q -Dtest=SavedFixtureEvaluationTest test`. Expected fixture counts are 7 cases, 6 quote matches, 5 structurally valid citations and 2 matching selections. The hand-authored outputs include deliberately bad examples.
- In GateLabs at `e888cc555`, run `node --experimental-vm-modules --test tests/attemptInsights.test.mjs tests/examEngine.test.mjs tests/attemptRepository.test.mjs` after installing dependencies. All 14 tests passed. The browser test is separate.
- Paste the query under “SQL investigation” into SQLite. The artificial retry produces one extra row, a raw score of 0.33 and a corrected score of 0.67. Removing the last tuple yields 0.67 in both columns. Changing its last value to 3 yields a corrected score of 2. This is a separate exercise, not a reported GateLabs defect.
- Smart Queue Alert at `ded0dd240` includes saved notebook outputs with predicted counts of 9 and 4 against manual counts of 18 and 11. One input was an annotated image. These are historical observations, not a fresh AWS run.
- Limitless at `0c5911c1c` passed [web](https://github.com/bharathreddy55/Limitless/actions/runs/49207055781), [Android](https://github.com/bharathreddy55/Limitless/actions/runs/49207055848) and [iOS](https://github.com/bharathreddy55/Limitless/actions/runs/49207055863) builds. [AetherCast's checks](https://github.com/bharathreddy55/AetherCast-MERN/actions/runs/49854521633) apply to the music app.

## Preview and release

Serve the repository root locally, for example with `python -m http.server 8080 --bind 127.0.0.1` if Python is installed. Open http://127.0.0.1:8080/ in a browser. Keep filenames and letter case intact.

Run `node --check script.js` and `git diff --check`. There are no configured lint, build, type-check or test scripts. Check mobile navigation, keyboard focus on dialog close, PDF downloads, contact actions and demo destinations before publishing.

The existing Vercel project tracks the GitHub main branch. After review and approval, include the new GateLabs screenshot with the source files when committing. Push to main and check the production URL against that commit. No Vercel configuration changes are required.
