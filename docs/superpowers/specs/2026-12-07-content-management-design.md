# Content management for Deaf Sign Roots: design

Date: 2026-12-07 (updated the same day after the Figma review)
App: `dpg_platform/apps/app-training` (Expo Router, static web export, deployed by Vercel to deafsignroots.com)
Screens: Figma file "Deaf Sign Roots – Content Management", https://www.figma.com/design/2bU0uLnLnm6kEtnTNm37Iv. The pages are Brand & Components, Viewer, Sign in, Master, Admin, and Work & Review.

## 1. Why

Today every story, link and access key lives in one hand-edited file, `data/Translation_camp.json`, and the story icons are PNG files committed to the repo. Each change needs a developer, a commit and a deploy. Hand edits regularly break the JSON ("Unexpected token ','"), which takes the site down for testers. The access keys sit inside the public JavaScript bundle, so anyone can read them.

The goal is a place where the team manages Bible story lists, topical sets, media, people and translation work through web pages, with no developer involved. Nothing a person does there can lose a file. The people using it are mostly Deaf and from oral cultures, so the viewer side leads with pictures, uses very few words in plain language, and works in their language.

## 2. Goals, non-goals, anti-goals

**Goals**
- **Masters:**
  - build and change the passage lists for all 66 books: CSV upload, then add, edit, delete or renumber at any time
  - build and change the topical sets
  - invite people and open or close their access
- **Admins:**
  - attach media to passages as links (Dropbox, and Vimeo for Sign Roots)
  - launch or un-launch each story
  - control downloads per file with a copyright checkbox
  - manage training codes
  - follow the translation work
- **Viewers:**
  - Translators see every book and topical set.
  - Trainees see only their topical sets.
  - Viewers can switch between five languages and choose **Words + icons** or **Icons only**.
- **Translation work:** translators upload their finished sign-language video. A consultant approves it or asks for changes. Approved videos go to a video editor. Every step is tracked by who did it (their email) and when.
- **Speed:**
  - Changes show on the site immediately, with no rebuild.
  - The team can start using Phase 1 soon, on a private test address.

**Non-goals**
- No payments. The product is free and invite-only.
- Trainees never upload or edit. Translators upload only their own translation videos (section 4.7).
- Other organizations never manage content. They are invited as translators or receive training codes.

**Anti-goals (a failure even if it technically works)**
- A file, link or translation video is ever lost because a passage was renumbered, deleted or re-uploaded.
- Half-finished stories appear to viewers by accident.
- Codes or passwords can be read from the public site.
- A screen that relies on reading long text, or a word on the viewer side with no icon.
- deafsignroots.com breaks or changes before the team approves the switch.

## 3. People, places and sign-in

| Address | Who | Sign-in | Can do |
|---|---|---|---|
| `/master` | Masters (2 to start, more later) | @deafpathway.com email + own password | Passage lists, topical sets, **Team & Access**. Can also open `/admin`. |
| `/admin` | Admins (and masters) | @deafpathway.com email + own password | Media, resources, Launch, copyright, holding area, training codes, work tracker, trash |
| `/translator` | Translators, including other organizations | Any email (invited) + own password | Watch every launched passage and topical set; download where allowed; upload their own translation videos |
| `/review` | Consultants | Any email (invited) + own password | Review translation videos: approve, or send back with a signed or typed note |
| `/edit` | Video editors | Any email (invited) + own password | Download approved videos, upload the finished video, mark it done |
| `/training` | Trainees | Training access code | Watch only the topical sets their code opens; download where allowed |

- **Sign-in screen:** it opens with "Who are you?" and three picture cards: Training (key), Translator (envelope) and Deaf Pathway team (logo).
- **Team emails:** Admin and Master accounts must use an @deafpathway.com email. Any other email is refused with "Use your @deafpathway.com email."
- **Invites:** a Master invites the person. They get an email with a link (valid 7 days), make their own password (10 characters or more), and from then on sign in with email and password. "Forgot password" emails a new link.
- **Open or closed:** Masters can switch anyone's access between Open and Closed. A closed person can't sign in ("Access closed"), but their history is kept. There must always be at least one open Master.
- **Who opens what:** Admins can't open `/master`. Masters can open both. Staff addresses are not linked from the viewer pages.

## 4. What people see

### 4.0 Orality, icons and languages (applies to all viewer pages)

- **Every word has an icon.** The icon set is on the Figma Brand page.
- **A Settings choice of "Words + icons" or "Icons only".** In Icons only, words are hidden on screen but kept as the accessible name for screen readers.
- **Word pop-out:** moving the mouse over any icon shows its word in a small dark bubble above the icon, with a small pointer aimed down at the icon. The bubble floats over the page, so it never moves the icons out of their row. It is a Settings switch, on by default.
- **Settings "Show" switches** turn each of these on or off: Exegesis (and, under it, each of its three parts: Lexicon, Hermeneutics and Dictionary), Storyboard, Sign Roots and Download.
  - Hidden tabs and the hidden Download button disappear everywhere for that person.
  - The choice is saved on the device.
