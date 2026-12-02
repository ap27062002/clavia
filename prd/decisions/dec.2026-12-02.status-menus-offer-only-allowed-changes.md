---
id: dec.2026-12-02.status-menus-offer-only-allowed-changes
kind: decision
title: The Status cell and the Status row in Details offer only the allowed changes; Published is never offered on a draft
status: agreed
---

# The Status cell and the Status row in Details offer only the allowed changes; Published is never offered on a draft

## 1. Question
legal-template.r.only-the-allowed-status-changes-are-offered said the menus offer only the allowed changes and
also that picking Published on a draft is refused with "Use Publish to publish this template.", which reads as
if Published were offered and then refused; the app does that. Is a change that is not allowed offered at all?

## 2. Choice

```decision
id: dec.2026-12-02.status-menus-offer-only-allowed-changes
question: Do the Status cell and the Status row in Details offer a status change that is not allowed, such as Published on a draft, and then refuse it?
options: [Offer only the allowed changes: Published is not offered on a draft, nor Draft on a published template, nor Published on an archived one; the refusal messages stay as the server's answer when such a change is sent anyway | Offer every status and refuse the ones not allowed with their message]
chosen: Offer only the allowed changes: Published is not offered on a draft, nor Draft on a published template, nor Published on an archived one; the refusal messages stay as the server's answer when such a change is sent anyway
reason: Hitansh Chandra in chat on 2026-12-02, to "I'd hide Published on a draft.", pm:request-2026-12-02-templates-status-menus.md "yes raise"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [legal-template.r.only-the-allowed-status-changes-are-offered, legal-template.x.draft-to-published-is-refused, legal-template-version.publish.t.use-publish, legal-template.archive.t.archive-then-restore, legal-template.restore.t.restore-to-a-draft-first, screen.templates-list.status-cell-option, screen.template-page.detail-status-option]
may_change_if: people need to see why a status cannot be picked, in the menu itself
```

## 3. Why
Two-way: it is what a menu offers, and nothing stored changes. The server still refuses a change that is not
allowed (legal-template.r.the-server-checks-every-action), so a page left open from before, or a direct call,
gets the same three messages as before. Publish stays on the template page (legal-template-version.publish),
and Restore in the row menu and Name ▾ (legal-template.restore). The ticket he asked for is raised outside the book.
