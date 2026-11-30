---
slice: slice.lb-1282-playbooks-empty-view-lines
bug: bug.playbooks-empty-view-second-lines
finder: finder-code-empty-state-lb1282
angle: by code
kind_of_miss: "a list screen's empty state says a title the book holds and a line under it the book never wrote"
---

# Hard parts found by reading: the code's own empty states

| place | why it may be the same miss |
|---|---|
| screen.request-page | fe:clavia/intake/RequestPage.tsx draws three empty states with a line under the title — No activity yet with Nothing has happened on this request yet.…, Nothing here yet with Documents and activity on this request will show here as they come in., and No documents yet with Upload the first one below.… — and no book row holds any of those lines |