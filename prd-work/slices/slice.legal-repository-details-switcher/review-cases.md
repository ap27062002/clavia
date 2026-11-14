---
slice: slice.legal-repository-details-switcher
round: 1
status: done
checked: []
skill_version: git:a264ba28 files:829bc25f
---

# Review: slice.legal-repository-details-switcher

## 1. Counts
- `cases.md` has 0 required rows (section 1 explains why: `feat.repository-details.step.switch` writes nothing and touches no link, so `list_rows.py` found 0 ripple, part-way, step-kind, history, field-link or json-id rows) and 0 "other" rows (the judge added none; every hard part became a `proof:` target instead of a cases.md row).
- One-way rows checked: 0 of 0 (there are none in this slice; sections 3 to 8 are all empty "None" sections).
- Sample of other rows checked: 0 of 0 required (there are no "other" rows to sample from in `cases.md` — see note below). I instead re-verified 4 of the 5 kept hard parts in `hard-parts.md`, which is where this slice's substantive claims actually live, as the task asked.
- `checked: []` is correct for this slice: `review_sample()` in `check.py` computes both the one-way set and the every-5th sample from `cases.md`'s own `rows` dict, which is empty here, so both sets are empty and C14's row-level requirement is vacuously satisfied.

## 2. Rule-differs re-verification (`rule-differs:screen.repository-details.how-records-open`)
Re-read independently, not taken on the earlier agent's word:
- `prd-work/gaps/gaps.json`, the row with `"id": "rule-differs:screen.repository-details.how-records-open"`: `code_does` reads "the app has no Repository details page and no switcher, so no record opens another document in place; the rail still holds the old Vault item, hidden this phase, and no code in app/src names the Repository." `status: confirmed`. This is the plain "feature not built yet" shape — the gap is that the screen does not exist in code, not a disagreement about what the screen should do once it exists.
- `today.md` claim `t.03`: "Picking a document in the switcher is confirmed (`rule-differs:screen.repository-details.how-records-open`, status `confirmed`) to open it in place, reusing the same details page/route rather than a fresh navigation... yes, by the route shape already in place." `agree: yes`. Confirms the same reading.
- The known closeTo/highlight-closeness code-vs-book point lives in the counterparty-name-matching and field-extraction logic (`closeTo`, `nearName`, `lev` Levenshtein helpers) inside the **Get** automation `6af6f0d72b51f02afcc908f1` and other automations (`6af6f0ddf3a78544d06d13b3`, `6af6f0e9f3a78544d06d173a`, `6af6f0ea2b51f02afcc91098`, `6af6f0d8f3a78544d06d12fe`, `6af6f0e72b51f02afcc90e53`, `6af6f0ec2b51f02afcc911ad`) — confirmed by grepping `backend/entities/` for `Levenshtein`/`closeTo`.
- `prd-work/slices/slice.legal-repository-details-switcher/touched.json`'s `code` list holds exactly three files: the **List** automation `6af6f0d52b51f02afcc9084b` and two frontend files (`app/src/data/repository.ts`, `app/src/clavia/repository/RepositoryDocumentPage.tsx`). The Get automation id `6af6f0d72b51f02afcc908f1` does not appear in `touched.json` (checked by exact grep: 0 matches). The List automation's own body has no `closeTo`/`Levenshtein`/`nearName` code — it only has a `lim`/`offset` page-size clamp and a straight `.contains(q)` substring filter for the switcher branch.
- No touched book page (`prd/part-6-vault/feature-repository-details.md`, `prd/screens/part-6-vault.md`) mentions `closeTo`, highlighting-by-closeness, or Levenshtein in connection with the switcher or the details-open rule; the only "highlight" hits on those pages are the unrelated custom-field-highlight feature (`feat.repository-details.scope.highlight`), a different feature row entirely.
- **Conclusion: confirmed.** The rule-differs classification is correctly scoped as "not yet built," and genuinely excludes the closeTo/highlight-closeness point — the automation that point depends on is outside this slice's touched surface, and no touched book page references it.

## 3. Hard-part evidence re-verification (hard-parts.md section 2)
Re-read the cited code/book directly (not trusting the finder's or judge's transcription):
- `hp.rule-differs-is-not-yet-built` — see section 2 above. Confirmed.
- `hp.switcher-limit-not-enforced-at-25` / `scale.2` — `backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json` contains, verbatim, `int lim = (int) (num(p.limit) ?: 25); if (lim < 1 || lim > 100) lim = 25` (appears in both the `names`-mode script and the main list/switcher script). Confirmed exactly as quoted: the backend clamps to 1-100, defaulting to 25, and never enforces exactly 25.
- `hp.switcher-search-needs-debounce` / `code.3`, `scale.1` — `app/src/clavia/repository/RepositoryListScreen.tsx` line 76 defines `const SEARCH_PAUSE_MS = 300`, used at line 315. The automation's paging code has, verbatim, `int n = (int) (num(v('count')) ?: 0), size = 5000` and `for (int o = 0; o < n; o += size) offsets << o` (the `n_dcnt`/`n_dpage`/`n_dget` loop nodes). Confirmed exactly as quoted: a full, uncapped read of every `legal_repository_document` row happens before the in-memory switcher filter, and the switcher has no existing debounce of its own to inherit.
- `hp.switcher-row-opens-since-deleted-doc` / `code.2` — `app/src/clavia/repository/RepositoryDocumentPage.tsx` line 36: `{doc.data?.deleted ? doc.data.message || 'This document was deleted.' : ...}`. `app/src/data/repository.ts` line 493: `// a deleted or held document is an answer, not a refusal: the page says so`. Confirmed exactly as quoted.
- `hp.switcher-empty-input-no-example` / `book.1` — `prd/part-6-vault/legal-repository-document/00-about.md`: the rule block for `legal-repository-document.r.the-switcher-opens-another-document-in-place` declares `cases: [empty-input]` and `examples: [legal-repository-document.x.switch-to-the-dpa]`; the named example's own block declares `case: state`, not `case: empty-input`. Confirmed: no example anywhere carries `case: empty-input` for this rule.
- `hp.no-write-action-stays-no-write` (dropped) — re-read `prd-work/slices/slice.legal-repository-details-switcher/chg.md` and `touched.json`: no field, link or part-way state beyond what cases.md section 1 already describes. The drop reason ("generic to any no-write action; no evidence this change itself adds an undecided write") holds; this is a reasonable judge call, not a finding.

All 5 kept hard parts' evidence holds on independent re-reading (4 re-read against live code/book text directly; the 5th, `hp.rule-differs-is-not-yet-built`, re-read in full in section 2). No blocking finding.

## 4. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings. Nothing in `cases.md` to mis-answer (0 rows), and every hard-part citation checked re-reads exactly as quoted, with correct scoping of the rule-differs point.

## 5. Door check
No one-way rows exist in this slice (confirmed by `check.py` R03: `report 0`). All 5 kept hard parts are marked `kept` with a `proof:` target, none a cases.md row, none one-way — matches the slice's description.
