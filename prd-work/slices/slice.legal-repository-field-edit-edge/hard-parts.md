---
id: hard-parts.slice.legal-repository-field-edit-edge
kind: hard-parts
slice: slice.legal-repository-field-edit-edge
change: chg.2026-11-14.legal-repository-field-edit-edge
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-field-edit-edge/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-field-edit-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.save-races-concurrent-delete | A save on `legal-repository-field.edit` can race a concurrent delete-hold of the same document: the Update automation's write step filters only by document id with no `deleteHeldAt` guard, and the Delete automation's hold-write never moves `lastUpdated`, so the Update's own stale-write check cannot see a delete that lands between the save's read and its write | the book's only same-time row for this action (`k.same-time`) answers edit-vs-edit, not edit-vs-delete; the deleted-document rule answers a delete that finished *before* the save call starts, not one that lands mid-call. Confirmed in code on both automations | book.1, code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "numberOfRecordsToUpdate": "SINGLE" (n_docW, no deleteHeldAt filter) · be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "updates: [[actionType: 'SET', fieldName: 'properties.deleteHeldAt', setValue: now], [actionType: 'SET', fieldName: 'properties.deleteHoldId', setValue: hid]]" (n_holdW's writes never include lastUpdated) | legal-repository-field.edit.k.concurrent-delete; proof: a save made in the instant a delete-hold lands on the same document is refused, nothing is written, and the page shows the document as deleted, the same as legal-repository-field.edit.x.deleted-while-editing | kept |
| hp.today-link-local-day | The Today link and the day grid mark "today" from the browser's own local clock, and picking a day is keyed to that local calendar day; the backend's day parser takes a bare `YYYY-MM-DD` with no timezone and defaults to UTC's own date when none is sent. The not-yet-built field editor must turn the picked day into that string using the browser's local year/month/day — a UTC-shifted conversion would save yesterday's or tomorrow's date for a person near midnight in a timezone that is not UTC | the shared `DatePicker.tsx` component this action's calendar reuses (`legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does`, "as Intake's own date picker does") builds its "today" and its grid from the local clock with no timezone-safe formatting of its own; the one place that already does this conversion (Intake's `useDatePicker`) has a documented, open mismatch between the browser's local cutoff and the server's configured timezone (LB-112) | code.2 | fe:clavia/shared/DatePicker.tsx "const today = new Date()" · "onClick={() => choose(new Date())}" · be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "today\" is the person's own date (the browser sends it); a run with none uses UTC's" | proof: picking today, and picking the day already marked "today" on the grid, saves the browser's local calendar day — not a UTC-shifted day — for a person in a timezone ahead of and a timezone behind UTC, tested close to local midnight | kept |
| hp.highlight-formula-vs-book-70pct | The already-shipped "still close to what was read" formula the Repository's Get automation uses (equal once normalised, or one string containing the other, or Levenshtein distance at most `max(2, 20% of length)`) is not a percentage similarity, while the book's rule for the same comparison — decided the same day as this change — now states "a text similarity of 70% or more". This action's own trim-spaces rule feeds the exact value that formula later reads. slice.legal-repository-field-highlight already owns the highlight-closeness rule and its open point o.01 on this exact gap (LB-695, LB-754): it must take the question back to the PM. Keep the book's decided "70% text similarity" and ask engineering to change the shipped formula, or accept the shipped edit-distance formula and change the book's wording. This slice's own trim rule stays unaffected either way: the value it saves feeds whichever formula wins | the book finder found the two rules (trim-spaces on `legal-repository-field.edit`; close-highlight on `legal-repository-field`) never cross-reference each other; the code finder then opened the shipped `closeTo` function and found it does not compute a percentage at all, confirming the mismatch against the newly decided book wording | book.2, code.3 | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "def closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y \|\| (x && y && (x.contains(y) \|\| y.contains(x) \|\| lev(x, y) <= Math.max(2, (int) (Math.max(x.length(), y.length()) * 0.2)))) }" · see legal-repository-field.r.an-edited-value-highlights-only-while-close | out of slice: slice.legal-repository-field-highlight | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.today-link-local-day: the stored shape is unchanged (one ISO day string on the custom field item), but the hard part is what string the not-yet-built UI sends for "today" |
| Scale and read limits | does not apply: the scale finder found no limit in the cited files; the save reads and writes one document row by id, no page or loop |
| Abuse | does not apply: the edge rules add no new input surface; the existing who-may and server-check cases (`k.who-may`, `k.server-check`) are unchanged by this change |
| Who may do it | does not apply: `who_may` ([actor.lawyer, actor.legal-admin]) is unchanged; these are compute/validation edge rules, not a permission change |
| How it reaches people | does not apply: nothing is sent to anyone else; the save's message and highlight are shown only to the person who made the change |
| Links to other things | hp.highlight-formula-vs-book-70pct: the saved value is a link, inside the document's own row, to the highlight-closeness comparison on `legal-repository-field` |
| History that must survive a delete | does not apply: `legal-repository-field.edit`'s `writes_history` stays `[]`; no history row is written by this action before or after the change |
| People part way through | does not apply: a custom field has no part-way state, and no reach row names one (book section 5, "None") |
| Different behaviour per kind | does not apply: the text/date kind split (trim for text, day-parse for date) is already decided in the book and unchanged by these four edge rules |
| Two things at the same time | hp.save-races-concurrent-delete |
| A trigger or timer that runs twice | does not apply: this action has no trigger or timer; `edits_kinds` is `[]` and no `fires-again` row exists for it |
| Old data and the move to the new rule | does not apply: no stored shape changes; existing custom field values are read and saved the same way before and after this change |
