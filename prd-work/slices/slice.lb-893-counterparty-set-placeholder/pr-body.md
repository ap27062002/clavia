## Book ids
slice.lb-893-counterparty-set-placeholder

## Path
- [x] short

## Found or missed
Found by the PM (Hitansh Chandra) on Atlas LB-893, "Counterpart Field Empty - UI Handling": "It
should currently be like other fields -> Set placeholder (greyed out), on clicking a free form
like how its currently can appear where they can edit and add counterparty." Gap row:
`rule-differs:legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name.empty-
state-is-a-link-not-a-set-placeholder` (`prd-work/gaps/done/lb-893.json`, joined into
`prd-work/gaps/gaps.json`). No `prd/` change: the save path itself
(`legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name`) is unchanged — only
which control opens the box when there is nothing yet.

## What changed
- `app/src/clavia/repository/RepositoryCounterparties.tsx`: `AddName` now takes an `empty` flag.
  With no counterparty names yet it renders the same look `FieldText`'s own empty state uses — a
  plain button with a greyed `.rqv-none` "Set" — instead of the blue "Add counterparty" link.
  Once there is at least one name, "Add counterparty" is back for the next one, unchanged. The
  free-form box (`TextMenu`) and the save path (`addName`) are untouched; only the empty-state
  control's own look changes. A Viewer (`readOnly`) is unaffected — it already showed plain words
  with no action.
- `app/src/clavia/repository/RepositoryCounterparties.dom.test.ts` (new): an empty, editable
  Counterparty reads as "Set" with no "Add counterparty" link; clicking it opens the free-form box
  and Save adds the first name; with one name already, "Add counterparty" is back; a Viewer sees
  plain words with no action, empty or not.

## Regression check
`CounterpartyNames` is used only from `RepositoryDocumentPage.tsx`'s Counterparty row — no other
screen imports it. Checked and passing: every existing case in this new test file (the empty,
non-empty and read-only states) and the full Repository/shared/components suite below; no other
test referenced `.rp-cpn-add` or the counterparty empty state before this change.

## How tested
- `cd app && bunx tsc -b` — clean.
- `bunx vitest run src/clavia/repository src/clavia/shared src/components` — 467 passing, no
  flakes on this run (docxView timing tests included and green).
- `bunx oxlint` — no new findings on the touched files (pre-existing findings elsewhere on main
  are unchanged by this PR).
- Fail-before / pass-after: before this change, `RepositoryCounterparties.dom.test.ts`'s first
  two cases (`.rqv-none` "Set", no `.rp-cpn-add`, clicking the placeholder) fail against main's
  `AddName` (always the link) and pass against this PR's.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
