---
id: cases.legal-document-latest-edits-show-on-their-own
kind: cases
slice: slice.legal-document-latest-edits-show-on-their-own
change: chg.2026-11-14.latest-edits-show-on-their-own
status: draft
---

# Cases: slice.legal-document-latest-edits-show-on-their-own

## 1. What changes
The view-only document pane (request page and the panel beside a chat) makes and shows the Word file
with the latest words on its own once the live doc moves past the file on show (LB-506).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.download | legal-document | read | the made file is the one Download gives (Word Comments op write) | yes |
| legal-document.edit-in-place | legal-document | read | the view of the version on show follows its live doc | yes |

## 3. Ripple rows
None: nothing is stored, changed or deleted; the made file is kept in the tab only.

## 4. Part-way rows
| case | answer |
|---|---|
| a person has the pane open when the change ships | their next poll (12 s) reads the revision; the file is made if the live doc moved |
| a make is running when the live doc moves again | the running make finishes; the newer revision is made after the settle, once |
| the person switches version or document during a make | the follower of the old version stops; its answer is dropped |

## 5. Cases
| case | rule | answer |
|---|---|---|
| happy path | legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | made 4 s after the last move, swapped in once drawn |
| nothing moved | same | the stored upload, with its own headers, footers and fonts |
| the make fails | same | the file on show stays; "The latest edits couldn’t be shown: <reason>" with Try again; not retried on its own for that revision |
| the revision cannot be read | same | no make on its own; the old line and its button stay |
| the tab is hidden | same | no reads; one read at once when it is shown or focused again |
| two panes on one document | same | one make per person per revision, shared |
| the made file cannot be drawn | LB-580 | the viewer says why and the version's words show under it |