- **Always shown in every mode:** the passage number (for example 42.001.001-004), the story title and the Bible reference (for example Luke 1:1-4).
- **Languages:** 中文 (Simplified Chinese), English, Français, Español, ไทย, Kiswahili, Русский (Russian) and العربية (Arabic), each listed in its own script.
  - The choice lives in Settings and as a language button at the top of every screen, including sign-in.
  - **Arabic is right to left:** the whole layout mirrors (menus, card order, arrows), but story numbers, references and icons keep their meaning.
  - The interface words come from a translation table (Figma "Words in language — draft").
  - Adding another language means adding one more translation file.
  - **"Sign Roots" is a brand name.** It stays in English in every language and is never translated.
- **Icon colour:** every icon is Globe Blue #4a6b7c (text keeps its own colours). So icons never sit on a solid blue or green fill: a selected item uses a light tint with a full border.
- **Icons:** Exegesis is a scan frame with a magnifier; Hermeneutics is an open book with a magnifier; Dictionary is an open book with signing hands at the bottom left; Sign Roots is the signing hands alone. Old Testament and New Testament are the same open Bible: Old Testament has the left page filled in, New Testament the right page.
  - Story titles stay as entered by masters (see Q3).
- **Plain language:** short words, no paragraphs, one idea per screen.
- **Brand and type:**
  - Globe Blue #4a6b7c is the main colour and Path Green #b2a426 the accent.
  - Path Green is never used for small text on white, because it fails the contrast check. Text on Path Green is dark.
  - The font is Lato, with Noto Sans SC for Chinese, Noto Sans Thai for Thai, Noto Sans Arabic for Arabic and Noto Sans for Russian.
  - WCAG 2.2 AA is required.

### 4.1 Translator home (`/translator`)

- **Home cards:** three picture cards, **Old Testament** (scroll), **New Testament** (book with a cross) and **Topical** (pentagon).
  - The cards are a list that can grow; a **Dictionary** card is expected later.
  - Card pictures are Dropbox links (sizes in 4.6).
- **Book grids:** Old Testament opens a grid of its 39 books and New Testament its 27.
  - A book is **lit** if at least one of its passages is launched, and **dim** with a lock otherwise.
  - Dim books can't be opened.
- **Inside a book:** each passage shows its **story icon**, number, title and reference.
  - Launched passages are lit and open the story view.
  - Passages that aren't launched are dim, keep their icon and title, and can't be opened.
- **Topical:** opens the topical sets, each with a pentagon icon. Inside a set, lessons are lit or dim the same way.

### 4.2 Training home (`/training`)

Goes straight to the topical sets the code opens, shown as pentagon-icon cards. Lessons are lit or dim as above.

### 4.3 Story view

- **The story always shows its circle story icon, number, title and reference.** This applies in the sidebar list, the header and anywhere else a story is listed, on every page including master, admin and work.
- **A resource that has been added shows as a normal button; one that hasn't is dimmed and can't be opened.** This applies to every File and Video button (Lexicon, Hermeneutics, Dictionary), the Storyboard and Sign Roots tabs, and the download buttons. A dimmed part shows "Not added yet". The Admin Passages list (ticks and dashes) uses the same data.
- **Tabs, each with an icon:** Exegesis, Storyboard and Sign Roots. Lexicon and Dictionary are no longer tabs; they are parts of Exegesis.
  - A tab appears only if the passage has that resource and the viewer hasn't hidden it in Settings.
- **Exegesis has three parts**, listed in a column on the right, the same way Sign Roots lists its videos on the right:
  1. **Lexicon**
  2. **Hermeneutics** (new)
  3. **Dictionary**
  - Each part has a **File** (PDF, Dropbox) and a **Video** (Vimeo). The chosen one plays or shows on the left.
  - A part, or its File or Video, appears only if it has a link and the viewer hasn't hidden it in Settings.
  - Lexicon PDFs scroll; the other PDFs page with arrows, as today.
- **Storyboard:** shows its icon buttons [PDF] [Video] when it has both.
  - Sign Roots can hold several videos.
- **Download** shows only on resources whose copyright box is ticked, with the owner line next to it, for example "© Deaf Pathway Global".
  - Otherwise the screen says: "Watch only. This file is not cleared for download."

### 4.3a About this book (ready-made for all 66 books)

- Every book has a ready-made **Book info**: author, when it was written, who it was written to, classification (Law, History, Wisdom, Major Prophets, Minor Prophets, Gospels, Acts, Paul's letters, Other letters, Prophecy/Revelation) and genre. Example, Luke: Luke, a doctor who travelled with Paul · about AD 60–62 · to Theophilus and believers who were not Jewish · New Testament · Gospels · Gospel (history of Jesus' life).
- The list for all 66 books is prepared and loaded before launch. Draft for checking: `2026-12-07-book-info-66-books.csv` (columns for who checked it and notes). Consultants and translators don't fill it in. Masters can correct an entry on the Book page.
- Viewers open it with an **"About"** button next to the book name in the story list. The text can be translated like other titles.
- **Maps (later: Phase 2 or 3, see 4.5c):** the About pop-out and the story will show maps that match the story's keywords and Bible time (Metanarrative). Maps are added in the Media gallery **Maps** tab: **SVG files only, no size limit**, each with a title (per language), keywords, Bible time and optional books and verses.

### 4.4 Master pages (`/master`)

