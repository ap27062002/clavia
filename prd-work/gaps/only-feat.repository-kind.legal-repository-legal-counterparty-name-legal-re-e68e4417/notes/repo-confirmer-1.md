# repo-confirmer-1 notes (part-6-vault, list 1)

42 rows: 28 confirmed, 14 dropped, 0 added.

## What I found
- The Repository has no code. No automation, no object, no screen. The inventory has none of its actions.
- `backend/entities/ENTITY_TYPE/` has no `legal_repository_document`, `legal_repository_field` or `legal_counterparty_name` table.
- The old Vault (`app/src/clavia/vault/`, `app/src/clavia/data/vaultStore.ts`) is browser sample data (`vaults: SEED_VAULTS`). It keeps vaults with files, not Repository documents. It does none of these actions.
- So each confirmed `missing-action` row quotes the book's own source (the rule's `pm:` source, or its home feature row's).

## Dropped rows
- 11 `.no-writer` rows: the "reader" the script found is a field of another object that shares the key name (connector `name`/`key`/`order`, request `counterpartyName`, deal `renewal`/`read`/`value`, and so on). Not a reader of this part.
- 3 `.decided-differently` rows: the two tests are about chat edits, live-doc comments, clause cards and Intake rows. Not about this part's fields.

## Book work
- `prd/part-0-front/goals-duties-cost.md` has no duty row for the Repository's 7-year keeping and erase. I set `legal-repository-document.erase-after-retention` to `privacy`. If a duty row is added, it may become `law`.
- find.py's code_does on `legal-counterparty-name.add` and `legal-repository-field.edit` says the page "never mentions" crossings (legal-repository-document.add settles crossing on a create; set-counterparty, set-end-date, set-renewal settle crossing on an update). The pages may need a line on what happens when two of these run at once. Book question, not a code gap.
- `missing-action:legal-counterparty-name.add` had no rule source of its own and its home feature row quote is about the dropdown. I used the thing page's field source `"Store names only"`.

## Other parts
- None found.

## Ids I could not place
- None.
