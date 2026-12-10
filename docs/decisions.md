# Decisions log

Newest first. Each entry says what was decided, when, and why.

## 2026-12-08: Pagination: 25, 50, 100 or 200 per page

- In the Figma CMS designs, the shared Pagination component now has a "Per page" picker set to 25, replacing the plain text "24 per page".
- A "Per page menu" component (Brand & Components page) shows the open picker with the options 25 (default), 50, 100 and 200.
- Every list's count now starts "1–25 of …" (26 copies on the Master, Admin and Work & Review pages).
- New icon: `icon/chevron-down`, in Globe Blue.

## 2026-12-08: Thin divider above Settings in the sidebar

- A 1px line, inset 24px on each side, separates the topic list from Settings: light grey (Light), dark grey (Dark), yellow (High Contrast).
- The user asked for it, so it is an allowed exception to the "no one-sided borders" rule.
- Live on 2026-12-08: `main` commit `738495c`, deployed by Vercel.

## 2026-12-08: Topic icons: black frame flush with the gold, and "Stories" label

- Esther (`B-17/17.000.000-000.svg`) and Luke (`B-42/42.000.000-000.svg`) now have the same black frame as Jesus, Church and Mission.
- The frame sits right against the gold border when the topic is selected.
- Jesus, Church and Mission (`T-0x/555-*.svg`) were reshaped to the same 65:97 shape, so their frames also touch the gold on all four sides (before, there was a white strip at the top and bottom).
- The Esther and Luke subtitle in the sidebar changed from "Story Passages" to "Stories".
- Approved by the user and made live on 2026-12-08: merged to `main` (commit `0ad1e13`) and deployed by Vercel to deafsignroots.com.

## 2026-12-08: Bible versions

- **English:** English Standard Version (**ESV**).
- **For translators:** Translation for Translators (**T4T**).
- **Simplified text:** unfoldingWord Simplified Text (**UST**).
- **Where they apply:** none of these appear in the app yet. The Lexicon "Bible Passage Color Study" PDFs (`lexicon-color` in `Translation_camp.json`) are made outside the app.
- **Licensing, to check before showing verse text in the app:**
  - ESV is copyrighted by Crossway, and quoting it has limits.
  - T4T and UST are published under open (Creative Commons) licenses, which require crediting the source.

## 2026-12-08: Order of work for the Swiss-minimal redesign

1. Redesign the screens in Figma first, in a sandbox page.
2. After the team approves the Figma screens, build them on a code branch and show them on **localhost**.
3. Change nothing live (deafsignroots.com, `main`) until the team approves.

- **Sandbox page:** Figma branches need an Organization or Enterprise plan, and the file is on Pro. So the sandbox is a separate page in the file, "Sandbox · Swiss redesign". The existing pages stay untouched.
- **Style reference:** the "Style sample · Swiss" page (Consultant review screen, light and dark).

## 2026-12-07: Design style

- **Swiss minimal:**
  - strict grid
  - flush-left type
  - big contrast between type sizes
  - lots of white space
  - near-square corners
  - no shadows, no pill shapes
  - fonts: Inter
- **Borders:** full borders only, never on one side alone.
- **Icons:** all icons are Globe Blue `#4a6b7c`.
- **Contrast and themes:** high contrast for low-vision users, with light and dark modes.

## 2026-12-07: Nothing live until approved

- Content-management and redesign work stays in a branch or sandbox.
- deafsignroots.com and `main` stay untouched until the team approves.
