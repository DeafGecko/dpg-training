# Deaf Sign Roots: what protects the product today, and what is missing

Date: 2026-12-08
App: `dpg_platform/apps/app-training` (Expo Router web app, deployed by Vercel to deafsignroots.com)
Measured on: commit `7d913e5` plus the uncommitted `eslint.config.js`

This report lists every safeguard the product has now, the results of running all of them on 2026-12-08, the gaps that remain, and a checklist for building the same protection into other products.

## 1. Summary

| Area | Status | Result on 2026-12-08 |
|---|---|---|
| End-to-end tests (Playwright) | Built | 15 passed, 1 failed, 10 skipped on purpose. The failure is a timing-sensitive PDF test (section 3.2). |
| Accessibility tests (WCAG 2.2 AA) | Built | All pages pass AA. |
| Type check (TypeScript) | Built, failing | App code passes. 4 errors in the test helper file. |
| Lint (ESLint) | Configured, not working | Cannot run: the `eslint` package is not installed. |
| Dependency audit (`npm audit`) | Not automated | 27 known issues: 2 critical, 16 high, 9 moderate. Most are in build tools. |
| Automatic checks before deploy (CI) | **Missing** | Nothing runs the tests before Vercel deploys. |
| Data file check before deploy | **Missing** | A broken `Translation_camp.json` can still reach the live site. |
| Access keys kept private | **Missing** | The keys can be read in the public JavaScript file. |

**Bottom line:** the tests that exist are good, and they cover the screens people actually use. But nothing forces them to run, and the access keys are not secret. Fixing those two things would protect the product the most.

## 2. What is built

### 2.1 End-to-end tests (`e2e/story-view.spec.ts`)

- They run against the **production build** (`dist/`), served on localhost, so they test what Vercel deploys, including the post-build HTML changes and the `/topics/` icons.
- They run on two devices: Desktop Chrome and a phone (Pixel 7).
- They check:
  - **Login:** an unknown key is refused with "Invalid key. Please try again.", and a valid key opens the training page.
  - **Story view:** the mode buttons appear in order (Lexicon, Exegesis, Storyboard, Sign Roots).
  - **Exegesis:** shows one PDF page with previous and next arrows.
  - **Lexicon:** scrolls through every page, with no arrows.
  - **Download:** the button saves the right story icon file from `/topics/`.
  - **Settings:** turning a view off hides it, and the choice is still there after a reload.
- **They don't depend on outside services:** Dropbox PDFs are answered with a local 2-page test PDF, and Vimeo players are replaced with an empty page. A Dropbox or Vimeo outage cannot fail a test.
- **When a test fails,** Playwright saves a trace (screens, network and console) for replay: `npx playwright show-trace <file>`.

### 2.2 Accessibility tests (`e2e/accessibility.spec.ts`)

- **Tool:** axe-core scans each page against **WCAG 2.2 Level A and AA**. Any AA violation fails the test.
- **AAA:** findings are reported but don't fail the test. W3C does not recommend requiring AAA for a whole site.
- **Pages scanned:**
  - login, and login with an error showing
  - the training page in Light, Dark and High Contrast themes
  - the Settings dialog
- **Not scanned:** Vimeo frames are left out because they are third-party.

### 2.3 Build and deploy safeguards

- **Root URL:** `scripts/clean-dist.js` sends `/` to `/login` and gives every page the same icon set.
- **Caching:** `vercel.json` caches the built `_expo` files as never-changing, so returning visitors load quickly and never mix old and new files.
- **Access keys:** login strips stray quote marks from keys in the data file. This fixed real lockouts (commit `5445b79`).

### 2.4 Working rules (kept in Claude's memory for this project)

- **Nothing goes live before approval:** redesign and content-management work stays in a branch or sandbox, and deafsignroots.com does not change until the team approves.
- **Design:** Swiss minimal, high contrast for low-vision users, light and dark modes.

## 3. Results in detail (2026-12-08)

### 3.1 How it was run

`npm run test:e2e` (build, then all tests), then the story tests again on their own, and the PDF tests three more times in a row.

### 3.2 The timing-sensitive PDF tests

"Exegesis shows one PDF page" and "Lexicon scrolls through every page" fail sometimes when the whole suite runs at once:

| Run | Result |
|---|---|
| First full run | 2 failed |
| Full run again | 1 failed |
| PDF tests run alone (three times) | Passed every time, 4 of 4 |

The PDF library (pdf.js) loads from the jsDelivr CDN, and the link answered in 0.25 s. The data links for Luke Introduction are correct. The likely cause is the PDF taking longer than the 5-second test limit to appear when many browsers run in parallel. This has not been confirmed yet.

### 3.3 Type check

`npx tsc --noEmit` gives 4 errors, all in `e2e/helpers.ts`. Its use of `node:fs`, `node:path` and `__dirname` needs Node type definitions (`@types/node`). The app code itself has no type errors.

