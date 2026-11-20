---
id: hard-parts.slice.pb828-playbook-polish
kind: hard-parts
slice: slice.pb828-playbook-polish
change: chg.2026-11-20.pb828-playbook-polish
status: done
judge: claude-sonnet-5-decide-cases-s2
skill_version: git:746d10f0 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.pb828-playbook-polish/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.pb828-playbook-polish

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 2 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.popmenu-mark-is-optional | the status filter's new mark depends on `PopMenu`'s optional `mark` prop | a caller that omits `mark` silently draws no icon, with nothing forcing every status-style menu to pass one | book.1 | fe:clavia/chat/PopMenu.tsx "mark?: ReactNode" | proof: every other PopMenu caller that passes no mark still draws its label alone, unchanged by this slice | kept |
| hp.one-frame-three-entries | `PlaybookOpening` is now one frame drawn at three independent call sites | each call site (link page, sheet read, docked canvas) passes its own words prop from its own file, with no shared check that a future fourth entry point also uses the same component | book.2, code.3 | fe:clavia/artifact/ArtifactViewer.tsx "artifact.type === CanvasType.Playbook ? <PlaybookOpening>" | proof: the link page, the sheet read and the docked canvas each draw the identical frame (bar, clause index, sheet) with no fade-in, shimmering only on the sheet read | kept |
| hp.tooltip-text-must-stay-in-step | Publish's held-back tooltip is suppressed only when its reason text exactly matches the URL row's own status line | the two strings are built in different functions from different state, so a later wording change to either one can silently break the match and bring back a redundant tooltip | book.3, code.2 | fe:clavia/playbooks/PublishPlaybookDialog.tsx "why Publish is held back, in its tooltip" | proof: when the line under the URL already gives Publish's held-back reason no tooltip is drawn on Publish, and when the reasons differ the tooltip is drawn | kept |
| hp.shared-statusfilter-tooltip-reaches-intake | `StatusFilter`'s new "Status threads" tooltip is shared code | it is drawn by the Playbook comments panel (this slice's own row) and by the Request intake pane's own status tabs, a screen this slice's chg.md and book rows never name; today.md recorded this as open point o.01 | code.1 | fe:clavia/intake/CommentsPane.tsx "label={`${COMMENT_STATUS_LABEL[key]} threads`}" | out of slice: slice.intake-comments-status-tooltip (a small follow-up: add screen.request-page.tab-comments's status filter row, naming the same shared tooltip) | kept |
| hp.dropped-permission-finding | the comments-access permission gap (F-2026-11-20-165651) is a real open finding | it is about who may call the comments automation, not about any wait, icon or tooltip this slice touches | findings.1 | findings:part-2-playbooks.md "a Legal Admin who can see a playbook is refused its comments" | not a hard part of this change: tracked on its own, out of this slice's reach | dropped |
| hp.dropped-already-fixed-finding | the finding that first spotted the opening-frame bug (F-2026-11-20-762570) is the same bug this slice fixes | it confirms t.01/t.02 and raises nothing new | findings.2 | findings:part-2-playbooks.md "fixed 20 Nov in PR #828: the rule and both screen rows now describe the frame" | already covered by t.01, t.02 and obj-lb-playbook.r.a-link-opens-one-playbook; no new row needed | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no field or table this slice touches changes shape; it changes only what is drawn and an icon's mark |
| Scale and read limits | does not apply: the scale finder found no read limit this slice's rows decide anything on (limits.md's rows are pre-existing and untouched) |
| Abuse | does not apply: no new input, write or caller-skips-the-screen path; every change is read-only presentation |
| Who may do it | does not apply: no control's who_may changes; Copy link, the status filter and the Comment control keep their existing audiences |
| How it reaches people | does not apply: nothing in this slice sends anything to anyone; it is all drawn in the browser |
| Links to other things | hp.shared-statusfilter-tooltip-reaches-intake (the shared `StatusFilter` control reaches a screen this slice does not touch) |
| History that must survive a delete | does not apply: no history row is written or read by anything this slice changes |
| People part way through | does not apply: no member, run or queue is affected; this is a looks-only change on an already-decided ripple (see cases.md section 3) |
| Different behaviour per kind | does not apply: no step kind or filter kind behaves differently; the status mark is the same mapping already used by the table's own Status cell |
| Two things at the same time | does not apply: no write is added; two people can still open the same playbook at once exactly as before |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored row's shape changes, so there is nothing old to move |
