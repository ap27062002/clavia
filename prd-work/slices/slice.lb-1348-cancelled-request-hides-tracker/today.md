---
slice: slice.lb-1348-cancelled-request-hides-tracker
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1348-reader
made_at: 2026-11-29T18:14:00Z
status: draft
slice_kind: bug
---

# Today: a cancelled request still draws the tracker and the who-has-it line

The code was read on origin/main (9f4621e8a).

## 1. The ask
> once a request is cancelled, the requester's view hides the five-step tracker. It shows one line, This request was cancelled. It no longer says legal has it.

(Atlas LB-1348, decided by engineering on 2026-11-29 — Harshal Kotti — no PM answer
needed: pm:engineering-2026-11-29-lb-1348.md "the requester's view hides the five-step tracker".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.a-cancelled-request-shows-one-line.lb-1348 | rule-differs | legal-request.r.a-cancelled-request-shows-one-line | the requester view draws the five-step tracker and the who-has-it line on a cancelled request, and never says the request was cancelled (Atlas LB-1348) |

Seeds given to find_touched.py: legal-request.r.a-cancelled-request-shows-one-line.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of the seed rule; the status it waits on is its field | n/a: the thing page is not changed; the state section is t.04 |
| legal-request.r.a-cancelled-request-shows-one-line | part-4-requests/legal-request/00-about.md | changes | seed: the rule this slice adds to the book and makes the code follow | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequesterPortal.tsx | main | main | yes | the requester view: the who-has-it line, the tracker, the documents and the messages |
| fe:clavia/intake/cancelledRequest.ts | main | main | yes | added by this slice: the one line, and the reading of the stored status |
| fe:clavia/intake/whoHasIt.ts | main | main | yes | the line the cancelled request must not draw |
| fe:data/intakeRecords.ts | main | main | yes | `stagePath` (the five steps the tracker draws) and `REQUEST_STATUS_LABEL`, which holds `cancelled` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The requester view draws the five-step tracker whenever a stage index is stored, whatever the status is. | legal-request.r.a-cancelled-request-shows-one-line | fe:clavia/intake/RequesterPortal.tsx "typeof r.stage_index === 'number' && (" | no |
| t.02 | The requester view draws the who-has-it line — "X has this" or "Clavia has this", then "With legal" — for every request, cancelled ones included. | legal-request.r.a-cancelled-request-shows-one-line | fe:clavia/intake/RequesterPortal.tsx "{waiting ? <b>Waiting on you</b> : <span>With legal</span>}" | no |
| t.03 | The page has no branch on the status being `cancelled`: it never says the request was cancelled. | legal-request.r.a-cancelled-request-shows-one-line | fe:clavia/intake/RequesterPortal.tsx "const cancelled = isCancelledRequest(r)" | no |
| t.04 | The store declares `cancelled` among the request's statuses, so the value the branch reads is one a request can hold. | legal-request.s.cancelled | fe:data/intakeRecords.ts "cancelled: 'Cancelled'," | yes |

t.01 and t.02 are code errors: the book now holds the rule, and the code follows it. The branch the fix
adds reads the status through `cancelledRequest.ts`, so the same reading is testable without the screen.

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for this seed; grep app/src for 'cancelled' outside the status label | 0 |
| used-by | grep app/src for stage_index and whoHasIt: RequesterPortal.tsx (the tracker), RequestPage.tsx (the legal view, not this screen) | 0 |
| history | legal-request.r.* writes no history row; a status move writes its own activity line, which this slice does not change | 0 |
| timer | grep RequesterPortal.tsx and cancelledRequest.ts for setTimeout/setInterval: none | 0 |
| shared-code | grep app/src for whoHasIt: RequesterPortal.tsx only; grep app/src for stagePath: RequesterPortal.tsx and data/intakeRecords.ts | 0 |
| copy | grep app/src for 'has this' and 'With legal': RequesterPortal.tsx only, so no other copy of the line goes stale | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the branch reads one stored status and draws words; it writes nothing, links nothing and moves no
other screen.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-request.r.a-cancelled-request-shows-one-line | a cancelled request draws one line, not the tracker | the tracker is drawn whenever a stage index is stored | missing-in-book |
| d.02 | t.02 | legal-request.r.a-cancelled-request-shows-one-line | a cancelled request draws no who-has-it line | the line is drawn for every request | missing-in-book |
| d.03 | t.03 | legal-request.r.a-cancelled-request-shows-one-line | the page says the request was cancelled | the page never says it | missing-in-book |

d.01 to d.03 are the gap row's case and nothing else: the rule was written through write-prd in this
slice from engineering's own words, and the code now follows it.

## 7. Already true?
Answer: no
- t.01 and t.02: today the tracker and the who-has-it line are drawn on a cancelled request (d.01, d.02).
- t.03: no branch on the status exists, so the one line is never shown (d.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Nothing left to decide: the status, the line and what the page keeps drawing (number, title, documents, messages) are all engineering's own words of 2026-11-29 (pm:engineering-2026-11-29-lb-1348.md). | no | t.01, t.02, t.03 |
