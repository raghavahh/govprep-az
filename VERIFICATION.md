# Verification record — 9 December 2026

## Topic-first and PWA update

The current suite has **36 passing automated checks**. It covers the topic workspace, watch/finish/mastery separation, finished and unfinished filtering, old backup migration, timestamped embeds, exam-route filtering, PWA manifest icons, atomic shell caching, offline reads, cache scope isolation and explicit service-worker update activation.

The service-worker tests execute the real generated worker against controlled cache and network adapters. They verify offline behaviour in that adapter, not an installed phone app. Browser installation prompts, OS home-screen launch and creator-restricted YouTube playback depend on the actual browser/device and are not guaranteed by those tests. See the live-browser notes added for this release after deployment.

## GitHub Pages correction

GitHub Pages had been enabled for `main` at the repository root, but no root `index.html` existed. This caused the README to appear instead of the application. The build now generates that entry point with relative `web/` assets, plus `.nojekyll`. The site displays Pithani Raghavendra’s name. All three project Markdown documents remain included in the source repository.

Target: https://raghavahh.github.io/govprep-az/

The Pages deployment for commit `d092926f18ecaae1e53b863f3a6ada3fe5ddcf28` completed successfully. Live browser checks verified Raghavendra branding, the rendered dashboard, curriculum search (including a single matching percentages topic), the topic guide and timestamped YouTube links, and navigation into the matching practice chapter. The live layout was visually inspected. A follow-up style correction keeps all sidebar navigation reachable on short browser windows.

The automated suite now has **19 passing checks**, including the root Pages entry point, relative asset paths and owner branding. These live checks supersede the initial browser-access limitation noted below. Full video playback and full-course content review remain outside the verified coverage.

## Delivered content

| Item | Count / result |
|---|---:|
| Preserved curriculum entries | 1,618 |
| Subjects | 37 |
| Chapters | 126 |
| Provisional exam-family routes | 37 |
| Explicit syllabus-outline entries | 76 |
| Distinct selected YouTube links | 119 |
| Selected chapter placements | 131 |
| Chapters with at least one selected resource | 119 |
| Topic timestamp placements | 20 |
| Authored chapter starter guides | 33 |
| Original foundation practice questions | 69 |

Original files were read and parsed in full. A check compares every entry ID in the Markdown document with the JSON curriculum. Both originals are preserved.

## Passed checks

All **18 automated checks passed** using Node's test runner. They verify:

1. Original IDs, topic counts, subjects, chapters, routes and outline counts.
2. Selected video ID format, review status and valid chapter references.
3. Markdown/JSON entry-set consistency.
4. Timestamp topic references and exam-route subject references.
5. Mastery evidence gating and first review scheduling.
6. Learning-stage toggles independent of mastery.
7. Review interval advancement, reset and upper bound.
8. Combined search/filter behaviour, bookmarks and empty results.
9. Backup format validation, rejected unsupported formats and sanitized data.
10. Export/import round-trip of a valid state.
11. Question answer-key bounds, difficulty labels and explanations.
12. HTTPS link restrictions and India-time study dates.
13. All nine screen render functions without runtime exceptions.
14. Rendering all 1,618 curriculum rows and narrowing to 207 quant entries.
15. Rendering 37 routes and 131 resource placements.
16. Topic dialog progress persistence and matching timestamp links.
17. Escaping imported notes in generated markup.
18. Standalone HTML script syntax and removal of local imports.

JavaScript syntax checks also passed. The source archive is checked for its expected files after compression.

## Verification limits and blockers

- Render smoke checks use a small DOM adapter. They do not validate real browser behaviour, screenshots, CSS layout, accessibility trees or mobile viewport geometry.
- The available in-app browser timed out on both local HTTP preview addresses. Its policy also rejected local-file navigation. No workaround was attempted for that restriction.
- Full video playback, teaching quality, every topic's video match and most video languages are unverified. Published description timestamps are source evidence for jump links; they do not establish that every section is correct or sufficient.
- The supported hosting workflow registered one private unpublished project, then source synchronization failed because the execution environment could not resolve its hosting Git server. No deployment succeeded. The same identity is retained for a future retry.
- Complete professional/optional syllabi and current official notice-level exam mappings remain incomplete. No future recruitment schedule or personal eligibility is asserted.

The release is a working study organizer and an initial resource collection. These limits prevent calling it a fully reviewed A–Z lifetime course.

Live GitHub Pages check: topic player rendered inside the site, timestamped lesson entry opened, and the 390 px mobile layout was inspected. Fingerprinted assets prevent mixed cached versions. Offline cache behavior is covered by controlled service-worker tests; installation on a physical phone has not been tested. Update status now clears when a waiting worker is no longer present.
