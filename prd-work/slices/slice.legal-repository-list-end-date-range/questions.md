---
slice: slice.legal-repository-list-end-date-range
kind: questions
made_by: make-decisions
date: 2026-11-14
---

# Questions for the person: slice.legal-repository-list-end-date-range

1 question(s) for the PM team, all about what the list shows; none stores, sends, deletes or changes who may see anything. They are asked because the project rule says only a PM answer decides a rule. While nobody answers, the code's way stays on screen and nothing else is built on it.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.repository-list-range-taken-off-alone | screen.repository-list.k.range-taken-off-alone | an × beside the chosen range takes it off alone, as the code does now | wait |

## q.repository-list-range-taken-off-alone

```question
id: q.repository-list-range-taken-off-alone
slice: slice.legal-repository-list-end-date-range
cases: [screen.repository-list.k.range-taken-off-alone, hp.range-x-not-in-the-book]
ask: A custom End date range is applied. How is it taken off on its own, keeping the windows and the other chips? The code shows an × beside the range in the End date menu ("Remove the range"). The book names no such control.
options: [an × beside the chosen range takes it off alone, as the code does now; no ×: the range comes off only with Clear filters or All N; picking Custom range… again and pressing Back with no days picked takes it off]
recommended: an × beside the chosen range takes it off alone, as the code does now
default_if_no_answer: wait
reference: silent: the request names no such case
searched: [Remove the range, custom range, Clear filters]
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
blocks: [screen.repository-list.k.range-taken-off-alone]
level: main
who: [product]
batch: 1
status: open
answer: none
```

### 1. Restate the case
A custom End date range is applied. How is it taken off on its own, keeping the windows and the other chips? The code shows an × beside the range in the End date menu ("Remove the range"). The book names no such control.

### 2. Who is hurt, and how many
Every Legal user who opens the Repository list in this case; it changes what they read, not what they can do.

### 3. What the reference product does
There is no reference product (dec.2026-10-27.pm-is-the-reference). The PM's request is silent on this case; searched: Remove the range, custom range, Clear filters in pm:request-2026-11-12-repository.md and pm:answers.md.

### 4. What our code does today
EndDateMenu draws an × beside a chosen range; it sets from and to blank and keeps the windows. Source: fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}".

### 5. Options
1. an × beside the chosen range takes it off alone, as the code does now
2. no ×: the range comes off only with Clear filters or All N
3. picking Custom range… again and pressing Back with no days picked takes it off

### 6. Cost to people part way through
None: a list read has no one part way through; a new answer shows on the next read.

### 7. Data shape and undo
No stored shape changes; every option is a screen change and can be undone by the next release.

### 8. Law and privacy
n/a: no law or duty applies; every option shows only what the Legal user may already see (need-to-know access unchanged).

### 9. Pick and why
Recommended option 1: it is what the code already does, and it costs nothing to change later. The PM decides; until then the code stays as it is (default: wait).

### 10. Proof that it works
Given In the next 90 days and a range ticked, When Ana takes the range off the way the PM picks, Then only the window stays ticked.
