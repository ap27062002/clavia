---
slice: slice.legal-repository-import-add-from-connection
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: hand (LB-731/LB-727, Atlas ticket already filed; see "Book rows to carry in" in the PR)
made_at: 2026-11-16
status: draft
slice_kind: feature
---

# Today: the Repository's Upload menu does not reach SharePoint or Google Drive

Read on branch feat/lb-731-repository-sharepoint (off origin/main, same day). The Upload menu's
"Add from" items were already drawn (RepositoryListScreen.tsx `Head`): SharePoint and Google Drive
showed while Import status answered `sources.sharepoint.connected` / `sources.googleDrive.connected`,
but every item was `disabled: true, why: NEXT` with `TODO(LB-803, LB-730)`. Clicking it did nothing.
Nothing of legal-repository-import.add-from-connection was built; `backend` says the Import
callable itself (add-files with `source: "sharepoint"`, `skipped`) is already done.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-import.add-from-connection | missing-action | legal-repository-import.add-from-connection | on main the SharePoint and Google Drive rows in the Upload menu are disabled placeholders; nothing opens a picker, nothing calls add-files with source sharepoint/google-drive |

## 2. What this PR builds
SharePoint only (LB-731 is SharePoint; Google Drive is LB-730, left disabled and untouched, see
the PR). The picker opens on the signed-in person's own SharePoint connection, exactly as the chat
composer's "+" menu does (useSharePoint.ts, LB-478) — a developer direction from Sujal, 16 Nov,
that changes feat.repository-add.scope.connect's decided text ("one company connection; no person
connects a source in the app"); see the PR's "Book rows to carry in" for the question this leaves
open for the PM.

## 16 Nov: the row reads "SharePoint"

Under the Upload menu's "Add from" head, the SharePoint row reads just "SharePoint" both when it connects and when it opens the picker (Sujal, 16 Nov). A greyed row keeps the chat's words ("SharePoint isn't available") so the reason shows. The chat composer keeps its own "Add from SharePoint" and "Connect SharePoint".
