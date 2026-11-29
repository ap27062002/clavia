---
id: chg.2026-11-30.legal-template-share
kind: change
title: A template is shared with anyone in the company to edit or comment
slice: slice.legal-template-share
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# A template is shared with anyone in the company to edit or comment

## 1. Why
The Template review feature (feat.template-review) asks that a template is shared with anyone in the company to edit or comment. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template.share · legal-template.share
- legal-template.share.r.who-may · The owner, a Legal Admin or an Editor shares from the list or the page
- legal-template.share.r.anyone-in-the-company-with-a-role · Anyone in the company is added, as Editor or Commenter
- legal-template.share.r.the-owner-is-first-and-stays · The owner is listed first and cannot be removed
- legal-template.share.r.a-removal-takes-access-at-once · Removing someone takes their access away at once
- legal-template.share.r.a-share-changes-only-the-list · A share changes only the list, kept on the template's conversation
- legal-template.share.r.the-shared-chat-warning · Sharing one template of a shared chat warns first, with Share and Cancel
- legal-template.share.r.a-chat-admin-shares-the-templates-chat · The owner, a chat Admin or a Legal Admin shares the template's chat
- legal-template.share.r.a-chat-contributor-shares-from-the-chat · A Contributor on the template's chat shares only from list Share

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-share
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```
