---
slice: slice.lb-898-intake-back-keeps-filters
kind: today
from: code
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: today-reader-lb-898
made_at: 2026-11-16T10:00:00Z
status: draft
slice_kind: bug
bug_class: code error
book_change: chg.2026-11-16.lb-898-intake-back-keeps-filters
---

# Today: ← Intake on a request drops the list's view, filters and search

Read on origin/main. The Intake list keeps its view, filters and search in the address
(`/intake?view=following&status=waiting&q=acme`, read by `readListUrl`), as the book asks. A row
opens the request with a plain `navigate('/intake/<KEY>')`, and every way back from the request
(← Intake, both Back to Intake actions, the move after a delete) is `navigate('/intake')`, so the
list comes back on its default view with no filters and no search. The book is right; the code
throws the address away.

## 1. The ask
> On the Intake list, a user sets filters / search / view, opens a request, then clicks "← Intake".
> The list comes back reset. Expected: the list returns with the same view, filters and search.

(Atlas LB-898.)

| gap id | kind | book id | code does |
|---|---|---|---|
| (none filed) | rule-differs | legal-request.r.the-intake-list-loads-in-three-reads | ← Intake goes to plain /intake, so the view, filters and search are lost |

## 2. What the code does

| claim | code |
|---|---|
| the list keeps view, filters and search in the address | fe:clavia/intake/IntakeListScreen.tsx "THE VIEW, FILTERS AND SEARCH LIVE IN THE ADDRESS (LB-176)" |
| a row opens the request with no state | fe:clavia/intake/IntakeListScreen.tsx "rowHref={(r) => `/intake/${r.request_key}`}" |
| ← Intake goes to plain /intake | fe:clavia/intake/RequestPage.tsx "onClick={() => navigate('/intake')}" |
| the list's sort is not in the address | fe:clavia/intake/IntakeListScreen.tsx "const [sort, setSort] = useState<RequestSort | null>(null)" |

## 3. Why the book did not miss it
The rule says the list "shall keep the view, the filters and the search in the address". The code
broke it on the way back from a request. Class: code error. No book change.

## 4. Open, not in this slice
Sort lives only in React state, and the book does not name it. That needs a PM answer; it is not
changed here.
