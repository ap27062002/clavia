---
id: dec.2026-11-27.each-file-source-is-one-company-connection
kind: decision
title: Each file source of the template flows is the company's one connection; a source not connected is not offered
status: agreed
---

# Each file source of the template flows is the company's one connection; a source not connected is not offered

## 1. Question
Which connection does each file source of the template flows use, which sources are offered, and who may pick from the Repository?

## 2. Choice

```decision
id: dec.2026-11-27.each-file-source-is-one-company-connection
question: The + menu of the Create New Template page lists Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox and Box, and Extract's Add From adds DocuSign. Whose connection does each picker use, which of them exist, and who may pick from the Repository?
options: [one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles | each person's own connection, with a connect dialog the first time | only the Repository, SharePoint and Google Drive for now; the rest later]
chosen: one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles
reason: Hitansh Chandra on a card, 2026-11-27, pm:answers.md "one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-which-file-sources-are-connected]
changes: [legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection]
may_change_if: a person needs their own connection to a source
```

## 3. Why
Hitansh Chandra answered q.legal-template-which-file-sources-are-connected on a card on 2026-11-27, for the PM team. It follows dec.2026-11-12.one-company-connection. Only Legal roles reach Describe, Upload and Extract, so no one else is ever offered the Repository there. It is one-way: whose access reads the company's files.
