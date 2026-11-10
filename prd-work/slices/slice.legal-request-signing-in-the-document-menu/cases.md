---
id: cases.legal-request-signing-in-the-document-menu
kind: cases
slice: slice.legal-request-signing-in-the-document-menu
change: chg.2026-11-10.signing-moves-to-the-document-row-and-menu
status: draft
---

# Cases: slice.legal-request-signing-in-the-document-menu

## 1. What changes
The Signatures tab goes (LB-540). Each document row shows its newest envelope's chip, signers on hover and warnings; its ⋯ menu carries Change signer…, Send again, Download certificate and Void signature request beside Remind signers. The calls, their who-may and their messages are the tab's, unchanged.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.legal-intake-signing | legal_request envelopes | void, change_signer, send (Send again) | the same calls, started from the document's ⋯ menu instead of the tab's card | yes: legal-request rules on Void, Change signer, who may; screen rows doc-menu-* |
| no action (file save) | the certificate beside the signed copy | download | moved from the card to the ⋯ menu | yes: legal-request.r.the-certificate-stays-beside-the-signed-copy, screen.request-page.doc-menu-download-certificate |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.request-page.doc-signing-chip~legal-request.f.envelopes | ripple | legal-request.f.envelopes | n/a | n/a | read only: the row draws the envelope list as the tab did; nothing stored changes | none | two-way | fe:clavia/intake/envelopeCard.ts "export function docSigning(" |
| screen.request-page.doc-menu-void-signature~legal-document.l.request | ripple | the envelope's documents | keep | keep | Void unlocks the documents exactly as from the tab (Legal Intake \| Signing, op void); no new link | none | two-way | fe:clavia/intake/RequestPage.tsx "label: 'Void signature request'" |

## 4. People part way through
| id | state | answer | what happens to the person | source |
|---|---|---|---|---|
| screen.request-page.tab-signatures~tab-open-now | someone has the Signatures tab open, or a link with ?tab=sign, when the new build loads | keep | the page opens on Documents, where the same envelope's chip and actions are | dec.2026-11-10.signing-moves-to-the-document-row-and-menu |
| screen.request-page.doc-menu-void-signature~envelope-out | an envelope is out when the build changes | keep | it keeps going; whoever may manage it finds Remind, Change signer… and Void on each of its documents' ⋯ menu | dec.2026-11-10.signing-moves-to-the-document-row-and-menu |

## 5. Other cases
| id | case | answer |
|---|---|---|
| screen.request-page.doc-signing-chip.k.many-envelopes | a document was sent more than once | the row speaks for the newest envelope carrying it; older ones are in Activity |
| screen.request-page.doc-signing-chip.k.many-documents | one envelope carries two documents | both rows show the same chip and offer the same actions; acting on one acts on the envelope |
| screen.request-page.doc-signing-chip.k.voided | the newest envelope is voided | no chip and no warning: the documents are unlocked; the reason is in Activity |
| screen.request-page.doc-signing-chip.k.declined | the newest envelope is declined | no chip; the decline line with its reason under the name |
| screen.request-page.doc-menu-change-signer.k.one-or-many | one signer may be changed, or several | one: the dialog opens on them; several: the dialog asks which first |
| screen.request-page.doc-menu-change-signer.k.not-allowed | a lawyer who is not the assignee, or anyone outside legal | no Change signer…, Send again or Void; the bounce line shows without its Change signer |
| screen.request-page.doc-menu-change-signer.k.fails | DocuSign refuses the change | the dialog stays open with the reason (as on the tab) |
| screen.request-page.doc-menu-void-signature.k.empty-input | Void with no reason | refused in the dialog: Write a reason. The signers are sent it. |
| screen.request-page.doc-menu-send-again.k.two-at-once | Send again pressed twice | off while it is sending |
| screen.request-page.doc-menu-download-certificate.k.none-kept | signed before certificates were kept | the item is off, tipped This envelope completed before certificates were kept |
| screen.request-page.tab-signatures.k.direct-link | ?tab=sign in an old link | opens Documents |
| screen.request-page.doc-signing-chip.k.history | history row | n/a: nothing new is written; the calls write the Activity lines they wrote from the tab |
