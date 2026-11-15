---
id: chg.2026-11-15.lb-864-legal-repository-document-share
kind: change
title: Share a Repository document, and Viewers read only (LB-864)
slice: slice.legal-repository-document-share
status: open
---

# Share a Repository document, and Viewers read only (LB-864)

## 1. Why
Atlas LB-864 asks for the UI half of chg.2026-11-15.repository-share, already in the book (Hitansh Chandra, PR #663). The backend is live on QA. This slice builds the row menu by access, a read-only details page for a Viewer, and the Share dialog copied from Playbook Share without Publish. app/src only; no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.share | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.04, t.11 |
| legal-repository-document.share.r.only-the-owner-and-legal-admin-share | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.01 |
| legal-repository-document.share.r.the-dialog-lists-who-has-access | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.04, t.05 |
| legal-repository-document.share.r.invite-adds-viewers | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.06 |
| legal-repository-document.share.r.remove-access-takes-a-viewer-off | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.07, t.10 |
| legal-repository-document.share.r.general-access | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.08 |
| legal-repository-document.share.r.copy-link | changed | part-6-vault/legal-repository-document/share.md | target text kept; the code must follow it; why: request, t.09 |
| legal-repository-document.r.viewer-and-editor | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: request, t.02, t.03 |
| legal-repository-document.c.may-use | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: request, t.02 |
| legal-repository-document.l.owner | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: request, t.05 |
| legal-repository-document.l.shared-with | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: request, t.05, t.07 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-864-legal-repository-document-share
why: LB-864 builds the UI of chg.2026-11-15.repository-share, already in the book
decisions: []
added: []
changed: [legal-repository-document.share, legal-repository-document.share.r.only-the-owner-and-legal-admin-share, legal-repository-document.share.r.the-dialog-lists-who-has-access, legal-repository-document.share.r.invite-adds-viewers, legal-repository-document.share.r.remove-access-takes-a-viewer-off, legal-repository-document.share.r.general-access, legal-repository-document.share.r.copy-link, legal-repository-document.r.viewer-and-editor, legal-repository-document.c.may-use, legal-repository-document.l.owner, legal-repository-document.l.shared-with]
removed: []
```

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.only-the-owner-and-legal-admin-share · Only the owner and Legal Admin see Share and change who has access
**Where** a person may see a document, **the system shall** offer Share in its row's ⋯ menu only to its owner and to Legal Admins, and refuse any change to its Viewers or General access from anyone else.

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.the-dialog-lists-who-has-access · The dialog lists the Owner, then each Viewer, as Playbook Share does
**When** the owner or a Legal Admin picks Share, **the system shall** open a dialog titled "Share “<document name>”", with Close, an Invite people box, "People with access (n)" listing the owner with the word Owner and then each Viewer with their name, email and a "Viewer" button, the General access choice, and Copy Link at its foot; it says "Loading…" until the read answers and "Couldn’t load who has access" if the read fails, as Playbook Share does.

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.invite-adds-viewers · Invite adds the picked Legal users as Viewers
**When** the owner or a Legal Admin picks one or more Legal users in Invite people and presses Invite, **the system shall** add each to the document's Viewers list, set General access to Restricted if it was Everyone, as Playbook Share's Invite does, and take the dialog back to People with access; the invite step shows the people picked, each with an ×, the level "Viewer" with no other choice, Back, Cancel and Invite, and a person who already has access is not offered.

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.remove-access-takes-a-viewer-off · Remove access takes one Viewer off
**When** the owner or a Legal Admin opens a Viewer's "Viewer" button and picks Remove access, **the system shall** take that person off the Viewers list at once, so they stop seeing the document unless General access is Everyone; the owner's row offers no Remove access.

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.general-access · General access is Restricted, or Everyone at the workspace
**When** the owner or a Legal Admin picks Restricted or Everyone at the workspace under General access, **the system shall** save it at once: Everyone lets every Legal user view the document as a Viewer, and Restricted keeps it to the owner, Legal Admins and the Viewers list, which Everyone leaves as it was.

### part-6-vault/legal-repository-document/share.md, 2. Rules

#### legal-repository-document.share.r.copy-link · Copy Link copies the document's own address
**When** the owner or a Legal Admin presses Copy Link, **the system shall** put the document's own address (legal-repository-document.r.a-document-has-its-own-address) on the clipboard, mark the button copied, and write nothing; the link opens the document only for people who may see it.

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.viewer-and-editor · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer
**Where** a person may see a document, **the system shall** treat its owner and every Legal Admin as Editors, who may edit its fields, delete it and use Share, and everyone else who sees it, through the Viewers list or General access, as a Viewer, who may open, read and download it and is not offered Share.

### part-6-vault/legal-repository-document/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| legal-repository-document.c.may-use | may use the Repository | the person holds a Legal role: Legal Admin, Legal Senior or Legal Junior. Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A Non-legal Admin, Senior or Junior never does, and does not see it at all | pm:request-2026-11-12-repository.md "Legal Admin, Legal Senior, Legal Junior" · pm:request-2026-11-12-repository.md "do not see the Repository at all." |

### part-6-vault/legal-repository-document/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-document.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `owner` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone sees nothing, since they cannot sign in | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only" |

### part-6-vault/legal-repository-document/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-document.l.shared-with | n/a: a platform user of the tenant, which is not a record of this app and has no page | `sharedWith` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone sees nothing, since they cannot sign in | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:request-2026-11-14-repository-hitansh-answers.md "the person who uploaded it, Legal Admin, and whoever they share it with." |

