# repo-confirmer-3 notes

Lists: todo/part-6-vault-3.json (19 rows), todo/part-6-vault-4.json (18 rows).

## Result
- part-6-vault-3: 0 confirmed, 19 dropped, 0 added.
- part-6-vault-4: 18 confirmed, 0 dropped, 0 added.
- No one-way-door, money or law rows.

## Why list 3 is all dropped
legal-repository-import is not built ("Nothing of this record is built yet"). find.py matched its
plain field names (`file`, `reason`, `state`, `step`) to keys of other things: Word add-in files,
chat attachments, Intake request files, a SharePoint drive item, export metadata (`"state":
"COMPLETED"`), words in an AI prompt ("STEP 6"), and DocuSign signer states. The "writer"
fe:word/engine/undo/undoApply.ts sets the reason of a Word undo answer. None of these is a
Repository import.

Skill note (for unify-apps/product-book, not this repo): the reader-misses-shape, no-writer and
decided-differently checks match a field by its bare stored key. For a thing whose page says it is
not built, and whose keys are common words, this gave 19 false rows. A thing with no code could be
skipped, or the match could need the thing's table name near the key.

## List 4: slices and features moved
find.py gave these rows a blank feature and cut slice ids (`slice.legal-repository-document-r`,
`slice.legal-repository-field-r`), or the extraction feature for the how-records-open rows. Rows of
one slice must share one feature, so I split them by the `in` row each control serves:
- slice.legal-repository-details-layout: feat.repository-details.scope.layout (back, divider, details where-actions-sit)
- slice.legal-repository-field-highlight: feat.repository-details.scope.highlight (custom-field)
- slice.legal-repository-details-viewer: feat.repository-details.scope.viewer (document)
- slice.legal-repository-details-switcher: feat.repository-details.scope.switcher (switcher-search, details how-records-open)
- slice.legal-repository-list-end-date-range: feat.repository-list.scope.end-date-range (calendar day, End date chip)
- slice.legal-repository-list-count: feat.repository-list.scope.count (All N)
- slice.legal-repository-list-group: feat.repository-list.scope.group (group by counterparty, by type)
- slice.legal-repository-list-table: feat.repository-list.scope.table (list how-records-open, list where-actions-sit)
Retention warning and toast rows kept find.py's slice and feature.
The two how-records-open rows went from part-way to normal: nobody is part way through a screen
layout.

Every list-4 row quotes fe:clavia/railNav.ts "{ to: '/vault', label: 'Vault', icon: 'vault' },":
the rail place the Repository should take still holds the old Vault item, hidden this phase, and
no file in app/src names the Repository. All cited rules are `decided`.

## Book work
- The screen controls in prd/screens/part-6-vault.md say "ours: <place>" with no
  `ours: no-code-yet` mark, while the whole Repository has no code. The writer may want the mark on
  these rows so later scans read them as planned, not missing.

## Ids I could not place
None.
