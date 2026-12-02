---
id: tasks-review.chat-thread-attach-context
kind: tasks-review
slice: slice.chat-thread-attach-context
reviewed_by: size-checker round 2 (fresh agent, not planner-attach, not the round 1 checker)
verdict: pass
goes_to: none
cost: 1 reader run, no evidence readings, about 10 minutes
task_count: 24
range: 19 to 36
judged: 583daee2837fa081448be0b0278d8a8b9f6568fadd26f62c2bf3f843e2d9d4e4
skill_version: git:37cdd11a5 files:882d9a07
---

# Size check: slice.chat-thread-attach-context

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (size-first.json "depth how": chosen) | yes |
| c.rows | rows to cover | 30 | 16 row ids in cases.md plus 14 rule and case ids in chg.md, none shared: 30 | yes |
| c.no-build | rows that need no build | 6 | 6 in section 4; each "done on lb-1434" quote is an added line in git diff origin/main...HEAD -- app/, and k.same-time now says "on main", its quote being a context line | yes |
| c.build | rows to build | 24 | 30 minus 6: 24 | yes |
| c.proofs | proofs | 11 | 11 in the PROOFS block; 12 test tasks, proof.repository-only-legal-roles-and-where-it-sits split over a screen and a server test | yes |
| c.items | build items | 1 | 1: the Clavia code app; every row reaches files in app/src only, no automation, object or data move; layers 1 | yes |
| c.range | range | 19 to 36 | build max(1, ceil(24/3)=8) to max(1, 24x1)=24; proofs 11 to 12; moves 0: 19 to 36 | yes |
| c.count | tasks | 24 | 12 build + 12 test = 24, inside 19 to 36 | yes |
| c.per-row | rows per build task | at most 3 | every build task names 2 or 3 rows; no verify twins; tests group rows by what they read | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | chat-thread.attach-context.k.docked-menu-placement (round 1 f.1) | task:docked-menu-sits-above-docked-line | yes: placeDown still clamps to the window foot and reads no docked line; the task makes it sit just above the line as the decision chose; the only other placeDown caller is the @ menu at the caret, which the rule leaves at the cursor | app:src/clavia/chat/Composer.tsx "return Math.max(12, Math.min(anchorTop, innerHeight - 12 - Math.min(h, room)))"; prd/decisions/dec.2026-11-29.a-docked-menu-sits-just-above-its-line.md "the @ menu opened by typing @ in a docked box opens at the cursor" |
| s.2 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard (round 1 f.1) | task:docked-menu-sits-above-docked-line, re-checked by the 4 menu and list tests | yes: out of section 4, the docked clause is built by the new task; task:test-menus-open-downward-and-pin needs it | tasks.md section 3 row task:test-menus-open-downward-and-pin, needs column |
| s.3 | chat-thread.attach-context.k.same-time (round 1 f.2) | section 4 | yes: reason now "done before lb-1434 (on main)"; the quote is a hunk header in the diff, not an added line, so main holds it | app:src/clavia/chat/useComposerAttachments.ts "export function useComposerAttachments() {" |
| s.4 | chat-thread.attach-context.k.picker-read-fails | section 4 | yes: added line | app:src/clavia/chat/RepositoryPicker.tsx "const failed = !!base && !base.data" |
| s.5 | chat-thread.attach-context.k.empty-input | section 4 | yes: added line | app:src/clavia/chat/RepositoryPicker.tsx "disabled={!count}" |
| s.6 | chat-thread.attach-context.k.deleted-link | section 4 | yes: added line, the chip holds the fetched file | app:src/clavia/chat/Composer.tsx "return new File([blob], withExtension(" |
| s.7 | chat-thread.attach-context.k.copy, chat-thread.attach-context.k.time | section 4 | yes: both added lines | app:src/clavia/chat/Composer.tsx "const n = files.addFiles(list)" and "if (n > 1) toast(" |
| s.8 | chat-thread.attach-context.k.tag-in-the-docked-bar | task:tag-on-the-docked-line | yes: Tag is still hidden in the docked box | app:src/clavia/chat/composer-plus.css ".ask.ask-mini .ask-tag { display: none; }" |
| s.9 | chat-thread.attach-context.k.which-chip-is-last | task:backspace-and-fetch-after-box-gone | yes: Backspace reads only the pills | app:src/clavia/chat/Composer.tsx "if (e.key === 'Backspace' && sorted.length" |
| s.10 | chat-thread.attach-context.k.any-type | task:upload-takes-any-type | yes: the type list and isAccepted still refuse; callers listed match the composerAttachments imports in app/src | app:src/data/composerAttachments.ts "export const isAccepted = (name: string) =>" |
| s.11 | chat-thread.attach-context.k.which-boxes (waits on q.) | task:projects-box-add-follows-the-answer | yes: the Projects box is a noModel Composer, the old no-agent menu | app:src/clavia/projects/ProjectPage.tsx "noModel" |
| s.12 | chat-thread.attach-context.k.attachment-readers (waits on q.) | task:attachment-readers-follow-the-answer | yes: one scope constant | app:src/data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" |
| s.13 | chat-thread.attach-context.k.size-ceiling (waits on q.chat-composer-load-in-numbers) | task:size-ceiling-follows-the-figure | yes: the figures sit where the task says | app:src/data/composerAttachments.ts "export const MAX_FILES = 30" |

Scale: every limit in section 5 left out is a CSS position, the shared paging default, or an automation the composer never calls; the one limit the rows depend on (READ_CAP 200) has task:repository-read-cap-follows-the-figure. Holds.

## 3. Send back
None: both round 1 faults are fixed (f.1 by task:docked-menu-sits-above-docked-line and the 2 rows leaving section 4, with the range move written in size-first.json with its why; f.2 by the "on main" reason), every section 4 "done on lb-1434" quote is an added line in the diff, and no sample row fails.

## 4. Skill problems
None: no new problem with the plan-tasks skill in this round; the P13 note from round 1 still stands.
