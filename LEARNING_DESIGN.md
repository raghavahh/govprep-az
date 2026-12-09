# Topic-first learning design

## Learning structure

The primary route is **exam goal → subject → chapter → topic**. A topic workspace contains its embedded player, related resources, three study-depth phases, notes, original practice links, mastery evidence, suggested prerequisite chapters and subject-level exam-route links.

The catalog supports subject, search, level, finished/unfinished/bookmarked status and exam-route filters together. It renders chapters progressively without removing entries from the searchable data. All 1,618 original curriculum IDs are retained. The “Topics with videos” view uses the same topic catalog instead of a detached, flat video library.

## Progress meanings

| State | Meaning |
|---|---|
| Not started | The topic has not been opened for study. |
| In progress | Study has started, but the learner has not marked the topic finished. |
| Watched | A specific topic/video section is manually marked watched. This does not finish or master the topic. |
| Finished | The learner marked the topic’s current study session complete. It can be reopened. |
| Mastered | The learner completed the mastery-evidence checklist and recorded self-assessed mastery. |

Study-depth labels are suggestions. Beginner work introduces ideas and examples, medium work applies them and develops efficient methods, and hard work uses mixed or timed practice. A resource’s level and a topic’s suggested level are not official exam ratings. Missing resources for a depth are disclosed rather than fabricated.

Exam guidance uses the existing provisional subject-level route list. It does not claim that all subtopics are required for each paper. The chosen route scopes the catalog and dashboard, with clear reminders to check the current official post-level syllabus, qualification and selection stages.

## Resource evidence and embedded playback

- Topic section: a published video-description timestamp was mapped to an introductory subtopic.
- Chapter background: the resource was selected for the chapter, but that subtopic’s exact coverage is not established.
- Discovery search: a search link that has not been selected as a lesson.

The selected player is loaded on a learner’s click, uses the standard privacy-enhanced YouTube embed, includes the known timestamp, supports inline mobile playback and fullscreen, and retains a normal YouTube fallback link. The application does not circumvent creator embed restrictions, suppress YouTube controls, download media or infer mastery from viewing.

## PWA behaviour

The root and modular builds have relative-scope manifests and service workers. Installation assets include real PNG icons at 192×192 and 512×512, a separate maskable icon and a 180×180 Apple touch icon. The shell, topic data and original questions are precached atomically. YouTube and other external origins are excluded from interception.

Caches are versioned by the content of the application assets and cache strategy. Activation clears only older caches belonging to the same application scope. Updated workers wait for an explicit app-update action. No account synchronization, push notifications or background video downloads are promised.

## Patterns researched

The implementation uses smaller skill/topic units and visible progress, rather than treating a completed video as proof of mastery. It retains its own design and the source curriculum’s limits.

- Khan Academy: course and unit mastery, with separate skill progress and performance-based evidence: https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery
- YouTube’s official iframe player documentation: https://developers.google.com/youtube/iframe_api_reference
- PWA service-worker lifecycle and offline behaviour: https://web.dev/learn/pwa/service-workers
- Installability, manifests and platform differences: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable

These are design references, not endorsements or evidence that the complete curriculum or videos have been academically reviewed.
