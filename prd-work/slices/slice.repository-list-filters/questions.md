---
slice: slice.repository-list-filters
kind: questions
made_by: make-decisions
date: 2026-11-14
---

# Questions for the person: slice.repository-list-filters

1 question(s) for the PM team, all about what the list shows; none stores, sends, deletes or changes who may see anything. They are asked because the project rule says only a PM answer decides a rule. While nobody answers, the code's way stays on screen and nothing else is built on it.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.repository-list-ticked-value-no-document-has | screen.repository-list.k.ticked-value-no-document-has | keep listing a ticked value with 0 so it can be unticked, as the code does now | wait |

## q.repository-list-ticked-value-no-document-has

```question
id: q.repository-list-ticked-value-no-document-has
slice: slice.repository-list-filters
cases: [screen.repository-list.k.ticked-value-no-document-has, hp.a-ticked-value-no-document-has]
ask: A value is ticked (from an older address or a shared link) but no document has it any more. The book and the request say a chip offers only values in use, so the ticked value has no tick box and can come off only with Clear filters or All N. The code still lists it, with 0, so it can be unticked on its own. Which?
options: [keep listing a ticked value with 0 so it can be unticked, as the code does now; list only values in use, so the ticked value can only be taken off by Clear filters or All N]
recommended: keep listing a ticked value with 0 so it can be unticked, as the code does now
default_if_no_answer: wait
reference: pm:request-2026-11-12-repository.md "A value no document has is not offered."
reference_option: list only values in use, so the ticked value can only be taken off by Clear filters or All N
differs_from_reference: the request never meets a value ticked in an older or shared address; without a tick box that value filters the list with no way to take it off alone, so the recommended pick keeps it reachable and the PM decides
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
blocks: [screen.repository-list.k.ticked-value-no-document-has]
level: main
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
A value is ticked (from an older address or a shared link) but no document has it any more. The book and the request say a chip offers only values in use, so the ticked value has no tick box and can come off only with Clear filters or All N. The code still lists it, with 0, so it can be unticked on its own. Which?

### 2. Who is hurt, and how many
Every Legal user who opens the Repository list in this case; it changes what they read, not what they can do.

### 3. What the reference product does
There is no reference product (dec.2026-10-27.pm-is-the-reference). The PM's request says: "A value no document has is not offered." (pm:request-2026-11-12-repository.md). It does not say how a value ticked in an older address comes off; option 2 follows the request's words.

### 4. What our code does today
The chip menu adds every ticked value the answer has no count for, with count 0. Source: fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))".

### 5. Options
1. keep listing a ticked value with 0 so it can be unticked, as the code does now
2. list only values in use, so the ticked value can only be taken off by Clear filters or All N

### 6. Cost to people part way through
None: a list read has no one part way through; a new answer shows on the next read.

### 7. Data shape and undo
No stored shape changes; every option is a screen change and can be undone by the next release.

### 8. Law and privacy
n/a: no law or duty applies; every option shows only what the Legal user may already see (need-to-know access unchanged).

### 9. Pick and why
Recommended option 1, against the request's words (option 2): without a tick box a value ticked in an old or shared address filters the list with no way to take it off alone; option 1 keeps it reachable. The PM decides; until then the code stays as it is (default: wait).

### 10. Proof that it works
Given an address with Counterparty "Gone Ltd" ticked and no document of Gone Ltd, When Ana opens the Counterparty chip, Then the menu shows or hides Gone Ltd as the PM picks.
