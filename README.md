# Raghavendra’s GovPrep A–Z

**Website:** https://raghavahh.github.io/govprep-az/

Created by **Pithani Raghavendra**. Use the website directly in your browser; no download or terminal setup is needed for the hosted version.

## Topic-first learning and PWA

Open **Study topics**, choose a subject, level or exam route, and open a topic. Its videos, notes, learning stages, practice links and exam guidance stay together. Click **Watch the lesson here** to load YouTube inside the page. You can choose another related lesson or go fullscreen without leaving the topic. If a creator restricts embedding, use the YouTube fallback link.

The three learning-depth tabs are **Beginner → Medium → Hard**. They guide understanding, independent solving and exam-style practice. The suggested level is an editorial learning aid, not an official exam difficulty label. A topic section taken from a published video timestamp is clearly distinguished from general chapter background.

Watch status, topic completion and mastery are separate. **Mark lesson watched** records your own watch checklist. **Mark topic finished** moves it out of the unfinished queue. Mastery still requires its evidence checklist. Existing notes, bookmarks and progress are migrated without changing the browser storage key. Backups now include topic completion, watched lessons and your selected exam goal.

The hosted website is an installable PWA with standard 192/512px icons, a maskable icon and an Apple touch icon. Use **Install app**, your browser’s install menu, or iPhone Share → Add to Home Screen. Support and browser prompts vary. After the app reports **Offline study ready**, the cached curriculum, guides, practice and interface can open offline. Local notes and progress remain available. **YouTube videos and external sources still require internet; video media is never cached.**

New service-worker versions wait until you choose **Update app**. Caches are restricted to this application’s URL scope so other sites under the GitHub username are not intercepted or cleared. The standalone HTML works without a server, but PWA installation and service-worker caching require the hosted HTTPS version (or localhost for development).

GitHub Pages uses `main` → `/(root)`. The root `index.html` loads the application from `web/` using relative URLs, so it works under `/govprep-az/`. The `.nojekyll` file ensures that GitHub serves the app directly rather than turning this README into the homepage. Run the build before pushing source changes.

All project Markdown documents are tracked, including this README, `VERIFICATION.md`, `LEARNING_DESIGN.md` and `gov-jobs-az-lifetime-v2.md`.

Open **GOV_JOBS_AZ.html** in a modern browser to use the self-contained version. It includes the complete curriculum, chapter resources, learning guides, practice questions and all interface code. Video viewing needs an internet connection. The application itself has no external package or font dependency.

For the modular website, use Node.js 18 or later:

```powershell
node scripts/build.mjs
node server.mjs
```

Open http://127.0.0.1:4173. Build output is in `dist/`, ready for a static host. You can also serve `dist/` with `node server.mjs --dist`. Opening `web/index.html` directly is unsuitable because it uses a JavaScript module import; use the standalone HTML or an HTTP server.

## What is included

- All 1,618 original curriculum entries, their IDs and 37 exam-family routes.
- 37 subjects and 126 chapters; 76 entries remain explicit syllabus outlines.
- 119 distinct selected YouTube videos in 131 chapter placements, across 119 chapters.
- 20 introductory topic timestamp placements based on published video descriptions. These do not imply a full playback review.
- 33 original chapter starter guides and 69 original foundation questions, with explanations and beginner/medium/hard labels as appropriate.
- Search and subject/status/track filters; bookmarks and topic notes.
- Separate learning-stage and self-assessed mastery checklists.
- Spaced revision, original-question practice, mistake notebook and study-time logging.
- Validated progress export/import with an explicit replacement review.
- Responsive layout, keyboard-accessible controls and on-demand video players.

## How to study

Start at Overview → Start from the basics. Work on one topic, use a suitable resource, write a note and solve questions yourself. A chapter starter guide is an introduction to the chapter, not a complete written lesson for each of its topics. Complete the mastery evidence only after doing the work. Revision is first scheduled for the following day. Add exam-specific topics using Exam pathways and the current official recruitment syllabus.

## Honest coverage limits

The website is a functional study organizer and initial curated resource collection. It is not yet a fully reviewed lifetime course. Videos were selected using published titles and available descriptions; full playback, teaching quality and coverage of every individual subtopic have not been reviewed. Most languages remain explicitly unchecked. Some videos cover only a small part of their chapter. Topic discovery searches are labelled separately from selected resources.

The optional/professional outlines are not complete specialist syllabi. Exam routes are provisional, and this release does not determine personal eligibility, invent 2027–28 recruitment dates or promise a salary. Current affairs, laws and notices need regular updates. Historical and secondary references are labelled in Content & sources.

Progress is stored in the browser, separately for each origin or local-file context. Export a backup before changing browsers, moving between the standalone and hosted versions, or clearing browser storage. Imports replace current progress after validation and confirmation. No account or cloud synchronization is implemented.

## Checks

```powershell
node --test tests/*.test.mjs
```

The checks cover curriculum preservation, source-document consistency, resource references, timestamp targets, state transitions, backup validation, search, date handling, question keys, generated markup and all nine screen render functions. Render smoke tests use a DOM adapter; they are not real-browser or visual layout tests.

Local preview checks were originally blocked by environment restrictions. GitHub Pages is now the publishing target. See `VERIFICATION.md` for the latest deployment and live-browser verification results. The earlier unpublished hosting registration is not required for GitHub Pages.

## Editing

- `gov-jobs-az-lifetime-v2.json` and its Markdown counterpart are the preserved originals.
- `selections-expanded.json` is the current selected-resource list. Record scope and review evidence honestly when adding resources.
- `research-candidates.json` retains the initial search candidates, including rejected or unsuitable matches. It is not the live selection list.
- `lessons.json` contains authored chapter guides and questions.
- `web/` contains the application source. `scripts/build.mjs` generates `web/data.js`, `dist/` and the standalone HTML.
- `scripts/enrich-resources.mjs` reproduces the published-description timestamp placements.

Run the build and checks after changing content. The saved hosting project identity is retained for a future retry; reuse it rather than registering a duplicate.
