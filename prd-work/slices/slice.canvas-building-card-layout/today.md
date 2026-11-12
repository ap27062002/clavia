---
slice: slice.canvas-building-card-layout
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb610
made_at: 2026-11-12T09:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.canvas-building-card-layout
---

# Today: Building your request sits near the top, and its type step says read

The code was read on origin/main 5eab9d42; the quotes are on the PR branch.

## 1. The ask
> The building your request loading state should come in the centre of the request modal. After the line 'Working out the request type' remove the word read

(Atlas LB-610, Hitansh Chandra, in the description.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.open-request.building-card-centred-no-read | rule-differs | canvas.open-request.r.building-the-request-shows-the-working-card | the card sat 10vh from the top of the panel; the type step showed read until a type was known |

Seeds: canvas.open-request.r.building-the-request-shows-the-working-card.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.open-request.r.building-the-request-shows-the-working-card | part-1-chat/canvas/open-request.md | changes | seed; the rule says centred and no word after the type step | t.01, t.02 |
| canvas.open-request.x.the-first-message-builds-the-request | part-1-chat/canvas/open-request.md | changes | its example reads the same | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/waitCards.ts | n/a | n/a | yes | buildWork gives the card its steps |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | yes | BuildCard and the Sending card stand in `.rqart-wc` |
| fe:clavia/clavia.css | n/a | n/a | yes | `.rqart-wc` places the card in the panel |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The type step shows no word until the agent gives a type. | canvas.open-request.r.building-the-request-shows-the-working-card | fe:clavia/shared/waitCards.ts "{ label: 'Working out the request type', meta: type" | yes |
| t.02 | The card sits in the centre of the request panel, both ways. | canvas.open-request.r.building-the-request-shows-the-working-card | fe:clavia/clavia.css ".rqart-wc { display: grid; place-items: center; padding: 24px 16px; }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the card stores nothing | 0 |
| used-by | grep for rqart-wc and buildWork in app/src: rqart-wc has 2 places (Building, Sending), buildWork 1 caller | 0 |
| history | the card writes no history row | 0 |
| timer | the card's own pacing is unchanged | 0 |
| shared-code | the Sending … to legal card shares `.rqart-wc`, so it is centred too; it is the same rule's canvas | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no (t.01, t.02)
- On origin/main the card sat 10vh from the top and the type step said read, as the prototype and the book said. The PM's answer on LB-610 overrules the prototype.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
