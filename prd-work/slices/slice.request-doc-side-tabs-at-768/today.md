---
slice: slice.request-doc-side-tabs-at-768
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1420
made_at: 2026-11-28T14:20:00Z
status: draft
slice_kind: bug
---

# Today: at 768 the request's Ask about bar lies over the side pane's tabs

The code was read on origin/main (2026-11-28). The numbers are the QA run's (VITE_SIDE_PANE=1).

## 1. The ask
> At 768x900 the pane's tab strip (y 845, h 46) lies under the request's Ask about bar, so elementFromPoint at each tab is the textarea and a press on Ask Clavia is blocked.

(Atlas LB-1420, from the automated QA run of 2026-11-28, case qa.ui.request-doc-playbook-ask.skill-card-inside-pane-at-768.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.ask-in-pane.r.slash-opens-the-skill-library.side-tabs-under-ask-bar-at-768 | rule-differs | legal-document.ask-in-pane.r.slash-opens-the-skill-library | the Ask about bar covers the pane's tabs, so the Ask Clavia tab cannot be reached |

Seeds: legal-document.ask-in-pane.r.slash-opens-the-skill-library (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | part-4-requests/legal-document/ask-in-pane.md | reads | seed: "inside the pane and over the menu, never under it"; the skill library is reached only through the Ask Clavia tab | t.01 |
| feat.request-doc-playbook-ask.scope.ask-tab | part-4-requests/feature-request-doc-playbook-ask.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | main | main | yes | the dock (Ask about RQ-…) sits in .rqp-left; the side pane (CommentsPane) sits in .rqp-right, which gets has-cmts while it is open; show-doc is set only on the narrow page |
| fe:clavia/intake/CommentsPane.tsx | main | main | yes | the pane's tab strip (.rqp-cp-tabs: Playbook, Ask Clavia, Comments) is at the pane's foot |
| fe:clavia/clavia.css | main | main | yes | under the 960px container query .rqp-right lies over the request at z-index 5; .rqp-dock has z-index 6; the dock is hidden only when the changes column is open |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On the narrow page the dock floats over the document's foot, where the side pane's tabs are, so a press on a tab lands on the dock's text box. | legal-document.ask-in-pane.r.slash-opens-the-skill-library | fe:clavia/clavia.css ".rqp-dock { z-index: 6; }" | no |

## 5. Bug class
Code error: the book is right. The rule that hides the dock for the changes column on the narrow page now also hides it
while the side pane is open (.rqp-right.has-cmts), which has its own Ask box. The empty skill list seen in the run
("No skills available") is the tenant's skills, not this layout, and is not changed.
