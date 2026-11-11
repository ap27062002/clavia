---
nebula: 3
slug: "legal-document-propose-edit"
name: "Legal Document | Propose Edit"
summary: "Clavia's change to a request document goes into its live doc as tracked inserts and deletes in Clavia's name, for legal to accept or reject in Show changes. Legal only; refuses a read-only document; no new version. Rewords its own pending change; names anyone else's change in the way. LB-512, LB-536."
entities: [{"kind":"automation","name":"Legal Document | Propose Edit"}]
planIds: []
updatedAt: "2026-11-11T00:00:00.000Z"
---
Automation id `6aed5648ad938653b0173d49`, draft and deployed version 9 on orbit (2026-11-11). QA runs the same matching step
(deployed v4, its copy made non-standard until uacode#60725 ships it). Export: `backend/entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json`. Not linked to the Legal Brain
solution yet.

Book: `legal-document.propose-edits-by-chat` (rules `r.clavia-proposes-from-both-chats`, `r.who-may-ask`,
`r.words-inside-a-pending-change`, open for the PM).

## How Clavia reaches it
The `propose_edit` tool row `e_6aed59bddb79c46320a36416` (skill `clavia_request_assistant_skill`, so it is offered
after Clavia loads request-assistant). Skill record v7 tells Clavia to read a document with read_doc and to change it
only with propose_edit, never with edit_doc, finish_doc, create_doc or createDocxOrPdf. The row needs a share with
everyone (View) before people other than its owner get the tool.

## Input and output
- In: `documentId` (the `legal_document` id from get_request) and `edits: [{find, replace}]`. `find` is the words as
  the document reads them; `replace` the new words, empty to strike them.
- Out: `ok`, `error`, `message`, `documentId`, `requestId`, `requestNumber`, `title`, `artifactId`, `versionN`,
  `proposedCount`, `proposed`, `notProposed`. The ids are what a chat panel needs to open the request's own editor.

## What it does
1. Reads the document and checks the caller holds a Legal role, as `Legal Document | Add` checks.
2. Refuses, writing nothing, with the edit-in-place lines: not legal ("Only the legal team edits this document."),
   locked or signing state signed, out or expired ("Out for signature or signed, so it is read only."), no live doc
   ("This document was added before editing was ready. Upload it again as a new version to edit it here.").
3. Reads the live doc through `Legal Document | Doc API`: `GET /api/doc/<artifactId>` for the block ids, then
   `POST /read {mode: blocks}` for each block's hash.
4. For each edit, finds `find` exactly once. Words found nowhere, or more than once, are reported in `notProposed`
   with the reason. Words already inside a tracked change (LB-536):
   - wholly inside one of Clavia's own pending insertions: that change is reworded in place. Its strike and its
     insertion are written again with the caller and the time, because the app pairs them only while their authors
     match (`app/src/data/trackChanges.ts` sameAuthor), and a person's mark inside the insertion keeps its link
     (`data-in`). Changed back to the struck words, the change goes away;
   - inside anyone else's change, or in words Clavia proposed to remove: nothing is written, and the reason names
     whose change it is and what it adds or removes, with where legal settles it (Clavia's in Show changes, people's
     tracked edits from the More menu, `legal-document.accept-reject-change`);
   - running across a change's edge: refused, asking for the words before or after it.
5. Marks only the words that differ. Whole words shared at the start and the end stay unmarked; a cut is between
   words in both the old and the new words. The marks are the app's tracked-change form (`app/src/data/liveDocMd.ts`):
   `<del|ins data-by="<caller id>" data-name="Clavia" data-at="<epoch ms>" data-kind="clavia">`.
6. Writes all changed blocks in one `POST /ops` with `ifRev` and `ifHash`. A block somebody changed since the read is
   refused by the Doc API (`guard_mismatch`) and reported as "someone changed that paragraph just now; read it again
   and propose the change again". No version is added.

It does not use `Doc | Edit` (`6ada13c849e6d765f89219fa`), the platform tool behind edit_doc: that one posts the
generic document card and, when the asker owns the doc, moves `e_artifact_detail` / `e_artifact_doc` into the chat.

## Proof (orbit, 2026-11-06)
Test document "Mutual NDA" on RQ-1391, deleted afterwards.
- Direct runs: a phrase change marked only the changed words, the revision went up by one and the version count
  stayed the same; a whole sentence with only the date changed marked `1` → `15`; the same words twice were refused as
  already inside a proposed change; words not in the document, and a word that appears 19 times, were refused with
  the reason.
- Two proposals to one paragraph fired at the same moment: one landed, the other was refused with the re-read
  message, and the paragraph kept the first one's marks only.
- Live Clavia turns as the Ask chat sends them (`runtimeContext {legalRequestId}`) and as a New Chat naming RQ-1391:
  every edit request loaded request-assistant and called propose_edit (never edit_doc); "five years instead of three"
  marked only three → five; two changes in one message landed as two; a locked copy was refused with the read-only
  line and Clavia wrote nothing else; a document with no live doc was refused with its line.
- Replay of Apoorva Ankit's two edit turns (RQ-2003, RQ-2012) with the tool and skill v7: propose_edit 12 of 12
  (edit_doc 6 of 6 before), with minimal finds.
- Not run live: a caller without a Legal role (an app user cannot sign in from here); the refusal step was run with a
  non-legal caller's roles and returned the line above.

## Open
- A phrase that keeps words in its middle ("at least as protective as these" → "as protective as this Agreement") is
  marked as one strike and one insert, not word by word.
- Clavia sometimes passes the document id as read_doc's `artifact_id` first (a 404), then the right one.
- The chat panel (app) should open the request's own editor from `documentId` / `artifactId` in the output (LB-512).

## Proof (LB-536, 2026-11-11)
- Before: on QA, "change effective date to november 30" on RQ-1503, whose date was Clavia's pending "1 December
  2026", was refused twice ("not in the document as written, or only inside a change already proposed"). On orbit, 32
  of the newest 100 request documents had pending changes (26 with people's, 2 with Clavia's).
- The matching step alone, old against new on orbit's test runner, 19 cases: every plain edit wrote the same bytes;
  the changed cases are the rewording, the change going away, the new refusals, and words both plain and inside
  Clavia's change now counted twice.
- Orbit, direct runs on RQ-2048's Mutual NDA: "[Effective date]" to "30 November 2026", reworded to "1 December 2026",
  then back to "[Effective date]": the strike and insertion shared caller and time at each step, and the paragraph
  ended byte-identical to the start; no other paragraph moved and no version was added.
- QA, in the app's RQ-1503 Ask chat: the date was reworded to 30 November and back to 1 December; Show changes kept
  one change, shown "Just now", and the request's editor opened beside the chat.
