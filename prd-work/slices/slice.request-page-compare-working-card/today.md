---
slice: slice.request-page-compare-working-card
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb559
made_at: 2026-11-10T16:30:00Z
status: draft
slice_kind: bug
---

# Today: the Compare wait on the request page is not the prototype's working card

The pane was read on origin/main (12858b89) before PR #455. The quotes are on the PR branch, where the Compare card
in the document pane is the shared working card (`clavia/shared/WorkingCard.tsx`). The prototype's PR #394
(2026-11-05) put the working card into `screen.request-page.compare-pending`; the app still drew LB-481's card.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.compare-pending.working-card | rule-differs | screen.request-page.compare-pending | the pane drew LB-481's own compare card, not the working card: Comparing v<a> with v<b> for two documents as for one, the version names shown from the start, and a step every 1.6 s (LB-559, LB-520) |

Seeds given to find_touched.py: the gap row's screen.request-page.compare-pending.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.compare-pending | screens/part-4-requests.md | changes | seed and gap row; its text is kept and the card must follow it; the PR adds a Built note saying what is built | t.01, t.02, t.03, t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/CompareWork.tsx | n/a | n/a | yes | added by reader: the pending row and the card in the document pane |
| fe:clavia/intake/compareRun.ts | n/a | n/a | yes | added by reader: the card's title, sub line, steps and beat |
| fe:clavia/shared/WorkingCard.tsx | n/a | n/a | yes | added by reader: the shared working card and its paced step hook |
| fe:clavia/shared/workingSteps.ts | n/a | n/a | yes | added by reader: each step's state and result, and the paced step |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: starts the compare and draws the row and the card |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the wc- classes of the working card |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | While a compare runs and the pane shows the same version, the pane draws the shared working card with the compare's title, sub line and steps. | screen.request-page.compare-pending | fe:clavia/intake/CompareWork.tsx "<WorkingCard title={work.head} sub={work.sub} steps={work.steps} at={at} />" | yes |
| t.02 | Two documents read Comparing <document> v<a> with <document> v<b>; one document reads Comparing v<a> with v<b> of <document>. | screen.request-page.compare-pending | fe:clavia/intake/compareRun.ts "head: two ? `Comparing ${sideA} with ${sideB}`" | yes |
| t.03 | Each Reading step shows its version name as its result only once it is ticked. | screen.request-page.compare-pending | fe:clavia/shared/workingSteps.ts "state === 'done' && s.meta ? s.meta : null" | yes |
| t.04 | The steps move on one every 1.1 s from when the compare began, and the last stays running until the answer comes. | screen.request-page.compare-pending | fe:clavia/intake/compareRun.ts "export const COMPARE_STEP_MS = 1100" | yes |
| t.05 | Lining up the clauses and Marking every change carry no result, because `Legal Document \| Compare` answers with no counts; the card has no Still working line and no Try again. | screen.request-page.compare-pending | fe:clavia/intake/compareRun.ts "the automation answers once with no counts" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the card keeps nothing; the compare's input is built by compareInput and is not changed | 0 |
| used-by | grep for WorkingCard, usePacedStep, CompareWorkCard, ComparePendingRow and compareWork in app/src: RequestPage.tsx and CompareWork.tsx only | 1 |
| history | the card writes no history row | 0 |
| timer | the paced step's setTimeout in usePacedStep | 1 |
| shared-code | WorkingCard and workingSteps are new and shared; Compare is their only caller today | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the request page | CompareWorkCard | RequestPage.tsx | the card shows only while the pane shows the version the compare began on; that check is not changed | screen.request-page.compare-pending | fe:clavia/intake/RequestPage.tsx "<CompareWorkCard work={workHere.work} startedAt={workHere.startedAt} />" |
| h.02 | timer | the working card | the step on show | usePacedStep | paced from when the run began, so a card drawn again picks up where it was; it stops at the last step | screen.request-page.compare-pending | fe:clavia/shared/WorkingCard.tsx "setTimeout(() => setNow(Date.now()), beatMs" |
| h.03 | shared-code | every later wait | WorkingCard | clavia/shared/WorkingCard.tsx | a change to the shared card moves every wait that uses it; today only Compare does | screen.request-page.compare-pending | fe:clavia/intake/CompareWork.tsx "import { WorkingCard, usePacedStep } from '@/clavia/shared/WorkingCard'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- What starts and ends the compare is as the book says; the card in the pane did not follow the row on origin/main, which is the gap row. The PR branch fixes it (t.01 to t.04).
- The row asked for the clause and change counts as results; `Legal Document | Compare` sends none, so the PR's Built note says those steps tick with no count (t.05). Whether Compare should return counts, and whether a Still working line belongs on this wait, are follow-ups in PR #455's body; neither is a book question on this row.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.
