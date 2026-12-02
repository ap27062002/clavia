---
id: tasks-review.chat-thread-attach-context
kind: tasks-review
slice: slice.chat-thread-attach-context
reviewed_by: size-checker (fresh agent, not planner-attach)
verdict: send-back
goes_to: none
cost: 1 reader run, no evidence readings, about 12 minutes
task_count: 23
range: 19 to 34
judged: af9e9fe115163f8acf282ce53721891546b7ac562e8c46a7a348faebe06bd160
---

# Size check: slice.chat-thread-attach-context

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (size-first.json "depth how": chosen) | yes |
| c.rows | rows to cover | 30 | 16 in cases.md (1 part-way, 15 other) plus 14 rule and case ids in chg.md that are not already in cases.md: 30 | yes |
| c.no-build | rows that need no build | 8 | 8 listed, but 2 of them are not true at HEAD (s.3, s.4): 6 really need no build | no |
| c.proofs | proofs | 11 | 11 proof ids in the PROOFS block; 12 test tasks, proof.repository-only-legal-roles-and-where-it-sits split over a screen and a server test (P05 allows two agents) | yes |
| c.items | build items | 1 | 1: the Clavia code app; every row reaches only files in app/src (Composer.tsx, composer-plus.css, composerAttachments.ts, useComposerAttachments.ts, repositoryPickerModel.ts, ProjectPage.tsx); no automation, object or data move | yes |
| c.count | tasks | 23 | 11 build + 12 test = 23, inside 19 to 34; with the missing docked-placement task, 24, still inside | yes |
| c.per-row | tasks per row to build | at most 3 rows a task | no build task over 3 rows; tests group 1 to 6 rows by what they read, no verify twins | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | chat-thread.attach-context.k.picker-read-fails | section 4, task:test-group-heading-takes-whole-group | yes: added on lb-1434, a failed read draws the error with a way to ask again | app:src/clavia/chat/RepositoryPicker.tsx "const failed = !!base && !base.data" (added line in git diff origin/main...HEAD) |
| s.2 | chat-thread.attach-context.k.empty-input | section 4 | yes: added on lb-1434 | app:src/clavia/chat/RepositoryPicker.tsx "disabled={!count}" (added line) |
| s.3 | chat-thread.attach-context.k.docked-menu-placement | section 4, task:test-menus-open-downward-and-pin | no: the code clamps the menu to the foot of the window, the option dec.2026-11-29.a-docked-menu-sits-just-above-its-line turned down ("pin it to the foot of the window, over the box and over the line, as built"); nothing in placeDown reads the docked line | app:src/clavia/chat/Composer.tsx "return Math.max(12, Math.min(anchorTop, innerHeight - 12 - Math.min(h, room)))" and "const fit = placeDown(m, plusBtn.current.getBoundingClientRect().bottom + 8)"; no `mini` branch in placeDown |
| s.4 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | section 4, task:test-every-list-takes-the-keyboard | partly: tabs, counts, arrows, Escape and reduced motion are added on lb-1434, but the rule's docked clause from the same decision ("its foot just above that line") is not built, see s.3 | app:src/clavia/chat/RepositoryPicker.tsx "const counts = useMemo(() => tabCounts(baseRows), [baseRows])" (added); 4 added prefers-reduced-motion lines; Composer.tsx placeDown as in s.3 |
| s.5 | chat-thread.attach-context.k.deleted-link | section 4 | yes: added on lb-1434, the chip carries the fetched file, no id read again | app:src/clavia/chat/Composer.tsx "return new File([blob], withExtension(" (added line) |
| s.6 | chat-thread.attach-context.k.same-time | section 4 | yes, holds, but it is on main already, not "done on lb-1434": the line is not in the diff | app:src/clavia/chat/useComposerAttachments.ts "export function useComposerAttachments() {" (context, not added) |
| s.7 | chat-thread.attach-context.k.copy, chat-thread.attach-context.k.time | section 4 | yes: added on lb-1434 | app:src/clavia/chat/Composer.tsx "const n = files.addFiles(list)" and "if (n > 1) toast(" (added lines) |
| s.8 | chat-thread.attach-context.k.tag-in-the-docked-bar | task:tag-on-the-docked-line | yes: Tag is still hidden in the docked box, the task removes that | app:src/clavia/chat/composer-plus.css ".ask.ask-mini .ask-tag { display: none; }" |
| s.9 | chat-thread.attach-context.k.which-chip-is-last | task:backspace-and-fetch-after-box-gone | yes: Backspace reads only the pills today | app:src/clavia/chat/Composer.tsx "if (e.key === 'Backspace' && sorted.length" |
| s.10 | chat-thread.attach-context.k.any-type | task:upload-takes-any-type | yes: the type list still refuses (35 entries, the task says 34; the count in the words is off by one, not a fault in the cut) | app:src/data/composerAttachments.ts "export const ACCEPTED_FILE_TYPES = [" |
| s.11 | chat-thread.attach-context.k.attachment-readers (waits on q.) | task:attachment-readers-follow-the-answer | yes: one scope constant serves every caller listed | app:src/data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" |
| s.12 | chat-thread.attach-context.k.repository-read-cap, k.size-ceiling (wait on q.chat-composer-load-in-numbers) | task:repository-read-cap-follows-the-figure, task:size-ceiling-follows-the-figure | yes: the figures sit where the tasks say | app:src/clavia/chat/repositoryPickerModel.ts "export const READ_CAP = 200"; app:src/data/composerAttachments.ts "export const MAX_FILES = 30" |
| s.13 | chat-thread.attach-context.k.repository-row-for-non-legal, k.cloud-pickers (wait on q.) | task:repository-row-only-for-legal, task:cloud-picker-rows | yes: both rows are drawn in Composer.tsx with no role check | app:src/clavia/chat/Composer.tsx "{row('repo', 'Add from Repository', null, {" and "const sp = useSharePoint(cp && plusOpen)" |

Scale: every limit in section 5 left out is either a CSS position or an automation the composer never calls; the one limit the rows depend on (READ_CAP 200) has task:repository-read-cap-follows-the-figure. Holds.

## 3. Send back
- f.1 chat-thread.attach-context.k.docked-menu-placement and chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard: take both out of section 4. The "done on lb-1434" reason is false: Composer.tsx placeDown clamps the Add menu to the foot of the window, which is the option dec.2026-11-29.a-docked-menu-sits-just-above-its-line turned down; nothing places the foot just above the docked line (s.3, s.4). Add a build task in clavia/chat/Composer.tsx (for example task:docked-menu-sits-above-its-line, rows k.docked-menu-placement and r.every-menu-opens-downward-and-every-list-takes-the-keyboard, proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window), and make task:test-menus-open-downward-and-pin need it. One more task keeps the count inside the range.
- f.2 chat-thread.attach-context.k.same-time: the reason says "done on lb-1434", but the quoted line is on main already (s.6). Say "today on main" so the source is honest; the no-build itself holds.

## 4. Skill problems
- plan-tasks, P13: a section 4 row that says "done on <branch>" passes with a source quote that exists in the file, even when the quote is on main already or the decision it claims to follow chose against the built behaviour; smallest fix: for "done on <branch>" reasons, check the quote is an added line in `git diff origin/main...HEAD` and list the decision ids the row's rule text names so the checker opens them.