- **Books:** all 66 books, with passage counts.
- **Book page:** the passage list, with story icon, number, title and reference. Add, edit or delete passages, and upload a CSV.
- **CSV upload with preview:** see 6.1.
- **Passage page:**
  - Fields: Number, Story Title, References, Other verses, Metanarrative and Story App.
  - **Metanarrative** (was "Periods") places the story in one of the 12 parts of the Bible's big story, numbered 0001 to 0012. The code starts with that number, for example `0010.00.01.002` is in Metanarrative 0010.
  - Changing the number keeps the passage's media, copyright and launch state.
- **Story form (one screen for each Bible story),** in this order:
  1. **Book ID**, for example `42.001.001-004`. As soon as it is typed, the matching story icon from the Media gallery appears in the circle next to it. If no icon matches, the circle shows a **red border with a grey fill** and says which file to add.
     - **Story icon — Dropbox link:** the icon can also be pasted as a Dropbox link, the same way as the set icon. A file in the Media gallery named by the Book ID fills this in by itself.
  2. **Metanarrative #** (0001–0012).
  3. **Story title.**
  4. **References.**
  5. **Exegesis:** Lexicon, Hermeneutics and Dictionary, each with a File (Dropbox) and a Video (Vimeo) link.
  6. **Keyword (for search):** words separated by commas; viewers can find the story by any of them.
  7. **Storyboard (Scenes):** one video link per scene, with "+ Add scene".
  8. **Sign Roots video:** one or more Vimeo links, with "+ Add video".
- **Topical sets:**
  - Create a set with a name and a pentagon set icon: a Dropbox link, or picked from the Media gallery (Topical images). The upload size rule shows under the field. If no icon is set, the pentagon shows a red border with a grey fill.
  - Add lessons by searching passages, then reorder or remove them.
  - Each lesson shows the story icon, number, title and reference.
- **Team & Access (Masters only, at any time):**
  - Only Masters can see this page or change anything on it. Admins and everyone else cannot invite, remove, open or close anyone, or change roles. The server enforces this, not only the menu.
  - **Deaf Pathway team tab:** name, email, role (Master or Admin), Open/Closed switch, change role, remove.
  - **Translators tab:** email, organization, Open/Closed, last sign-in.
  - **Search and filters** on both tabs: search by name, email, organization or sign code; filter by role, access (Open, Closed, Invited), country and (translators) language.
  - Consultants and video editors appear here too (see Q4 for whether they get their own tab).
  - **Invite:** choose Translator, Consultant, Video editor, Admin or Master, then enter the email and organization. The invite email goes out.
- **Book names (one list for each language)** — now in `/admin` (Admins and Masters):
  - Each of the 8 languages (English, 中文, Français, Español, ไทย, Kiswahili, Русский, العربية) has its own list of all 66 book names. A tab shows each language with a count, for example "Kiswahili 64/66"; a language that isn't complete has a red outline.
  - The table shows #, English name, the name in that language, and Done or Missing. An empty name has a red border with a grey fill. "Missing" filters to the gaps.
  - English is filled in from the start and can't be blank. A missing name shows the English name in the app and waits in the Holding area.
  - **+ Add language:** an Admin or Master adds a new language any time a new one is started: name in English, name in its own language (shown on the language button), language code, writing direction (left to right or right to left), and whether the 66 names are typed or uploaded as a CSV. The new language then appears everywhere a title can be translated.
  - Translators fill in their own language; Admins and Masters can edit any. A CSV can be downloaded, filled in and uploaded.
  - The book names are used on book tiles, titles and search, and are the same names shown in the Book picture panel (4.5).
- **Trash:** deleted passages and sets, restorable for 90 days.

### 4.5 Admin pages (`/admin`)

- **Passages:**
  - Each row shows the story icon, number, title and reference, a tick or dash for each resource (icon, Lexicon, Hermeneutics, Dictionary, Storyboard, Sign Roots) and a **Launch** switch.
- **Passage resources:**
  - Add, replace or remove a link for each kind of resource.
  - The Story icon, Storyboard and the File of each Exegesis part come from Dropbox. Sign Roots and the Video of each Exegesis part come from Vimeo (Sign Roots can hold several videos, in order).
  - The Exegesis card holds three parts (Lexicon, Hermeneutics, Dictionary), each with a File link, a Video link and its own copyright box for the file.
  - Dropbox share links are converted for display (the existing `toDirectPdfUrl` logic) and to `?dl=1` for downloads.
  - Each link is checked when saved. A broken link shows a warning ("can't be opened (404)"), and a link from the wrong source is rejected.
  - Each resource has a copyright checkbox, "Copyright cleared, allow download" (default off), and an optional owner line.
- **Media gallery:**
  - Tabs: Story icons, Book images, Set icons (topical sets and story sets) and Card images.
  - **Every picture can be opened to edit it.** Each picture has a pencil badge; clicking a story icon, topical set, story set or book picture opens the **Edit details** panel on the right. The same panel opens from the Book page and Passages list.
    - Picture, its file name and size, and "Replace picture".
    - Number: Book ID for a story icon, set number for a set (for example T-03, S-01), book number for a book picture. Changing the number renames the file and moves the picture to the matching story, set or book.
    - Title in each language: a row of the 8 languages, with a tick on those that have a title. Each country types its own title; until then the English title is shown. Arabic is typed right to left.
    - Verses: the story's references; for a topical set the list of verses, with "+ Add verse"; for a story set the stories in it, with "+ Add story". A book picture shows Testament and number of chapters instead.
    - Save and Cancel.
  - It shows the "Before you add an icon or card picture" box (4.6).
  - Story icon links attach to a passage by the number in the file name (for example `42.001.001-004.png`).
  - Unmatched links, and pictures with the wrong size or shape, go to the holding area.
