---
id: book.answer-obj-lb-document-version-finish-review
kind: generated
title: What happens when someone does this: Finish a web review and save the reviewed text as a new version
status: generated
---

# What happens when: Finish a web review and save the reviewed text as a new version

Action `obj-lb-document-version.finish-review`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/obj-lb-document-version/finish-review.md](../part-7-contracts/obj-lb-document-version/finish-review.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** "Finish review" on Review (web) (target, no code yet: the screen's header).
- **Where the code starts it:** `screen.web-review.finish-review`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-document-version.l.document → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person presses Finish review on the web Review screen. Under the recommended answer to q.obj-lb-contract-review-clause-where-redline-work-is-saved, the reviewed text, with every accept, reject and edit in it, is saved as a new version of the contract's document, and no earlier version is changed. Until the Doc API answers (LB-76), the new version is text only; a .docx is made from it later. None of this is decided.

Today's screen has a different button, Complete review (fe:clavia/screens/ReviewScreen.tsx "Complete review"). It calls the review-complete automation, which refuses while any clause is ungraded and writes a first-pass summary; it saves no text (be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json "Completes the first pass of a contract review"). Whether Finish review is that button or a new one is q.obj-lb-document-version-finish-and-complete-review.

(from [part-7-contracts/obj-lb-document-version/finish-review.md](../part-7-contracts/obj-lb-document-version/finish-review.md))

## 2. Rules it follows

#### obj-lb-document-version.finish-review.r.finish-saves-a-new-version · Finish review saves the reviewed text as a new version
**When** a person presses Finish review, **the system shall** save the contract's reviewed text, with every accepted change and edit in it and every rejected change left out, as a new version of the contract's document, numbered one above the newest, and **shall not** change any earlier version. Where the text is taken from and what the version holds are not decided.
- Status: unknown; open: q.obj-lb-contract-review-clause-where-redline-work-is-saved.
- Example obj-lb-document-version.finish-review.x.v4-is-saved: Given REQ-149's document has versions v1, v2 and v3, and v3 (theirs) is the one under review; every suggestion is accepted or rejected, and clause 6 was edited. When a lawyer presses Finish review. Then a new version v4 is saved, holding the reviewed text, with the accepted changes and the edit in it; v1, v2 and v3 are unchanged; read back: the contract page lists v4 as the newest version, and Review opened again shows v4's text.

#### obj-lb-document-version.finish-review.r.open-changes-are-asked-about · Finishing with open suggestions
**If** a person presses Finish review while some suggestions are still open, **the system shall** do what the PM decides. The recommended answer is to refuse, naming how many changes are still open, so nothing is saved with an undecided change in it.
- Status: unknown; open: q.obj-lb-document-version-finish-and-complete-review.
- Example obj-lb-document-version.finish-review.x.two-open-changes: Given REQ-149 still has two open suggestion cards, both in clause 9. When a lawyer presses Finish review. Then under the recommended answer, nothing is saved, and the screen says two changes are still open.

#### obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version · Once the Doc API answers, the .docx is made from a saved version
**When** the Doc API answers again, **the system shall** make the .docx that is sent out from a saved version. Which version (the last one Finish review saved, or one a person picks) is not decided.
- Status: unknown; open: q.obj-lb-document-version-which-version-becomes-the-docx.
- Example obj-lb-document-version.finish-review.x.docx-from-v4: Given Finish review saved v4 of REQ-149's document while the Doc API was down, as text only; the Doc API now answers. When a lawyer asks for the reviewed contract as a file to send. Then under the recommended answer, a .docx is made from v4, and v4 is the version that goes out; read back: the contract page shows v4 with its file, and the file opens in Word with the text of v4.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-document-version.l.document** (obj-lb-document-version → n/a: a contract document, stored in `OBJ_lb_request_document`, which is a not-written row on features.md): **unknown**. The new version names the same document as the version under review; whether the document's own current-version number moves to it waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved.
  - Not decided: [q.obj-lb-contract-review-clause-where-redline-work-is-saved](../part-7-contracts/obj-lb-contract-review-clause/00-about.md). Open question: Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-document-version.history.finish-line](../part-7-contracts/obj-lb-document-version/00-about.md): one line in the review's redline history, saying the review was finished and naming the new version's number; the version row is not changed after it is saved. Where that line is kept waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved. Copies: obj-lb-document-version.f.number. Name readable after the target is deleted: n/a: nothing deletes a version. Kept for: unknown (q.obj-lb-contract-review-clause-where-redline-work-is-saved).

## 7. Other cases

- **changed-while-open**: [obj-lb-contract-review-clause.r.a-stale-redline-is-refused](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) · Two people deciding one clause at once (unknown; open: q.obj-lb-contract-review-clause-two-people-same-clause).
- **copy**: n/a, finishing makes one new version and copies no record.
- **input-while-busy**: n/a, not built yet; whether Finish review turns off while the save runs is the developers' call, under conv.not-built-yet.
- **outside**: [obj-lb-document-version.finish-review.x.docx-from-v4](../part-7-contracts/obj-lb-document-version/finish-review.md). Given Finish review saved v4 of REQ-149's document while the Doc API was down, as text only; the Doc API now answers. When a lawyer asks for the reviewed contract as a file to send. Then under the recommended answer, a .docx is made from v4, and v4 is the version that goes out; read back: the contract page shows v4 with its file, and the file opens in Word with the text of v4.
- **same-time**: [q.obj-lb-contract-review-clause-two-people-same-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md). Open question: Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen?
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
- [q.obj-lb-document-version-which-version-becomes-the-docx](../part-7-contracts/obj-lb-document-version/finish-review.md) (one-way door, open): While the Doc API is down, Finish review can save the reviewed text only as text. When the Doc API answers again, a .docx can be made from a saved version. Which version is the one sent out to the other side? If no answer: wait.
- [q.obj-lb-contract-review-clause-two-people-same-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md) (two-way door, open): Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen? If no answer: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere.
- [q.obj-lb-document-version-finish-and-complete-review](../part-7-contracts/obj-lb-document-version/finish-review.md) (two-way door, open): Today's Review has Complete review, which refuses while any clause is ungraded and writes a first-pass summary, and saves no text. The redline adds Finish review, which saves the reviewed text as a new version. Are they one button or two, and may Finish review run while suggestions are still open? If no answer: two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open.

See also: [the obj-lb-document-version page](../part-7-contracts/obj-lb-document-version/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
