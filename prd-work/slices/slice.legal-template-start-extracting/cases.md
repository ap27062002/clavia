---
id: cases.legal-template-start-extracting
kind: cases
slice: slice.legal-template-start-extracting
change: chg.2026-11-30.start-extracting-as-built
status: draft
---

# Cases: slice.legal-template-start-extracting

## 1. What changes
New Template → Extract from signed contracts opens a dialog that takes signed contracts and a note; Continue in Chat opens a chat and starts the Extract run. The rest of the run is in the three later Extract slices.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.start-extracting | legal-template | create | the slice's action | yes |

## 3. Ripple rows
None: starting stores nothing itself; what is written is on legal-template.extract-build-and-reply.

## 4. Part-way rows
None: a run belongs to one person's chat; nobody else is inside it.

## 5. Step kind rows
None: no step kinds change.

## 6. History rows
None: starting writes no history; the created line is written by legal-template.extract-build-and-reply.r.makes-one-draft-per-group.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-extracting.k.who-may | other | happy path and not allowed | refuse outside the Legal roles | block | refused in the API and again in an open dialog | none | two-way | see legal-template.start-extracting.r.who-may |
| legal-template.start-extracting.k.server-check | other | not allowed, with no screen | the server refuses | block | the in-memory API checks allow('describe'); the real automation must too | none | two-way | see legal-template.start-extracting.r.who-may |
| legal-template.start-extracting.k.empty-input | other | empty input | Continue in Chat stays off until a contract is added | block | the API refuses an empty list as well | none | two-way | see legal-template.start-extracting.r.continue-in-chat-opens-a-chat |
| legal-template.start-extracting.k.file-sources | other | bad input | PDF, DOC, DOCX only; scans taken | block | other types are refused as added | none | two-way | see legal-template.start-extracting.r.only-pdf-doc-docx-scans-included |
| legal-template.start-extracting.k.input-while-busy | other | two at once | a typed message stays in the box | keep | the chat thread's own rule | none | two-way | see chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.start-extracting.k.part-done | other | half-done step | Stop here makes nothing for that template | keep | handled in the build step | none | two-way | see legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.start-extracting.k.deleted-link | other | linked thing gone | a deleted Repository pick is left out | clear | handled in the check step | none | two-way | see legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.start-extracting.k.read-cap | other | too many | n/a: Extract reads exactly the contracts added | keep | no list is read in pages | none | two-way | see legal-template.start-extracting.k.read-cap |
| legal-template.start-extracting.k.same-time | other | two at once | two runs are two chats | keep | each run is its own chat | none | two-way | see legal-template.extract-build-and-reply.x.two-msas-two-laws |
| screen states | other | screen | dialog empty (Continue off), files listed, refusal toast | keep | the dialog draws all three | none | two-way | see legal-template.start-extracting.r.continue-in-chat-opens-a-chat |

## 8. Questions
None: no book questions; the build's own open points are in questions.md.
