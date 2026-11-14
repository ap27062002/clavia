---
id: cases.repository-list-filters
kind: cases
slice: slice.repository-list-filters
change: chg.2026-11-14.repository-list-filters
status: draft
---

# Cases: slice.repository-list-filters

## 1. What changes
the Repository list's filter chips follow their six controls and the two rules they name

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.repository-list.k.ticked-value-no-document-has | other | legal-repository-document.r.a-chip-offers-only-values-in-use | a chip lists only values at least one added document has | unknown | today.md d.01, hp.a-ticked-value-no-document-has: the book and the request say a value no document has is not offered, and the code offers a ticked one with 0; how a value ticked in an older address comes off is not said; screen words only, so no data, send, delete, permission or part-way door; the PM decides | q.repository-list-ticked-value-no-document-has | two-way | fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" |

## 8. Questions

```question
id: q.repository-list-ticked-value-no-document-has
ask: A value is ticked (from an older address or a shared link) but no document has it any more. The book and the request say a chip offers only values in use, so the ticked value has no tick box and can come off only with Clear filters or All N. The code still lists it, with 0, so it can be unticked on its own. Which?
options: [keep listing a ticked value with 0 so it can be unticked, as the code does now; list only values in use, so the ticked value can only be taken off by Clear filters or All N]
recommended: keep listing a ticked value with 0 so it can be unticked, as the code does now
default_if_no_answer: wait
door: two-way
blocks: [screen.repository-list.k.ticked-value-no-document-has]
level: main
who: [product]
status: open
answer: none
```
