---
slice: slice.legal-template-start-extracting
kind: decision-review
reviewer: slice-writer agent (Opus 5.5, templates-next-step)
status: done
---

# Decisions: slice.legal-template-start-extracting

Two-way-door choices the build made where the book is silent. No one-way door was decided here.

| choice | what the build does | why |
|---|---|---|
| which sources Add From lists | the Repository always, SharePoint when connected; OneDrive, Google Drive, iManage and DocuSign are not listed | the app knows only the SharePoint connection today; left as a PM note in FileDialog.tsx and in questions.md |
| the refusal words in an open dialog | "You do not have permission to do this." as a toast | the app's usual refusal words; the book names none for this case |
| no rename in the Extract dialog | the rename control shows only in Upload | Extract names templates from the contracts, so a rename could change nothing; the book implies a rename exists, so it is in questions.md |

Reviewed by slice-writer agent (Opus 5.5, templates-next-step): all three are two-way and reversible in the front end; the missing rename control is a book-vs-code difference to settle (questions.md), not a decision to keep quietly.
