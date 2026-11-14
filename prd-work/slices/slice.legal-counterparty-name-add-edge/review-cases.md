---
slice: slice.legal-counterparty-name-add-edge
round: 1
status: done
checked: [legal-counterparty-name.add~legal-counterparty-name.history.none]
skill_version: git:a264ba28 files:829bc25f
---

# Review: slice.legal-counterparty-name-add-edge

Rows checked: 1 of 1 (one-way rows checked: 0 of 0). `cases.md` section 6 has exactly one row and
no one-way rows, so the whole sample is that row (card step 1: "with fewer than 5 such rows,
check number 1").

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings. The row holds up under re-check:

- **Source read.** `prd/part-6-vault/legal-counterparty-name/add.md` front matter has
  `writes_history: []`. `prd/part-6-vault/legal-counterparty-name/00-about.md` section 11 row
  `legal-counterparty-name.history.none` says, for action `legal-counterparty-name.add`: "record
  written: none ... the name row itself is the only trace". Both agree with the row's claim that
  the book already says this action writes no history.
- **The two rule bodies the change touches** — `legal-counterparty-name.add.r.a-drafts-name-joins-on-submit`
  (when a chat draft's counterparty name joins the list: only on submit) and
  `legal-counterparty-name.add.r.spaces-around-a-name` (trim ends before matching, blank-on-spaces-only)
  — are about *when* and *whether* a name joins the list and how it is trimmed. Neither rule body
  mentions a history row, an audit row, or any record other than `legal_counterparty_name` itself.
  `chg.md` keeps the target text (`added: []`, `removed: []`; `changed:` only moves the two rules
  from `missing-action` to implemented) — no rule wording changes, so there is nothing new for the
  history grid to answer.
- **After the change?** Re-reading as "will this still hold once the code implements these two
  rules" — yes. Implementing "a draft's name joins only on submit" and "spaces are trimmed, blank
  trimmed name is a no-op" changes nothing about whether a history/audit row is written for
  `legal-counterparty-name.add`; that is governed by `legal-counterparty-name.history.none`, which
  this chg does not touch (`chg.md`'s `changed:` list names only the two edge rules, not the history
  row or `writes_history`).
- **Given/When/Then tried:** two near-matching names saved within the same second
  (`legal-counterparty-name.add.r.two-near-names-at-once`) and a failed add
  (`legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved`) are both rules of this
  same action, neither touched by this chg, and neither one's body writes or reads any history row
  either — so no hidden history write surfaces under contention or failure that the `keep` answer
  would miss.
- **Door.** `two-way` is right: this is a gap-closing change (code catching up to already-decided
  book text), it adds no new stored shape, sends no message, moves nobody part-way, deletes
  nothing, and touches no money, law, privacy or permission question. It is reversible and decides
  nothing new, so it is not a one-way door.

## Sanity checks outside the sampled row (per the reviewing instructions)

- **`hp.blank-counterparty-errors-not-silent` evidence quote.** Grepped
  `backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`: the Groovy `code` field on
  the shared node contains, inside `case 'counterparty':`, the line
  `if (!val) return out(error: 'Enter a counterparty name.')` verbatim. The quote is real and in
  context (the `op: 'counterparty'` branch of the node's switch), matching the hard part's claim.
- **`hp.add-page-says-not-built`, dropped.** `prd/part-6-vault/legal-counterparty-name/add.md`
  section 1 line 39 does say "Nothing of this is built yet." verbatim, so the quote is real. Calling
  it "dropped" rather than a `cases.md` row or question reads as a reasonable call, not a
  cover-up: it is stale page prose about build status, not a behaviour gap — `write-back` (S9)
  is the step that updates an action's `ours` status once gap rows close, and no grid row in
  `decide-cases` (ripple, part-way, step-kind, history, screen) is about an `ours` flag. Nothing in
  the hard part's own description suggests it is hiding a behaviour miss; it reads as what it says
  it is.
