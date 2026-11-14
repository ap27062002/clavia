---
slice: slice.repository-list-empty-clear-filters
kind: questions
made_by: make-decisions
date: 2026-11-14
---

# Questions for the person: slice.repository-list-empty-clear-filters

3 question(s) for the PM team, all about what the list shows; none stores, sends, deletes or changes who may see anything. They are asked because the project rule says only a PM answer decides a rule. While nobody answers, the code's way stays on screen and nothing else is built on it.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.repository-list-empty-repository-words | screen.repository-list.k.empty-repository | "No documents yet." with no button, as the code shows now | wait |
| 1 | q.repository-list-filters-and-search-both-empty | screen.repository-list.k.filters-and-search-both-empty | the search state, with Clear filters beside it, as the code shows now | wait |
| 1 | q.repository-list-in-process-beside-empty-state | screen.repository-list.k.in-process-beside-empty-state | yes, the In process row and the empty-state sentence both show, as the code shows now | wait |

## q.repository-list-empty-repository-words

```question
id: q.repository-list-empty-repository-words
slice: slice.repository-list-empty-clear-filters
cases: [screen.repository-list.k.empty-repository]
ask: When the Repository holds no document the person can see, and no filter or search is on, what does the list say? The book names only the two nothing-matches states. The code says "No documents yet." with no button.
options: ["No documents yet." with no button, as the code shows now; "No documents yet." with an Upload button under it; another sentence the PM gives]
recommended: "No documents yet." with no button, as the code shows now
default_if_no_answer: wait
reference: silent: the request names no such case
searched: [No documents, empty, nothing matches]
reference_option: none
read:
- pm:request-2026-11-12-repository.md
- pm:answers.md
- pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md
door: one-way
asked_by: person: the PM team, by the project rule "A rule becomes decided only when a PM answer confirms it" (CLAUDE.md), 2026-11-14
door_tests:
- stored data: no, it is what the screen shows; nothing is stored
- people part way: no, nobody is part way through a list read
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged or paid
- law or privacy: no, it shows only what the person may already see
- permissions: no, who may see the Repository does not change
blocks: [screen.repository-list.k.empty-repository]
level: main
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
When the Repository holds no document the person can see, and no filter or search is on, what does the list say? The book names only the two nothing-matches states. The code says "No documents yet." with no button.

### 2. Who is hurt, and how many
Every Legal user who opens the Repository list in this case; it changes what they read, not what they can do.

### 3. What the reference product does
There is no reference product (dec.2026-10-27.pm-is-the-reference). The PM's request is silent on this case; searched: No documents, empty, nothing matches in pm:request-2026-11-12-repository.md and pm:answers.md.

### 4. What our code does today
RepositoryListScreen draws EmptyState "No documents yet." when listBody answers none-yet: no row, no search text, no filter on. Source: fe:clavia/repository/repositoryView.ts "return 'none-yet'".

### 5. Options
1. "No documents yet." with no button, as the code shows now
2. "No documents yet." with an Upload button under it
3. another sentence the PM gives

### 6. Cost to people part way through
None: a list read has no one part way through; a new answer shows on the next read.

### 7. Data shape and undo
No stored shape changes; every option is a screen change and can be undone by the next release.

### 8. Law and privacy
n/a: no law or duty applies; every option shows only what the Legal user may already see (need-to-know access unchanged).

### 9. Pick and why
Recommended option 1: it is what the code already does, and it costs nothing to change later. The PM decides; until then the code stays as it is (default: wait).

### 10. Proof that it works
Given a Repository with no document, When Ana opens /repository, Then the list shows the words the PM picks, and no Clear filters button.

## q.repository-list-filters-and-search-both-empty

```question
id: q.repository-list-filters-and-search-both-empty
slice: slice.repository-list-empty-clear-filters
cases: [screen.repository-list.k.filters-and-search-both-empty, hp.filters-and-search-both-empty]
ask: A filter is ticked and a word is searched, and together they leave no document. Which empty state shows? The code shows the search one ("Nothing matches" with the word) and adds a Clear filters button beside its hint.
options: [the search state, with Clear filters beside it, as the code shows now; the filters state, "No documents match these filters", with Clear filters; one sentence that names both, with Clear filters and a way to clear the search]
recommended: the search state, with Clear filters beside it, as the code shows now
default_if_no_answer: wait
reference: silent: the request names no such case
searched: [nothing matches, Clear filters, both]
reference_option: none
read:
- pm:request-2026-11-12-repository.md
- pm:answers.md
- pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md
door: one-way
asked_by: person: the PM team, by the project rule "A rule becomes decided only when a PM answer confirms it" (CLAUDE.md), 2026-11-14
door_tests:
- stored data: no, it is what the screen shows; nothing is stored
- people part way: no, nobody is part way through a list read
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged or paid
- law or privacy: no, it shows only what the person may already see
- permissions: no, who may see the Repository does not change
blocks: [screen.repository-list.k.filters-and-search-both-empty]
level: main
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
A filter is ticked and a word is searched, and together they leave no document. Which empty state shows? The code shows the search one ("Nothing matches" with the word) and adds a Clear filters button beside its hint.

