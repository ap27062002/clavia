---
id: book.answer-obj-lb-contract-review-clause-reject-all
kind: generated
title: What happens when someone does this: Reject every open suggestion on the web Review screen
status: generated
---

# What happens when: Reject every open suggestion on the web Review screen

Action `obj-lb-contract-review-clause.reject-all`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/obj-lb-contract-review-clause/reject-all.md](../part-7-contracts/obj-lb-contract-review-clause/reject-all.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** "Reject all" on Review (web) (target, no code yet: beside Accept all).
- **Where the code starts it:** `screen.web-review.reject-all`.
- **Its own rules:** 1 (1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person presses Reject all. Every open suggestion on the contract is dropped, as if Reject were pressed on each card. Nothing about it is decided yet, from a warning before it runs to the place the remaining words are kept.

(from [part-7-contracts/obj-lb-contract-review-clause/reject-all.md](../part-7-contracts/obj-lb-contract-review-clause/reject-all.md))

## 2. Rules it follows

#### obj-lb-contract-review-clause.reject-all.r.reject-all-drops-every-open-change · Reject all drops every open change, clause by clause
**When** a person presses Reject all, **the system shall** reject every open suggestion on the contract, as obj-lb-contract-review-clause.reject-suggestion.r.reject-drops-the-change does for one, and write one history row per change rejected. Where the text and the rows are kept is not decided.
- Status: unknown; open: q.obj-lb-contract-review-clause-where-redline-work-is-saved.
- Example obj-lb-contract-review-clause.reject-all.x.reject-all-on-req-149: Given REQ-149 has five open suggestions, three in clause 4 and two in clause 9. When a lawyer presses Reject all. Then all five changes are dropped, and the text reads as it did before them; no clause has open changes, so every Edit button is on; read back: reopening Review for REQ-149 shows no open card, and History lists five rejects.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-contract-review-clause.history.redline-line](../part-7-contracts/obj-lb-contract-review-clause/00-about.md): unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved): one history row per accept, reject, edit and restore, which the History list reads newest first. Today the decide-clause automation writes its one line to legal_activity, with the contract set and no clause key on it. Copies: obj-lb-contract-review-clause.f.heading. Name readable after the target is deleted: unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved). Kept for: unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved).

## 7. Other cases

- **call-fails**: [q.obj-lb-contract-review-clause-where-redline-work-is-saved](../part-7-contracts/obj-lb-contract-review-clause/00-about.md). Open question: Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too.
- **changed-while-open**: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- **copy**: n/a, rejecting changes never copies a clause.
- **input-while-busy**: n/a, not built yet; whether the control turns off while the save runs is the developers' call, under conv.not-built-yet.
- **outside**: n/a, nothing leaves Legal Brain; the counterparty sees nothing until a version is sent.
- **part-done**: [q.obj-lb-contract-review-clause-where-redline-work-is-saved](../part-7-contracts/obj-lb-contract-review-clause/00-about.md). Open question: Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too.
- **same-time**: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- **time**: n/a, it takes effect at once.
- **who-may**: [obj-lb-contract-review-clause.r.who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Only someone on the Legal side may start, decide or complete a review (today; open: q.obj-lb-contract-review-clause-who-may-redline).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- [obj-lb-contract-review-clause.r.who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Only someone on the Legal side may start, decide or complete a review (today; open: q.obj-lb-contract-review-clause-who-may-redline).

## 10. Open questions on the way

- [q.obj-lb-contract-review-clause-where-redline-work-is-saved](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (one-way door, open): Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too. If no answer: wait.
- [q.obj-lb-contract-review-clause-who-may-redline](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (one-way door, open): Who may accept, reject, edit and restore clauses on the web Review screen, and press Finish review? Since dec.2026-11-02.no-member-records no member row is read: the review automations and the screen let only a signed-in person on the Legal side start, decide or complete a review, and since dec.2026-11-19.side-and-level-roles-given-by-six-teams that gate reads the Legal access side role. Intake lets any signed-in user act (dec.2026-10-31.intake-people-are-platform-users). Is the Legal side who should redline? If no answer: wait.
- [q.obj-lb-contract-review-clause-two-people-same-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (two-way door, open): Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen? If no answer: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere.

See also: [the obj-lb-contract-review-clause page](../part-7-contracts/obj-lb-contract-review-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
