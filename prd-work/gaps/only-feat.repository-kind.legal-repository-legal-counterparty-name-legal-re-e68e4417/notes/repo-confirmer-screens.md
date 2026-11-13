# repo-confirmer-screens notes

List: todo/screens.json, 51 rows. Book page: prd/screens/part-6-vault.md.

## What I found
- The app has no Repository code. `grep -ril repository app/src` finds nothing. The rail and routes hold only the old Vault (`fe:clavia/railNav.ts "to: '/vault', label: 'Vault', icon: 'vault'"`, and `/vault` is in `HIDDEN_THIS_PHASE`). The inventory has no `screen.repository-*` control.
- So all 48 missing-screen-control rows are confirmed. Each quotes the rail line as the nearest code that shows the screen is missing.
- The 3 `where-actions-sit` rows are dropped as the same as one missing control of that screen. With no screen file, nothing sits anywhere yet.

## Slices changed
- find.py put 9 Repository list rows in `slice.screen-intake-list` (borrowed from the "see screen.intake-list.*" notes). They need 4 features, so I split them:
  `slice.repository-list-filters` (filters), `slice.repository-list-column-sort` (sort),
  `slice.repository-list-list-end` (same-as-intake), `slice.repository-list-search` (search).
- `screen.repository-retention-warning.save` moved out of `slice.screen-repository-details` to `slice.repository-retention-warning-save` (feature retention-erase, not table).

## Feature choices to check
- `screen.repository-list.group-more` -> `feat.repository-download-and-delete.scope.download-zip` (its only item is Download ZIP).
- `screen.repository-list.upload` -> `feat.repository-add.scope.upload-files` (the menu also leads to add-from-drive).
- `screen.repository-retention-warning.save` -> `feat.repository-download-and-delete.scope.retention-erase`.

## Book work
- None found on these rows. Every control row has `ours:` and a pm source.

## Other parts
- None.

## Ids I could not place
- None.
