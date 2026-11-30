---
id: book.answer-legal-review-comment-reopen
kind: generated
title: What happens when someone does this: Reopen a resolved comment thread on a review-table answer
status: generated
---

# What happens when: Reopen a resolved comment thread on a review-table answer

Action `legal-review-comment.reopen`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/reopen.md](../part-10-review-tables/legal-review-comment/reopen.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Resolved, which reopens" on Comments and History panel (ours: each Resolved thread, in the tick's place); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the reopened a comment kind on Answer history events.
- **Where the code starts it:** `screen.review-side-panel.reopen`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Resolved thread shows Resolved where an open one shows its tick; pressing it reopens the thread. The same
people who may resolve a thread may reopen it: its author, the owner, Edit people and Legal Admins. The thread is
Open again, no longer faded, counted on the cell's comment mark and under Open. Thread reopened shows with Undo,
and the answer's History gains reopened a comment. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/reopen.md](../part-10-review-tables/legal-review-comment/reopen.md))

## 2. Rules it follows

#### legal-review-comment.reopen.r.reopening-opens-the-thread-again · Reopening makes the thread Open again
**When** a person who may reopen it presses Resolved on a Resolved thread, **the system shall** set the thread Open, show it unfaded under Open, count it again on the cell's comment mark, write reopened a comment in the answer's History, and say Thread reopened with Undo; its author, words, mentions and replies stay as they were.
- Status: decided.
- Example legal-review-comment.reopen.x.grace-reopens-sams-thread: Given Sam's thread on Brightline's Liability cap is Resolved; Grace is the owner. When Grace presses Resolved on it, presses Undo, then presses Resolved again and leaves it. Then Thread reopened shows with Undo; Undo sets it Resolved, and the second press opens it again; the thread is unfaded under Open, and the cell's comment mark counts it; read back: Matt reopens the panel; Sam's thread is under Open, and the answer's History has Grace reopened a comment.

#### legal-review-comment.reopen.r.who-reopens · Only the author, the owner, Edit people and Legal Admins reopen
**If** a person who neither wrote the thread nor is its table's owner, an Edit person or a Legal Admin tries to reopen it, or the table is archived, **then the system shall** show Resolved to them as a mark they cannot press, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.is-owner](../part-10-review-tables/legal-review-table/00-about.md) (is the owner): the person is the table's owner (legal-review-table.f.owner)
- Uses the test [legal-review-table.c.is-legal-admin](../part-10-review-tables/legal-review-table/00-about.md) (is a Legal Admin): the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.reopen.x.sam-cannot-reopen-grace-s-thread: Given Grace's thread on Kestrel's Notice period is Resolved; Sam has View. When Sam looks at it, and a reopen call is sent to the server in his name. Then Resolved shows as a mark he cannot press; the call is refused and the thread stays Resolved; read back: Grace reopens the panel; the thread is still under Resolved.
- Example legal-review-comment.reopen.x.grace-reopens-sams-thread: Given Sam's thread on Brightline's Liability cap is Resolved; Grace is the owner. When Grace presses Resolved on it, presses Undo, then presses Resolved again and leaves it. Then Thread reopened shows with Undo; Undo sets it Resolved, and the second press opens it again; the thread is unfaded under Open, and the cell's comment mark counts it; read back: Matt reopens the panel; Sam's thread is under Open, and the answer's History has Grace reopened a comment.

#### legal-review-comment.reopen.r.undo-resolves-it-again · Undo resolves the thread again
**When** the person presses Undo on Thread reopened, within its 10 seconds, **the system shall** set the thread Resolved again, as it was.
- Status: decided.
- Example legal-review-comment.reopen.x.grace-reopens-sams-thread: Given Sam's thread on Brightline's Liability cap is Resolved; Grace is the owner. When Grace presses Resolved on it, presses Undo, then presses Resolved again and leaves it. Then Thread reopened shows with Undo; Undo sets it Resolved, and the second press opens it again; the thread is unfaded under Open, and the cell's comment mark counts it; read back: Matt reopens the panel; Sam's thread is under Open, and the answer's History has Grace reopened a comment.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value and review state stay as they were; its comment mark counts one more open thread.
  - Rule [legal-review-comment.reopen.r.reopening-opens-the-thread-again](../part-10-review-tables/legal-review-comment/reopen.md) · Reopening makes the thread Open again (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- reopened a comment (kind.legal-review-answer-event.reopened-a-comment): the reopened a comment kind on Answer history events. Home: [kind.legal-review-answer-event.reopened-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

History types it writes, and the triggers that listen to them:

- reopened a comment (kind.legal-review-answer-event.reopened-a-comment). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type reopened a comment (kind.legal-review-answer-event.reopened-a-comment); see [kind.legal-review-answer-event.reopened-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: n/a, threads show live without a reload (the request's section 29); a thread reopened by someone else turns unfaded in the open panel, and nothing typed is lost.
- **copy**: n/a, a thread is never copied.
- **deleted-link**: n/a, a thread with nothing left is gone from the panel, so there is nothing to reopen; one whose first comment is deleted keeps its replies and reopens as any other.
- **empty-input**: n/a, Resolved takes no input; it acts on the thread it is on.
- **outside**: n/a, reopening tells nobody and sends nothing out of the app.
- **read-cap**: n/a, it reads the one thread and its answer; no list of rows is read.
- **same-time**: n/a, two people who reopen one thread at once leave it Open; the second finds nothing to change and writes no second line.
- **server-check**: [legal-review-comment.reopen.r.who-reopens](../part-10-review-tables/legal-review-comment/reopen.md) · Only the author, the owner, Edit people and Legal Admins reopen (decided).
- **time**: [legal-review-comment.reopen.r.undo-resolves-it-again](../part-10-review-tables/legal-review-comment/reopen.md) · Undo resolves the thread again (decided).
- **who-may**: [legal-review-comment.reopen.r.who-reopens](../part-10-review-tables/legal-review-comment/reopen.md) · Only the author, the owner, Edit people and Legal Admins reopen (decided).

## 8. Where the screen says something else

- screen.review-side-panel.reopen shows: Thread reopened. What really happens: the thread is Open again for everyone and counted on the cell's comment mark; Undo for 10 seconds resolves it again (rule [legal-review-comment.reopen.r.reopening-opens-the-thread-again](../part-10-review-tables/legal-review-comment/reopen.md)).
- screen.review-side-panel.reopen shows: Resolved. What really happens: for the author, the owner, Edit and Legal Admins it reopens the thread; for everyone else it only says the thread is settled (rule [legal-review-comment.reopen.r.who-reopens](../part-10-review-tables/legal-review-comment/reopen.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
