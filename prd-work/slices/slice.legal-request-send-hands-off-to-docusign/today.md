---
slice: slice.legal-request-send-hands-off-to-docusign
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-616
made_at: 2026-11-12T17:30:00Z
status: draft
slice_kind: feature
---

# Today: the Send dialog collects signers and sends the envelope itself

Read on origin/main (b469bf80). The Send for signature dialog drew a Documents box and, under it, a
Signers block: the other side, editable, starting from the counterparty's last signer or the
request's contact, and our company from Settings › Signing, locked for everyone but the assignee.
Send stayed off until every signer had a name and an email. Pressing it called
`Legal Intake | DocuSign` with `op: "send"` and the signers, and DocuSign emailed them at once.
Nobody was taken to DocuSign.

## 1. The ask
> when clicked on sent for signature - a modal should open which allows the user to select the documents he/she wants to send for signature as an envelope. Once they have selected the document, we should open DocuSign in a new link with a draft template which already has attached document

(Atlas LB-616, written by Hitansh Chandra and moved to Dev Todo by Apoorva Ankit. The book took the
PM's ruling in #525: prd-work/pm/request-2026-11-11-docusign-handoff.md.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-send-dialog-picks-documents-alone.collects-signers | rule-differs | legal-request.r.the-send-dialog-picks-documents-alone | the dialog asked for signers on both sides |
| rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.sends-itself | rule-differs | legal-request.r.the-send-hands-the-documents-to-docusign | the dialog sent the envelope with `op: "send"`; nobody went to DocuSign |

Seeds given to find_touched.py: legal-request.r.the-send-dialog-picks-documents-alone,
legal-request.r.the-send-hands-the-documents-to-docusign.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing of both seed rules; its envelope list keeps its shape | t.03 |
| legal-request.r.the-send-dialog-picks-documents-alone | part-4-requests/legal-request/00-about.md | reads | seed and gap row: the dialog asks for no signer | t.01, t.02 |
| legal-request.r.the-send-hands-the-documents-to-docusign | part-4-requests/legal-request/00-about.md | reads | seed and gap row: the send hands the documents over and opens DocuSign's prepare page | t.03, t.04 |
| screen.request-page.send-signature-send | screens/part-4-requests.md | reads | the dialog's button, whose words and quote change | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | the Documents box, the Signers block and the Send button |
| fe:clavia/intake/sendSignature.ts | n/a | n/a | yes | who signs, and what keeps Send off |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | opens the dialog and makes the call |
| fe:data/signing.ts | n/a | n/a | yes | the call to `Legal Intake \| DocuSign` |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_18.json | 18 | 18 | yes | `Legal Intake \| DocuSign`: op send; the handoff op is in uacode #60928, live on QA |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The dialog draws the other side's signers and our side's, and our side is locked for everyone but the assignee. | legal-request.r.the-send-dialog-picks-documents-alone | fe:clavia/intake/SendForSignatureDialog.tsx "Who signs for us comes from Settings › Signing. Only the request's assignee can change it here." | no |
| t.02 | Send stays off until every signer has a name and an email, and says so. | legal-request.r.the-send-dialog-picks-documents-alone | fe:clavia/intake/sendSignature.ts "if (!args.them.length) return 'Add a signer for the other side'" | no |
| t.03 | Pressing Send calls `Legal Intake \| DocuSign` with `op: "send"`, the signers and two levels. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:data/signing.ts "op: 'send'," | no |
| t.04 | Nothing opens DocuSign; the dialog closes on a toast. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/RequestPage.tsx "toast.success(sentSaid(picked.length))" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| other callers of the send | grep for `useSendForSignature` | RequestPage's Send again on an expired envelope: it keeps `op: "send"` to the same signers, which the PM's "rest all the flows remain same" leaves as it is |
| other readers of the signer helpers | grep for `theirSigners`, `ourSigners`, `memberSigner`, `membersToAdd`, `sendBlock`, `useCounterpartyRequests` | only the dialog and its tests; `signerProblem` is also read by the envelope card's Change signer, and stays |

## 6. Bug or feature
A feature: the PM changed the flow (2026-11-11). The book was right once #525 landed; the code is
the gap.
