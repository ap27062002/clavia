---
id: chg.2026-11-15.repository-look-matches-prototype
kind: change
title: The Repository's Upload menu names its drives under Add from
slice: slice.repository-look-matches-prototype
status: open
---

# The Repository's Upload menu names its drives under Add from

## 1. Why
The Upload menu's screen text and the screens inventory already say a connected drive sits "under
the label Add from" (legal-repository-import.add-from-connection.t.sharepoint,
legal-repository-import.add-from-connection.t.google-drive; screen.repository-upload-menu.sharepoint,
screen.repository-upload-menu.google-drive in prd/screens/part-6-vault.md). The code showed the
drive under a plain rule line with no heading and no brand picture. This PR adds the heading and
the picture, in the menu only; the drive item stays disabled (legal-repository-import.add-from-connection
is still ours: no-code-yet) and nothing it starts, writes or shows elsewhere changes. The rest of
this PR's work — the Upload button's own glyph, the Group menu's side, the counterparty building
drawing, the switcher's row order and the pane divider's line — are screen looks the book names no
exact shape for; they follow the prototype (proto:src/repository.js) as a screens source and touch
no rule, so they add no row here.

## 2. Rows
No book row is added, changed or removed. The screen text rows
(legal-repository-import.add-from-connection.t.sharepoint,
legal-repository-import.add-from-connection.t.google-drive) already say "under Add from"; this PR
only brings the code up to what they already say, so the book's words do not change
(rule-differs:legal-repository-import.add-from-connection.t.sharepoint.add-from-head).

## 3. New and changed rows in full

None. This change closes a gap between the code and words the book already carries; it adds no
rule, example, question or decision.
