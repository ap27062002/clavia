---
id: hard-parts.slice.legal-document-latest-edits-show-on-their-own
kind: hard-parts
slice: slice.legal-document-latest-edits-show-on-their-own
change: chg.2026-11-14.latest-edits-show-on-their-own
status: done
---

# Hard parts: slice.legal-document-latest-edits-show-on-their-own

| id | hard part | becomes |
|---|---|---|
| hp.cost-of-polling | every open pane reads the revision on a timer; a full outline read carries the document's text | proof: the poll uses `?sinceRev=`, a few bytes when nothing moved, only while the tab is in view (versionDocx.test.ts) |
| hp.export-per-change | a make is an automation run; a burst of edits must not start one each | proof: one make after a 4 s settle, never two at once, one per person per revision (versionDocx.test.ts) |
| hp.blank-swap | swapping the file blanks the pane while the new one loads | proof: the file on show stays drawn until the next reports drawn (VersionDocxView slots) |
| hp.layout-loss | the made file is rebuilt from text and loses headers, footers and fonts | the upload stays while nothing moved; a seam (useWordCopySource) for the Word copy from SharePoint |
