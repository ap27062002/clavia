---
slice: slice.legal-repository-document-set-end-date
round: 1
status: done
checked: [legal-repository-document.set-end-date~legal-repository-document.history.none]
skill_version: git:a264ba28 files:829bc25f
---

# Review: slice.legal-repository-document-set-end-date

## Counts
Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way rows: `cases.md` sections 3-5 and 7 are empty, and section 6's one row is door `two-way`). No `<row id> is two-way: no one is part way through` line exists in section 1 to add to the list. The rows that are not one-way, in file order from section 3 to section 7, are exactly one row (section 6's history row); with fewer than 5 such rows, number 1 is checked.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
(no findings)

## Notes

### Row checked: `legal-repository-document.set-end-date~legal-repository-document.history.none`
- "book says" ("copies nothing; personal none") matches `book:prd/part-6-vault/legal-repository-document/00-about.md "none: no write leaves a history, audit, log or activity row. ... n/a: no field is copied into one ... n/a: nothing is kept"`, a row that names `legal-repository-document.set-end-date` among the actions it covers.
- The action's own front matter is `writes_history: []` (`book:prd/part-6-vault/legal-repository-document/set-end-date.md` line 13), so "after the change" the action still writes no history row — this is a UI-and-code-catch-up slice (`chg.md`: `added: []`, `changed:` lists only the action and its existing rules/screen controls, no new field or history rule), not a book content change.
- Tried a Given/When/Then the answer might not cover: the erase-after-retention confirm flow that `set-end-date` triggers when a day newly crosses into retention (`eraseNotBefore`) does not write a history row either — it is covered by the same `legal-repository-document.history.none` rule, which explicitly names `legal-repository-document.erase-after-retention` too.
- Door: `two-way`. Correct — nothing about this row rewrites stored data shape, touches personal data, changes a right/role, loses history, or sends anything; it keeps today's already-decided "no history" answer unchanged.
- No fault found. Row holds as written.

## Re-verification of the dropped hard parts (for decide-cases step 5, not a review-cases row)
Not part of the sampled-row check above (hard parts are not cases.md rows), but re-verified as part of this fresh review per the task:

- **hp.clock-rework-covers-set-and-clear** (dropped): re-read `backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, node `n_plan`, `case 'endDate':` branch. Confirmed the `unset('autoRenewalEndedOn')` line runs unconditionally right after either `set('endDate', ...)` or `unset('endDate')` — there is no separate Clear branch, and the early no-op return (`if ((e == null ? '' : e.toString()) == str(d.endDate)) return out(ok: true, ...)`) sits before it, so a same-day re-pick or a Clear-on-blank correctly skips it too. This matches the book rule's own wording, `legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock`: "**When** a Legal user changes or clears the End date ... **the system shall** empty the day Renewal left Auto" (`prd/part-6-vault/legal-repository-document/set-end-date.md` line 72). Genuinely already covered; dropped correctly.
- **hp.mid-delete-and-same-time-already-decided** (dropped): re-read `prd/part-6-vault/legal-repository-document/set-end-date.md`. Section 5 (People part way through) has the row `legal-repository-document.set-end-date~legal-repository-document.s.past-retention`, answer `clear` (line 227). Section 6 (Other cases) has `legal-repository-document.set-end-date.k.deleted-link` -> `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends` and `legal-repository-document.set-end-date.k.same-time` -> `legal-repository-document.r.two-people-change-one-document` (lines 232, 240). Both named rules exist and are `status: decided` in their home pages (`prd/part-6-vault/legal-repository-document/00-about.md` line 1222 for `r.two-people-change-one-document`; `prd/part-6-vault/legal-repository-document/delete.md` line 208 for `delete.r.a-gone-document-refuses-what-an-open-page-sends`). Genuinely already covered; dropped correctly.
- **hp.end-date-warn-before-retention-needs-a-proof** (kept): re-read the cited code quotes against the actual file. All three quotes exist verbatim in node `n_plan`'s `code` field, after the `switch (op)` block (so they apply to every field op, `endDate` included): `if (willBeDue && !wasDue) {`, `if (!isOn(p.confirm)) return out(needsConfirm: true, warning: warning, document: view(d, today))`, and `set('eraseNotBefore', now + 24L * 3600 * 1000)`. Confirmed the confirm gate is generic (shared by `counterparty`, `type`, `terminated`, `endDate`, `renewal`, `field`), matching the hard part's own description, and matching the action page's "What it does" and `legal-repository-document.set-end-date.t.erase-warning` screen-text row. Evidence and "kept" status both hold.
