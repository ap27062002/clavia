---
slice: slice.legal-repository-field-edit
round: 1
status: done
checked: [legal-repository-field.edit~legal-repository-field.history.none]
skill_version: git:a264ba28 files:829bc25f
---

# Fresh review: slice.legal-repository-field-edit

## Counts
- Rows checked: 1 (one-way rows: 0; sampled non-one-way row: 1 of 1 — fewer than 5, so row 1 checked, per `cases.md` sections 3-7).
- `cases.md` has no one-way rows, no `<row id> is two-way: no one is part way through` line, and section 7 (`other`) is empty, so there is no case-row sample beyond the single history row.
- Also re-verified, at the main session's direction, the two kept hard parts in `hard-parts.md` (`hp.closeto-vs-70-percent`, `hp.date-shape-for-field-save`) — their evidence quotes, their book ids, and whether `hp.closeto-vs-70-percent`'s "out of slice" scoping and `hp.date-shape-for-field-save`'s proof target are justified. Both are kept with `found by` naming exactly one finder row each (code.1, code.2), so this is the full set; no "every 5th" sampling was needed.

## 1. The sampled cases.md row

**Row:** `legal-repository-field.edit~legal-repository-field.history.none`, kind `history`, answer `keep`, door `two-way`.

- **Source re-read:** `prd/part-6-vault/legal-repository-field/00-about.md` line 352, the thing's history table: "none: an edit leaves no history, audit, log or activity row... n/a: no field is copied into one... n/a: no history row exists... n/a: nothing is kept." The action page (`edit.md`) front matter has `writes_history: []`, matching.
- **After the change?** Yes — the change note only touches wording and the still-missing UI; it adds nothing to `writes_history` and the row's reason says so explicitly ("it adds no history, audit, log or activity row"). Not a "today only" description.
- **Given/When/Then tried:** a save that fails half-way (the `call-fails` case) and a save on a deleted document (`deleted-link` case) were tried against this row — neither writes a history row either, so `keep`/`two-way` still holds in both.
- **Door check:** no history row is written, so nothing is copied into history, no field becomes personal-in-history, and no existing history row's shape changes. `two-way` holds; none of `DOOR_WORDS` applies.
- **Finding:** none. Row holds as written.

## 2. Hard-parts.md re-check (both kept rows)

### hp.closeto-vs-70-percent
- **Quote re-found:** `be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json` contains, verbatim: `x == y || (x && y && (x.contains(y) || y.contains(x) || lev(x, y) <= Math.max(2, (int) (Math.max(x.length(), y.length()) * 0.2))))`. Matches the evidence cell exactly.
- **Book id re-checked:** `legal-repository-field.r.an-edited-value-highlights-only-while-close` (`prd/part-6-vault/legal-repository-field/00-about.md` line 287) reads "a text similarity of 70% or more between the edited value and the value read," sourced to `pm:answers.md "a text similarity of 70% or more between the edited value and the value read"`. Confirmed the rule is `status: decided`, so the mismatch is real, not a stale draft.
- **Scoping re-checked ("out of slice"):** the rule lives on the thing's page (`00-about.md`), not on this slice's touched action page (`edit.md`); it sits under `feat.repository-details.scope.highlight`, a different feature-table row than this action's own `feat.repository-details.scope.custom-fields`. The formula that is wrong belongs to the **Get** automation (`6af6f0d72b51f02afcc908f1_8.json`, the read/highlight path), not the **Update** automation this slice's action calls (`6af6f0d8f3a78544d06d12fe_8.json`). A separate slice folder already exists for it: `prd-work/slices/slice.legal-repository-field-highlight/`. This slice's own action writes the value; it does not compute or display the highlight. Scoping to `out of slice: slice.legal-repository-field-highlight` holds — this slice cannot fix it by changing `legal-repository-field.edit`.
- **Finding:** none.

### hp.date-shape-for-field-save
- **Quotes re-found:** `be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json` contains, verbatim, inside the `case 'field':` branch: `if (str(fl.kind) == 'date') { LocalDate x = day(nv); if (x == null) return out(error: 'Pick a day on the calendar.'); nv = x.toString() }`, and `day` is defined as `{ Object x -> String t = str(x); if (!(t ==~ /\d{4}-\d{2}-\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }` — a strict `YYYY-MM-DD` string gate. `fe:app/src/clavia/intake/common.tsx` line 563 contains, verbatim: `onPick={(day) => onPick(new Date(day.getFullYear(), day.getMonth(), day.getDate(), 17, 0, 0, 0).getTime())}` inside `useDatePicker` (line 552) — an epoch-ms return, built for a timestamp field (its own doc comment at lines 540-551 ties the 17:00 offset to "a due date," a timestamp field, not an ISO date string). Both quotes match the evidence cell exactly.
- **Book id/text re-checked:** `legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked` and the surrounding prose in `edit.md` say the calendar is "Intake's own date picker... in look and keys," naming no component or hook. That is genuinely ambiguous between "copy the look of `DatePicker`" (keeps ISO-string wiring) and "reuse `useDatePicker`'s signature" (brings the ms return with it) — the hard part is real, not invented.
- **Proof target re-checked:** "picking a day in the custom field's calendar saves it as the stored date string (for example '2027-01-31'), not as an epoch timestamp, and the saved value round-trips on reload as the same day" directly targets the one failure mode found (ms sent where a `YYYY-MM-DD` string is required) and is phrased as a plain-words, checkable outcome at this slice's own action and screen (`screen.repository-details.custom-date*`, the gap rows this slice adds). It is justified and in-slice — this is exactly the UI this change builds, not a different action's concern. `kept`/`proof:` holds.
- **Finding:** none.

## 3. Findings table
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
(none — no finding survived re-checking; nothing to report)

## 4. Conclusion
No blocking findings. The one sampled cases.md row and both kept hard parts hold under re-check: quotes re-found verbatim, book ids current and `decided`, the out-of-slice scoping for `hp.closeto-vs-70-percent` and the proof target for `hp.date-shape-for-field-save` are both correctly scoped to this slice's boundary.