### 3.4 Lint

`npx expo lint` stops with "Cannot find module 'eslint'". The config file exists but the package was never installed.

### 3.5 Dependency audit

`npm audit --omit=dev` reports 27 known issues:

| Severity | Count |
|---|---|
| Critical | 2 |
| High | 16 |
| Moderate | 9 |

- **The 2 critical ones:**
  - `shell-quote`: command injection
  - `cross-spawn`: command injection, Windows only
- **Where they come from:** mostly Expo's command-line and build tools (`@expo/cli`, `xmldom`, `svgo`, `node-forge`, `ws`), which run on the build machine, not in visitors' browsers. `expo-router` pulls in `query-string`/`decode-uri-component`, which does ship to browsers. Its risk is a slowdown from malformed links, not a data leak.
- **Fix:** `npm audit fix` clears many of them. The rest need an Expo/Expo Router upgrade, which should be tested on a branch first.

## 4. Gaps and risks, most important first

1. **Access keys are public.** The keys sit in `data/Translation_camp.json`, which is bundled into the public JavaScript. A built file was checked and confirmed to contain them (`dist/_expo/static/js/web/entry-*.js`). Login is checked only in the browser (sessionStorage), so anyone who opens the developer tools can read a key or skip the login. The content-management design (`docs/superpowers/specs/2026-12-07-content-management-design.md`) already plans the fix: sign-in checked on a server, with keys never sent to the browser.
2. **Nothing forces the tests to run.** There is no CI (no `.github/workflows`). Vercel builds with `npm run export:web`, which does not run any test. A change that breaks login or accessibility can go live.
3. **The data file is not checked before deploy.** Hand edits to `Translation_camp.json` have broken the site before ("Unexpected token ','"). No step checks that the file is valid JSON, that each story has the needed fields, or that its links work.
4. **The PDF tests are timing-sensitive.** A test that sometimes fails teaches people to ignore failures. Fix it before making the tests required.
5. **Lint and the type check are not clean**, so they can't be used as gates yet.
6. **Dependencies** have known security issues (section 3.5).
7. **The site depends on outside services while it runs:** jsDelivr (PDF viewer), Dropbox (PDFs and storyboard videos) and Vimeo (sign videos). If one goes down, that part of a story stops working, and no one is alerted.
8. **There are no unit tests** for the data helpers (`src/utils/dataHelper.ts`) or the access-key matching. These are cheap to write and would catch data mistakes fast.

## 5. Checklist for other products

Use this list so each new product starts with the same protection. Items marked ✅ are done here, ⬜ are not.

**Tests**

- ✅ End-to-end tests run against the production build, not the dev server
- ✅ Desktop and phone runs
- ✅ External media mocked, so tests don't depend on third parties
- ✅ WCAG 2.2 AA scan on every main page and state (error, dialogs, each theme); AAA reported only
- ✅ Trace saved on failure
- ⬜ Unit tests for data parsing and access rules
- ⬜ No timing-sensitive tests: wait for the real signal, such as "PDF rendered", with enough time

**Gates before deploy**

- ⬜ CI runs type check, lint, unit tests, end-to-end and accessibility tests on every push and pull request
- ⬜ Vercel (or the host) deploys only after CI passes, or the main branch is protected so merges need green checks
- ⬜ A data check (schema plus valid JSON) runs before the build

**Security**

- ⬜ No secrets or access keys in client code; sign-in checked on a server
- ⬜ `npm audit` in CI: fail on critical, report high
- ⬜ Dependency update bot (Dependabot or Renovate)

**Release process**

- ✅ New work stays in a branch or sandbox until approved
- ✅ Design approved in Figma first, then shown on localhost, then built
- ⬜ A preview link for each branch (Vercel previews) for the team to check before merging

**Running**

- ⬜ Uptime check on the live site and the login page
- ⬜ Alert when an outside service (Dropbox, Vimeo, CDN) fails often

## 6. Suggested next steps, in order

None of these has been started. They would go on a branch, per the nothing-live rule.

1. **Get the existing checks working (small):** install `eslint` and `@types/node`, then fix the timing-sensitive PDF tests.
2. **Add CI:** a GitHub Actions workflow that runs the type check, lint and all Playwright tests on every push and pull request. Protect `main` so it needs passing checks.
3. **Add a data check:** a script that validates `Translation_camp.json` (valid JSON, required fields, link format), run in CI and before `export:web`.
4. **Clean up dependencies:** run `npm audit fix` on a branch and re-run all tests. Plan the Expo upgrade separately.
5. **Keep access keys off the public site:** sign-in checked on a server. This is part of Phase 1 of the content-management design.
6. **Add unit tests** for `dataHelper.ts` and key matching.
7. **Add uptime monitoring** for deafsignroots.com.
