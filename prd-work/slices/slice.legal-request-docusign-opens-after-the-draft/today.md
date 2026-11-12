---
slice: slice.legal-request-docusign-opens-after-the-draft
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-616-qa
made_at: 2026-11-12T18:00:00Z
status: draft
slice_kind: bug
---

# Today: Open in DocuSign opens a blank tab before the draft exists

Read on origin/main (3ed51201). Pressing Open in DocuSign opened a blank tab at once, while the
press was still the browser's gesture, then ran the handoff. On success it pointed that tab at the
draft's prepare page; on failure it closed the tab. So when the handoff failed, the person was taken
to an empty page and back to the request page before the error showed.

## 1. The ask
> First, I am navigated to new page, then I am brought back to the same page, and this error is shown. Shouldn't the behavior be maybe something like that? First, all this process goes on, and if successful, then I should be navigated

(Harshal Kotti, QA of LB-616 on RQ-1564 on QA, 2026-11-12, in chat.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.opens-a-tab-before-the-draft | rule-differs | legal-request.r.the-send-hands-the-documents-to-docusign | opens a blank tab before the draft exists and closes it on failure |

Seeds given to find_touched.py: the slice's gap rows (legal-request.r.the-send-hands-the-documents-to-docusign).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing of the seed rule | t.01 |
| legal-request.r.the-send-hands-the-documents-to-docusign | part-4-requests/legal-request/00-about.md | reads | seed and gap row: the person is taken to the prepare page of the draft DocuSign made | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | the press, the working card, the tab |
| fe:data/signing.ts | n/a | n/a | yes | `tabForDocuSign`, the blank tab |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The press opens a blank tab before the handoff runs. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/SendForSignatureDialog.tsx "const tab = tabForDocuSign()" | no |
| t.02 | A failed handoff closes that tab, and the error shows on the request page. | legal-request.r.the-send-hands-the-documents-to-docusign | fe:clavia/intake/SendForSignatureDialog.tsx "tab.drop()" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| other callers of the tab helper | grep for `tabForDocuSign` | only the Send dialog |

## 6. Bug or feature
A code error. The book says the person is taken to the prepare page of the draft DocuSign made, and
leaves which tab to the developers; a tab before the draft exists is not that page. The book needs no
change. The step that should have caught it: the build of LB-616 chose the pop-up-safe tab without
weighing a failed handoff.
