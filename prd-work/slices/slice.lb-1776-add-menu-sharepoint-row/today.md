---
slice: slice.lb-1776-add-menu-sharepoint-row
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1776
made_at: 2026-12-02T06:00:00Z
status: draft
slice_kind: bug
---

# Today: the three template Add menus draw no SharePoint row

The code was read on origin/main 95b6e3c6f, at the highest saved version of every file below.

## 1. The ask
> LB-1776: in the template flows' Add menus the sources should read From Computer, Repository and
> SharePoint — the Describe + menu, Upload's Add From and + Add, and Extract's Add From — where
> today SharePoint is missing from all three. Reported by Hitansh Chandra, 2 Dec (item T-22).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.create-template-page.source.lb-1776 | rule-differs | screen.create-template-page.source | the Create New Template page's + menu draws Upload files and the Repository only: no caller passes the SharePoint row, though the company's connection is there (Atlas LB-1776) |
| rule-differs:screen.upload-templates-dialog.add-from-item.lb-1776 | rule-differs | screen.upload-templates-dialog.add-from-item | the Upload Templates dialog's Add From and + Add draw the upload row and the Repository only: no SharePoint row (Atlas LB-1776) |
| rule-differs:screen.extract-contracts-dialog.add-from-item.lb-1776 | rule-differs | screen.extract-contracts-dialog.add-from-item | the Extract from Signed Contracts dialog's Add From draws the Repository only: no SharePoint row (Atlas LB-1776) |

Seeds given to find_touched.py: screen.create-template-page.source, screen.upload-templates-dialog.add-from-item, screen.extract-contracts-dialog.add-from-item.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.create-template-page.source | screens/part-3-templates.md | changes | seed: the row already reads Repository, SharePoint, OneDrive …; the code must draw the SharePoint row | t.01, t.03 |
| screen.upload-templates-dialog.add-from-item | screens/part-3-templates.md | changes | seed: the row already reads Repository, SharePoint, OneDrive, Google Drive or iManage; the code must draw it in both of this dialog's menus | t.02, t.03 |
| screen.extract-contracts-dialog.add-from-item | screens/part-3-templates.md | changes | seed: the row already reads Repository, DocuSign, SharePoint …; the code must draw it in Add From | t.02, t.03 |
| legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | part-3-templates/legal-template/describe-name-and-use-files.md | reads | added by reader: the decided rule that says each source is the company's one connection and only a connected one is offered; the code must follow it | t.03, t.04 |
| screen.create-template-page.plus-menu | screens/part-3-templates.md | reads | added by reader: the + menu whose rows are drawn | t.01 |
| screen.upload-templates-dialog.add-more | screens/part-3-templates.md | reads | added by reader: the + Add menu, the dialog's second Add menu | t.02 |
| screen.upload-templates-dialog.add-from | screens/part-3-templates.md | reads | added by reader: the Add From button that opens the menu | t.02 |
| screen.extract-contracts-dialog.add-from | screens/part-3-templates.md | reads | added by reader: the Add From button that opens the menu | t.02 |
| feat.template-describe.scope.entry | part-3-templates/feature-template-describe.md | reads | added by reader: the feature row that names the + menu's providers | t.01 |
| feat.template-upload.scope.dialog | part-3-templates/feature-template-upload.md | reads | added by reader: the feature row that names the Add From menu's providers | t.02 |
| feat.template-extract.scope.dialog | part-3-templates/feature-template-extract.md | reads | added by reader: the feature row that names the Add From menu's providers | t.02 |
| dec.2026-11-27.each-file-source-is-one-company-connection | decisions/dec.2026-11-27.each-file-source-is-one-company-connection.md | reads | added by reader: the decision that chose one company connection per source, only connected sources offered | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/CreateNewTemplatePage.tsx | n/a | n/a | yes | the Create New Template page; its + menu calls sourceMenu with no sharePoint |
| fe:clavia/templates/chat/FileDialog.tsx | n/a | n/a | yes | the shared Upload/Extract dialog; both its Add menus call sourceMenu with no sharePoint |
| fe:clavia/templates/chat/marks.tsx | n/a | n/a | yes | sourceMenu draws a SharePoint row only when its caller passes sharePoint; the row carries the SharePoint logo |
| fe:clavia/templates/chat/repositoryFiles.ts | n/a | n/a | yes | the PickedFile shape and the Repository picker the new row sits beside |
| fe:clavia/chat/useSharePoint.ts | n/a | n/a | yes | reads the company's SharePoint connection; row is 'add' only while it is connected |
| fe:clavia/chat/SharePointPicker.tsx | n/a | n/a | yes | Microsoft's picker on that connection; hands back the picked files, no sign-in step |
| fe:clavia/repository/RepositorySharePointPicker.tsx | n/a | n/a | yes | the Repository's own use of the same picker: the pattern this change follows |
| fe:data/sharePoint.ts | n/a | n/a | yes | the row's states and words; 'add' means connected |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | checkChatFiles holds the PDF/DOC/DOCX rule the picked files go through |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Create New Template page's + menu is drawn with the upload row and the Repository only: no SharePoint row. | screen.create-template-page.source | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "sourceMenu({ upload: { label: 'Upload files'" | no |
| t.02 | Both of the shared dialog's Add menus are drawn with the upload row and the Repository only: no SharePoint row, in Upload or in Extract. | screen.upload-templates-dialog.add-from-item | fe:clavia/templates/chat/FileDialog.tsx "sourceMenu({ upload: { label: 'From Computer'" | no |
| t.03 | sourceMenu has drawn the SharePoint row itself all along: it appears after the Repository (or after the upload row), with the SharePoint logo, as soon as a caller passes sharePoint. | screen.create-template-page.source | fe:clavia/templates/chat/marks.tsx "sharePoint ? [{ label: 'SharePoint', img: sharepointLogo" | yes |
| t.04 | The company's one SharePoint connection and its picker are already in the app: the row is 'add' only while the connection is there, and the picker opens on it with no connect step. | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | fe:clavia/chat/useSharePoint.ts "export function useSharePoint(enabled: boolean)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src for sourceMenu and for a stored file source list: the sources are drawn in code, no JSON holds them | 0 |
| used-by | grep -rn "sourceMenu" app/src: marks.tsx, CreateNewTemplatePage.tsx, FileDialog.tsx only | 0 |
| history | no history row records a file's source | 0 |
| timer | nothing here is timed | 0 |
| shared-code | sourceMenu is shared by the three template menus; useSharePoint is shared with the chat composer and the Repository, whose own rows must not change | 0 |
| copy | no second copy of the source menu in app/src | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.create-template-page.source | the + menu offers Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox or Box, each only while the company has it | draws the upload row and the Repository only: the SharePoint row is never passed | wrong-fact |
| d.02 | t.02 | screen.upload-templates-dialog.add-from-item | Add From offers Repository, SharePoint, OneDrive, Google Drive or iManage (Extract: and DocuSign) | draws the upload row and the Repository only | wrong-fact |

The book is right and the code is wrong: no book row changes here. Marking these rows `changed` in `chg.md` keeps their text and records that the code must follow it.

## 7. Already true?
Answer: no
- t.03 and t.04 are already built (the SharePoint row and the company's picker exist); t.01 and t.02 are not: no caller passes the row, so it is drawn nowhere.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The row is offered only while the company's connection is there; whether the QA tenant has an active SharePoint connection (so the picker can be seen opening) is read in verify, not here. | no | t.04 |