### 2. Who is hurt, and how many
Every Legal user who opens the Repository list in this case; it changes what they read, not what they can do.

### 3. What the reference product does
There is no reference product (dec.2026-10-27.pm-is-the-reference). The PM's request is silent on this case; searched: nothing matches, Clear filters, both in pm:request-2026-11-12-repository.md and pm:answers.md.

### 4. What our code does today
listBody answers no-match-search whenever the search text is not blank, before it looks at the filters; the screen adds Clear filters when any filter is on. Source: fe:clavia/repository/RepositoryListScreen.tsx "actions={filtersOn ? [{ label: 'Clear filters', onClick: clearFilters }] : undefined}".

### 5. Options
1. the search state, with Clear filters beside it, as the code shows now
2. the filters state, "No documents match these filters", with Clear filters
3. one sentence that names both, with Clear filters and a way to clear the search

### 6. Cost to people part way through
None: a list read has no one part way through; a new answer shows on the next read.

### 7. Data shape and undo
No stored shape changes; every option is a screen change and can be undone by the next release.

### 8. Law and privacy
n/a: no law or duty applies; every option shows only what the Legal user may already see (need-to-know access unchanged).

### 9. Pick and why
Recommended option 1: it is what the code already does, and it costs nothing to change later. The PM decides; until then the code stays as it is (default: wait).

### 10. Proof that it works
Given Status Expired ticked and "zzz" searched, When the list answers with no document, Then the state the PM picks shows, with Clear filters.

## q.repository-list-in-process-beside-empty-state

```question
id: q.repository-list-in-process-beside-empty-state
slice: slice.repository-list-empty-clear-filters
cases: [screen.repository-list.k.in-process-beside-empty-state, hp.in-process-row-beside-an-empty-state]
ask: The person's own file is still In process, and no added document matches (or none exists yet). The table shows the In process row at the top. Does the empty-state sentence also show under it?
options: [yes, the In process row and the empty-state sentence both show, as the code shows now; no, while an In process row shows, the empty-state sentence is left out]
recommended: yes, the In process row and the empty-state sentence both show, as the code shows now
default_if_no_answer: wait
reference: silent: the request names no such case
searched: [In process, empty state, No documents]
reference_option: none
read:
- pm:request-2026-11-12-repository.md
- pm:answers.md
- pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md
door: one-way
asked_by: person: the PM team, by the project rule "A rule becomes decided only when a PM answer confirms it" (CLAUDE.md), 2026-11-14
door_tests:
- stored data: no, it is what the screen shows; nothing is stored
- people part way: no, nobody is part way through a list read
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged or paid
- law or privacy: no, it shows only what the person may already see
- permissions: no, who may see the Repository does not change
blocks: [screen.repository-list.k.in-process-beside-empty-state]
level: main
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
The person's own file is still In process, and no added document matches (or none exists yet). The table shows the In process row at the top. Does the empty-state sentence also show under it?

### 2. Who is hurt, and how many
Every Legal user who opens the Repository list in this case; it changes what they read, not what they can do.

### 3. What the reference product does
There is no reference product (dec.2026-10-27.pm-is-the-reference). The PM's request is silent on this case; searched: In process, empty state, No documents in pm:request-2026-11-12-repository.md and pm:answers.md.

### 4. What our code does today
The table shows while it has In process rows; the empty state is picked from the added documents alone, so both show. Source: fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'".

### 5. Options
1. yes, the In process row and the empty-state sentence both show, as the code shows now
2. no, while an In process row shows, the empty-state sentence is left out

### 6. Cost to people part way through
None: a list read has no one part way through; a new answer shows on the next read.

### 7. Data shape and undo
No stored shape changes; every option is a screen change and can be undone by the next release.

### 8. Law and privacy
n/a: no law or duty applies; every option shows only what the Legal user may already see (need-to-know access unchanged).

### 9. Pick and why
Recommended option 1: it is what the code already does, and it costs nothing to change later. The PM decides; until then the code stays as it is (default: wait).

### 10. Proof that it works
Given Ana's only file is In process, When she opens the list, Then her In process row shows at the top, and the empty-state sentence shows or not as the PM picks.
