---
id: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read
kind: decision
title: The three template Add menus draw the SharePoint row greyed, reading "SharePoint isn't available", while its connection is being read or its state could not be read
status: agreed
---

# The three template Add menus draw the SharePoint row greyed, reading "SharePoint isn't available", while its connection is being read or its state could not be read

## 1. Question
A source the company has not connected is not offered, and nothing said what a menu shows while a
connection is still being read, or when its state could not be read. The three template Add menus drew no
SharePoint row at all in those states, where the two sibling menus already grey theirs.

## 2. Choice

```decision
id: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read
question: What do the three template Add menus show while the company's SharePoint connection is being read, or when its state could not be read?
options: [No row at all, and the row appears only once the connection is known to be there | A greyed SharePoint row reading "SharePoint isn't available", as the Repository's Upload › Add from does, and the chat's row does while the connection is read]
chosen: A greyed SharePoint row reading "SharePoint isn't available", as the Repository's Upload › Add from does, and the chat's row does while the connection is read
reason: Vinay Khatri answered the card on Atlas LB-1776 on 2026-12-02, taking its recommended option: pm:request-2026-12-02-lb-1776-sharepoint-row.md "2"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed, legal-template.describe-name-and-use-files.x.sharepoint-still-being-read, screen.create-template-page.source, screen.upload-templates-dialog.add-from-item, screen.upload-templates-dialog.add-more, screen.extract-contracts-dialog.add-from-item]
may_change_if: the PM wants the three menus to agree with a source whose read is slow in another way
```

## 3. Why
Two-way: it is what a menu row reads while a read is in flight, and nothing stored changes. The two sibling
menus already do it, so the words are SHAREPOINT_ROW_TEXT's and no second copy is made. A connection the
company does not have still draws no row, as
legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection and
dec.2026-11-27.each-file-source-is-one-company-connection say, and the ticket for the code is Atlas LB-1776.
