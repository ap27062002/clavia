---
id: chg.2026-11-29.lb-1277-read-only-playbook-shows-its-version
kind: change
title: A read-only playbook marks its version, and the list counts that version's clauses (LB-1277)
slice: slice.lb-1277-read-only-playbook-shows-its-version
status: open
---

# A read-only playbook marks its version, and the list counts that version's clauses (LB-1277)

## 1. Why
The QA run of 2026-11-28 (case qa.flow.playbooks-list.open-anothers-published-row-shows-published,
Atlas LB-1277) read a colleague's published playbook from the Playbooks list: the row named a version
in its Version column and the open playbook named none, so the reader could not tell which version
they were reading. The book's rule on opening a playbook said which version a person is shown and
never that the canvas says so, and the list's figures rule said a row shows its clause count without
saying whose clauses those are for a row that is not the reader's own. Engineering decided on
2026-11-29 (Harshal Kotti, Atlas LB-1277): the read-only canvas marks the version being read in its
header as v\<n\>, the same number the list's Version column shows, and the list counts the published
version's clauses for anyone who is not the owner. Recorded as
[dec.2026-11-29.a-read-only-playbook-shows-its-version](../decisions/dec.2026-11-29.a-read-only-playbook-shows-its-version.md),
`decided_by engineering` (a two-way door: screen behaviour, nothing stored, nothing sent).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-playbook.r.always-starts-at-the-latest-version | changed | part-1-chat/canvas/open-playbook.md | a playbook opened read-only marks the version being read in its header as v\<n\>, the number the Playbooks list's Version column shows for it; the rule becomes `decided` under dec.2026-11-29.a-read-only-playbook-shows-its-version; why: rule-differs:canvas.open-playbook.r.always-starts-at-the-latest-version.lb-1277, d.01, t.01, t.02 |
| canvas.set-version.r.an-older-version-is-read-only | changed | part-1-chat/canvas/set-version.md | the read-only mark puts the version being read on the screen as v\<n\> in the header, the number the Playbooks list's Version column shows; the rule becomes `decided` under dec.2026-11-29.a-read-only-playbook-shows-its-version; why: rule-differs:canvas.set-version.r.an-older-version-is-read-only.lb-1277, d.03, t.05 |
| obj-lb-playbook.r.the-list-figures | changed | part-2-playbooks/obj-lb-playbook/00-about.md | for a row that is not the reader's own, the Clauses figure counts the clauses of the published version they can open — the version the Version column names; the rule becomes `decided` under dec.2026-11-29.a-read-only-playbook-shows-its-version; why: rule-differs:obj-lb-playbook.r.the-list-figures.lb-1277, d.02, t.03, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1277-read-only-playbook-shows-its-version
why: LB-1277 — the book never said that a read-only playbook names the version it is reading, nor whose clauses the list's Clauses figure counts for a row that is not the reader's own
bug: bug.lb-1277-a-read-only-playbook-shows-no-version
decisions: [dec.2026-11-29.a-read-only-playbook-shows-its-version]
added: []
changed: [canvas.open-playbook.r.always-starts-at-the-latest-version, canvas.set-version.r.an-older-version-is-read-only, obj-lb-playbook.r.the-list-figures]
removed: []
```

### part-1-chat/canvas/open-playbook.md, 2. Rules

#### canvas.open-playbook.r.always-starts-at-the-latest-version · Opening a playbook always starts at the latest version
**When** a playbook is opened in the canvas, **the system shall** put the version being read back to the latest, so a person who was reading an older version of one playbook and then opens another is not left on a version number that belongs to the one before. The owner then sees the latest; anyone else is shown the published version, until they pick another from the version list. **While** the canvas is read-only — while it reads anything other than the owner's latest (canvas.set-version.r.an-older-version-is-read-only) — **the system shall** mark the version being read in the canvas's header as v\<n\>, its number, the same number the Playbooks list's Version column shows for that playbook.

### part-1-chat/canvas/set-version.md, 2. Rules

#### canvas.set-version.r.an-older-version-is-read-only · Reading a version that is not the owner's latest makes the canvas read-only, and nothing more
**When** a person picks a version of the open playbook — from the version switcher in the header, or, for the owner on the full page, from the name menu's Versions — **the system shall** record it as the version being read, except that the owner's pick of the newest records the latest instead; and **while** the canvas reads anything other than the owner's latest, **the system shall** mark what the canvas draws read-only and **shall** show no banner, no way back and no restore beside it. The one thing that mark puts on the screen is the version being read, as v\<n\> in the header, the number the Playbooks list's Version column shows for that playbook.

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-list-figures · The list's Clauses and Version columns are worked out in the browser
**The system shall** show, on each list row, the number of its clauses, counted from one read of the clause rows of every listed playbook, 0 for a playbook that read found no clause for, a dash when the count is not known for sure (obj-lb-playbook.r.the-list-says-what-went-wrong), and the version reviews use for a published playbook or the playbook's own version number otherwise. For a row that is not the reader's own, **the system shall** count the clauses of the version that reader may open — the published version the Version column names — and **shall** show a dash while that version's clauses are not known, so the Clauses figure and the Version cell on one row are always about the same version.
