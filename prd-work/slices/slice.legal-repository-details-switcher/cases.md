---
id: cases.legal-repository-details-switcher
kind: cases
slice: slice.legal-repository-details-switcher
change: chg.2026-11-14.legal-repository-details-switcher
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-repository-details-switcher

## 1. What changes
target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.switcher-search, rule-differs:screen.repository-details.how-records-open, missing-screen-control:screen.repository-details.switcher, missing-screen-control:screen.repository-details.switcher-item)

0 required rows: `list_rows.py` found 0 ripple, part-way, step-kind, history, field-link or json-id rows because `feat.repository-details.step.switch` (the only action this slice adds) names `verb: open`, `writes_fields: []`, `writes_history: none` and `touches: []` — it opens a document's details page and writes nothing (prd:part-6-vault/feature-repository-details.md "n/a: it opens that document's details page and writes nothing"). With no writes and no touched link, the grid has no required row for it to answer.

`rule-differs:screen.repository-details.how-records-open`: read against the book and the gap record (`prd-work/gaps/gaps.json`) and against `today.md` (claim t.03, already `confirmed`/`agree: yes`), this is the ordinary "feature not built yet" shape of rule-differs: the gap's own `code_does` says plainly "the app has no Repository details page and no switcher", not a behaviour disagreement. It is **not** the known closeTo/highlight-closeness code-vs-book point (the book's 70%-text-similarity highlight rule against the Get automation `6af6f0d72b51f02afcc908f1`'s equal/contains/Levenshtein clamp): that automation, and every closeness or highlighting rule, is outside this slice's `touched.json` (only the List automation `6af6f0d52b51f02afcc9084b` and two frontend files are touched). Recorded as hard part `book.3` / `hp.rule-differs-is-not-yet-built`; see hard-parts.md section 2. No book change is made here.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
