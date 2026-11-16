## Book ids
slice.lb-894-drop-renewal-document-field

## Path
- [x] short

## Found or missed
Found on the product side, Atlas LB-894 ("Renewal Field Handling"): "We should remove Renewal
Field from Document Fields (as not all document types would have it) - FE. If found in any
document we should store it as custom field (… BE)." Backend dev Pranshu, on the ticket (backend
already on QA): "UI ask: remove Renewal from Document Fields. Nothing else is needed: Renewal
arrives in fields like any other custom field." Gap row:
`rule-differs:legal-repository-document.r.nine-document-fields-in-order.renewal-is-no-longer-a-
document-field-row` (`prd-work/gaps/done/lb-894.json`, joined into `prd-work/gaps/gaps.json`). A
write-prd pass should later drop Renewal from `legal-repository-document.r.nine-document-fields-
in-order`'s list — staged in this slice's `chg.md`, not written into `prd/` by this PR.

**Not decided here:** an open PM question to Nishtha about whether Status/Expired
(`legal-repository-document.c.is-expired`) should keep reading the Renewal choice once it has no
screen row is still pending. This PR does not touch that computation, or the stored `renewal`
field, its automation op, or its toast wording — only the Document Fields row.

## What changed
- `app/src/clavia/repository/RepositoryDocumentPage.tsx`: the Renewal `Row` (between End date
  and Last renewal) is removed. `RENEWAL_OPTIONS` and `FieldPicker` stay — still used by
  `fieldUpdateMessage`'s `'renewal'` case (kept so the message pattern still type-checks and
  tests it directly) and by the Type row respectively.
- `app/src/data/repository.ts`: `DOCUMENT_FIELD_NAMES` drops `'Renewal'` (eight names now), so
  `shownFields` no longer excludes a custom field literally named "Renewal" as a duplicate of a
  row that no longer exists.
- `app/src/clavia/repository/RepositoryDocumentPage.fields.dom.test.ts`: the Document Fields
  order test's expected array drops `'Renewal'`.
- `app/src/data/repository.test.ts`: comment and test updated to "eight Document Fields"; a new
  case proves `shownFields` shows a custom field named "Renewal" normally.

## Regression check
`DOCUMENT_FIELD_NAMES` is read only by `shownFields` (data/repository.ts) — no other caller.
`RENEWAL_OPTIONS`/`FieldPicker`/`orBlank` are still exercised by the Type row and by
`fieldUpdateMessage`'s existing `'renewal'` test, so removing the Renewal row leaves no dead
import (`tsc -b` and `oxlint` both confirm). Checked and passing: every Document Fields order,
Custom Fields and Repository document-page test in the suite below; no other screen reads
`DOCUMENT_FIELD_NAMES` or renders a Renewal row.

## How tested
- `cd app && bunx tsc -b` — clean.
- `bunx vitest run src/clavia/repository src/data/repository.test.ts` — 199 passing.
- `bunx oxlint` on the touched files — no new findings (two pre-existing, unrelated findings on
  `RepositoryDocumentPage.tsx` — `useMemo`/`SEARCH_PAUSE_MS` unused — are already present on
  main, unchanged by this PR).
- Fail-before / pass-after: `RepositoryDocumentPage.fields.dom.test.ts`'s order test and
  `repository.test.ts`'s new "Renewal" custom-field case fail against main (Renewal is a row;
  "Renewal" as a custom field key is excluded) and pass against this PR's.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