- **Holding area: one place for everything that needs filling out or fixing.** Grouped by problem, each with a count and a button that goes straight to the fix. An item goes away when it is done.
  - **Icon has no story yet:** the icon is uploaded but its Book ID has no title or reference → "Fill out story".
  - **Story has no icon:** grey circle with a red border → "Add icon".
  - **Book has no picture:** how many of the 66 → "Open Book images".
  - **Book name missing:** which languages and how many names → "Open Book names".
  - **Not square:** an icon that isn't square can't be saved at 1000 × 1000; nothing is cropped → "Replace" with a square file.
  - **File can't be matched:** links with no passage, with the reason → "Match to passage" or "Delete".
- **Training codes:**
  - Create a code: label, organization, and one or more topical sets.
  - The code is shown once, to copy. It can be turned off or deleted.
  - Translators no longer use codes.
- **Work tracker:** see 4.7.
- **Trash:** removed links and codes, restorable for 90 days.

### 4.6a Icon kinds and rules (always one click away)

Every icon is uploaded to the Media gallery. When adding one, the person picks what it is for. There are seven kinds, each with its own shape:

| Kind | Shape | Notes |
|---|---|---|
| 66 Books | square | short description pop-out |
| 12 Metanarrative (0001–0012) | square | short description pop-out |
| Primary characters | portrait (3 : 4) | |
| Story sets | octagon | a group of Bible stories |
| Bible stories | circle | one for each story (Book ID) |
| Topicals | pentagon | a group of verses on a theme |
| Doctrines | diamond | a teaching, with its verses |

- **Every icon is one 1000 × 1000 px file (PNG, JPG or SVG) with the shape already drawn in it.** The app adds nothing: no gold ring, outline, frame, mask or crop. It shows the uploaded file exactly as it is, and only checks that it is 1000 × 1000 px. Outside the shape stays transparent. The picture stays inside the dashed safe box shown in the rules.
- A file that is too small or not 1000 × 1000 waits in the Holding area.
- **Icon rules button:** a round "?" button ("Icon rules") next to the Media gallery tabs, and next to "Replace picture" in every Edit details panel, opens a pop-out with all seven kinds, their shapes in the 1000 × 1000 square, and the Home card picture rules.
- **Home cards** (Old Testament, New Testament, Topical and future cards) are uploaded in the Media gallery too, in the "Home cards" tab (wide 5 : 3 picture).
- **Short description (Books and Metanarrative):** one sentence (up to 120 letters) in each language, typed in the Edit details panel. Viewers see it in a pop-out when the mouse is over the icon.
- Media gallery tabs: 66 Books, Metanarrative, Characters, Story sets, Bible stories, Topicals, Doctrines, Maps, Home cards. Maps are SVG only, with no size limit (see 4.3a).
- **Pagination:** any list longer than one page (24 items) shows a page bar above and below it: "1–24 of 312", previous, page numbers, next. A list that fits on one page shows no bar. Used in the Media gallery, Book images, Passages, Book page, Book names, Trash and any other long list.
- **Search:** the Media gallery has a search box above the tabs (number, title, file name or keyword, for example 42.001, Luke, Creation). The Admin Passages list has one too, which finds stories, icons and videos by number, title, reference or keyword.

### 4.5c Joining: invite → password → code → about you → start (Figma page "Sign in", 4 to 5d)

1. **Invite:** a Master sends an invite by email (Team & Access).
2. **Make your password** from the invite link.
3. **Enter your code:** a 6-number code is emailed and works for 10 minutes; "Send a new code" if it doesn't arrive.
4. **Tell us about you — must be finished before any work.** Nothing else opens until every * field is done:
   - Profile photo * (square, at least 400 × 400 px).
   - **Sign name video *:** recorded with the camera on the phone or computer (up to 15 seconds, face and hands in view). Upload is only a fallback: "No camera? Upload a video instead". After recording, the person **trims the start and end** with two handles, plays it back, then "Use this video" or "Record again".
   - First name *, last name *, country *, phone with country code *, sign language *, written language for titles *, organization *, address (optional). Email comes from the invite and can't be changed here.
5. **You're all set:** the sign code is given (John Ochieng → JO001) and the first work period in Time with Deaf Pathway starts that day. "Start work".

- The profile from step 4 fills the person's People names record; the person and their Team & Access account are one record.
- **Maps — later, Phase 2 or 3 (to be decided; not before Phase 1 is built and running).** 44 Bible maps, numbered 01–44, listed in `2026-12-07-bible-maps-44.csv` (from The Near East to Israel). Each map is one SVG file (no size limit) in the Media gallery Maps tab, with a title in each language, keywords, Bible time (Metanarrative) and optional books and verses, so it appears with matching stories and in "About this book". Some maps have layers the viewer can switch on and off — map 04 The Land of Canaan has 1. Regions and 2. Roadways — so a map's SVG keeps each layer as a named group.
- **Phase 3:** track how much time each person uses the product (time signed in and working), together with the work timer in 4.8.

