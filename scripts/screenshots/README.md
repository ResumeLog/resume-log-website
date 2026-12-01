# Website screenshots

Regenerates every image in `../../src/assets/screens/` from the **real** dashboard
(`resume-log-fe-v2`) and extension, fed with **fictional** demo data ("Jordan Ellis", made-up
companies). No real account, database or cloud storage is touched: every API
call is answered from `fixtures.mjs` inside Playwright.

Kept separate from the site's own `package.json` on purpose — none of this ships.

## Run

Needs the sibling repos checked out next to `resume-log-website`, and Google Chrome
installed (or set `CHROME_PATH`).

```bash
# 1. once
npm install
(cd ../../../resume-log-be && npm run build)            # ats-score.mjs uses the real ATS scorer from dist/
(cd ../../../resume-log-extension && npm run build)     # capture-panel.mjs renders build/chrome-mv3-prod

# 2. the dashboard dev server, on the port capture.mjs expects
#    (no VITE_API_URL in .env, so it calls http://localhost:3000, which capture.mjs answers)
(cd ../../../resume-log-fe-v2 && npx vite --port 5181 --strictPort) &

# 3. everything
npm run all
```

| Step | Script | Output |
| --- | --- | --- |
| Demo resume | `gen-resume.mjs` | `fixtures/jordan-ellis-resume.docx` + `.pdf` |
| Real ATS score | `ats-score.mjs` | `fixtures/ats-result.json` (scored against `fixtures/jd.txt`) |
| Dashboard shots | `capture.mjs [name…]` | `shots/*.png` at 1440×900 @2x, plus one PNG per dashboard card (`pipeline`, `follow-ups`, `recent-activity`) |
| Side panel shots | `capture-panel.mjs` | `shots/extension-*.png` — the built panel with a stubbed `chrome.*` |
| Crop + export | `process.mjs` | `../../src/assets/screens/*.webp` + `-800` variants |

Then update sizes/alt text in `src/lib/screens.ts` if a crop changed.

The API mocks in `capture.mjs` follow the fe-v2 API: `GET /dashboard/*`, `/job-statuses`
and jobs with `statusId`/`statusColor`. If a page shows an empty state, look for an
`unmocked` line in the output and add that endpoint to `respond()` and `fixtures.mjs`.
