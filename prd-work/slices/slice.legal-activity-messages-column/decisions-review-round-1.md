---
slice: slice.legal-activity-messages-column
kind: decision-review
round: 1
reviewer: fresh decision reviewer (make-decisions step 5, round 1); wrote no decision and no question of this slice
judged: 7d93bedff339fb535813722d76050f391bf2b7840885f6e36ba672035b17bbf6
status: done
---

# Decision review, round 1: slice.legal-activity-messages-column

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 5 |
| two-way doors re-tested | 8 |
| pre-mortems written | 1 |

The slice has one outcome, q.legal-activity-who-sees-a-reply-to-a-named-line (one-way, open). It writes no
decision page, so no blind copy exists. The 8 "two-way keep" rows of cases.md were re-tested by hand against
the door words instead; the rows are below. Quotes opened: pm:answers.md:187, pm:answers.md:188,
pm:answers.md:309, pm:request-2026-11-01-teams-roles-visibility.md:30, and the Add Note v7 script
(be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json, "The note" and "Execute Groovy code" steps).

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.k.lines-before-lb-318 | no: nothing old is rewritten | yes: notes written before LB-318 under the on-screen promise "Only people in legal see this. The requester is never shown a note." are now shown to the person they name | no | no | no | yes: words legal wrote as legal-only reach a person outside legal | yes: changes who may read lines already written |
| legal-activity.legal-intake-add-note.k.clavia-for-the-reader | no | no | no | no | no | no: shows a person only their own answer | no: the writer reading their own line |
| legal-activity.legal-intake-add-note.k.junior-senior-split | no | no | no | no | no | no: today shows nobody more than the decided split | no: keeps the narrower read; the wider senior read stays unbuilt |
| legal-activity.legal-intake-add-note.k.legal-preview | no | no | no | no | no | no: legal may read every line | no |
| legal-activity.legal-intake-add-note.k.answer-chains | no | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.refused-reply-keeps-words | no | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.reply-to-not-in-book | no: records a stored field already written, changes no shape | no | no | no | no | no | no |
| legal-activity.legal-intake-add-note.k.reply-to-a-gone-line | no | no | no | no | no | no | no |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | legal-activity.legal-intake-add-note.k.lines-before-lb-318 | wrong-door | People part way and privacy are yes. Before LB-318 legal wrote internal notes under the box line "Only people in legal see this. The requester is never shown a note." and the toast "Posted. This stays inside legal." (prd/part-4-requests/legal-activity/legal-intake-add-note.md, row legal-activity.legal-intake-add-note.t.never-shown-a-note). The row keeps showing those old notes to the person they name ("a note that named someone by user id before LB-318 shows to them now"), so an agent decided who may read lines written under the opposite promise. pm:answers.md:309 answers for posts from the box after the switch is removed, not for notes already written. cases.md section 4 "None: nobody is part way through" and hard-parts.md prompt "People part way through: does not apply" are wrong. Must become a question for the PM (show old notes to the people they name / only notes written after LB-318 / show old ones after legal confirms), with the built way as recommended | yes | open |
| rv1.02 | q.legal-activity-who-sees-a-reply-to-a-named-line | quote-does-not-say-it | Step 4 and the ask say "the reply names nobody, so outside legal only its writer is shown it", quoting fe:data/intakeRecords.ts "return wrote && !!a.reply_to". That is the screen. The run copies the caller's mentions onto a reply too: be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "mentions: asList(p.mentions).collect" sits after "if (replyTo)" with no check, and "Execute Groovy code" says "no member record is read and no role is checked". The book already says so: legal-intake-add-note.md "the automation itself stores whatever mentions it is sent, so the boundary is the composer's alone". So today a reply that names Mei reaches Mei (List Activity v5 sends lines that name the reader; reachesViewer namesUser). "Today legal and the writer only" is true only of the requester view's box, which has no picker | yes | open |
| rv1.03 | q.legal-activity-who-sees-a-reply-to-a-named-line | missed-reference-page | reference: "silent: the PM gave a named person sight of the note and a reply, not who reads the reply". The PM did speak to who reads a reply: pm:answers.md:187 "during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role", from pm:request-2026-11-01-teams-roles-visibility.md:30. Both files are in read, and "replies" is in searched. The PM's words say a reply reaches the people the reply itself tags; the question should quote it and say what stays open (the people the note names but the reply does not) | yes | open |
| rv1.04 | q.legal-activity-who-sees-a-reply-to-a-named-line | missing-option | Every option assumes the reply names nobody. Missing: "legal, the writer, and the people the reply itself tags from the deal team" (the PM's mention rule, pm:answers.md:187, and what the run already lets a caller do, rv1.02). The recommended option should say whether a reply may tag at all; if option 1 is picked, Add Note must drop or gate a non-legal caller's mentions on a reply, or the pick holds only on screen (pick-lands-nowhere at the run) | yes | open |
| rv1.05 | q.legal-activity-who-sees-a-reply-to-a-named-line | part-way-missed | Step 6 and door test "people part way: no, replies already written are read the same way under any option". Under options 2 and 3 Mei (or the person who asked) is newly shown replies Roger wrote while only legal and he could read them. That is a part-way state: the question must say whether a change reaches replies already written, or offer "only replies written after the answer" | yes | open |
| rv1.06 | q.legal-activity-who-sees-a-reply-to-a-named-line | weak-proof | Step 10 checks only Mei's screen ("under Messages she sees Ana's note and not Roger's reply"). reachesViewer is the second line (hp.screen-is-the-second-line); the proof passes even if List Activity (gated) sends Mei Roger's reply. Add a Then on the read: Mei's call to List Activity (gated) for RQ-1 returns Ana's note and not Roger's reply | yes | open |
| rv1.07 | legal-activity.legal-intake-add-note.k.legal-preview | unclear | "legal previewing ... gets no Reply" is not always true: fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)" passes the lawyer's own id, and mayAnswerLine returns true when the line names them (namesUser). A note naming both Roger and Ana reaches Roger's preview and gives Ana a Reply, which Add Note accepts (named). Harmless (legal reads all), but the row and today.md claim should say "unless the line names them" | no | open |
| rv1.08 | legal-activity.r.a-tagged-reply-moves-nothing | unclear | today.md t.05 "it writes one activity line and nothing else of the request" is not quite true: Add Note v7 step "The request was active" sets legal_request lastActivityAt on every post, a reply included. The book has it (legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back); cases.md has no ripple row naming legal-request.f.last-activity-at for the reply | no | open |
| rv1.09 | legal-activity.legal-intake-add-note.k.junior-senior-split | unclear | Kept as two-way "keep", but it is a decided rule the code does not follow (d.03). Safe as a keep only because today shows nobody more than the split; it must stay an open gap row so the senior-sees-reportees read is not lost. Check it is in prd-work/gaps/gaps.json before the gaps of this slice are closed | no | open |
| rv1.10 | hp.server-version-not-on-disk | unclear | t.01/t.02 rest on List Activity (gated) v5, which no file in backend/entities holds (only _3). CLAUDE.md asks every changed orbit entity's export in the PR that serves it. Not a door, but every "the server already holds back" claim in this slice is unread from the repo until v5 is exported | no | open |

## Pre-mortems
It is 3 months later and q.legal-activity-who-sees-a-reply-to-a-named-line failed. The likely reason: the PM picked "legal and the writer only", the first reply box with a tag picker (the PM's own mention rule, pm:answers.md:187) shipped, and a Non-Legal reply that tagged Mei reached her, because Add Note stores any mentions it is sent and the answer was written only against the screen. Does the outcome guard against it? no (rv1.02, rv1.03, rv1.04).
