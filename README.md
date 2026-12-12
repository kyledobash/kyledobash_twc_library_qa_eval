# Library App QA Automation

Playwright regression tests for the TWC Library App assessment.

Manual QA deliverables are in `docs/`; automated tests are in `tests/`.
The original handoff PDF is stored locally under `private/` and is excluded
from the publishable repository because it contains access details.

## Setup

```bash
npm install
npx playwright install chromium
cp .env
```

Set `BASE_URL` in `.env` before running application tests. Keep credentials in
`.env` only; do not commit them.

The local `.env` file should contain:

```dotenv
# Root of the TWC library test site
BASE_URL=

# Librarian test user app credentials
LIBRARIAN_EMAIL=
LIBRARIAN_PASSWORD=

# General user test app credentials
GENERAL_USER_EMAIL=
GENERAL_USER_PASSWORD=
```

Fill in the values locally using the assessment-provided test accounts. Never
commit the completed `.env` file or include its values in test code.

Tests run against the remote Library App configured by `BASE_URL`. The demo
server may take a moment to wake up before the first request succeeds; retry
the test if the initial request occurs while the server is starting.

## Commands

```bash
npm test            # Run the test suite
npm run test:headed # Run with a visible browser
npm run test:ui     # Open Playwright UI mode
npm run test:debug  # Run with the Playwright inspector
npm run report      # Open the latest HTML report
```

## Automated Regression Coverage

The automated regression subset maps to the manual test cases in the QA
workbook:

- `TC-AUTH-01` — General User can log in
- `TC-AUTH-02` — Invalid password is rejected
- `TC-AUTH-03` — Logged-out user cannot access My Rentals

These cases were selected because authentication and access control are
high-priority, stable workflows suitable for repeatable regression testing.

## Latest Execution

- Result: 3 passed
- Browser: Chromium
- Command: `npm test`
- Date: 2026-12-12

Test artifacts are written to `test-results/` and `playwright-report/` and are
ignored by Git.
