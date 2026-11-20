---
id: book.answer-obj-lb-contract-review-clause-edit-clause
kind: generated
title: What happens when someone does this: Edit one clause's wording on the web Review screen
status: generated
---

# What happens when: Edit one clause's wording on the web Review screen

Action `obj-lb-contract-review-clause.edit-clause`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/obj-lb-contract-review-clause/edit-clause.md](../part-7-contracts/obj-lb-contract-review-clause/edit-clause.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** "Save" on Review (web) (target, no code yet: under a clause being edited).
- **Where the code starts it:** `screen.web-review.clause-edit-save`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person presses Edit on one clause, changes its words and saves. With Track changes on, the edit becomes its own suggestion card. With Track changes off, it replaces the text directly. Edit is off while the clause has open changes. Where the text is kept, who may edit, and whether an untracked edit is allowed at all are not decided.

(from [part-7-contracts/obj-lb-contract-review-clause/edit-clause.md](../part-7-contracts/obj-lb-contract-review-clause/edit-clause.md))

## 2. Rules it follows

#### obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause · An edit changes one clause's wording
**When** a person saves an edit to a clause, **the system shall** change only that clause's wording and write one history row naming the clause, the words before and the words after. Where the text and the row are kept is not decided.
- Status: unknown; open: q.obj-lb-contract-review-clause-where-redline-work-is-saved.
- Example obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-on: Given clause 6 of REQ-149, Governing law, has no open changes and reads "the laws of New York"; Track changes is on. When a lawyer presses Edit on clause 6, changes "New York" to "Delaware" and saves. Then clause 6 shows one new suggestion card: "New York" deleted, "Delaware" inserted; the text still reads "New York" until someone accepts the card; read back: reopening Review for REQ-149 shows the card still open, and History lists the edit.

#### obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes · Track changes decides whether an edit is a suggestion or a direct change
**When** a person saves an edit, **the system shall**, while Track changes is on, keep the edit as a new suggestion card that can be accepted or rejected like any other, and, while Track changes is off, put the new words straight into the text with no card. Whether the off way is allowed at all for a legal review is not decided.
- Status: unknown; open: q.obj-lb-contract-review-clause-untracked-edit-allowed.
- Example obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-on: Given clause 6 of REQ-149, Governing law, has no open changes and reads "the laws of New York"; Track changes is on. When a lawyer presses Edit on clause 6, changes "New York" to "Delaware" and saves. Then clause 6 shows one new suggestion card: "New York" deleted, "Delaware" inserted; the text still reads "New York" until someone accepts the card; read back: reopening Review for REQ-149 shows the card still open, and History lists the edit.
- Example obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-off: Given clause 6 of REQ-149 has no open changes and reads "the laws of New York"; Track changes is off. When a lawyer presses Edit on clause 6, changes "New York" to "Delaware" and saves. Then clause 6 reads "the laws of Delaware", with no mark and no card, if an untracked edit is allowed; read back: reopening Review for REQ-149 shows "Delaware", and History lists the edit with the words before and after.

#### obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes · Edit is off while a clause has open changes
**While** a clause has open changes (obj-lb-contract-review-clause.c.has-open-changes), **the system shall** keep that clause's Edit control off, so open suggestions are accepted or rejected before anyone types over them. What makes a change open waits on where suggestions are kept.
- Status: unknown; open: q.obj-lb-contract-review-clause-where-redline-work-is-saved.
- Example obj-lb-contract-review-clause.edit-clause.x.edit-is-off-while-a-card-is-open: Given clause 4 of REQ-149 has one open suggestion card. When a lawyer looks for Edit on clause 4. Then Edit on clause 4 is off; once the card is accepted or rejected, Edit on clause 4 turns on; read back: reopening Review for REQ-149 after the accept shows Edit on clause 4 on.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-contract-review-clause.history.redline-line](../part-7-contracts/obj-lb-contract-review-clause/00-about.md): unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved): one history row per accept, reject, edit and restore, which the History list reads newest first. Today the decide-clause automation writes its one line to legal_activity, with the contract set and no clause key on it. Copies: obj-lb-contract-review-clause.f.heading. Name readable after the target is deleted: unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved). Kept for: unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved).

## 7. Other cases

- **changed-while-open**: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- **copy**: n/a, editing never copies a clause.
- **input-while-busy**: n/a, not built yet; whether the control turns off while the save runs is the developers' call, under conv.not-built-yet.
- **outside**: n/a, nothing leaves Legal Brain; the counterparty sees nothing until a version is sent.
- **same-time**: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- **time**: n/a, it takes effect at once.
- **who-may**: [obj-lb-contract-review-clause.r.who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Only someone on the Legal side may start, decide or complete a review (today; open: q.obj-lb-contract-review-clause-who-may-redline).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- [obj-lb-contract-review-clause.r.who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Only someone on the Legal side may start, decide or complete a review (today; open: q.obj-lb-contract-review-clause-who-may-redline).

## 10. Open questions on the way

- [q.obj-lb-contract-review-clause-untracked-edit-allowed](../part-7-contracts/obj-lb-contract-review-clause/edit-clause.md) (one-way door, open): On the web Review screen, Track changes off would let a person change a clause's words with no suggestion card and no mark, so the other side would see the new words but not that they changed. Is an untracked edit allowed at all in a legal review? If no answer: wait.
- [q.obj-lb-contract-review-clause-where-redline-work-is-saved](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (one-way door, open): Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too. If no answer: wait.
- [q.obj-lb-contract-review-clause-who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (one-way door, open): Who may accept, reject, edit and restore clauses on the web Review screen, and press Finish review? Since dec.2026-11-02.no-member-records no member row is read: the review automations and the screen let only a signed-in person on the Legal side start, decide or complete a review, and since dec.2026-11-19.side-and-level-roles-given-by-six-teams that gate reads the Legal access side role. Intake lets any signed-in user act (dec.2026-10-31.intake-people-are-platform-users). Is the Legal side who should redline? If no answer: wait.
- [q.obj-lb-contract-review-clause-two-people-same-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (two-way door, open): Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen? If no answer: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere.

See also: [the obj-lb-contract-review-clause page](../part-7-contracts/obj-lb-contract-review-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
