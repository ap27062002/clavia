---
id: dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named
kind: decision
title: Start in chat searches the Repository, and an outside folder only when the question names it
status: agreed
---

# Start in chat searches the Repository, and an outside folder only when the question names it

## 1. Question
Start in chat's scope reads All sources. Which sources does Clavia search for a question, and can the scope be narrowed?

## 2. Choice

```decision
id: dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named
question: Start in chat's scope reads All sources. Which sources does Clavia search for a question, and can the scope be narrowed?
options: [the Repository (the Vault once it exists), and a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it | the Repository and every connected outside source the person may read | the Repository only, never an outside source]
chosen: the Repository (the Vault once it exists), and a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it
reason: Hitansh Chandra, for the PM team, on a question card, 2026-12-02 (round 2 of the request): pm:request-2026-12-02-review-tables-new-design.md "Unless and until specifically mentioned for folders of external sources till then only search our vault / repository" and pm:request-2026-12-02-review-tables-new-design.md "So Start in chat searches the Repository (the Vault once it exists), and searches a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-review-table-question-all-sources]
changes: [legal-review-table.start-from-a-question.r.all-sources-is-searched, legal-review-chat.send-from-the-question-page.t.all-sources, legal-review-table.start-from-a-question.t.found-n-documents]
may_change_if: people expect their drives searched without naming them
```

## 3. Why
Searching people's outside drives is a privacy door, decided by the PM on a question card (round 2 of the 2 Dec request). Only a folder the question names is read, never every drive the person can open. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