### 4.5a People names and sign codes (`/admin`)

- A list of people with an automatic **sign code**: first letter of the first name + first letter of the last name + 3 numbers. Dwight Rogers → DR001, Debbie Roberts → DR002, Daniel Reyes → DR003.
- The number is the next free one for those letters. Codes never repeat, can't be typed or changed, and are never reused after a person is removed. A person with one name uses its first two letters (Moses → MO001).
- Each person has: first name *, last name *, country *, email *, phone with country code *, address (optional). * = required.
- **Only Masters see or change email, phone and address**, so only a Master adds a new person. Admins see name, sign code and country.
- Search by name, sign code or country; pagination when the list is long.
- **Time with Deaf Pathway:** each person has work periods. "Joined" starts the first period; "Stopped work…" closes the current one with an end date; "+ Back again" starts a new one. The total counts only the periods, not the gaps (for example 3 Jan 2016 – 30 Jun 2019 plus 1 Feb 2021 – today = 9 years 4 months). The list shows the total and Active or Stopped. Masters set the dates. The sign code stays the same for life.
- Clicking a person opens a details panel: sign code, name, country, contact (Masters only) and Time with Deaf Pathway.

### 4.5b Translate (translators, `/translator`)

- A **Translate** tab lists every story, story set, topical, doctrine, character, book and metanarrative, with search, kind tabs, "All / To do / Done" filters and pagination.
- Each row shows the item, **box 1: English** (read only, one English text) and **box 2: your language** (empty ones have a red border and grey fill). Clicking a row opens it.
- The translate screen shows English on the left (title, verses, keywords — read only; only Masters change English) and the chosen language on the right (title, verses with the book name taken from that language's Book names list, keywords). "Save" and "Save and next story".
- The language picker offers every language that has been added, except English.

### 4.6 Picture sizes (shown to anyone adding a picture)

| Picture | Shape on screen | Upload |
|---|---|---|
| Bible story icon | circle | square PNG or SVG, at least 512 × 512 px, transparent background |
| Topical icon (and story set icon) | pentagon | square PNG or SVG, same sizes as the story icon |
| Book picture (one per book, 66 books) | square picture on top of the tile, white strip with the book name below | square JPG, PNG or SVG, at least 512 × 512 px. No icon is used. Uploaded in the Admin Media gallery, Book images tab; a file named by book number (42.jpg = Luke) matches automatically. Until a picture is added, the box shows a plain placeholder. |
| Home card picture (Old Testament, New Testament, Topical, future cards) | wide card | 5:3 PNG or JPG, at least 1000 × 600 px, best 1500 × 900 |

**Every icon and book picture is always saved at 1000 × 1000 px**, whatever size is uploaded. The whole icon (circle or pentagon) fits inside that 1000 × 1000 square, and the picture stays inside the dashed safe box drawn inside the shape. An SVG is kept as SVG as well, and a 1000 × 1000 PNG is made from it for the app.

A picture smaller than 512 × 512 px (would look blurry) gets a warning and waits in the holding area. A square file of any size from 512 px up is saved at 1000 × 1000. A picture that isn't square is not cropped; it waits in the holding area under "Not square" until a square file replaces it.

### 4.7 Translation work and review (Figma page "Work & Review")

Each piece of work is one translator's video for one passage. Its steps are:

**Phase 1 (urgent).** This was Phase 2/3; it is now part of Phase 1.

1. **Not sent:** the translator watches all the resources for the story (Exegesis, Storyboard, Sign Roots), films the sign video ("Choose video" or "Record now"), marks it **Draft** or **Final**, ticks "I watched all the resources" and presses **Send**.
   - **Has a consultant:** it goes to the consultant.
   - **No consultant linked:** it goes **straight to the video editor** (step 5).
2. **With consultant:** the consultant watches it and fills in the **Done check**. Approving needs all three:
   - at least **75%** of the signing passes,
   - the signing is **clear**,
   - **no conflict with theology**.

   Then they choose **Approve** or **Needs changes**. Only a Final can be approved; a Draft gets feedback only (my call).
   - "Needs changes" **requires a feedback video** that the consultant uploads or records. A typed note can be added as well.
3. **Changes needed:** the work goes back to the translator, who watches the feedback video and uploads a new version. Every earlier version and every feedback video is kept.
   - **At most 3 feedback rounds per story.** Screens show "Feedback 1 of 3" with three dots.
   - After the third "Needs changes", the work goes to **Master decides**: a Master approves it, gives it to another consultant, or closes it. (This escalation is my call; see section 10.)
4. **Approved:** the work moves automatically to **With video editor**.
5. **With video editor:** the editor downloads the original, uploads the finished video and presses **Mark done**.
6. **Done:** the translator and admins are told. An admin adds the finished video as Sign Roots (or another kind) and launches the story.

Details:

- **Emails:** each change of step sends an email to the next person: "New video to review", "Changes needed", "Approved — ready to edit" and "Done!".
- **Pages:**
  - Translator: **My work** shows each passage with its icon, number, title, reference and current step.
  - Consultant: **To review**.
  - Video editor: **To edit**.
  - Masters and admins: **Work tracker**, with a filter by step and a history for each piece of work. The history shows every step with the person's email and the time.
- **Who reviews:** each translator is linked to a consultant and an editor, assigned in Team & Access (see Q5).

### 4.8 Work timer (Phase 3, Figma page "Work & Review", T1–T3)

Phase 3 tracks people's work. Each person times their own work on a Bible story:

- **Start:** press **Start working** in the bottom-right corner. Pick the Bible story from a searchable list that shows the time so far on each story. Then press **Start timer**.
- **Running:** a clock timer floats in the **bottom-right corner on every page**, showing a red dot, hours:minutes:seconds and the story title, with **Pause** and **Stop**. The top-right corner stays free for Settings and Sign out.
- **Totals:** each start-to-stop is saved with the date and the story. Time on the same story on other days is added up. Opening the timer shows each day and the **Total** for that story.
- **Rules:**
  - Only one timer runs at a time; starting another story stops the first.
  - After 15 minutes without mouse or keyboard use, the timer pauses and asks "Still working?". Idle time isn't counted.
  - If the page closes while the timer runs, the time up to that moment is saved.
  - On a phone the timer is a slim bar at the bottom of the screen.
- **Who sees the totals:** Masters see totals per person and per story in the Work tracker and in People names → person details.

### 4.9 Hermeneutics parts (Phase 2)

The Hermeneutics content of each story is no longer one PDF. It has eight fixed parts, always in this order, each with its own icon:

1. **Timeline:** when it happens.
2. **Geographic:** where it happens (and later, the matching map).
3. **Cultural:** customs and life at that time.
4. **Fauna & flora:** animals and plants in the story.
5. **Architecture:** buildings and places built by people.
6. **Storyline:** what happens, in order.
7. **Numbers:** numbers in the story and what they mean.
8. **Figurative:** figures of speech in the story (see below).

- Each part holds one or more **items**. Each item has an image, a video or both, a short title, the verses, and a few words of text. Items are uploaded one by one and can be put in order.
- A part with no items is dimmed and can't be opened, as with other resources (4.3).
- **Sign video (optional):** any item can also have a video of a person signing it, recorded or uploaded. When a viewer opens an item that has one, the screen has **two sides**: the image or video on the **left**, the person signing on the **right**. Without a sign video, the image or video fills the whole width. On a phone the two sides stack (image or video on top, sign video below).
- Figma: Admin page, "Phase 2 · Hermeneutics" (H1 parts list with Figurative open, H2 "+ Add figurative" with figure types and sign video); Viewer page, H3 item opened side by side.
- **Figurative is different:** Masters keep one list of figure types, each with its own icon (for example Metaphor, Simile, Hyperbole, Personification, Idiom, Symbol, Rhetorical question). For each figure in a story, the editor presses **+ Add figurative**, picks the type (its icon shows), then adds the words from the verse, the verse reference, what it means, and an image or video. A story can have many figurative items, of the same or different types.
- Figure-type icons are added in the Media gallery like other icons, 1000 × 1000. The figure types list needs confirming (Q11).

## 5. Rules that protect content

1. **Each passage keeps a permanent internal ID, separate from its number.** Renumbering changes only the number. Its resources, topical lessons and translation work stay attached.
2. **Numbers are unique** and must match `NN.CCC.VVV-VVV`, and the book part must match the book the passage is in.
3. **Deleting a passage moves it to trash.**
   - Its resources go to the holding area, marked with the old number.
   - Topical lessons that point to it show a warning and are hidden from viewers.
   - Restoring it within 90 days brings its resources back.
4. **Nothing is hard-deleted until it has been 90 days in trash.** Translation videos and every version of them are never deleted automatically.
5. **New passages start not launched.** Only admins and masters launch.
6. **Topical lessons point to passages and are never copies.**
7. **Every change is logged:** who (email), what, when, the old value and the new value.
8. **There is always at least one open Master.**
9. **Only Masters control the team and access:** inviting, removing, opening or closing access, and changing roles.

## 6. Getting data in

### 6.1 CSV upload (masters)

- **File type:**
  - Only a real CSV is accepted. In Numbers, use File → Export To → CSV.
  - A template can be downloaded from the page.
  - Numbers files renamed to `.csv` are rejected, with a message explaining how to export.
- **Columns:** `Book ID`, `Story Title`, `References`, `Other verses`, `Metanarrative`, `Story App`. Older files with `Periods` and `Bible APP` columns are read as `Metanarrative` and `Story App`.
- **Preview before saving:** one book at a time. The preview marks each row as **new**, **changed** (showing old → new), **same**, **problem**, or **not in file**.
  - Rows that are not in the file are kept unless the master ticks "Move them to Trash".
- **Saving:** nothing is saved until the master presses Save changes. Problem rows are skipped and listed.

### 6.2 One-time import of today's content

1. Masters upload the Luke and Esther CSVs.
2. A script imports `Translation_camp.json`.
   - Each row's number comes from its `story_icon` file name. The row's media attach to the passage with that number.
   - Rows that can't be placed go to the holding area.
3. The topical sets Jesus, Church and Mission are created, keeping their lessons.
4. The story icons go into a shared Dropbox folder and are linked by file name.
5. Old access keys: see Q1.
6. Anything that is live today starts **launched**.

## 7. Approaches considered

**A. Hosted database, with the management pages inside this app (chosen).**
- Supabase: Postgres, email sign-in, row-level security and sending email.
- New screens in the existing Expo app. Viewer pages read live data.
- Codes and passwords leave the public bundle.
- Starts on the free tier.

**B. A ready-made content system (for example Sanity) plus custom pieces.**
- Rejected: the holding area, renumbering rules, trash and roles would be awkward, and there would be two systems to run.

**C. Keep the JSON and edit it through a form.**
- Rejected: every change needs a rebuild, keys stay public, and there is nowhere for the holding area and trash.

## 8. How it is built (decided parts)

- **Supabase**, starting on the free tier and upgrading (about $25/month) only if needed. The database is protected by row-level security on the server.
- **Media are links.** The Admin Media gallery holds every picture: story icons, all 66 book pictures, topical (set) icons and Home card pictures. Its Book images tab lists all 66 books and shows which still need a picture.
  - Dropbox holds icons, images, Storyboard and the Exegesis part files. Vimeo holds Sign Roots and the Exegesis part videos.
  - Translation videos need storage: see Q6.
- **Accounts:**
  - Supabase email + password accounts, created by invite only.
  - The @deafpathway.com rule for Master and Admin is enforced on the server.
  - Closed accounts are blocked on the server.
  - Training codes are stored only as hashes.
- **Languages:** the interface words live in one translation file per language. The font is Inter (it covers Russian too), with Noto Sans SC (Chinese), Noto Sans Thai and Noto Sans Arabic as fallbacks (see 8a). The layout must support right-to-left for Arabic.
- **App routes:** the same Expo Router app, with new routes `/master/*`, `/admin/*`, `/translator/*`, `/review/*` and `/edit/*`, plus a rebuilt `/training`. Data is fetched at runtime.
- **Testing address:** a separate git branch deployed as a Vercel **preview** (private test address). deafsignroots.com stays untouched until the team approves.
- **Tests:** the existing Playwright + axe suite is extended. WCAG 2.2 AA must pass in every language and in both Words and Icons-only modes.

### 8a. Visual style: Swiss minimal, high contrast, light and dark

- **Swiss minimal:** a 12-column grid, text lined up on the left, large titles against small labels, plenty of white space, near-square corners, no shadows and no glass or blur effects. Few colours: ink, white and Globe Blue. **Inter is the only typeface for all text**, matching the app code. Inter has no Chinese, Thai or Arabic letters, so those scripts use the matching Noto Sans font as a fallback: Noto Sans SC (Chinese), Noto Sans Thai and Noto Sans Arabic, in the same weight. In code: `font-family: Inter, "Noto Sans SC", "Noto Sans Thai", "Noto Sans Arabic", sans-serif`. The logo is not changed. (Sample: Figma page "Style sample · Swiss", S1 Light and S2 Dark.)
- **Not glassmorphism:** see-through, blurred panels make text contrast change with whatever is behind them, which is hard for people with low vision.
- **Contrast:** all text meets WCAG AAA (7:1) or at least AA (4.5:1). Control borders (inputs, checkboxes) are at least 3:1, using `border-strong`. Light-mode contrast: ink 15.4, muted 6.2, icons 5.7, control borders 3.8. Dark-mode contrast: ink 16.9, muted 9.0, icons 8.5, control borders 6.4.
- **Light and dark mode:** the colour variables have Light and Dark modes. The app follows the phone or computer setting, and Settings can override it. In dark mode the icons use a lighter Globe Blue (#8db4c8), because #4a6b7c is too dark on a dark background (my call, please check).

## 9. Phases

**Phase 1 (the team can start using it)**
- **Supabase:** the database schema, security rules, invites, password sign-in, the @deafpathway.com rule and Open/Closed access.
- **`/master`:** books, CSV upload, passage editing, topical sets, Team & Access and trash.
- **`/admin`:** resources, Launch, copyright, media gallery with the size checks, holding area, training codes and trash.
- **Viewer:**
  - `/translator` and `/training`, in English with Words + icons and Icons only.
  - Exegesis with its three parts in the right column (Lexicon, Hermeneutics, Dictionary), each with File and Video.
- **Import and upkeep:** the one-time import, activity recording and the 90-day purge.
- **Translation work and review (4.7), moved here as urgent:** film, Draft/Final, send; consultant Done check (75% · clear · no theology conflict); no consultant → straight to the video editor; at most 3 feedback rounds; video editor; work tracker; emails. Needs the video storage decision in Q6.
- **Added since the first draft (my call to put them in Phase 1 — please check):**
  - Joining flow: invite → password → email code → "Tell us about you" (photo, recorded and trimmed sign name video, required fields) → sign code (4.5c).
  - People names with automatic sign codes, Masters-only contact details and Time with Deaf Pathway (4.5a).
  - Book names for each language, with "+ Add language" (4.4).
  - Translate tab: English in box 1, your language in box 2 (4.5b).
  - Ready-made Book info for all 66 books and the "About" pop-out (4.3a).
  - Seven icon kinds with their shapes, the "Icon rules" button, 1000 × 1000 check, Edit details panel, short-description pop-outs (4.6a).
  - Holding area for everything to fill out or fix; search and pagination on long lists; missing resources dimmed (4.3, 4.5).

**Phase 2**
- **Maps (Phase 2 or 3, to be decided):** the 44 Bible maps (SVG, with on/off layers), matched to stories by keywords and Bible time. A later focus, not before Phase 1 is built and running.
- **Hermeneutics as images and videos (4.9):** eight parts (Timeline, Geographic, Cultural, Fauna & flora, Architecture, Storyline, Numbers, Figurative), each made of items with an image, a video or both, plus an optional sign video shown side by side. Figurative items each pick a figure type with its icon. The Phase 1 PDF stays until then.
- **Languages:** Chinese, French, Spanish, Thai, Swahili, Arabic (right to left) and Russian, after native speakers check the translations.
- **Other:**
  - drag-to-reorder
  - bulk Dropbox icon linking
  - an activity log screen
  - a nightly backup
  - switching deafsignroots.com over and removing `Translation_camp.json`

**Phase 3 (community check and tracking people's work)**
- **Community check (notes only, not designed):** after the consultant and video editor, the Deaf community checks the finished sign video. Who checks, how they are invited, what they answer and what happens when they find a problem are to be worked out later.
- **Work timer** (4.8): start working, pick the story, floating clock timer, totals per story across days.
- **Usage tracking:** how much time each person spends signed in and using the product.

**Later (no phase yet)**
- **SLT video for each story.**
- **Feeding The Bible app:** stories may one day be sent from here to The Bible app with their icon, video, story title, references and keywords. Keeping these five as separate fields now makes that possible.
- **Lexicon downloads (if IMB agrees):** separate downloads instead of one PDF: the colour Lexicon; the information details with verses, without colours; and possibly **Figurative** and **Theology** as their own downloads too (see Q10).

## 10. Calls made without explicit confirmation (please check)

- Team members sign in with email + password only. The authenticator code from the earlier draft was dropped to keep it simple, and can be added later for masters.
- The password rule is 10 characters or more. Invite links work for 7 days.
- Translation work (4.7) is in Phase 1 (urgent). The work timer (4.8), usage tracking and community check are Phase 3.
- Only a Final video can be approved; a Draft gets feedback only.
- The work timer pauses after 15 minutes idle, and on phones it is a bar at the bottom of the screen.
- After 3 feedback rounds, the work goes to a Master to approve, reassign or close.
- Story titles are not translated automatically.
- The Chinese is Simplified, and the translations in Figma are drafts.
- Picture sizes are as in 4.6.
- One training code can open several topical sets.
- Dim books and passages still show, but can't be opened.
- `Metanarrative` and `Story App` are shown only in `/master` for now.
- Imported live content starts launched.
- The copyright checkbox is set per resource.

## 11. Open questions

- **Q1. Old access keys like `Luke-26`.** Translators now sign in by email. Should old keys be switched off at switch-over? Or should each holder get an invite first?
- **Q2. Answered:** `Periods` is now **Metanarrative** (0001–0012) and `Bible APP` is now **Story App**. Still open: should Metanarrative sort or group stories for viewers, and what does Story App hold?
- **Q3. Answered:** titles, verses and keywords are translated per language by translators in the Translate tab (4.5b); English stays as the one base text.
- **Q4. Consultants and video editors.** Can they also see all stories, like translators? Do they get their own tab in Team & Access?
- **Q5. Who reviews whom.** Is each translator assigned to one consultant and one editor, or does any consultant pick from a shared list?
- **Q6. Where uploaded translation videos are stored.** Options:
  - (a) Vimeo, as private videos, uploaded straight from the browser: fits what you already use, but check the Vimeo plan's storage.
  - (b) A Dropbox "file request" folder per translator: free, but harder to track automatically.
  - (c) Supabase Storage: simplest to build, but the free tier is only 1 GB, so it would need the paid plan.
  - My pick is (a).
- **Q7. Moving today's files into the three Exegesis parts.** Today each story has one Lexicon PDF and one Exegesis PDF, and no Hermeneutics or Dictionary files. My guess: the old Lexicon PDF becomes the Lexicon File, and the old Exegesis PDF becomes the Hermeneutics File. Is that right?
- **Q8. Story set vs topical set.** I drew a "story set" (a group of stories, for example "Jesus' Birth") as a separate kind from a topical set (a group of verses on a theme, for example "Prayer"). Are they two different things, or the same thing?
- **Q9. Turning PNG into SVG.** SVG uploads are accepted. Turning a PNG into SVG automatically works well only for one-colour, flat icons; for coloured story icons it loses detail. My pick: accept SVG, keep PNG as PNG, and offer "Make SVG" only for one-colour icons. OK?

- **Q10. Separate Lexicon downloads.** Are Figurative and Theology sections of the IMB Lexicon that should each be their own download, next to the colour Lexicon and the no-colour details with verses? Or are they separate resources?

- **Q11. Figure types.** Which figure types go in the Figurative list (my draft: Metaphor, Simile, Hyperbole, Personification, Idiom, Symbol, Rhetorical question)? Does each one have an icon already, or should we design them?

## 12. Left to the builder

- Exact table and column names
- Email templates
- CSV parsing library
- How the purge job is scheduled
- The upload library for video
- Screen details within the Figma designs
