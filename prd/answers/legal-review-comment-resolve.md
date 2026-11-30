---
id: book.answer-legal-review-comment-resolve
kind: generated
title: What happens when someone does this: Resolve a comment thread on a review-table answer
status: generated
---

# What happens when: Resolve a comment thread on a review-table answer

Action `legal-review-comment.resolve`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/resolve.md](../part-10-review-tables/legal-review-comment/resolve.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the resolve tick" on Comments and History panel (ours: each Open thread); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the resolved a comment kind on Answer history events.
- **Where the code starts it:** `screen.review-side-panel.resolve`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When the point of a thread is settled, its author, the owner, an Edit person or a Legal Admin presses the
resolve tick on the thread in the Comments tab. The thread becomes Resolved: it is listed faded, under Resolved,
and no longer counts on the cell's comment mark or under Open. Thread resolved shows with Undo, and the answer's
History gains resolved a comment. Reopen takes it back (legal-review-comment.reopen). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/resolve.md](../part-10-review-tables/legal-review-comment/resolve.md))

## 2. Rules it follows

#### legal-review-comment.resolve.r.resolving-settles-the-thread · Resolving a thread makes it Resolved, faded
**When** a person who may resolve it presses the resolve tick on an Open thread, **the system shall** set the thread Resolved, list it faded under Resolved, take it off the open count of the cell's comment mark, write resolved a comment in the answer's History, and say Thread resolved with Undo; its author, words and mentions stay as they were.
- Status: decided.
- Example legal-review-comment.resolve.x.matt-resolves-the-cap-thread: Given Brightline's Liability cap has 2 open threads, Matt's and Sam's; the cell's comment mark says 2 comments; Matt has Edit. When Matt presses the resolve tick on Sam's thread, then presses Undo, then resolves it again and leaves it. Then Thread resolved shows with Undo; Undo puts Sam's thread back to Open, and the second resolve sets it Resolved again; Sam's thread is faded and listed under Resolved; Open counts 1, and the comment mark says 1 comment; read back: Grace reopens the panel; Resolved 1 shows Sam's thread faded, and the answer's History has Matt resolved a comment.

#### legal-review-comment.resolve.r.who-resolves · Only the author, the owner, Edit people and Legal Admins resolve
**If** anyone else (a View or Review person who did not write the thread, or anyone while the table is archived) tries to resolve a thread, **then the system shall** show them no resolve tick and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.is-owner](../part-10-review-tables/legal-review-table/00-about.md) (is the owner): the person is the table's owner (legal-review-table.f.owner)
- Uses the test [legal-review-table.c.is-legal-admin](../part-10-review-tables/legal-review-table/00-about.md) (is a Legal Admin): the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.resolve.x.lena-cannot-resolve-matts-thread: Given Matt's thread on Brightline's Liability cap is open; Lena has Review. When Lena opens the thread, and a resolve call is sent to the server in her name. Then no resolve tick shows to her; the call is refused and the thread stays Open; read back: Matt reopens the panel; his thread is still under Open.
- Example legal-review-comment.resolve.x.sam-resolves-his-own: Given Sam, who has View, wrote a thread on Pylon's Cap amount. When Sam presses the resolve tick on his own thread. Then the thread is Resolved, as its author may; read back: Lena opens the panel; Sam's thread is faded under Resolved.

#### legal-review-comment.resolve.r.undo-puts-it-back-to-open · Undo puts the thread back to Open
**When** the person presses Undo on Thread resolved, within its 10 seconds, **the system shall** put the thread back to Open, where it was.
- Status: decided.
- Example legal-review-comment.resolve.x.matt-resolves-the-cap-thread: Given Brightline's Liability cap has 2 open threads, Matt's and Sam's; the cell's comment mark says 2 comments; Matt has Edit. When Matt presses the resolve tick on Sam's thread, then presses Undo, then resolves it again and leaves it. Then Thread resolved shows with Undo; Undo puts Sam's thread back to Open, and the second resolve sets it Resolved again; Sam's thread is faded and listed under Resolved; Open counts 1, and the comment mark says 1 comment; read back: Grace reopens the panel; Resolved 1 shows Sam's thread faded, and the answer's History has Matt resolved a comment.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value and review state stay as they were; its comment mark counts one fewer open thread.
  - Rule [legal-review-comment.resolve.r.resolving-settles-the-thread](../part-10-review-tables/legal-review-comment/resolve.md) · Resolving a thread makes it Resolved, faded (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- resolved a comment (kind.legal-review-answer-event.resolved-a-comment): the resolved a comment kind on Answer history events. Home: [kind.legal-review-answer-event.resolved-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

History types it writes, and the triggers that listen to them:

- resolved a comment (kind.legal-review-answer-event.resolved-a-comment). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type resolved a comment (kind.legal-review-answer-event.resolved-a-comment); see [kind.legal-review-answer-event.resolved-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: n/a, threads show live without a reload (the request's section 29); a thread resolved by someone else turns faded in the open panel, and nothing typed is lost.
- **copy**: n/a, a thread is never copied.
- **deleted-link**: n/a, a thread whose first comment is deleted keeps its replies and can still be resolved; one with nothing left is gone from the panel, so no tick is left to press.
- **empty-input**: n/a, the tick takes no input; it acts on the thread it is on.
- **outside**: n/a, resolving tells nobody and sends nothing out of the app.
- **read-cap**: n/a, it reads the one thread and its answer; no list of rows is read.
- **same-time**: n/a, two people who resolve one thread at once leave it Resolved; the second finds nothing to change and writes no second line.
- **server-check**: [legal-review-comment.resolve.r.who-resolves](../part-10-review-tables/legal-review-comment/resolve.md) · Only the author, the owner, Edit people and Legal Admins resolve (decided).
- **time**: [legal-review-comment.resolve.r.undo-puts-it-back-to-open](../part-10-review-tables/legal-review-comment/resolve.md) · Undo puts the thread back to Open (decided).
- **who-may**: [legal-review-comment.resolve.r.who-resolves](../part-10-review-tables/legal-review-comment/resolve.md) · Only the author, the owner, Edit people and Legal Admins resolve (decided).

## 8. Where the screen says something else

- screen.review-side-panel.resolve shows: Thread resolved. What really happens: the thread is Resolved for everyone, listed faded under Resolved and off the cell's open count; Undo for 10 seconds puts it back to Open (rule [legal-review-comment.resolve.r.resolving-settles-the-thread](../part-10-review-tables/legal-review-comment/resolve.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
