---
id: dec.2026-12-03.the-create-pages-plus-menu-has-two-items
kind: decision
title: The Create page's + menu holds the prototype's two items, Upload files and Add from Repository
status: agreed
---

# The Create page's + menu holds the prototype's two items, Upload files and Add from Repository

## 1. Question
The book gave the Create page's + menu four items (Upload files, Repository, SharePoint, Google Drive); the
prototype draws two (Upload files, Add from Vault, which the book reads as Add from Repository,
dec.2026-11-30.vault-reads-as-the-repository). Which wins?

## 2. Choice

```decision
id: dec.2026-12-03.the-create-pages-plus-menu-has-two-items
question: The book gave the Create page's + menu four items; the prototype draws two. Which wins?
options: [the prototype's two items, Upload files and Add from Repository, with the book changed to fit | keep the book's four items]
chosen: the prototype's two items, Upload files and Add from Repository, with the book changed to fit
reason: Harshal Kotti, 2026-12-03, on Atlas LB-1987 (parent LB-1985): the Review Tables screens match the prototype completely, every control, state and its words, and the design's + menu has 2 items, not 4 (prd-work/pm/engineering-2026-12-03-lb-1987.md "The design's + menu has 2 items, not 4.").
door: two-way
decided_by: Harshal Kotti
date: 2026-12-03
answers: []
changes: [screen.review-create-page.plus-menu, screen.review-create-page.repository, screen.review-create-page.sharepoint, screen.review-create-page.google-drive, screen.review-add-files-menu, feat.review-table-start.scope.create-page, legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off, legal-review-row.add-from-a-folder-service.t.connect-in-settings, legal-review-row.add-from-a-folder-service.t.the-platform-team-connects-it, legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types]
may_change_if: the design puts the folder sources back into the Create page's + menu
```

## 3. Why
The prototype's own menu draws one control for files and one for the place the documents come from
(`proto:review-tables/review-tables.html "Add from Vault"`), and the two folder sources are not in it. The
Review Tables backend stays hard coded in the app (the ticket's decision), so no stored field, automation or
object changes. SharePoint and Google Drive keep their items on the table's Add files menu, where the design's
seven ways are (dec.2026-12-02.add-files-has-seven-ways), and their off-showing behaviour with no company
connection is unchanged (dec.2026-11-30.an-unconnected-folder-source-shows-off) — they are simply no longer on
this page's menu. Removing two items from one look-only control takes nothing away from anyone: no permission,
no stored shape, no message and no delete is touched. The refusal's own choice (PDF, DOC and DOCX only) is
unchanged (dec.2026-11-30.only-pdf-doc-and-docx-become-rows); only the places it names in the sentence follow
the smaller menu.
