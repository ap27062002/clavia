---
id: chg.2026-12-02.lb-1776-add-menu-sharepoint-row
kind: change
title: The three template Add menus draw the SharePoint row after the Repository
slice: slice.lb-1776-add-menu-sharepoint-row
status: open
---

# The three template Add menus draw the SharePoint row after the Repository

## 1. Why
Atlas LB-1776 (reported by Hitansh Chandra, 2 Dec, item T-22): in the template flows' Add menus the
sources should read From Computer, Repository and SharePoint, and SharePoint is missing from all
three. The book rows already read Repository, SharePoint, OneDrive … and the decided rule
legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection already
says each source flows through the company's one connection to it and a source not connected is not
offered. The book is right and the code is wrong: `sourceMenu` has been able to draw the SharePoint
row all along, and no caller passed it. The rows below keep their text; the code follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed | added | part-3-templates/legal-template/describe-name-and-use-files.md | while a source's connection is read, or its state could not be read, its row is greyed "SharePoint isn’t available"; why: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |
| legal-template.describe-name-and-use-files.x.sharepoint-still-being-read | added | part-3-templates/legal-template/describe-name-and-use-files.md | the example of that state; why: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |
| dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read | added | decisions/dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read.md | new, decided_by Vinay Khatri 2026-12-02; why: Atlas LB-1776's PM answer |
| screen.create-template-page.source | changed | screens/part-3-templates.md | target text kept; the code must follow it; and the greyed row while the read runs or failed; why: rule-differs:screen.create-template-page.source.lb-1776, t.01, t.03, d.01, dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |
| screen.upload-templates-dialog.add-from-item | changed | screens/part-3-templates.md | target text kept; the code must follow it; and the greyed row while the read runs or failed; why: rule-differs:screen.upload-templates-dialog.add-from-item.lb-1776, t.02, d.02, dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |
| screen.upload-templates-dialog.add-more | changed | screens/part-3-templates.md | the + Add menu's rows carry the same greyed row; why: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |
| screen.extract-contracts-dialog.add-from-item | changed | screens/part-3-templates.md | target text kept; the code must follow it; and the greyed row while the read runs or failed; why: rule-differs:screen.extract-contracts-dialog.add-from-item.lb-1776, t.02, d.02, dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1776-add-menu-sharepoint-row
why: the three template Add menus drew the upload row and the Repository only; the book already names SharePoint in each and only a connected source is offered, and Vinay Khatri decided on 2 Dec that a source being read, or unreadable, keeps its row greyed
decisions: [dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read]
added: [legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed, legal-template.describe-name-and-use-files.x.sharepoint-still-being-read, dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read]
changed: [screen.create-template-page.source, screen.upload-templates-dialog.add-from-item, screen.upload-templates-dialog.add-more, screen.extract-contracts-dialog.add-from-item]
removed: []
```

### part-3-templates/legal-template/describe-name-and-use-files.md, Rules

#### legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed · While a source's connection is read, or its state could not be read, its row is greyed and says so
**While** the company's connection to a file source of the three template Add menus is being read, or its state could not be read, **the system shall** draw that source's row greyed, reading "SharePoint isn’t available", with the same words as its tooltip, in the same place the connected row would take, as the Repository's Upload › Add from and the playbook Build with AI + menu already draw it; it is not pickable, and no connect or sign-in step is offered.

```rule
id: legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed
ears: state
uses: [legal-template.c.may-create]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read
questions: []
examples: [legal-template.describe-name-and-use-files.x.sharepoint-still-being-read]
sources:
  - pm:request-2026-12-02-lb-1776-sharepoint-row.md "2"
  - fe:clavia/repository/RepositoryListScreen.tsx "label: sp.row === 'add' || sp.row === 'connect' || sp.row === 'loading' ? 'SharePoint' : SHAREPOINT_ROW_TEXT[sp.row]"
```

```example
id: legal-template.describe-name-and-use-files.x.sharepoint-still-being-read
rules: [legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed]
case: empty-input
states: []
given:
  - Grace is a Legal Senior; the company's SharePoint connection status is still being read when she opens the menu
when: Grace opens the + menu of Create New Template
then:
  - it lists Upload files, Repository and a greyed SharePoint row, which is not pickable and whose tooltip reads the same words
  - once the read answers that the connection is there, the row is the pickable SharePoint row
  - had the read failed, the row would stay greyed, reading "SharePoint isn’t available"; with the company answering that it has no SharePoint connection, no row is drawn at all
  - read back: reopening the menu shows the row the connection's state calls for
proof: none
```

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.create-template-page.source | Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox or Box | ours: the + menu, after Upload files; only the sources the company has connected are offered, the Repository to Legal roles only (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection) | no action: opens that source's own picker | actor.lawyer, actor.legal-admin: Legal roles only (legal-template.start-describing.r.who-may) | pm:request-2026-11-26-templates.md "The box's **+** menu: **Upload files** (PDF, DOC, DOCX), then **Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box** (each opens its own picker), as in the design." |
| screen.upload-templates-dialog.add-from-item | Repository, SharePoint, OneDrive, Google Drive or iManage | ours: the Add From menu, one row each; only the sources the company has connected are offered, the Repository to Legal roles only (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection) | no action: opens that source's own picker | actor.lawyer, actor.legal-admin: Legal roles only (legal-template.start-uploading.r.who-may) | pm:request-2026-11-26-templates.md "with **Choose Files** and **Add From ▾** (Repository, SharePoint, OneDrive, Google Drive, iManage). One file or many." |
| screen.extract-contracts-dialog.add-from-item | Repository, DocuSign, SharePoint, OneDrive, Google Drive or iManage | ours: the Add From menu, one row each; only the sources the company has connected are offered, the Repository to Legal roles only (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection) | no action: opens that source's own picker | actor.lawyer, actor.legal-admin: Legal roles only (legal-template.start-extracting.r.who-may) | pm:request-2026-11-26-templates.md "**Choose Files** / **Add From ▾** (Repository, DocuSign, SharePoint, OneDrive, Google Drive, iManage)." |
