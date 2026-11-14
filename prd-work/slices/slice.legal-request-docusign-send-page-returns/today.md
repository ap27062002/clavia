---
slice: slice.legal-request-docusign-send-page-returns
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-620
made_at: 2026-11-14T09:30:00Z
status: draft
slice_kind: bug
---

# Today: a send from DocuSign shows late on the request page

Read on origin/main (7381b68f). Since LB-620's backend (Legal Intake | DocuSign actions v10, live on
QA 2026-11-14), the handoff answers with DocuSign's send page, a one-time link that needs no DocuSign
login, and after Send, Save or Cancel DocuSign returns that tab to the request page with
`dsEnv`, `envelopeId` and `event` in the address.

## 1. The ask
> The backend part is done. The app needs three changes so Out for signature shows at once every time, and two smaller ones.

(LB-620 UI asks, from the backend team, 2026-11-14, shared by Harshal Kotti in chat. #610 took the
same-tab ask; on 2026-11-15 Harshal chose a new tab again, opened at the click so no browser blocks it.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.send-shows-late | rule-differs | legal-request.r.the-send-hands-the-documents-to-docusign | reads DocuSign on coming back before Send; reads nothing when DocuSign returns with event=Send; reuses the one-time link; shows signatures only after a reload |

Seeds given to find_touched.py: the slice's gap rows.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing of the seed rule; its envelopes keep their shape | t.01 |
| legal-request.r.the-send-hands-the-documents-to-docusign | part-4-requests/legal-request/00-about.md | reads | seed and gap row: the app follows the envelope after the handoff | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the handoff, the read on coming back, the address |
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | opens DocuSign or offers its link |
| fe:data/signing.ts | n/a | n/a | yes | `useDocuSignHandoff`, `useEnvelopeSync`, `openDocuSign` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Coming back to the tab after a handoff reads DocuSign once, even before Send. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/RequestPage.tsx "syncEnvelope(handedOff.requestId, handedOff.envelopeId)" | no |
| t.02 | The page does nothing with `event` or `dsEnv` in the address. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/RequestPage.tsx "const [params, setParams] = useSearchParams()" | no |
| t.03 | The toast keeps DocuSign's link until it is closed and opens it on every click. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/SendForSignatureDialog.tsx "duration: Infinity" | no |
| t.04 | An open page re-reads the request only on a person's action. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/RequestPage.tsx "refresh(ENTITY.legalDocument, ENTITY.legalComment)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| other readers of DocuSign | grep for `useEnvelopeSync` | only the request page |
| other openers of the link | grep for `openDocuSign` | only the Send dialog |

## 6. Bug or feature
A code error. The book says the app follows the envelope and the status moves when DocuSign reports
it sent; the code read DocuSign at the wrong moment and missed the moment DocuSign gives. The book
needs no rule change; the toast words on a Save, Cancel or closed session come from the LB-620 asks
and wait for the PM's confirmation.
