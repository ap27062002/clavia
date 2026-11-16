---
slice: slice.request-page-doc-menu-one-void
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-890
made_at: 2026-11-16T08:20:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.lb-890-void-and-edit-only
skill_version: git:none files:e3b0c442
---

# Today: a document's ⋯ menu shows two voids while its envelope is out

Read on origin/main (53faf232). While the newest envelope carrying a document is out for signature,
the document's ⋯ menu drew Void and Edit (spec §10.5) and, since LB-540, Void signature request too.

## 1. The ask
> After sending a document for signature, we get two void option in three dots of document: 'Void and Edit' & 'Void Signature Request'.
> We only want - 'Void and Edit'

(Hitansh Chandra, QA, Atlas LB-890, 16 Nov 2026, with a screenshot.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.doc-menu-void-signature.gone | rule-differs | screen.request-page.doc-menu-void-signature | the menu drew both voids |

Seeds given to find_touched.py: screen.request-page.doc-menu-void-signature, screen.request-page.doc-menu-void-and-edit.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.doc-menu-void-signature | screens/part-4-requests.md | changes | seed and gap row; the item leaves the menu | t.02, t.04 |
| screen.request-page.doc-menu-void-and-edit | screens/part-4-requests.md | reads | the one void left, unchanged; its row is added by this change (the book had none) | t.01, t.04 |
| legal-request.r.void-needs-a-reason-signers-see | part-4-requests/legal-request/00-about.md | reads | added by reader: Void and Edit still asks the reason through the same dialog | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | builds the document's ⋯ menu, Void and Edit, and the LB-540 signing items |
| fe:clavia/intake/envelopeCard.ts | n/a | n/a | yes | docSigningMenu: which signing items the menu offers |
| fe:clavia/intake/envelopeCard.test.ts | n/a | n/a | yes | docSigningMenu's tests |
| fe:clavia/intake/SigningDialogs.tsx | n/a | n/a | yes | VoidDialog, shared by both voids on main |
| fe:clavia/clavia.css | n/a | n/a | yes | a comment naming the signing dialogs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Void and Edit is drawn while the document is out for signature and the person may work the request. | screen.request-page.doc-menu-void-and-edit | fe:clavia/intake/RequestPage.tsx "label: 'Void and Edit'" | yes |
| t.02 | On main the menu also drew Void signature request from docSigningMenu's `void`, for the assignee or a legal admin; after the fix the menu draws no second void. | screen.request-page.doc-menu-void-signature | fe:clavia/intake/RequestPage.tsx "No Void signature request (LB-890): Void and Edit above is the menu's one void" | no |
| t.03 | VoidDialog (a reason, sent to the signers) stays, used by Void and Edit. | legal-request.r.void-needs-a-reason-signers-see | fe:clavia/intake/SigningDialogs.tsx "document's Void and Edit, which goes on to the new version once it is voided." | yes |
| t.04 | Void and Edit's who-may is canWorkRequest: the assignee or a legal admin, the same circle as the removed item. | screen.request-page.doc-menu-void-and-edit | fe:clavia/intake/RequestPage.tsx "...(d.signing === 'out' && canWorkRequest(signedIn, r.assignee_user_id)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored; the item only opened a dialog | 0 |
| used-by | grep for docSigningMenu, VoidDialog, setVoiding in app/src: only RequestPage.tsx and envelopeCard.test.ts call them, both changed here; no hidden link | 0 |
| history | the void itself writes history through `Legal Intake \| DocuSign`; unchanged | 0 |
| timer | none | 0 |
| shared-code | VoidDialog is shared with Void and Edit and stays; envelopeActions().void still feeds nothing else after the fix | 0 |
| copy | grep "Void signature request" in app/src: only comments, updated | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | screen.request-page.doc-menu-void-signature | gone from the menu (dec.2026-11-16.void-and-edit-is-the-one-void) | main drew it | wrong-fact |

## 7. Already true?
Answer: no
- t.02: on origin/main the menu offered both voids (LB-890's screenshot).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. One side effect is written in prd-work/findings/part-4-requests.md (F-2026-11-16-6d23d8): no menu item voids without then asking for a new version.
