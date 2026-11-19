---
id: chg.2026-11-19.repository-grouped-list-one-call
kind: change
title: A grouped Repository list reads its first groups' rows in the same call as the groups
slice: slice.legal-repository-document-grouped-list-one-call
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A grouped Repository list reads its first groups' rows in the same call as the groups

## 1. Why
Atlas LB-921 found that grouping the Repository list (by Counterparty or by Type), or changing a
filter while grouped, made one List call for the groups and then one more call per group as it
came within reach of the viewport — 13 calls by Counterparty with 21 groups, 8 by Type, on QA.
The book's own row on list speed (screen.repository-list.k.speed) said nothing about a grouped
read; it only said the list reads 25 documents a time, as the Intake list does, and that the
Repository has no load target of its own yet. The code (claims t.01 to t.06 in today.md) now
asks the one List call that answers the groups for the first groups' rows too (`firstGroups`,
`groupLimit`), so those groups need no second call; a group outside that first set, or any group
once "more" is pressed past 25 rows, still gets its own call. The scroll-in margin also shrank
from 800px to 200px so scrolling a long grouped list does not fire every remaining group's call
at once. No Repository load target is set by this change — that question (the four feature
pages' load and cost questions) stays open. Only how the rows for a grouped page arrive is
recorded; every row, group, count and loading or error state the person sees is the same as
before. Found by the ticket, book was silent on grouped-read call count: this is new, not a
correction, so it is recorded as a feature, not a bug.

Folding the first groups' rows into the one combined read raised a real question the first pass
left open: what happens to a group's own loading and error state once its rows no longer come
from a call of their own? `legal-repository-document.r.the-list-loads-as-the-intake-list-does`
already says the list shows its loading and error states the way the Intake list does, case by
case (`piece-fails`), but it said nothing about a *grouped* read, where the groups-list and up to
12 groups' first pages now share one call. This note adds that: a group `groupRows` does not
answer for (today, a group outside the first `firstGroups` groups; a backend change in progress
on QA also leaves out a group whose own rows failed to build, others still answering) reads
itself with its own call, exactly as every group always has, so one group's own failure still
shows only that group's own "This group could not be loaded." with Retry, never a page-wide
error; and a later answer of the page's own read (a background re-read, on a refocus) refreshes
every group it already seeded, so none of them is left showing an older read's rows. Both halves
are already true of the frontend code today (commit ea923082), independent of the in-progress
backend change: the fallback-to-own-call path and the per-group error already existed before
this slice; what ea923082 adds is the refresh. This is a two-way choice about how the screen
reads and shows its own loading and error states — it keeps the Intake list's own existing
per-group error and retry behaviour exactly as it already was, it changes no stored data, sends
nothing to anybody, and it sets no load target. PR #807; the app's
`RepositoryListScreen.groupRowsSeed.dom.test.ts` covers both halves (today.md claims t.08 to
t.12, proven against commit ea923082, 4/4 tests passing).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.repository-list.k.speed | changed | screens/part-6-vault.md | a grouped read answers the first groups' rows in the same call as the groups; still no load target set; why: t.01, t.02, t.03, t.04, t.06, t.07 |
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | changed | part-6-vault/legal-repository-document/00-about.md | grouped, the first groups' rows come with the groups in the same read; a group the read could not answer reads itself, alone, with its own "This group could not be loaded." if that also fails, never the page-wide error; a later answer of the page read refreshes every group it already seeded; why: t.08, t.09, t.10, t.11, t.12 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.repository-grouped-list-one-call
why: LB-921 found a grouped Repository list made one call per group; the book's speed row said nothing about a grouped read's call count, and folding a group's rows into that one call raised what its own loading and error state becomes
decisions: []
added: []
changed: [screen.repository-list.k.speed, legal-repository-document.r.the-list-loads-as-the-intake-list-does]
removed: []
```

### screens/part-6-vault.md, Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.repository-list.k.speed | speed | n/a: no Repository load target is set yet; the list reads 25 documents a time as the Intake list does under target.intake-list-page; a grouped read (Group by Counterparty or by Type, or a filter changed while grouped) answers the first groups' rows in the same call as the groups, so those groups need no second call, and a group outside that first set, or "more" past 25 rows, still makes its own call; the Repository's own targets wait on the four feature pages' load and cost questions

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-list-loads-as-the-intake-list-does · The list loads, scrolls, keeps its address and fails as the Intake list does
**The system shall** load, scroll, re-sort, keep its filters and search in the page address, run its search, and show its loading and error states the way the Intake list does (see legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, feat.intake-list.scope.paging, screen.intake-list.column-sort and screen.intake-list.k.piece-fails), reading documents instead of requests. Grouped by Counterparty or by Type, it **shall** also answer the first groups' rows in the same read as the groups (screen.repository-list.k.speed), so a group in that first set reads itself no further than its own "more"; a group that read could not answer **shall** read itself with its own call there, and only that group **shall** show "This group could not be loaded." with Retry if its own call also fails, never the page-wide error, so one group's failure stays that group's; and once the page's own read answers again, every group it already filled this way **shall** take that new read's rows, never keeping an older read's. |
