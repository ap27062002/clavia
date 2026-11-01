---
id: dec.2026-11-01.outlook-connection-lives-in-settings
kind: decision
title: The Outlook OAuth connection record lives in Settings, not as a page of this book
status: agreed
---

# The Outlook OAuth connection record lives in Settings, not as a page of this book

## 1. Question
The dev guide's own connection object (`connectionId`, `provider`, `userId`, the refresh token, the
subscriptions) is a per-user Outlook OAuth record — the same shape of thing the SharePoint/Google
editor connection was for documents and templates, which [dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder](dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder.md)
kept out of this book and left to Settings' own connector infrastructure. Should the Outlook
connection be modelled here as its own thing, or left to Settings the same way?

## 2. Choice

```decision
id: dec.2026-11-01.outlook-connection-lives-in-settings
question: Where does the Outlook OAuth connection record live?
options: [leave it to Settings' own connector infrastructure, the same way the editor connection was (recommended); give it a page of its own in this part, since Email with Outlook is the first feature to need it; both: a thin reference field here, with the connection itself still owned by Settings]
chosen: leave it to Settings' own connector infrastructure, the same way the editor connection was
reason: pm:answers.md:153 "leave it to Settings' own connector infrastructure, the same way the editor connection was"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-email-connection-object-lives-where]
changes: [q.legal-email-connection-object-lives-where]
may_change_if: Settings' own connector infrastructure is written this run and needs this book to name a reference field it did not have a reason to name before
```

## 3. Why

**No change to this book.** Nothing here is modelled, exactly as nothing was modelled for the
SharePoint/Google editor connection. `legal-email.f.created-by` still only carries a platform user's
id and name; it carries no connection id, token or scope, because the connection record is not this
book's to hold. The standing authority for this kind of answer is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
