---
id: cases.legal-repository-list-end-date-range
kind: cases
slice: slice.legal-repository-list-end-date-range
change: chg.2026-11-14.legal-repository-list-end-date-range
status: draft
---

# Cases: slice.legal-repository-list-end-date-range

## 1. What changes
the Repository list's End date chip and range calendar follow their seven controls and three rules

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.download-group | legal-repository-document | domain | its page points at legal-repository-document.r.end-date-windows-count-from-today | yes |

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
| screen.repository-list.k.range-taken-off-alone | other | screen.repository-list.filter-end-date-custom | no control takes the range off alone; Clear filters and All N empty every chip | unknown | today.md d.01, hp.range-x-not-in-the-book: the book does not say it and the code picks one way; screen words only, so no data, send, delete, permission or part-way door; the PM decides | q.repository-list-range-taken-off-alone | two-way | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}" |

## 8. Questions

```question
id: q.repository-list-range-taken-off-alone
ask: A custom End date range is applied. How is it taken off on its own, keeping the windows and the other chips? The code shows an × beside the range in the End date menu ("Remove the range"). The book names no such control.
options: [an × beside the chosen range takes it off alone, as the code does now; no ×: the range comes off only with Clear filters or All N; picking Custom range… again and pressing Back with no days picked takes it off]
recommended: an × beside the chosen range takes it off alone, as the code does now
default_if_no_answer: wait
door: two-way
blocks: [screen.repository-list.k.range-taken-off-alone]
level: main
who: [product]
status: open
answer: none
```
