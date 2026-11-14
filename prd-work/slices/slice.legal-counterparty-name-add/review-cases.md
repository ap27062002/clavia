---
slice: slice.legal-counterparty-name-add
round: 1
status: done
checked: [legal-counterparty-name.add~legal-counterparty-name.history.none]
skill_version: git:a264ba28 files:829bc25f
---

# Fresh review: slice.legal-counterparty-name-add

## Counts
- Rows checked: 1 (one-way rows: 0; sampled non-one-way row: 1 of 1 - fewer than 5 such rows, so row 1 checked, per cases.md sections 3-7).
- cases.md has no one-way rows and no "is two-way: no one is part way through" line, and section 7 (other) is empty, so the single history row is the whole sample.
- Also re-verified the 3 kept hard parts in the current hard-parts.md (hp.blank-name-is-an-error-not-a-no-op, hp.match-reads-5000-names-only, hp.other-three-starters-unopened, hp.intake-submit-never-writes-counterparty-name) and the 2 dropped ones (hp.fallback-continue-matches-decided-rule, hp.book-questions-shown-stale-in-today): their evidence quotes and book ids, and whether their becomes targets are justified.

## 1. The sampled cases.md row

**Row:** legal-counterparty-name.add~legal-counterparty-name.history.none, kind history, answer keep, door two-way.

- Source re-read: prd/part-6-vault/legal-counterparty-name/00-about.md section 11 (History rule): "none: adding a name leaves no history, audit, log or activity row; the name row itself is the only trace ... n/a: no field is copied into one ... n/a: no history row exists ... n/a: nothing is kept." The action page (add.md) front matter has writes_history: [], matching.
- After the change? Yes - the change wires the frontend to the already-deployed Update automation's counterparty op, and once built, the Intake submit automation; it adds nothing to writes_history. n_nameW (checked directly in the backend JSON) writes only to legal_counterparty_name, never to a history, audit or activity object, and the new Intake-submit build task (task:intake-submit-joins-counterparty-list) is specified to do the same (one row to legal_counterparty_name only).
- Given/When/Then tried: a failed add (n_nameW's fallbackMode CONTINUE) still writes no history row either. A name added via the not-yet-built Intake submit path, once built, must also write no history row - this is exactly what task:test-drafts-joins-on-submit-stored in tasks.md is specified to re-prove, so the row's "keep" answer still holds for that path too once it exists.
- Door check: no history row is written, so nothing is copied into history, no field becomes personal-in-history, and no existing history row's shape changes. two-way holds; none of DOOR_WORDS applies.
- Finding: none blocking. Row holds as written.

## 2. Hard-parts.md re-check

### hp.blank-name-is-an-error-not-a-no-op (kept)
- Quote re-found: backend JSON contains, verbatim, `return out(error: 'Enter a counterparty name.')` in node n_plan's counterparty case.
- Book text re-checked: legal-counterparty-name.add.r.spaces-around-a-name (add.md) reads "trim them before it matches and stores, so a name of only spaces is blank and adds nothing" - no error is named. Confirmed status: decided.
- Becomes re-checked: the proof target is a plain-words, checkable outcome of this slice's own rule (legal-counterparty-name.add.r.spaces-around-a-name is in chg.md's changed list). Holds.
- Finding: none.

### hp.match-reads-5000-names-only (kept)
- Quote re-found: backend JSON contains, verbatim, `"limit": 5000` on node n_names, with no second page fetch anywhere else in the automation.
- Scoping re-checked: no rule this slice's chg.md touches names a number or a paging behaviour; the rule this limit could violate (legal-counterparty-name.r.names-only-never-removed) is on the thing's own page, not a row this slice's grid holds. "out of slice" holds.
- Finding: none.

### hp.other-three-starters-unopened (kept)
- Book re-checked: legal-counterparty-name.add's front matter, started_by names 4 actions, confirmed. today.md section 3 opens code for only one, confirmed by this slice's own touched.json.
- Scoping re-checked: "out of slice: slice.legal-counterparty-name-add-edge" names a slice id, consistent with this slice's own gap rows, which are all scoped to the Repository/Update-automation path.
- Finding: one of the "other starters" this hard part flags as unverified turned out, on direct check, to be more than unverified: it is genuinely unbuilt (see hp.intake-submit-never-writes-counterparty-name below). This does not make hp.other-three-starters-unopened wrong - it correctly flagged the gap in verification that led to finding it - but the plan must not treat the Intake starter as "no build" on the strength of this hard part's own scoping alone. tasks.md section 2's own "why it is touched" cell makes this explicit. Not blocking (already fixed in tasks.md).

### hp.intake-submit-never-writes-counterparty-name (kept)
- Quote re-found: backend JSON (`6adca356a9322f77ca4a336b_7.json`, the locally saved copy) contains, verbatim, `"Legal Intake | Create Request"`; a full-text search of that file and of its two called sub-automations' files for `legal_counterparty_name` found no match.
- Inventory re-checked: prd-work/inventory.json (made 2026-11-13) lists this automation's `writes` as `["legal_activity", "legal_intake_settings", "legal_request"]` at version 24, 17 versions ahead of the locally saved file (version 7) - so the absence is corroborated at the version actually running on the tenant, not only in the stale local copy.
- Becomes re-checked: the proof target (no row exists while unsubmitted, exactly one after submit) is a plain-words, checkable outcome of legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, this slice's own changed row. tasks.md's build task (task:intake-submit-joins-counterparty-list) and its two test tasks match this target. Holds, and is the single most important finding of this plan: today.md's own section 7 ("Already true? Answer: part... the backend rule is already true, deployed") is wrong for this one rule, because it only read the Repository document path.
- Finding: logged to went-wrong.md for check-today (S1), since this is a miss of the kind check-today's own "what went wrong" log exists to catch, not a fault in decide-cases' own mechanics.

### hp.fallback-continue-matches-decided-rule (dropped)
- Quote re-found: backend JSON contains, verbatim, `"fallbackMode": "CONTINUE"` on node n_nameW.
- Book re-checked: legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved, status decided, matches the code's behaviour. Dropping this as "not a new fault of this change" holds.
- Finding: none.

### hp.book-questions-shown-stale-in-today (dropped)
- Re-checked: today.md section 8 (o.01, o.02) marks both backing rules "not yet confirmed" / "open". prd/generated/questions.md shows both questions status: answered, each with a pm:answers.md quote. Confirmed: today.md's section 8 is stale, not the book. Dropping this as a today.md fault (neither rule is in chg.md's changed list) holds.
- Finding: none.

## 3. Findings table
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No blocking findings on the case row or any kept/dropped hard part. The one substantive discovery of this round (the Intake-submit path is genuinely unbuilt) was already folded into hard-parts.md and tasks.md before this review ran, so it closes as a confirmed, non-blocking finding here rather than a fault this round needs to send back.
