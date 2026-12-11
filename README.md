# Library App QA Automation

Playwright regression tests for the Library App assessment.

Manual QA deliverables are in `docs/`; automated tests are in `tests/`.
The original handoff PDF is stored locally under `private/` and is excluded
from the publishable repository because it contains access details.

## Setup

```bash
npm install
cp .env.example .env
```

Set `BASE_URL` in `.env` before running application tests. Keep credentials in
`.env` only; do not commit them.

## Commands

```bash
npm test            # Run the test suite
npm run test:headed # Run with a visible browser
npm run test:ui     # Open Playwright UI mode
npm run test:debug  # Run with the Playwright inspector
npm run report      # Open the latest HTML report
```

Test artifacts are written to `test-results/` and `playwright-report/` and are
ignored by Git.
