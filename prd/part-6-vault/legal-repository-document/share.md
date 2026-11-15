---
id: legal-repository-document.share
kind: action
thing: legal-repository-document
verb: update
title: Share a document: add or remove Viewers, set General access, copy its link
feature: feat.repository-list.scope.share
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-share-dialog.invite, screen.repository-share-dialog.remove-access, screen.repository-share-dialog.general-access]
started_by: []
touches: [legal-repository-document.l.shared-with]
writes_fields: [legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Share a document: add or remove Viewers, set General access, copy its link

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-share.md](../../answers/legal-repository-document-share.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-repository-document.share.r.only-the-owner-and-legal-admin-share · Only the owner and Legal Admin see Share and change who has access
**Where** a person may see a document, **the system shall** offer Share in its row's ⋯ menu only to its owner and to Legal Admins, and refuse any change to its Viewers or General access from anyone else.

```rule
id: legal-repository-document.share.r.only-the-owner-and-legal-admin-share
ears: optional
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.a-viewer-sees-no-share]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only"
  - pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only"
```

Playbook Share is the owner's alone (screen.playbooks-list-screen.share); here a Legal Admin has it
too.

#### legal-repository-document.share.r.the-dialog-lists-who-has-access · The dialog lists the Owner, then each Viewer, as Playbook Share does
**When** the owner or a Legal Admin picks Share, **the system shall** open a dialog titled "Share “<document name>”", with Close, an Invite people box, "People with access (n)" listing the owner with the word Owner and then each Viewer with their name, email and a "Viewer" button, the General access choice, and Copy Link at its foot; it says "Loading…" until the read answers and "Couldn’t load who has access" if the read fails, as Playbook Share does.

```rule
id: legal-repository-document.share.r.the-dialog-lists-who-has-access
ears: event
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [figures]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.ana-invites-meera]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook (although there's no publish button here, but yeah flow and design similar)"
  - pm:request-2026-11-15-repository-share.md "Both, like Playbook"
```

The words, the order and the states are Playbook Share's (screen.share-playbook-dialog,
fe:clavia/playbooks/playbookRowDialogs.tsx). Ours (`ours: yes`): Legal Admins are not listed one by one, as Playbook
Share lists no one but its owner and its viewers; the person looking at the dialog is marked "you".
n counts the Owner and the Viewers listed.

#### legal-repository-document.share.r.invite-adds-viewers · Invite adds the picked Legal users as Viewers
**When** the owner or a Legal Admin picks one or more Legal users in Invite people and presses Invite, **the system shall** add each to the document's Viewers list, set General access to Restricted if it was Everyone, as Playbook Share's Invite does, and take the dialog back to People with access; the invite step shows the people picked, each with an ×, the level "Viewer" with no other choice, Back, Cancel and Invite, and a person who already has access is not offered.

```rule
id: legal-repository-document.share.r.invite-adds-viewers
ears: event
uses: [legal-repository-document.f.shared-with, legal-repository-document.c.may-use]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.ana-invites-meera]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only"
  - pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook"
  - pm:request-2026-11-14-repository-hitansh-answers.md "A document can be shared from the Repository with other Legal roles, but they do not automatically get access to the Intake request."
```

Invite people offers Legal users only, since no other role may use the Repository
(legal-repository-document.r.only-legal-roles-use-the-repository). Pressing Invite with no one
picked adds nobody and says "Please select at least one user", as Playbook Share says it with its
own words (`ours: yes` for leaving out "or team": the Repository shares with people only).

#### legal-repository-document.share.r.remove-access-takes-a-viewer-off · Remove access takes one Viewer off
**When** the owner or a Legal Admin opens a Viewer's "Viewer" button and picks Remove access, **the system shall** take that person off the Viewers list at once, so they stop seeing the document unless General access is Everyone; the owner's row offers no Remove access.

```rule
id: legal-repository-document.share.r.remove-access-takes-a-viewer-off
ears: event
uses: [legal-repository-document.f.shared-with]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.ravi-removes-priya, legal-repository-document.share.x.a-write-fails]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only"
  - pm:request-2026-11-15-repository-share.md "Deal team members in case of Clavia - added by default as viewers in the list (legal roles only), can be removed by Owner and legal admins"
```

Viewers copied in from the Intake request are removed the same way as any other.

#### legal-repository-document.share.r.general-access · General access is Restricted, or Everyone at the workspace
**When** the owner or a Legal Admin picks Restricted or Everyone at the workspace under General access, **the system shall** save it at once: Everyone lets every Legal user view the document as a Viewer, and Restricted keeps it to the owner, Legal Admins and the Viewers list, which Everyone leaves as it was.

```rule
id: legal-repository-document.share.r.general-access
ears: event
uses: [legal-repository-document.f.general-access]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.everyone-at-the-workspace]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "General access can open a document to every Legal user, and Copy Link copies its address."
  - pm:request-2026-11-15-repository-share.md "Both, like Playbook"
```

Ours (`ours: yes`): the Viewers list is kept while General access is Everyone, so going back to
Restricted gives the same people as before; Playbook keeps its chosen people on Restricted
(obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them) but drops them on
the workspace choice, which is not copied here. Invite while it is Everyone sets it back to
Restricted, as Playbook Share's Invite does (legal-repository-document.share.r.invite-adds-viewers).

#### legal-repository-document.share.r.copy-link · Copy Link copies the document's own address
**When** the owner or a Legal Admin presses Copy Link, **the system shall** put the document's own address (legal-repository-document.r.a-document-has-its-own-address) on the clipboard, mark the button copied, and write nothing; the link opens the document only for people who may see it.

