---
id: chg.2026-11-16.lb-882-repository-error-state-wording
kind: change
title: The Repository list's failed-read state says what to do, not the server's own refusal text
slice: slice.lb-882-repository-error-state-wording
status: open
---

# The Repository list's failed-read state says what to do, not the server's own refusal text

## 1. Why
LB-882 (Hitansh Chandra): when the Repository list fails to load, the title read "The Repository
could not be loaded" and the line under it read "The Repository could not be read." — the second
line was simply `data/repository.ts`'s own internal refusal-fallback string surfacing verbatim,
not a real reason, so it told the person nothing useful. No book row names this screen's exact
error-state wording at all (`legal-repository-document.r.nothing-matches-says-why` is about an
empty RESULT, not a failed READ; `proof.repository-a-failed-read-and-a-re-sort` requires only
that the table shows "an error line", no exact words) — a book miss, carried in here with the
ticket's own words as the decided copy: title "Couldn't load the Repository", line "Check your
connection and try again. If it keeps happening, contact your admin.", Retry unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-failed-read-says-what-to-do | added | part-6-vault/legal-repository-document/00-about.md | new rule: a failed read of the list shows "Couldn't load the Repository" and "Check your connection and try again. If it keeps happening, contact your admin.", with Retry; why: missing-action:screen.repository-list.k.error.useful-line, t.01/t.02, pm:answers.md (to be recorded: Hitansh Chandra's ticket words are the decision) |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-882-repository-error-state-wording
why: the Repository list's error state echoed the server's own generic refusal text instead of a useful line; the ticket's own words are now the book's rule
decisions: []
added: [legal-repository-document.r.a-failed-read-says-what-to-do]
changed: []
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 2. Rules (to add via write-prd)

#### legal-repository-document.r.a-failed-read-says-what-to-do · A failed read of the list says what to do, not the server's own words
**When** a read of the Repository list fails, **the system shall** show "Couldn't load the
Repository" and "Check your connection and try again. If it keeps happening, contact your
admin.", with a Retry action that re-reads the list, never the server's own raw refusal text.

Sources: Atlas LB-882 (Hitansh Chandra) "title 'Couldn't load the Repository', line 'Check your
connection and try again. If it keeps happening, contact your admin.'"
