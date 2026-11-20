---
id: book.answer-legal-repository-document-share
kind: generated
title: What happens when someone does this: Share a document: add or remove Viewers, set General access, copy its link
status: generated
---

# What happens when: Share a document: add or remove Viewers, set General access, copy its link

Action `legal-repository-document.share`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/share.md](../part-6-vault/legal-repository-document/share.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Restricted, or Everyone at <workspace>" on Share dialog (ours: General access, under People with access, as screen.share-playbook-dialog.general-access); "Invite" on Share dialog (ours: the invite step's foot, at its right, after Cancel, as screen.share-playbook-dialog.invite; beside the chips the level reads Viewer, with no choice); "Remove access, under a person's Viewer" on Share dialog (ours: the Viewer menu, as screen.share-playbook-dialog.remove-access).
- **Where the code starts it:** `screen.repository-share-dialog.invite`, `screen.repository-share-dialog.remove-access`, `screen.repository-share-dialog.general-access`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-document.l.shared-with → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Share is in a row's ⋯ menu on the Repository list, for the document's owner and for Legal Admins
only. It opens a dialog that copies Playbook Share (screen.share-playbook-dialog) in design and
flow, without its Publish band: "Share “<name>”", an Invite people box, People with access (n)
with the Owner and each Viewer, General access, and Copy Link. Inviting adds Legal users as
Viewers; Remove access, under a Viewer's level, takes them off. General access is Restricted, or
Everyone at the workspace, which lets every Legal user view the document. Nothing of this is built
yet (`ours: no-code-yet`).

Who sees a document and who may edit it are the thing's own rules
(legal-repository-document.r.access-by-source-and-share, legal-repository-document.r.viewer-and-editor,
legal-repository-document.r.a-clavia-documents-viewers-are-copied-once), under
dec.2026-11-15.repository-share-works-like-playbook-share. A change from an out-of-date dialog is
refused (legal-repository-document.r.two-people-change-one-document). Sharing writes no history row
(legal-repository-document.history.none), sends no message to anyone, and does not move Last
updated, which counts changes to the document itself.

(from [part-6-vault/legal-repository-document/share.md](../part-6-vault/legal-repository-document/share.md))

## 2. Rules it follows

#### legal-repository-document.share.r.only-the-owner-and-legal-admin-share · Only the owner and Legal Admin see Share and change who has access
**Where** a person may see a document, **the system shall** offer Share in its row's ⋯ menu only to its owner and to Legal Admins, and refuse any change to its Viewers or General access from anyone else.
- Status: decided.
- Example legal-repository-document.share.x.a-viewer-sees-no-share: Given Meera is a Viewer of "Birch Labs NDA"; Sujal is a Legal Admin. When Meera opens its row menu, then Sujal does. Then Meera's menu offers View details and Download, with no Share and no Delete; Sujal's menu offers Share and Delete; read back: the server refuses an invite sent as Meera.

#### legal-repository-document.share.r.the-dialog-lists-who-has-access · The dialog lists the Owner, then each Viewer, as Playbook Share does
**When** the owner or a Legal Admin picks Share, **the system shall** open a dialog titled "Share “<document name>”", with Close, an Invite people box, "People with access (n)" listing the owner with the word Owner and then each Viewer with their name, email and a "Viewer" button, the General access choice, and Copy Link at its foot; it says "Loading…" until the read answers and "Couldn’t load who has access" if the read fails, as Playbook Share does.
- Status: decided.
- Example legal-repository-document.share.x.ana-invites-meera: Given Ana uploaded "Birch Labs NDA"; it has no Viewers and is Restricted. When Ana picks Share in its row menu, picks Meera Shah in Invite people, presses Invite, then presses Copy Link. Then the dialog is titled "Share “Birch Labs NDA”" and reads "People with access (1)", Ana Silva, you, Owner; the invite step shows Meera Shah with an × and "Viewer"; after Invite it reads "People with access (2)" with Meera Shah, Viewer; the document's address is on the clipboard; read back: Meera opens the copied link and sees "Birch Labs NDA", with no Share and no Delete in its row menu.

#### legal-repository-document.share.r.invite-adds-viewers · Invite adds the picked Legal users as Viewers
**When** the owner or a Legal Admin picks one or more Legal users in Invite people and presses Invite, **the system shall** add each to the document's Viewers list, set General access to Restricted if it was Everyone, as Playbook Share's Invite does, and take the dialog back to People with access; the invite step shows the people picked, each with an ×, the level "Viewer" with no other choice, Back, Cancel and Invite, and a person who already has access is not offered.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-repository-document.share.x.ana-invites-meera: Given Ana uploaded "Birch Labs NDA"; it has no Viewers and is Restricted. When Ana picks Share in its row menu, picks Meera Shah in Invite people, presses Invite, then presses Copy Link. Then the dialog is titled "Share “Birch Labs NDA”" and reads "People with access (1)", Ana Silva, you, Owner; the invite step shows Meera Shah with an × and "Viewer"; after Invite it reads "People with access (2)" with Meera Shah, Viewer; the document's address is on the clipboard; read back: Meera opens the copied link and sees "Birch Labs NDA", with no Share and no Delete in its row menu.

#### legal-repository-document.share.r.remove-access-takes-a-viewer-off · Remove access takes one Viewer off
**When** the owner or a Legal Admin opens a Viewer's "Viewer" button and picks Remove access, **the system shall** take that person off the Viewers list at once, so they stop seeing the document unless General access is Everyone; the owner's row offers no Remove access.
- Status: decided.
- Example legal-repository-document.share.x.ravi-removes-priya: Given "Acme MSA" landed from RQ-900; Ravi, the assignee, is its owner; Priya and Kai were copied in as Viewers. When Ravi opens Share, opens Priya's "Viewer" button and picks Remove access. Then Priya leaves the list, which reads "People with access (2)": Ravi, Owner, and Kai, Viewer; Ravi's own row has no "Viewer" button and no Remove access; read back: Priya reloads the Repository and no longer sees "Acme MSA".
- Example legal-repository-document.share.x.a-write-fails: Given Ana's "Birch Labs NDA" has Meera as a Viewer; the server will not answer the next write. When Ana picks Remove access under Meera. Then the dialog takes Meera off at once, then puts her back when the write fails, and "Something went wrong" shows, as Playbook Share does; read back: Meera still sees "Birch Labs NDA".

#### legal-repository-document.share.r.general-access · General access is Restricted, or Everyone at the workspace
**When** the owner or a Legal Admin picks Restricted or Everyone at the workspace under General access, **the system shall** save it at once: Everyone lets every Legal user view the document as a Viewer, and Restricted keeps it to the owner, Legal Admins and the Viewers list, which Everyone leaves as it was.
- Status: decided.
- Example legal-repository-document.share.x.everyone-at-the-workspace: Given "Birch Labs NDA" is Ana's, with Meera as its one Viewer, Restricted. When Ana sets General access to Everyone at the workspace, then back to Restricted. Then while it is Everyone, Raj, a Legal Junior on no list, sees it as a Viewer; back on Restricted, Raj no longer sees it, and Meera still does.

#### legal-repository-document.share.r.copy-link · Copy Link copies the document's own address
**When** the owner or a Legal Admin presses Copy Link, **the system shall** put the document's own address (legal-repository-document.r.a-document-has-its-own-address) on the clipboard, mark the button copied, and write nothing; the link opens the document only for people who may see it.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-repository-document.share.x.ana-invites-meera: Given Ana uploaded "Birch Labs NDA"; it has no Viewers and is Restricted. When Ana picks Share in its row menu, picks Meera Shah in Invite people, presses Invite, then presses Copy Link. Then the dialog is titled "Share “Birch Labs NDA”" and reads "People with access (1)", Ana Silva, you, Owner; the invite step shows Meera Shah with an × and "Viewer"; after Invite it reads "People with access (2)" with Meera Shah, Viewer; the document's address is on the clipboard; read back: Meera opens the copied link and sees "Birch Labs NDA", with no Share and no Delete in its row menu.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-document.l.shared-with** (legal-repository-document → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. Share adds or removes one person's id in the document's own Viewers list; the user record itself is not touched.
  - Rule [legal-repository-document.share.r.invite-adds-viewers](../part-6-vault/legal-repository-document/share.md) · Invite adds the picked Legal users as Viewers (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-repository-document.share.x.a-write-fails](../part-6-vault/legal-repository-document/share.md). Given Ana's "Birch Labs NDA" has Meera as a Viewer; the server will not answer the next write. When Ana picks Remove access under Meera. Then the dialog takes Meera off at once, then puts her back when the write fails, and "Something went wrong" shows, as Playbook Share does; read back: Meera still sees "Birch Labs NDA".
- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, sharing copies nothing; the list is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.share.r.invite-adds-viewers](../part-6-vault/legal-repository-document/share.md) · Invite adds the picked Legal users as Viewers (decided).
- **outside**: n/a, nothing is sent out of the app; no one is emailed when a document is shared with them.
- **part-done**: n/a, one press writes the document's Viewers list or its General access in one write.
- **read-cap**: n/a, the dialog reads the one document; Invite people searches Legal users as Playbook Share's picker does.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, a change is saved the moment Invite, Remove access or a General access choice is pressed; nothing about it depends on a date.
- **who-may**: [legal-repository-document.share.r.only-the-owner-and-legal-admin-share](../part-6-vault/legal-repository-document/share.md) · Only the owner and Legal Admin see Share and change who has access (decided).

## 8. Where the screen says something else

- screen.repository-list.row-share shows: Share “<document name>”. What really happens: the dialog opens on the people with access (rule [legal-repository-document.share.r.the-dialog-lists-who-has-access](../part-6-vault/legal-repository-document/share.md)).
- screen.repository-share-dialog.invite shows: Invite. What really happens: each picked Legal user is added as a Viewer (rule [legal-repository-document.share.r.invite-adds-viewers](../part-6-vault/legal-repository-document/share.md)).
- screen.repository-share-dialog.remove-access shows: Remove access. What really happens: that Viewer is taken off and stops seeing the document unless General access is Everyone (rule [legal-repository-document.share.r.remove-access-takes-a-viewer-off](../part-6-vault/legal-repository-document/share.md)).
- screen.repository-share-dialog.copy-link shows: Copy Link. What really happens: the document's own address is on the clipboard; nothing is written (rule [legal-repository-document.share.r.copy-link](../part-6-vault/legal-repository-document/share.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
