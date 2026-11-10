---
slice: slice.legal-activity-messages-column
kind: decision-review
round: 2
reviewer: fresh decision reviewer (make-decisions step 5, round 2); wrote no decision and no question of this slice and did not write round 1
judged: 921f2cc8405be8e8e53af7cbe001456f06086c7d87e4a0f89a8090590fc0683a
status: done
---

# Decision review, round 2: slice.legal-activity-messages-column

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 9 |
| two-way doors re-tested | 7 |
| pre-mortems written | 2 |

The slice has two outcomes, both one-way questions for the PM: q.legal-activity-who-sees-a-reply-to-a-named-line
and q.legal-activity-notes-before-lb-318-reach-the-named (new since round 1, from rv1.01). It writes no decision
page, so no blind copy exists; the 7 "two-way keep" rows of cases.md were re-tested by hand against the door
words. legal-activity.legal-intake-add-note.k.lines-before-lb-318 is no longer a two-way row (it is now the
second question), so it has no blind row here. Quotes opened: pm:answers.md:187, pm:answers.md:309,
pm:request-2026-11-01-teams-roles-visibility.md:30, Add Note v7 ("boolean open = replyTo ? toLine.internal == false : reply",
"mentions: asList(p.mentions).collect"), fe:clavia/intake/RequesterPortal.tsx:362 and :401,
fe:data/intakeRecords.ts:1667 and :1712, prd/part-4-requests/legal-activity/legal-intake-add-note.md:443-453 and :920.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.k.clavia-for-the-reader | no: reads `onBehalfOf` already stored | no | no | no | no | no: shows a person only their own answer | no: the writer reading their own line |
| legal-activity.legal-intake-add-note.k.junior-senior-split | no | no | no | no | no | no: today shows nobody more than the decided split | no: keeps the narrower read; the wider senior read stays unbuilt |
| legal-activity.legal-intake-add-note.k.legal-preview | no | no | no | no | no | no: legal may read every line | no: a Reply only where the run already takes the lawyer's answer |
| legal-activity.legal-intake-add-note.k.answer-chains | no | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.refused-reply-keeps-words | no | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.reply-to-not-in-book | no: records a stored field already written, changes no shape | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.reply-to-a-gone-line | no | no | no | no | no | no | no |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | legal-activity.legal-intake-add-note.k.lines-before-lb-318 | wrong-door | Holds. cases.md row k.lines-before-lb-318 is now `unknown`, one-way, question q.legal-activity-notes-before-lb-318-reach-the-named; cases.md section 4 now says "People part way through are here all the same: notes written before LB-318 ... now reach the people they name"; hard-parts.md adds hp.old-notes-reach-the-named and the prompt "People part way through" points at it. The question offers today / "only notes written after LB-318" / "only after legal confirms" | yes | fixed |
| rv1.02 | q.legal-activity-who-sees-a-reply-to-a-named-line | quote-does-not-say-it | Holds in the slice. Step 4 now quotes be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "mentions: asList(p.mentions).collect" (opened: it follows "Map a = [...]" with no check) and fe:clavia/intake/RequesterPortal.tsx:362 "addNote({ id: r.id, text: body, replyTo: lineId })" (no mentions sent). The ask says "Add Note itself stores whatever tags a caller sends". The book page prose was not brought along: see rv2.02 | yes | fixed |
| rv1.03 | q.legal-activity-who-sees-a-reply-to-a-named-line | missed-reference-page | Holds. reference is now pm:answers.md "during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role", found at pm:answers.md:187 (q.legal-activity-mention-outside-the-deal-team) and in the PM's own words at pm:request-2026-11-01-teams-roles-visibility.md:30 "during their replies they can also mention anyone from the deal team". Step 3 says what stays open (the people the note names whom the reply does not tag) | yes | fixed |
| rv1.04 | q.legal-activity-who-sees-a-reply-to-a-named-line | missing-option | Holds. Options now include "legal, the writer, and anyone the reply itself tags from the deal team" (recommended) and "legal and the writer only: a reply never tags, and Add Note drops the tags a Non-Legal caller sends on a reply", so option 2 lands at the run, not only on screen. Residue on option 1's "from the deal team" is rv2.06 (not blocking) | yes | fixed |
| rv1.05 | q.legal-activity-who-sees-a-reply-to-a-named-line | part-way-missed | Holds. Options 3 and 4 split "for replies written from now on only" and "replies already written included"; step 6 "Option 4: replies Roger wrote while only legal and he could read them are newly shown to Mei"; door test "people part way: yes, the fourth option newly shows replies already written" | yes | fixed |
| rv1.06 | q.legal-activity-who-sees-a-reply-to-a-named-line | weak-proof | Holds. Step 10 adds "And Mei's call to Legal Intake \| List Activity (gated) for RQ-1 returns Ana's note and not Roger's reply", so the proof fails if the read sends the reply even when reachesViewer hides it | yes | fixed |
| rv1.07 | legal-activity.legal-intake-add-note.k.legal-preview | unclear | Holds in cases.md: "gets no Reply unless the line names the lawyer, exactly as Add Note takes it", matching fe:clavia/intake/RequesterPortal.tsx:401 "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)" and fe:data/intakeRecords.ts "if (namesUser(a, viewerId)) return true". The book page still says the opposite (rv2.02) | no | fixed |
| rv1.08 | legal-activity.r.a-tagged-reply-moves-nothing | unclear | Holds. today.md t.05 now reads "it writes one activity line and moves the request's last activity time, as for every post, and nothing else" | no | fixed |
| rv1.09 | legal-activity.legal-intake-add-note.k.junior-senior-split | unclear | Still open, and the risk named in round 1 has happened: every prd-work/gaps/gaps.json row on legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags is `status: dropped`, with seed:legal-activity-the-requester-view-s-dec-2026-11 "fixed: ... The Junior and Senior Non-Legal split of the same rule stays unbuilt: nothing stores those roles." No row in gaps.json that is not dropped mentions junior or senior. The unbuilt split now lives only in a dropped row's reason; it needs its own open gap row | no | open |
| rv1.10 | hp.server-version-not-on-disk | unclear | Still open. backend/entities/WORKFLOW_DEFINITION holds only 6ae7293a2d67f044dba61625_3.json; v5 is owed by task:save-list-activity-v5-export and f.list-activity-gated-v5-not-exported. Both questions' proofs now check the gated read, so their "today" claims about the read stay unread from the repo until v5 is saved | no | open |
| rv2.01 | q.legal-activity-notes-before-lb-318-reach-the-named | quote-does-not-say-it | Re-checked: holds. reference is now "silent: the PM's answer of 4 Nov covers posts from the box after the switch went, not notes already written" with reference_option none; step 3 and the read/searched lists agree. D9 and D10 no longer list it | yes | fixed |
| rv2.02 | q.legal-activity-who-sees-a-reply-to-a-named-line | pick-lands-nowhere | Re-checked: holds. prd/part-4-requests/legal-activity/legal-intake-add-note.md now says "calls `Legal Intake \| Add Note` v7", "the Reply sends no tags, so outside legal only the person who wrote it is shown it (who else should see it is asked, q.legal-activity-who-sees-a-reply-to-a-named-line); the run itself stores whatever tags a caller sends", "moves nothing else on the request but its last activity time", and "legal previewing the view does not, unless the line names that lawyer". chg.md row legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names: "the prose under it now says what the Reply and the run do (v7, tags, legal preview)" | yes | fixed |
| rv2.03 | q.legal-activity-notes-before-lb-318-reach-the-named | unclear | Re-checked: holds. "stored data: yes, the third option adds a new field, a mark legal sets on a line; the first two store nothing new" | no | fixed |
| rv2.04 | q.legal-activity-notes-before-lb-318-reach-the-named | unclear | Re-checked: holds. Step 10: "shows (option 1), does not (option 2), or shows only once a lawyer has marked it (option 3) under Messages, where \"before LB-318\" means the line's `at` is earlier than the LB-318 release time", and the gated-read Then is kept | no | fixed |
| rv2.05 | q.legal-activity-notes-before-lb-318-reach-the-named | unclear | Re-checked: holds. chg.md section 2 has a row for q.legal-activity-notes-before-lb-318-reach-the-named and `changed:` lists it | no | fixed |
| rv2.06 | q.legal-activity-who-sees-a-reply-to-a-named-line | unclear | Re-checked: holds. Options, recommended, default and reference_option now read "anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today)", the same text 3 times on the book page. Residue only: questions.md step 5's first bullet still says "anyone the reply itself tags from the deal team" without "the run checks none today"; the block the PM answers carries it | no | fixed |

## Pre-mortems
It is 3 months later and q.legal-activity-who-sees-a-reply-to-a-named-line failed. The likely reason: nobody answered, the default (a reply reaches anyone it tags) held, but the book page still said "a reply to an internal note stays inside legal and the person who wrote it", so the next slice built a tag picker on the Reply box against the book's prose and a tester failed it, or a reviewer passed a leak as "what the book says". Does the outcome guard against it? yes, after the author's fix: the book prose now says what runs and points at the question (rv2.02 fixed).

It is 3 months later and q.legal-activity-notes-before-lb-318-reach-the-named failed. The likely reason: the PM picked "only notes written after LB-318", the date test was added to reachesViewer but not to List Activity (gated) v5, whose export nobody had on disk, so a direct read still returned the 1 Nov note to Roger. Does the outcome guard against it? yes in part: step 10 checks the gated read too, and task:save-list-activity-v5-export owes the export; and step 10 now defines the boundary by the line's `at` against the LB-318 release time (rv2.04 fixed).
