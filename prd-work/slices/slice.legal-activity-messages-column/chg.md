---
id: chg.2026-11-10.legal-activity-messages-column
kind: change
title: The requester view's Messages list shows a reader the lines that name them, and lets them reply under each (LB-326)
slice: slice.legal-activity-messages-column
status: open
---

# The requester view's Messages list shows a reader the lines that name them, and lets them reply under each (LB-326)

## 1. Why
LB-326: a person outside legal who is named in a line of a request (an internal note included) is
shown that line in the requester view under Messages, and may reply to it there. The three confirmed
gap rows of this slice said the code did none of it. LB-318 (#357) and LB-523 (#432) built it on
List Activity (gated) v5 and Add Note v7 (`replyTo`); this slice checks each gap against main
(today.md t.01 to t.07), tests the reply grouping and closes the rows.

The fix touches app/src only: the reply grouping moves out of `fe:clavia/intake/RequesterPortal.tsx`
into `groupAnswers` in `fe:clavia/intake/requesterFeed.ts`, unchanged, with tests. No backend change.
It touches who may see a line (a permission and privacy door): the sight rule is the PM's
(dec.2026-11-01.teams-and-roles-decide-visibility); who sees a reply to an internal note is not in
her words, so it is asked (q.legal-activity-who-sees-a-reply-to-a-named-line).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | changed | part-4-requests/legal-activity/00-about.md | target text kept; the code must follow it; the example's "today" line says what runs; why: seed:legal-activity-an-internal-note-is, seed:legal-activity-the-requester-view-s-dec-2026-11, t.01, d.03 |
| legal-activity.r.a-tagged-reply-moves-nothing | changed | part-4-requests/legal-activity/00-about.md | target text kept; the "today nothing" lines under it say what runs; why: seed:legal-activity-no-reply-path-exists-legal-activity-legal, t.04, t.05 |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | changed | part-4-requests/legal-activity/legal-intake-add-note.md | target text kept; the prose under it now says what the Reply and the run do (v7, tags, legal preview); why: d.01, d.02 |
| q.legal-activity-who-sees-a-reply-to-a-named-line | changed | part-4-requests/legal-activity/legal-intake-add-note.md | asked by this slice and written on its page at S3: who sees a named person's reply to an internal note; why: d.02, t.06 |
| q.legal-activity-notes-before-lb-318-reach-the-named | changed | part-4-requests/legal-activity/legal-intake-add-note.md | asked by this slice after decision review round 1 (rv1.01) and written on its page at S3: are notes written before LB-318 shown to the people they name; why: t.01, hp.old-notes-reach-the-named |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.legal-activity-messages-column
why: the requester view's Messages list and its Reply were built by LB-318 and LB-523, and the book, the gaps and the findings still said nothing ran
decisions: [dec.2026-11-01.teams-and-roles-decide-visibility]
added: []
changed: [q.legal-activity-who-sees-a-reply-to-a-named-line, q.legal-activity-notes-before-lb-318-reach-the-named, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-activity.r.a-tagged-reply-moves-nothing, legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names]
removed: []
```

The rules keep the text the book gives them today. The question is in full on its page,
part-4-requests/legal-activity/legal-intake-add-note.md, section 8.

### part-4-requests/legal-activity/00-about.md, 9. Always-true rules

#### legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags · A Non-Legal reader's messages column is what they are tagged in, junior their own only, senior all their tags, and they may reply to it
**Where** the reader is on the Non-Legal team, **the system shall** show them, as the requester view's messages column, the lines of the request they are tagged in together with the document comments they are tagged in — a Junior Non-Legal only their own, a Senior Non-Legal everything they are tagged in — and **shall** let them reply to what it shows, per item and in both places alike; what that reply does to the request — nothing beyond landing — is legal-activity.r.a-tagged-reply-moves-nothing. **Where** the reader is on the Legal team, the whole thread stays theirs, as [legal-request.r.who-may-read-a-request](../legal-request/00-about.md) already gives it; which requests a reader has at all is their role's, per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.

#### legal-activity.r.a-tagged-reply-moves-nothing · A tagged person's reply is just a reply, and the waiting board stays the requester's
**When** a tagged Non-Legal reader replies to an item their messages column shows them, **the system shall** land the reply on that item's thread and move nothing of the request — not its status and not whose side the wait is on; the "Legal needs something from you" board stays the requester's own answer, the one reply that speaks to who is waited on, and is never the tagged person's reply path.

### part-4-requests/legal-activity/legal-intake-add-note.md, 2. Rules

#### legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names · A note that names the requester or a non-legal stakeholder reaches that person
**When** an internal note names the person who asked or a stakeholder who holds no Legal role, **the system shall** show that note to that person, and to nobody else outside legal, in the requester view of the request under Messages, and **shall** let them reply to it there; a person outside legal whom the note does not name **shall not** be shown it.