```rule
id: legal-repository-document.share.r.copy-link
ears: event
uses: [legal-repository-document.c.may-use]
cases: [direct-link]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.share.x.ana-invites-meera]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "General access can open a document to every Legal user, and Copy Link copies its address."
  - pm:request-2026-11-15-repository-share.md "Both, like Playbook"
```

A clipboard the browser refuses says "Could not reach the clipboard.", as Playbook Share does.

## 3. Examples

```example
id: legal-repository-document.share.x.ana-invites-meera
rules: [legal-repository-document.share.r.the-dialog-lists-who-has-access, legal-repository-document.share.r.invite-adds-viewers, legal-repository-document.share.r.copy-link]
case: happy path
states: []
given:
  - Ana uploaded "Birch Labs NDA"; it has no Viewers and is Restricted
when: Ana picks Share in its row menu, picks Meera Shah in Invite people, presses Invite, then presses Copy Link
then:
  - the dialog is titled "Share “Birch Labs NDA”" and reads "People with access (1)", Ana Silva, you, Owner
  - the invite step shows Meera Shah with an × and "Viewer"; after Invite it reads "People with access (2)" with Meera Shah, Viewer
  - the document's address is on the clipboard
  - read back: Meera opens the copied link and sees "Birch Labs NDA", with no Share and no Delete in its row menu
proof: none
```

```example
id: legal-repository-document.share.x.a-viewer-sees-no-share
rules: [legal-repository-document.share.r.only-the-owner-and-legal-admin-share]
case: who-may
states: []
given:
  - Meera is a Viewer of "Birch Labs NDA"; Sujal is a Legal Admin
when: Meera opens its row menu, then Sujal does
then:
  - Meera's menu offers View details and Download, with no Share and no Delete
  - Sujal's menu offers Share and Delete
  - read back: the server refuses an invite sent as Meera
proof: none
```

```example
id: legal-repository-document.share.x.ravi-removes-priya
rules: [legal-repository-document.share.r.remove-access-takes-a-viewer-off]
case: who-may
states: []
given:
  - "Acme MSA" landed from RQ-900; Ravi, the assignee, is its owner; Priya and Kai were copied in as Viewers
when: Ravi opens Share, opens Priya's "Viewer" button and picks Remove access
then:
  - Priya leaves the list, which reads "People with access (2)": Ravi, Owner, and Kai, Viewer
  - Ravi's own row has no "Viewer" button and no Remove access
  - read back: Priya reloads the Repository and no longer sees "Acme MSA"
proof: none
```

```example
id: legal-repository-document.share.x.everyone-at-the-workspace
rules: [legal-repository-document.share.r.general-access]
case: who-may
states: []
given:
  - "Birch Labs NDA" is Ana's, with Meera as its one Viewer, Restricted
when: Ana sets General access to Everyone at the workspace, then back to Restricted
then:
  - while it is Everyone, Raj, a Legal Junior on no list, sees it as a Viewer
  - back on Restricted, Raj no longer sees it, and Meera still does
proof: none
```

```example
id: legal-repository-document.share.x.a-write-fails
rules: [legal-repository-document.share.r.remove-access-takes-a-viewer-off]
case: call-fails
states: []
given:
  - Ana's "Birch Labs NDA" has Meera as a Viewer; the server will not answer the next write
when: Ana picks Remove access under Meera
then:
  - the dialog takes Meera off at once, then puts her back when the write fails, and "Something went wrong" shows, as Playbook Share does
  - read back: Meera still sees "Birch Labs NDA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.share~legal-repository-document.l.shared-with | legal-repository-document.l.shared-with | keep | Share adds or removes one person's id in the document's own Viewers list; the user record itself is not touched | legal-repository-document.share.r.invite-adds-viewers | decided | see legal-repository-document.share.r.invite-adds-viewers |

## 5. People part way through
None: sharing is no state anybody waits in, and a document has no part-way state that Share moves
(legal-repository-document, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.share.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.share.k.copy | copy | n/a: sharing copies nothing; the list is held on the one document |
| legal-repository-document.share.k.outside | outside | n/a: nothing is sent out of the app; no one is emailed when a document is shared with them |
| legal-repository-document.share.k.who-may | who-may | legal-repository-document.share.r.only-the-owner-and-legal-admin-share |
| legal-repository-document.share.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.share.k.time | time | n/a: a change is saved the moment Invite, Remove access or a General access choice is pressed; nothing about it depends on a date |
| legal-repository-document.share.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.share.k.empty-input | empty-input | legal-repository-document.share.r.invite-adds-viewers |
| legal-repository-document.share.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.share.k.part-done | part-done | n/a: one press writes the document's Viewers list or its General access in one write |
| legal-repository-document.share.k.call-fails | call-fails | legal-repository-document.share.x.a-write-fails |
| legal-repository-document.share.k.read-cap | read-cap | n/a: the dialog reads the one document; Invite people searches Legal users as Playbook Share's picker does |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.share.t.title | screen.repository-list.row-share | Share “<document name>” | the dialog opens on the people with access | legal-repository-document.share.r.the-dialog-lists-who-has-access | n/a: no code yet |
| legal-repository-document.share.t.invite | screen.repository-share-dialog.invite | Invite | each picked Legal user is added as a Viewer | legal-repository-document.share.r.invite-adds-viewers | n/a: no code yet |
| legal-repository-document.share.t.remove | screen.repository-share-dialog.remove-access | Remove access | that Viewer is taken off and stops seeing the document unless General access is Everyone | legal-repository-document.share.r.remove-access-takes-a-viewer-off | n/a: no code yet |
| legal-repository-document.share.t.copy-link | screen.repository-share-dialog.copy-link | Copy Link | the document's own address is on the clipboard; nothing is written | legal-repository-document.share.r.copy-link | n/a: no code yet |

## 8. Open questions
None.
