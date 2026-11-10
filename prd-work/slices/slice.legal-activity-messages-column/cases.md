---
id: cases.legal-activity-messages-column
kind: cases
slice: slice.legal-activity-messages-column
change: chg.2026-11-10.legal-activity-messages-column
status: draft
---

# Cases: slice.legal-activity-messages-column

## 1. What changes
Nothing new runs. LB-318 (#357) and LB-523 (#432) built what the three gap rows asked for: the gated read and the requester view keep the lines that reach the reader (`reachesViewer`), a line that names the reader has a Reply that calls Add Note v7 with `replyTo`, and an answer is drawn under its line. This slice moves the answer grouping into `groupAnswers` (requesterFeed.ts) with the same behaviour, adds vitest cases for it and for Clavia's answer written for the reader, brings the book's "today" lines up to what runs, closes the gap rows and findings, and asks the one door the PM's words leave open (who sees a reply to an internal note). Nothing new is stored and no run changes.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-add-note | legal-activity | create | chg names legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | a reply to a line is written on the same request as that line, like any other line; this slice changes nothing in the write | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" |
| legal-activity.legal-intake-add-note~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | the reply's author is copied onto the line as for every post: the signed-in person, or Clavia on their behalf; this slice changes nothing in the write | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" |
| legal-activity.legal-intake-add-note~legal-activity.l.document | ripple | legal-activity.l.document | keep | keep | the Reply under a line sends no document; a reply carries no `ref` | none | two-way | fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })" |
| legal-activity.legal-intake-add-note.k.reply-to-a-gone-line | json-id | legal-activity | legal-activity.r.a-tagged-reply-moves-nothing | keep | a reply whose line is not on this request is refused and nothing is posted; an answer whose line is not on screen (an older page, or a line this reader may not see) keeps its own place in the list, so it is never lost | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "if (got == null) return [ok: false, error: 'That line is not on this request" |

## 4. Part-way rows
None as a grid row. People part way through are here all the same: notes written before LB-318 under the line "Only people in legal see this" now reach the people they name. That is asked as an other row, legal-activity.legal-intake-add-note.k.lines-before-lb-318 (one-way, q.legal-activity-notes-before-lb-318-reach-the-named).

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | keep | a reply is one thread line, written and kept like every other; it copies only what Add Note already copies for any post, and nothing new | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" |
| legal-activity.legal-intake-add-note~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | keep | the request's activity history gets the reply's line as it gets any post; this slice adds no history row | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.k.who-sees-a-reply | other | legal-activity.f.internal | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | unknown | the run keeps a reply as internal as its line and stores whatever tags the caller sends; the requester view's Reply sends none, so outside legal only its writer sees it. The PM's words cover the people a reply tags, not the others the note names. A privacy door, so it is asked (o.01); the built way is the recommended option | q.legal-activity-who-sees-a-reply-to-a-named-line | one-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "mentions: asList(p.mentions).collect" |
| legal-activity.legal-intake-add-note.k.junior-senior-split | other | legal-activity.f.mentions | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | keep | this slice keeps today's way: no store holds a Junior or Senior Non-Legal split, so every Non-Legal reader gets every line that names them. The split is the decided target and stays unbuilt, as the rule's prose already says | none | two-way | fe:clavia/intake/RequesterPortal.tsx "const viewerId = isLegal ? r?.submitter_user_id : meId" |
| legal-activity.legal-intake-add-note.k.reply-to-not-in-book | other | legal-activity | legal-activity.r.a-tagged-reply-moves-nothing | keep | Add Note v7 writes `replyTo` on the line and the app reads it back, but the book's Fields table has no such field and the saved legal_activity export does not declare it. This slice changes nothing there; it writes the miss down as f.legal-activity-reply-to-is-not-in-the-book for write-prd | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "if (replyTo) a.replyTo = replyTo" |
| legal-activity.legal-intake-add-note.k.legal-preview | other | screen.requester-portal.line-reply | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | keep | legal previewing the requester view sees the lines that reach the person who asked, and gets no Reply unless the line names the lawyer, exactly as Add Note takes it | none | two-way | fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)" |
| legal-activity.legal-intake-add-note.k.clavia-for-the-reader | other | legal-activity.f.who | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | keep | an answer Clavia wrote for the reader (`onBehalfOf`) is the reader's own answer: it reaches them and nobody else outside legal | none | two-way | fe:data/intakeRecords.ts "who_for_user_id: row.who?.onBehalfOf?.userId," |
| legal-activity.legal-intake-add-note.k.answer-chains | other | screen.requester-portal.line-reply | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | keep | an answer to an answer is drawn under the line that started the chain, in the order they came; a line that answers itself is never looped on | none | two-way | fe:clavia/intake/requesterFeed.ts "while (root.reply_to && byId.has(root.reply_to) && !seen.has(root.reply_to))" |
| legal-activity.legal-intake-add-note.k.refused-reply-keeps-words | other | screen.requester-portal.line-reply | legal-activity.r.a-tagged-reply-moves-nothing | keep | a reply the run refuses or that fails keeps its words in the box and the toast says why; an empty reply is never sent | none | two-way | fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })" |
| legal-activity.legal-intake-add-note.k.lines-before-lb-318 | other | legal-activity.f.mentions | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | unknown | a note legal wrote before LB-318 under the line that the requester is never shown a note now reaches the person it names by user id: the test reads stored mentions whenever the line was written. The PM's answer is for posts after the switch went; showing old notes is a people-part-way and privacy door, so it is asked (o.02, rv1.01). The built way is the recommended option | q.legal-activity-notes-before-lb-318-reach-the-named | one-way | fe:data/intakeRecords.ts "return (a.mentions ?? []).some((m) => !!m.user_id && String(m.user_id) === String(userId))" |

## 8. Questions
| question | row | door | who |
|---|---|---|---|
| q.legal-activity-who-sees-a-reply-to-a-named-line | legal-activity.legal-intake-add-note.k.who-sees-a-reply | one-way | the PM, Apoorva Ankit |
| q.legal-activity-notes-before-lb-318-reach-the-named | legal-activity.legal-intake-add-note.k.lines-before-lb-318 | one-way | the PM, Apoorva Ankit |
