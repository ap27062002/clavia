---
id: cases.lb-1776-add-menu-sharepoint-row
kind: cases
slice: slice.lb-1776-add-menu-sharepoint-row
change: chg.2026-12-02.lb-1776-add-menu-sharepoint-row
status: done
---

# Cases: slice.lb-1776-add-menu-sharepoint-row

## 1. What changes
The three template Add menus pass a SharePoint row into the source menu they already draw, so each reads
Upload files (or From Computer), then Repository, then SharePoint, as the book's rows and the prototype give it. It
stores nothing, sends nothing new to the backend, and changes who may see nothing: size_slice.py said full only
because the copied book rows name "Legal roles only" (their who-sees-it cell); that cell is not changed.

The cases are the rows of section 7: c.menus (each of the three Add menus lists the SharePoint row after the
Repository, with its mark), c.picker (the row opens the company's own picker, with no connect or sign-in step for the
person), c.not-connected (no SharePoint row while the company has no connection) and c.empty (nothing is read while no
Add menu is open). Out of this slice, as the ask says: OneDrive, Google Drive and iManage (Dropbox and Box in Describe,
DocuSign in Extract) follow once each connector exists.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: the three menus draw files, and no link of a touched thing is answered here.

## 4. Part-way rows
None: a menu row holds nobody part way through.

## 5. Step kind rows
None: no touched thing has step kinds.

## 6. History rows
None: a pick writes no history row.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| c.menus | other | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | offer each file source through the company's one connection to it | keep | each of the three Add menus draws the SharePoint row after the Repository, with the SharePoint mark | none | two-way | see legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| c.picker | other | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | offer each file source through the company's one connection to it | keep | the row opens Microsoft's picker on the company's one connection, with no connect or sign-in step for the person | none | two-way | see legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| c.not-connected | other | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | leave out a source that is not connected | keep | a company with no SharePoint connection is offered no SharePoint row in any of the three menus | none | two-way | see legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| c.empty | other | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | the sources are offered in the Add menus | keep | the connection is read only while an Add menu is open, so a closed menu reads nothing | none | two-way | see legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |

## 8. Questions
None: no one-way door of this change; the book rows and the decision settle every case it touches.
