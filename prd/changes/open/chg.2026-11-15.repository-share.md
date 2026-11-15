---
id: chg.2026-11-15.repository-share
kind: change
title: Repository Share copies Playbook Share; the owner and Legal Admin edit and share, everyone else views
status: draft
---

# Repository Share copies Playbook Share; the owner and Legal Admin edit and share, everyone else views

## 1. Why
Hitansh Chandra asked on 2026-11-15 to write Share into the book "as per the comment", his reply on
Atlas LB-789, then set who edits and who shares in a second message and asked that Share copy the
design and flow of Playbook Share (prd-work/pm/request-2026-11-15-repository-share.md, both
requests and thirteen cards). dec.2026-11-15.repository-share-works-like-playbook-share holds it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.f.owner | added | part-6-vault/legal-repository-document/00-about.md | the uploader, or a Clavia document's assignee at signing; fixed |
| legal-repository-document.l.owner | added | part-6-vault/legal-repository-document/00-about.md | the owner's user id |
| legal-repository-document.f.shared-with | added | part-6-vault/legal-repository-document/00-about.md | the Viewers list |
| legal-repository-document.l.shared-with | added | part-6-vault/legal-repository-document/00-about.md | the Viewers' user ids |
| legal-repository-document.f.general-access | added | part-6-vault/legal-repository-document/00-about.md | Restricted, or Everyone (every Legal user views) |
| legal-repository-document.r.viewer-and-editor | added | part-6-vault/legal-repository-document/00-about.md | owner and Legal Admin edit; everyone else views |
| legal-repository-document.r.a-clavia-documents-viewers-are-copied-once | added | part-6-vault/legal-repository-document/00-about.md | the request's deal team, owner and shares (Legal only) copied in as Viewers once |
| legal-repository-document.r.access-by-source-and-share | changed | part-6-vault/legal-repository-document/00-about.md | Legal Admin, owner, Viewers, and everyone on General access Everyone |
| legal-repository-document.r.every-call-is-checked-at-the-server | changed | part-6-vault/legal-repository-document/00-about.md | the server checks access and level too |
| legal-repository-document.r.a-document-has-its-own-address | changed | part-6-vault/legal-repository-document/00-about.md | the link opens only for people who may see the document |
| legal-repository-document.c.may-use | changed | part-6-vault/legal-repository-document/00-about.md | access and level decide what a Legal user may do |
| legal-repository-document.share | added | part-6-vault/legal-repository-document/share.md | the action, with six rules |
| feat.repository-list.scope.share | added | part-6-vault/feature-repository-list.md | the scope row Share lives under |
| feat.repository-list.step.share | added | part-6-vault/feature-repository-list.md | the step that adds a Viewer |
| screen.repository-share-dialog | added | screens/part-6-vault.md | the dialog and its 11 controls, each copying a Playbook Share control |
| screen.repository-list.row-share | changed | screens/part-6-vault.md | opens the Share dialog, for the owner and Legal Admins only |
| the who-may rows and "who sees it" cells of the edit and delete controls | changed | part-6-vault, screens/part-6-vault.md | Editors only |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-share
why: Hitansh Chandra asked to write Share as per his LB-789 comment, copying Playbook Share, with the owner and Legal Admin as the only Editors
decisions: [dec.2026-11-15.repository-share-works-like-playbook-share]
added: [legal-repository-document.f.owner, legal-repository-document.l.owner, legal-repository-document.f.shared-with, legal-repository-document.l.shared-with, legal-repository-document.f.general-access, legal-repository-document.r.viewer-and-editor, legal-repository-document.r.a-clavia-documents-viewers-are-copied-once, legal-repository-document.share, legal-repository-document.share.r.only-the-owner-and-legal-admin-share, legal-repository-document.share.r.the-dialog-lists-who-has-access, legal-repository-document.share.r.invite-adds-viewers, legal-repository-document.share.r.remove-access-takes-a-viewer-off, legal-repository-document.share.r.general-access, legal-repository-document.share.r.copy-link, feat.repository-list.scope.share, feat.repository-list.step.share, screen.repository-share-dialog]
changed: [legal-repository-document.r.access-by-source-and-share, legal-repository-document.c.may-use, screen.repository-list.row-share, legal-repository-document.r.every-call-is-checked-at-the-server, legal-repository-document.r.a-document-has-its-own-address]
removed: []
```

The rows are in full on their pages.
