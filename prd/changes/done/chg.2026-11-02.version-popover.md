---
id: chg.2026-11-02.version-popover
kind: change
title: The version list ends with Upload a New Version, as the prototype's does
status: done
---

# The version list ends with Upload a New Version, as the prototype's does

## 1. Why
Harshal Kotti asked on 2026-11-02 for the version popover to match the prototype's (`prd-work/pm/request-2026-11-02-version-popover.md`). Ours listed the versions and stopped. The prototype's adds a rule, then Upload a New Version and Compare. Asked how Upload should work, the answer was "same as vercel artifact": a file chooser, then a dialog that names the version, guessing whose it is from the file name, with an optional comment. Asked about Compare, the answer was to add it but keep it hidden: the book has Compare out and its automation has no binding. The book had **missed** this: the version list's rows named only the versions.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.version-upload-new | added | screens/part-4-requests.md | Upload a New Version in the version list |
| screen.request-page.version-upload-dialog | added | screens/part-4-requests.md | the Upload v<n> dialog; starts legal-document.add, and Add Note for a comment |
| screen.request-page.version-compare | added | screens/part-4-requests.md | Compare, in the code and hidden |
| legal-document.add | changed | part-4-requests/legal-document/add.md | started from the dialog too |
| legal-activity.legal-intake-add-note | changed | part-4-requests/legal-activity/legal-intake-add-note.md | started from the dialog too, for its comment |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.version-popover
why: the PM asked for the version popover to match the prototype's; Upload as the prototype does it, Compare added and hidden
decisions: []
added: [screen.request-page.version-upload-new, screen.request-page.version-upload-dialog, screen.request-page.version-compare]
changed: [legal-document.add, legal-activity.legal-intake-add-note]
removed: []
```

The rows are on their pages.
