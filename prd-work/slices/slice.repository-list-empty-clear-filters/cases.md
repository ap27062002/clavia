---
id: cases.repository-list-empty-clear-filters
kind: cases
slice: slice.repository-list-empty-clear-filters
change: chg.2026-11-14.repository-list-empty-clear-filters
status: draft
---

# Cases: slice.repository-list-empty-clear-filters

## 1. What changes
the Repository list's empty states follow screen.repository-list.empty-clear-filters and the rule they name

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
| screen.repository-list.k.empty-repository | other | legal-repository-document.r.nothing-matches-says-why | two states only: filters leave nothing, or a search finds nothing | unknown | today.md d.01: the book does not say it and the code picks one way; screen words only, so no data, send, delete, permission or part-way door; the PM decides | q.repository-list-empty-repository-words | two-way | fe:clavia/repository/repositoryView.ts "return 'none-yet'" |
| screen.repository-list.k.filters-and-search-both-empty | other | legal-repository-document.r.nothing-matches-says-why | a state for filters, and one for a search; silent when both are on | unknown | hp.filters-and-search-both-empty: the book does not say it and the code picks one way; screen words only, so no data, send, delete, permission or part-way door; the PM decides | q.repository-list-filters-and-search-both-empty | two-way | fe:clavia/repository/RepositoryListScreen.tsx "actions={filtersOn ? [{ label: 'Clear filters', onClick: clearFilters }] : undefined}" |
| screen.repository-list.k.in-process-beside-empty-state | other | legal-repository-document.r.nothing-matches-says-why | silent: In process rows are not added documents, and the rule speaks of documents only | unknown | hp.in-process-row-beside-an-empty-state: the book does not say it and the code picks one way; screen words only, so no data, send, delete, permission or part-way door; the PM decides | q.repository-list-in-process-beside-empty-state | two-way | fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'" |

## 8. Questions

```question
id: q.repository-list-empty-repository-words
ask: When the Repository holds no document the person can see, and no filter or search is on, what does the list say? The book names only the two nothing-matches states. The code says "No documents yet." with no button.
options: ["No documents yet." with no button, as the code shows now; "No documents yet." with an Upload button under it; another sentence the PM gives]
recommended: "No documents yet." with no button, as the code shows now
default_if_no_answer: wait
door: two-way
blocks: [screen.repository-list.k.empty-repository]
level: main
who: [product]
status: open
answer: none
```

```question
id: q.repository-list-filters-and-search-both-empty
ask: A filter is ticked and a word is searched, and together they leave no document. Which empty state shows? The code shows the search one ("Nothing matches" with the word) and adds a Clear filters button beside its hint.
options: [the search state, with Clear filters beside it, as the code shows now; the filters state, "No documents match these filters", with Clear filters; one sentence that names both, with Clear filters and a way to clear the search]
recommended: the search state, with Clear filters beside it, as the code shows now
default_if_no_answer: wait
door: two-way
blocks: [screen.repository-list.k.filters-and-search-both-empty]
level: main
who: [product]
status: open
answer: none
```

```question
id: q.repository-list-in-process-beside-empty-state
ask: The person's own file is still In process, and no added document matches (or none exists yet). The table shows the In process row at the top. Does the empty-state sentence also show under it?
options: [yes, the In process row and the empty-state sentence both show, as the code shows now; no, while an In process row shows, the empty-state sentence is left out]
recommended: yes, the In process row and the empty-state sentence both show, as the code shows now
default_if_no_answer: wait
door: two-way
blocks: [screen.repository-list.k.in-process-beside-empty-state]
level: main
who: [product]
status: open
answer: none
```
