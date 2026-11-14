---
slice: slice.legal-repository-document-set-type
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: 0c72b0b383624b9f7d724af6c05cc4e39d3dfe17d2a937c83cab2c8b8e7fbc13
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-type

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

(No two-way decisions exist for this slice, so there is no row to test. `blind_doors.py` confirms
this independently: it wrote 0 files to `slice.legal-repository-document-set-type/blind-doors/` —
checked directly, the directory is empty — matching 0 two-way decisions to re-test.)

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems

There are no decisions and no questions in this slice to pre-mortem. `cases.md` section 8 ("## 8.
Questions") reads "None: no questions yet," and `hard-parts.md` section 2's 6 non-dropped rows all
`become` `proof: ...` or `out of slice: ...`, never a `q.` id (the 7th row,
`hp.screen-control-id-mismatch`, is `dropped`, not kept, and correctly carries `n/a`). By the "What
is open" rule (SKILL.md: "A kept hard part that becomes `proof: ...` ... goes to another step. It
is listed, not answered here"), none of this should have produced a question. This section instead
reports my own independent check of that "0 open questions" claim, done without reading any S2 or
S3 agent's reasoning first, re-reading the actual frontend and backend code myself rather than
trusting `hard-parts.md`'s prose.

- **`hp.type-already-built`**: confirmed directly in `app/src/clavia/repository/RepositoryDocumentPage.tsx`.
  Line 56: `const TYPE_OPTIONS = REPOSITORY_TYPES.map((t) => ({ code: t, label: TYPE_LABEL[t] }))`.
  Line 554: `<FieldPicker cell value={d.type} options={TYPE_OPTIONS} disabled={saving} onPick={(v) => void run('type', v)} />`.
  This is not a stub or placeholder — it is wired straight to the same `useRepositoryUpdate`/`run`
  path every other Document Field (Counterparty, Status, End date, Renewal) uses. I also confirmed
  this slice's own `today.md` is genuinely stale against this: section 3 (t.02) says "No UI exists:
  no Type row, no dropdown, no Update hook wired," which the code directly contradicts. No door
  word applies to a `proof:` becomes-row here — this is a correction to a stale finder read, not a
  product choice — so `proof` is the right classification, not a question.
- **`hp.dropdown-full-fixed-set`**: confirmed in `app/src/data/repository.ts` lines 34-43:
  `REPOSITORY_TYPES` is a flat literal array of all 8 keys with no filtering logic anywhere near
  it, and `TYPE_OPTIONS` (RepositoryDocumentPage.tsx:56) maps every entry with no "in use"
  narrowing and no re-sort — unlike the list screen's own Type filter, which is built from facets
  (counts), not from the raw closed set. The risk the book page warns against (the Type-set-change
  dropdown accidentally inheriting the list filter's "only types in use" behavior) did not happen
  in the code as built. This is a proof target (lock the current, correct shape against a future
  accidental edit), not a one-way door: nothing about stored data, privacy, permissions, history or
  sends is implicated by which values a dropdown offers.
- **`hp.stale-save-rule-not-inlined`**: confirmed in
  `backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, the `n_plan` Groovy
  script. The stale check — `if (num(p.expectedLastUpdated) != null && num(d.lastUpdated) != null
  && ((num(p.expectedLastUpdated) as long) != (num(d.lastUpdated) as long))) return out(stale:
  true, ...)` — sits before `switch (op)`, so it already runs identically for `type` as for
  `counterparty`, `terminated`, `endDate`, `renewal` and `field`. The risk (a build satisfying
  set-type.md's own rules while skipping the shared stale-check) did not happen. But I also
  confirmed the book side of this claim: `legal-repository-document.r.two-people-change-one-document`
  carries `proofs: []`, and its own example `legal-repository-document.x.two-end-dates-at-once`
  ends `proof: none`. So nothing yet proves this behavior for any Document Field, Type included —
  correctly pushed `out of slice` (to `slice.legal-repository-document-stale-save-proof`, which
  must write the first proof covering every op, not just Type) rather than invented here. No door
  word applies: this is a read of already-correct existing behavior, not a choice.
- **`hp.typelabel-redundant-stored`**: confirmed by contrast inside the same Groovy switch. The
  `'type'` branch: `set('documentType', val); set('typeLabel', TYPES[val])` — writes two stored
  properties. The `'renewal'` branch, right below it: `set('renewal', val); label = 'Renewal'; said
  = RENEWAL[val]` — writes only `renewal`; `renewalLabel` is never `set()` anywhere in this script,
  confirming it is derived instead, in `view()`: `renewalLabel: RENEWAL[str(d.renewal)] ?: ''`. So
  Type really is the only Document Field op storing a redundant derived label. `chg.md` for this
  slice does not add any field or stored-shape row for `legal-repository-document.set-type`, so
  this is a pre-existing shape the slice's own work does not touch — correctly `out of slice` as a
  stored-data-shape one-way door for a person to decide (keep the redundant `typeLabel` with a
  migration rule for already-saved documents, or drop it in favor of deriving it like
  `renewalLabel`), not something for this slice's S3 to silently fix or silently leave as a
  question here. This is the one spot where a genuine one-way-door word ("stored data saved in a
  new shape") is present in the underlying code shape — but it is correctly routed to a different,
  named slice rather than hidden or decided inline, so it is not a miss by this slice's
  `hard-parts.md`.
- **`hp.type-set-duplicated-no-sync`**: confirmed both literals independently. Backend
  (`6af6f0d8f3a78544d06d12fe_8.json`): `def TYPES = [mutual_nda: 'Mutual NDA', one_way_nda:
  'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',
  notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']`. Frontend
  (`app/src/data/repository.ts` lines 34-54): `REPOSITORY_TYPES` (same 8 keys, same order) and
  `TYPE_LABEL` (same 8 labels). The two lists agree today and nothing in either file reads the
  other or checks them against each other at build or run time. `chg.md` for this slice touches
  neither literal (it adds no field, adds no settings feature), so the sync risk is real but
  pre-existing and correctly pushed `out of slice` to the already-named future
  `slice.legal-repository-document-type-settings-sync`, the natural home for deciding
  single-source-of-truth once the type set becomes company-editable. No door word is triggered by
  this slice's own (empty) change to either literal.
- **`hp.screen-control-id-mismatch` (dropped)**: not re-litigated since it is dropped, not kept,
  but spot-checked as dropped for the right reason: there genuinely is only one widget
  (`FieldPicker` at line 554 wired to the one `onPick`), so the two book ids
  (`screen.repository-details.type` vs. `screen.repository-details.type-option`) describe one
  already-correct control, not a missing wire. Correctly out of S3's job (the fix, if any, belongs
  to chg.md's/scan-gaps' seed-id convention, not to a book decision or question).

- **`blind_doors.py`** confirms 0 blind copies, matching 0 two-way decisions to re-test — and
  therefore nothing to pre-mortem as an "outcome."

- **Conclusion:** "0 open questions" is correct, independently re-derived from the actual code, not
  just from `hard-parts.md`'s prose. The slice has no one-way door hiding in it that S3 missed: the
  one real one-way-door word found in the underlying code (`hp.typelabel-redundant-stored`'s
  stored-data-shape risk) is already correctly routed to a separate, named slice rather than
  decided or silently dropped here, and the slice's own `chg.md` touches neither the stored
  `typeLabel` shape nor either `TYPES`/`REPOSITORY_TYPES` literal, so nothing here actually crosses
  a one-way door that this slice's own work would trigger. Residual risk worth naming (not a
  finding): this slice's own `today.md` (section 3, claim t.02: "No UI exists... no Update hook
  wired") is stale against the code at `e2cb4458` (17:56, 14 Nov) — the Type UI and backend branch
  are already fully built and already covered by
  `proof.repository-details-type-dropdown-offers-eight-and-saves` — and the book's
  `legal-repository-document.set-type` front matter (`ours: no-code-yet`) is stale in the same way.
  `hard-parts.md`'s own `becomes` cell for `hp.type-already-built` already flags this and calls for
  correcting both to `ours: built` in the following book pass rather than re-building; that
  correction is not yet done as of this review, so a developer who reads only `today.md`/the book
  front matter (and skips `hard-parts.md`) could still duplicate working code. That risk belongs to
  the book-correction pass this hard part names, not to this slice's S3 decision step.
