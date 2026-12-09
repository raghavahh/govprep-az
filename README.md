# A–Z Gov Jobs — study space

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
node --test tests/core.test.mjs tests/render.test.mjs
```

The checks cover curriculum preservation, source-document consistency, resource references, timestamp targets, state transitions, backup validation, search, date handling, question keys, generated markup and all nine screen render functions. Render smoke tests use a DOM adapter; they are not real-browser or visual layout tests.

Real-browser QA could not be completed because the available embedded browser could not reach the local preview, and local-file previews were blocked by its URL policy. Publication was attempted through the supported hosting workflow but stopped when the execution environment could not resolve the hosting Git server. No public or private live website was deployed.

## Editing

- `gov-jobs-az-lifetime-v2.json` and its Markdown counterpart are the preserved originals.
- `selections-expanded.json` is the current selected-resource list. Record scope and review evidence honestly when adding resources.
- `research-candidates.json` retains the initial search candidates, including rejected or unsuitable matches. It is not the live selection list.
- `lessons.json` contains authored chapter guides and questions.
- `web/` contains the application source. `scripts/build.mjs` generates `web/data.js`, `dist/` and the standalone HTML.
- `scripts/enrich-resources.mjs` reproduces the published-description timestamp placements.

Run the build and checks after changing content. The saved hosting project identity is retained for a future retry; reuse it rather than registering a duplicate.
