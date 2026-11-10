---
id: hard-parts.slice.legal-activity-messages-column
kind: hard-parts
slice: slice.legal-activity-messages-column
change: chg.2026-11-10.legal-activity-messages-column
status: done
---

# Hard parts: slice.legal-activity-messages-column

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | legal-activity section 9 (the two rules and their examples), the add-note rules, the Fields table, dec.2026-11-01.teams-and-roles-decide-visibility | finders/book.md | 3 |
| code | RequesterPortal.tsx, requesterFeed.ts, intakeRecords.ts, Add Note v7, List Activity (gated) v3 | finders/code.md | 3 |
| reference | none: Legal Brain copies no other product | finders/reference.md | 0 |
| findings | the three findings this slice closes | finders/findings.md | 1 |
| scale | ACTIVITY_PAGE_SIZE and ACTIVITY_READ_MAX in intakeRecords.ts | finders/scale.md | 1 |

The finder files were written by the slice's reader (lb-326), one source at a time, not by separate agents.

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.server-version-not-on-disk | The sight rule rests on List Activity (gated) v5, and only v3 is saved in backend/ | today.md cannot read the server half; the only export on disk sends no internal note, so a check from the repo alone says the gap is still open | code.1 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json "never comments, internal notes, emails or Clavia lines" | proof: a lawyer's internal note that names a Non-Legal test user shows under their Messages, and a second Non-Legal user is not shown it (browser, test tenant, written down as f.list-activity-gated-v5-not-exported) | kept |
| hp.reply-visibility-not-in-pm-words | Who sees a named person's reply to an internal note | the run keeps the reply internal and stores any tags it is sent; the screen sends none, so outside legal only its writer sees it. The PM's words cover the people a reply tags, not the others the note names. Who reads a line is a privacy door | book.1 | fe:data/intakeRecords.ts "return wrote && !!a.reply_to" | legal-activity.legal-intake-add-note.k.who-sees-a-reply; q.legal-activity-who-sees-a-reply-to-a-named-line | kept |
| hp.reply-to-is-stored-unbooked | `replyTo` is a stored field the book does not list | a stored shape the book misses has no ripple row: a line removed or never read leaves replies pointing at nothing | code.2 | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "if (replyTo) a.replyTo = replyTo" | legal-activity.legal-intake-add-note.k.reply-to-not-in-book; legal-activity.legal-intake-add-note.k.reply-to-a-gone-line | kept |
| hp.findings-drift | The findings this slice closes still described the code from before LB-318 | closing them on the app's comments alone would repeat the drift; each needs a code quote on main | findings.1 | findings:findings.md "FIXED by LB-318 (2026-11-05), on the backend of LB-326" | proof: today.md t.01, t.02, t.04, t.05 quote main for each closed gap | kept |
| hp.old-notes-reach-the-named | Notes written before LB-318 under the line that the requester is never shown a note now reach the people they name | the PM answered for posts after the switch went; the test reads stored mentions whatever the date, so old legal-only words reach a person outside legal (decision review rv1.01) | book.3 | legal-activity.legal-intake-add-note.t.never-shown-a-note | legal-activity.legal-intake-add-note.k.lines-before-lb-318; q.legal-activity-notes-before-lb-318-reach-the-named | kept |
| hp.answer-on-an-older-page | Messages are read 50 lines a page, so a line and its answer can sit on different pages | the grouping must not lose an answer whose line is not on screen, and must not loop on a line that answers itself | scale.1 | fe:clavia/intake/requesterFeed.ts "while (root.reply_to && byId.has(root.reply_to) && !seen.has(root.reply_to))" | legal-activity.legal-intake-add-note.k.answer-chains; proof: requesterFeed.test.ts "keeps an answer whose line is not on screen in its own place" | kept |
| hp.screen-is-the-second-line | `reachesViewer` narrows on the screen after the server has chosen | a caller who skips the screen gets what the server sends; the screen filter is not the boundary and must not be read as one | code.3 | fe:data/intakeRecords.ts "export function reachesViewer(" | proof: intakeRecords.test.ts "the requester view messages a person is shown" | kept |
| hp.junior-senior-unbuilt | The rule's Junior and Senior Non-Legal split has no data behind it | nothing stores a team or a role, so the decided split cannot be built in the app alone | book.2 | fe:clavia/intake/RequesterPortal.tsx "const viewerId = isLegal ? r?.submitter_user_id : meId" | legal-activity.legal-intake-add-note.k.junior-senior-split | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.reply-to-is-stored-unbooked |
| Scale and read limits | hp.answer-on-an-older-page |
| Abuse | hp.screen-is-the-second-line |
| Who may do it | hp.reply-visibility-not-in-pm-words; hp.junior-senior-unbuilt |
| How it reaches people | does not apply: Add Note sends nothing outside the app (legal-activity.legal-intake-add-note.r.nothing-leaves-the-app) |
| Links to other things | hp.reply-to-is-stored-unbooked |
| History that must survive a delete | does not apply: a reply writes one thread line, kept whole and for ever like every other |
| People part way through | hp.old-notes-reach-the-named |
| Different behaviour per kind | does not apply: only `note` and `reply` lines are tested, as before |
| Two things at the same time | does not apply: a reply is one write; a line removed meanwhile is refused by the run |
| A trigger or timer that runs twice | does not apply: no trigger or timer |
| Old data and the move to the new rule | does not apply: nothing is moved |
