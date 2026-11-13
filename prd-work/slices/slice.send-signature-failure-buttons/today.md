---
slice: slice.send-signature-failure-buttons
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb631
made_at: 2026-11-13T14:10:00Z
status: draft
slice_kind: bug
---

# Today: a refused send for signature puts Try again and Close at the bottom left

The code was read on origin/main a71063af and later, before the LB-631 PR.

## 1. The ask
> 1. Before checking if the redlines are resolved or not it tries to open the docusign page, ideally should
> be the other way round. It should not allow to open docusign if redlines not sorted.
> 2. The modal's try again and close button should be in the bottom right instead of bottom left.

(Atlas LB-631, "Send for Signature Flow Issues", Hitansh Chandra, under LB-270. Tested on Orbit; the
reporter answered "Orbit and bottom right". The recording, 10 s, made 2026-11-13 02:39: on RQ-2101, Send for
Signature on "Master Services Agreement — short form" v3, Open in DocuSign; a blank tab "Making the DocuSign
draft…" opens, then the dialog shows "Preparing the document" red with "Accept or reject the tracked changes
… before sending it for signature." and Try again and Close at the bottom left.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.failure-buttons-left | rule-differs | legal-request.r.the-send-hands-the-documents-to-docusign | a refused handoff shows Try again and Close at the card's bottom left |

Seeds: legal-request.r.the-send-hands-the-documents-to-docusign (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request.r.the-send-hands-the-documents-to-docusign | part-4-requests/legal-request/00-about.md | reads | seed; says nothing of a refused handoff | t.01, t.02 |
| screen.request-page.send-signature-send | screens/part-4-requests.md | reads | the dialog's own send button, bottom right of its footer | t.02 |
| feat.every-version-editable.scope.signing | part-4-requests/feature-every-version-editable.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | `send` runs the handoff in the working card and opens DocuSign only after it returns a draft (`openDocuSign(url)` after `runWork`) |
| fe:data/signing.ts | n/a | n/a | yes | `openDocuSign` is the only `window.open` of the flow |
| fe:clavia/shared/WorkingCard.tsx | n/a | n/a | yes | on a failure, `.wc-actions` holds Try again then Close |
| fe:clavia/clavia.css | n/a | n/a | yes | `.wc-actions` is left aligned, indented under the steps; shared by five working cards |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | the handoff refuses a version with tracked changes before any envelope is made |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | DocuSign is not opened before the tracked changes are checked: the handoff refuses first, and the tab opens only once a draft exists. Seen on localhost against orbit UAT, RQ-2101's MSA v3: the card turned red within 1 s and `window.open` was never called. The recording predates LB-616's #534 (merged 2026-11-12 23:40 IST). | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/SendForSignatureDialog.tsx "if (openDocuSign(url)) toast.success(draftSaid)" | yes |
| t.02 | On that refusal the card's Try again and Close sit at its bottom left, indented under the steps, not at the bottom right with the dialog's own buttons. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/clavia.css ".wc-actions { display: flex; gap: 8px; padding-left: 34px; }" | no |

## 5. Bug class
Book error: no row says where a refused send's buttons sit, nor that tracked changes refuse the send. A person
found it (QA on Orbit). Point 1 was a code error already fixed by LB-616 (#534). Fix: in the Send for
signature dialog alone, the failure's buttons sit bottom right, Close then Try again, as the dialog's own
Cancel and Open in DocuSign do. Brothers looked for: the other working cards with buttons. Upload a New
Version and Compare also stand in dialogs, and the request page's reading card and the chat's request card
stand in a page; they keep their place, as the ticket names this dialog only.
