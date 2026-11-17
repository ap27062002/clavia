---
id: chg.2026-11-17.upload-one-by-one-carried
kind: change
title: Carry the one-by-one upload into the sentences #754 missed
status: draft
---

# Carry the one-by-one upload into the sentences #754 missed

## 1. Why
dec.2026-11-17.upload-adds-files-one-by-one (Hitansh Chandra) chose: each file is added as it passes, no
In process rows, the card shows the time left and the step's name, no "Step n of 6".
chg.2026-11-17.repository-upload-one-by-one did not carry it into every sentence: the proof writer for
feat.repository-add found two rules that still said the old thing (prd-work/findings/part-6-vault.md
F-2026-11-17-326607, F-2026-11-17-875584), and a search for brothers found one more rule, the feature's
progress scope line, four examples and two journey steps.

Book error. Which step should have caught it: write-prd's carrying rule ("search the whole page, not
only the rows", Way 3) and check K85 / R17, which look for a page still citing an older decision only
when a decision `replaces` it; dec.2026-11-17.upload-adds-files-one-by-one does not replace
dec.2026-11-15.upload-in-the-corner-with-upload-details, so the rules that still named the older
decision and said its words were never listed. Stop a repeat: skills-todo line for write-prd (R17 should
also list a rule whose sentence repeats words a newer decision on the same thing removed).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.check.r.a-pass-starts-the-add | changed | part-6-vault/legal-repository-import/check.md | the add starts as soon as the file passes, not when the whole batch is checked; why: F-2026-11-17-326607 |
| legal-repository-import.check.r.the-six-steps-in-order | changed | part-6-vault/legal-repository-import/check.md | the card shows the step's name, no "Step <n> of 6"; why: F-2026-11-17-875584 |
| legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in | changed | part-6-vault/legal-repository-import/add-from-connection.md | no start message and no In process rows; the same card, no row until added; why: brother of F-2026-11-17-326607 |
| feat.repository-add.scope.progress | changed | part-6-vault/feature-repository-add.md | time left, step's name and Show progress; each file added as it passes; Cancel takes back; why: F-2026-11-17-326607, F-2026-11-17-875584 |
| legal-repository-import.add-from-device.x.three-files-at-once | changed | part-6-vault/legal-repository-import/add-from-device.md | no In process rows; why: F-2026-11-17-237313 |
| legal-repository-import.add-from-device.x.one-file-only | changed | part-6-vault/legal-repository-import/add-from-device.md | no In process row; why: F-2026-11-17-237313 |
| legal-repository-import.add-from-device.x.two-people-upload-one-file | changed | part-6-vault/legal-repository-import/add-from-device.md | each sees their own card, no row until added; why: F-2026-11-17-237313 |
| legal-repository-import.x.four-hundred-files | changed | part-6-vault/legal-repository-import/00-about.md | no In process rows; why: F-2026-11-17-237313 |
| legal-repository-import.add-from-connection~legal-repository-import.l.started-by | changed | part-6-vault/legal-repository-import/add-from-connection.md | only they see its progress on the card, no In process row; why: K68 brother |
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | changed | part-6-vault/legal-repository-import/add-from-device.md | the same; why: brother of the row above |
| legal-repository-import.check.t.step-names | changed | part-6-vault/legal-repository-import/check.md | words unchanged; carried under the decision (K68) |
| legal-repository-import.check~legal-repository-import.l.document | changed | part-6-vault/legal-repository-import/check.md | words unchanged; carried under the decision (K68) |

Journey steps also carried (journeys.md has no row ids): kestrel-msa-from-ask-to-repository step 19 and
lena-and-the-retention-erase step 1 now say no row shows until each file is added.

## 3. New and changed rows in full

```change
id: chg.2026-11-17.upload-one-by-one-carried
why: carry dec.2026-11-17.upload-adds-files-one-by-one into the sentences chg.2026-11-17.repository-upload-one-by-one missed
decisions: [dec.2026-11-17.upload-adds-files-one-by-one]
added: []
changed: [legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in, feat.repository-add.scope.progress, legal-repository-import.add-from-device.x.three-files-at-once, legal-repository-import.add-from-device.x.one-file-only, legal-repository-import.add-from-device.x.two-people-upload-one-file, legal-repository-import.x.four-hundred-files, legal-repository-import.add-from-connection~legal-repository-import.l.started-by, legal-repository-import.add-from-device~legal-repository-import.l.started-by, legal-repository-import.check.t.step-names, legal-repository-import.check~legal-repository-import.l.document]
removed: []
```

The rows are written in full on their pages.
