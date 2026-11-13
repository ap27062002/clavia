# repo-confirmer-2 notes (part-6-vault, list 2)

60 rows: 9 confirmed, 51 dropped, 0 added.

## Confirmed
All 9 are `missing-action` rows on `legal-repository-import` actions marked `ours: no-code-yet` whose rules are `decided`.
The old Vault (`app/src/clavia/vault/VaultPage.tsx`) is browser sample data only:
- upload keeps file names in memory (`addFiles`), with no import, batch, message or check;
- SharePoint and Google Drive only show a "later phase" toast;
- the DocuSign everyone-signed automation (6aeb754d03b6cd105ecc1f74 v1) only calls Intake's read-back (6aeb73e2056184234463c9aa).
Severity kept `part-way`: the import thing has `runs: yes` (imports wait In process).

## Dropped
All 51 `reader-misses-shape` rows. find.py matched the plain words `file`, `reason`, `batch` and `fileName` in code about other things
(Word engine results, intake dialogs, legal_email attachments, legal_request schema, the ChargePoint tracked-change batches).
No file in `app/src` or `backend` names `legal_repository_import`, so no reader of this thing exists yet.

## Skill work (scan-gaps find.py)
- A thing with no code at all (every action `ours: no-code-yet`) should not get `reader-misses-shape` rows from field-name word matches.
  51 of 60 rows here were this noise. Short, common field names (`file`, `reason`, `batch`) match almost every file.

## Book work
- find.py's code_does for add-from-connection and add-signed-in-clavia says `legal-repository-document.add` "settles crossing on a create"
  and the page never mentions it. Worth a look by write-prd: does each add page need a line on two imports that arrive at the same time
  (the duplicate numbering in legal-repository-document.add)?
- add-signed-in-clavia and check still have `unknown` rules (how-a-fetch-knows-it-was-brought-in, a-retry-after-a-delete,
  the-request-document-is-gone, only-docusign-may-start-it, a-step-that-fails, what-the-outside-programs-may-keep). Not in my list; book questions.

## Ids I could not place
None.
