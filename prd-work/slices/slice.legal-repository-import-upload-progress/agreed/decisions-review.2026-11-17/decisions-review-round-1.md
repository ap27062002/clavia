---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
judged: 6d755ae68843cbfec9a440d52719c5627148b061ba1f2dd3a3a20b497b1eed37
status: done
---

# Decision review, round 1: slice.legal-repository-import-upload-progress

One outcome: the one-way question q.legal-repository-import-cancel-takes-back-a-used-document. No decision
page names this slice, so there is no two-way door to re-test and no blind copy in `blind-doors/`.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
None: the slice has no two-way decision. The one outcome is a one-way question left for the PM; its door
tests were read only to see that the door is right (it is: deletes data and people part way are yes).

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## What was checked
- **Quote (step 3 / reference).** `prd-work/pm/request-2026-11-17-repository-upload-one-by-one.md` holds
  "Okay understood, let it be 1 by 1 and write to PRD", and the brief it approves says only "Cancel also
  removes the documents this upload had already added. \"Upload cancelled. Nothing was added.\" stays true."
  `dec.2026-11-17.upload-adds-files-one-by-one` says "Cancel takes back the documents the batch already
  added, so nothing of it stays." Neither names a shared, edited or downloaded document. The silent claim holds.
- **Silent claim, wider grep.** `prd-work/pm/answers.md` and every 2026-11-14 to 2026-11-17 Repository
  request were searched for "cancel": nothing on this case. answers.md does hold one nearby precedent,
  q.legal-request-signing-cancel-voids "ask first, then the cancel voids" (see rv1.02).
- **Step 4 code quote.** `app/src/clavia/repository/RepositoryUploads.tsx` line 18 holds "The files are added
  together when the batch ends". Right.
- **Step 2.** "over 2 minutes" is in `finders/code.md` code.4. Right. Who sees the document: per
  legal-repository-document.f.shared-with an uploaded document has no Viewers "until it is shared", and
  General access is "Restricted when the document is added" (legal-repository-document.f.general-access), so
  in the batch's minutes it is seen by the uploader, every Legal Admin, and only those an Editor shares it with.
- **Door.** One-way is right: the first option erases a document and any corrected field for good, and
  people with it open lose it. The card's other one-way words are consistent with legal-repository-document.history.none
  ("a person's delete writes no history").
- **Rule it blocks.** legal-repository-import.r.cancel-adds-nothing (`prd/part-6-vault/legal-repository-import/00-about.md`)
  already takes back "every document the batch had already added"; cases.md row
  legal-repository-document.delete.k.taken-back-by-cancel is `unknown` and names the question. The pick lands
  on that row once answered.
- **Part way.** A person with the document's page, the Share dialog or a field edit open when the take-back
  runs is covered by legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends (the
  delete page's deleted-link and changed-while-open rows), and a .zip being built by
  legal-repository-document.download-group.x.the-only-birch-document-is-deleted. Not a finding, provided the
  take-back is built as the same delete; step 6 could say so.
- **Law.** Step 8 n/a holds: the take-back erases, it copies and sends nothing; Share sends no message
  (legal-repository-document.share.k.outside "no one is emailed when a document is shared with them").

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-repository-import-cancel-takes-back-a-used-document | weak-proof | Step 10's Given cannot be set up: "When Ben, a Viewer, shares \"Orbit SOW\" with Lena". prd/part-6-vault/legal-repository-document/00-about.md legal-repository-document.r.viewer-and-editor: a Viewer "may open, read and download it and is not offered Share"; and an uploaded document's Viewers list is "Empty for an uploaded document until it is shared" (legal-repository-document.f.shared-with). The share must come from an Editor, for example Ben as a Legal Admin, and the proof should also cover a corrected field, which the question asks about and the proof does not. | yes | open |
| rv1.02 | q.legal-repository-import-cancel-takes-back-a-used-document | missing-option | No option asks first. A person's delete of the same document asks first and offers Undo (legal-repository-document.delete.r.asks-first; delete.md "Undo, while the message is on screen, puts the document back."), and the PM already chose ask-first for a cancel that destroys others' work: pm:answers.md "ask first, then the cancel voids". A fourth option, for example "When a document the batch added was already shared or changed, Cancel first says so and asks before taking it back", should be put to the PM; it changes the card's Cancel step and its words. | yes | open |
| rv1.03 | q.legal-repository-import-cancel-takes-back-a-used-document | unclear | The third option ("Keep every document already added") makes "Upload cancelled. Nothing was added." wrong (step 5 says so) but neither the option nor the ask gives the words that replace it, and the second option's "say so on the card" gives none either. If the PM picks either, a follow-up question on the card's words is needed. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely
  reason: the PM took the recommended option, and a Legal Admin who corrected the counterparty and shared a
  newly added document with a colleague lost both, with no trace and no warning, when the uploader pressed
  Cancel minutes later; the colleague's link reads as deleted. Does the outcome guard against it? No: step 9
  names this exact harm, but no option offered the PM a guard short of keeping the document (rv1.02), and
  the proof that would show the harm cannot be run as written (rv1.01).
