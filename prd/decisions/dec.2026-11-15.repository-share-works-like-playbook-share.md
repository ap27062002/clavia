---
id: dec.2026-11-15.repository-share-works-like-playbook-share
kind: decision
title: Repository Share works like Playbook Share; the owner and Legal Admin edit and share, everyone else views
status: agreed
---

# Repository Share works like Playbook Share; the owner and Legal Admin edit and share, everyone else views

## 1. Question
Atlas LB-789 added Share to each row's ⋯ menu in the Repository list. Who may edit a document, who
may share it and take access back, what does Share look like, and who sees a document from Intake?

## 2. Choice

```decision
id: dec.2026-11-15.repository-share-works-like-playbook-share
question: Who may edit and share a Repository document, who views it, what does Share look like, and who sees a document from Intake?
options: [the owner and Legal Admin edit and share; everyone else views; the Intake request's people are copied in once as Viewers; the dialog copies Playbook Share with General access and Copy Link, without Publish | anyone with access shares, as Viewer or Editor | the Intake request's people follow the request as it changes | no General access and no Copy Link]
chosen: the owner and Legal Admin edit and share; everyone else views; the Intake request's people are copied in once as Viewers; the dialog copies Playbook Share with General access and Copy Link, without Publish
reason: Hitansh Chandra wrote it in chat on 2026-11-15, pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only" and pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook", and answered four cards after it. This replaces his earlier card answers of the same day on levels, inviting and removing.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-15
answers: [q.legal-repository-document-who-may-share, q.legal-repository-document-what-share-looks-like, q.legal-repository-document-share-and-a-changed-deal-team]
changes: [legal-repository-document.f.owner, legal-repository-document.l.owner, legal-repository-document.f.shared-with, legal-repository-document.l.shared-with, legal-repository-document.f.general-access, legal-repository-document.r.access-by-source-and-share, legal-repository-document.r.viewer-and-editor, legal-repository-document.r.a-clavia-documents-viewers-are-copied-once, legal-repository-document.c.may-use, legal-repository-document.r.every-call-is-checked-at-the-server, legal-repository-document.r.a-document-has-its-own-address, legal-repository-document.share.r.only-the-owner-and-legal-admin-share, legal-repository-document.share.r.the-dialog-lists-who-has-access, legal-repository-document.share.r.invite-adds-viewers, legal-repository-document.share.r.remove-access-takes-a-viewer-off, legal-repository-document.share.r.general-access, legal-repository-document.share.r.copy-link, legal-repository-document.share.t.title, legal-repository-document.share.t.invite, legal-repository-document.share.t.remove, legal-repository-document.share.t.copy-link, legal-repository-document.share~legal-repository-document.l.shared-with, legal-repository-document.add.r.sets-the-owner-and-who-may-see-it]
may_change_if: the PM team wants an Editor level for shared people, or the owner of a Clavia document to follow the request's assignee
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-15
(prd-work/pm/request-2026-11-15-repository-share.md, both requests and all thirteen cards). It is
one-way: it sets permissions and adds stored fields for the owner, the Viewers and General access.

In plain words:
- each document has one owner: whoever uploaded it, or for a Clavia document the request's assignee
  at signing, fixed for good;
- the owner and every Legal Admin are its Editors: they edit its fields, delete it and use Share;
- everyone else who sees it is a Viewer, who reads and downloads it and sees no Share;
- a Clavia document starts with the request's deal team members, owner and shared people (Legal
  roles only) as Viewers, copied once when it lands; the owner or a Legal Admin may remove any of
  them, and later changes on the request do not reach the list;
- Share copies Playbook Share: "Share “<name>”", Invite people, People with access (n) with the
  Owner and each Viewer, General access (Restricted, or Everyone at the workspace, which lets every
  Legal user view it) and Copy Link; there is no Publish.
