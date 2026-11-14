---
id: hard-parts.slice.legal-repository-field-edit
kind: hard-parts
slice: slice.legal-repository-field-edit
change: chg.2026-11-14.legal-repository-field-edit
status: draft
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-field-edit/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-field-edit

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.closeto-vs-70-percent | The Get automation's `closeTo` (equal / one-contains-the-other / Levenshtein <= max(2, 20% of length)) does not compute the "70% text similarity" the book now decides for `legal-repository-field.r.an-edited-value-highlights-only-while-close` | this action (`legal-repository-field.edit`) is the only write path that changes the value `closeTo` later judges, so every edit saved here is checked against a formula the book no longer names; the mismatch belongs to the highlight rule, not to a row this action's grid holds | code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "x == y \|\| (x && y && (x.contains(y) \|\| y.contains(x) \|\| lev(x, y) <= Math.max(2, (int) (Math.max(x.length(), y.length()) * 0.2))))" | out of slice: slice.legal-repository-field-highlight | kept |
| hp.date-shape-for-field-save | A build that wires this action's calendar from `useDatePicker` (its `onPick` returns epoch ms, shaped for the request's Due timestamp field) rather than only matching `DatePicker`'s look, would send ms where the backend's `field` op only accepts a `YYYY-MM-DD` string, and every date save would fail with "Pick a day on the calendar." | this is the exact UI this slice's gap rows build (`screen.repository-details.custom-date*`); the book only says to match Intake's calendar "in look and keys," and the two reused pieces disagree on what shape a picked date leaves as | code.2 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null" · fe:clavia/intake/common.tsx "onPick={(day) => onPick(new Date(day.getFullYear(), day.getMonth(), day.getDate(), 17, 0, 0, 0).getTime())}" | proof: picking a day in the custom field's calendar saves it as the stored date string (for example "2027-01-31"), not as an epoch timestamp, and the saved value round-trips on reload as the same day | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the custom field stays an item of the document's own list, in the shape the book already decided (dec.2026-11-13.custom-fields-are-a-list-in-the-document); this change edits one item's value in place and adds no new storage shape |
| Scale and read limits | does not apply: `limits.md` found no read limit in the files this action's page or `today.md` cite; the automation reads and writes exactly one document row (see finders/scale.md) |
| Abuse | does not apply: the save is server-checked the same way every Repository write is (`legal-repository-field.edit.k.server-check` -> `legal-repository-document.r.every-call-is-checked-at-the-server`), and a bad value is refused before anything is written (blank, unparseable date) — no new abuse surface |
| Who may do it | does not apply: `who_may` is unchanged ([actor.lawyer, actor.legal-admin]) and `legal-repository-field.edit.k.who-may` already points at the decided `legal-repository-document.r.only-legal-roles-use-the-repository` |
| How it reaches people | does not apply: nothing is sent to anyone; the save only changes what is shown on the one page open, with a confirmation message |
| Links to other things | hp.closeto-vs-70-percent (the value this action writes is read by another action's rule through no stored link — only through the document row both share) |
| History that must survive a delete | does not apply: `legal-repository-field.history.none` writes no history row, and that stays unchanged by this slice (cases.md section 6) |
| People part way through | does not apply: a custom field has no part-way state and no reach row names one (00-about.md section 4-5) |
| Different behaviour per kind | hp.date-shape-for-field-save (text and date fields already branch correctly in the backend; the risk is only in how the date UI is wired) |
| Two things at the same time | does not apply: the automation's `expectedLastUpdated` vs `lastUpdated` check already refuses a stale save for every op including `field`, matching `legal-repository-document.r.two-people-change-one-document` (see finders/code.md) |
| A trigger or timer that runs twice | does not apply: nothing in this change fires a trigger or listens for one; `edit` writes no history kind a trigger could react to |
| Old data and the move to the new rule | does not apply: no stored shape changes, so no row written before this change needs a move or cleanup |
