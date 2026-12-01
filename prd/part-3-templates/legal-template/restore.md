---
id: legal-template.restore
kind: action
thing: legal-template
verb: restore
title: Restore an archived template as a draft
feature: feat.templates-library.scope.restore
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.templates-list.row-restore, screen.template-page.restore, screen.templates-list.status-cell-option, screen.template-page.detail-status-option]
started_by: []
undoes: legal-template.archive
touches: [legal-template-suggestion.l.template, legal-template-comment.l.template]
writes_fields: [legal-template.f.status, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.restored]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Restore an archived template as a draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-restore.md](../../answers/legal-template-restore.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of an Archived template, or a Legal Admin, restores it from the row ⋯, from Name ▾, or by
picking Draft in the Status cell or the Status row of Details. It always comes back as a **Draft**,
whatever it was before it was archived, and the message says "<name> is restored as a draft." A
restored template is offered nowhere until it is published again (legal-template-version.publish).
Its versions, fields, comments, Activity and waiting suggestions are as the archive kept them
(legal-template.archive.r.archive-keeps-versions-comments-and-activity). The message has no Undo.
Clavia never restores a template (conv.template-drafting.r.never-publishes-or-manages-a-template).
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template.restore.r.who-may · Only the owner or a Legal Admin restores
**The system shall** offer Restore in the row ⋯ and in Name ▾ of an Archived template, and Draft as its choice in the Status cell and the Status row of Details, only to its owner and Legal Admins, and accept a restore only from them.

```rule
id: legal-template.restore.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template.restore.x.lena-has-no-restore, legal-template.restore.x.roger-restores-old-msa]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Archive, Restore, Delete · The owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). It always comes back as a **Draft**."
```

The server refuses a restore from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template.restore.r.restore-always-comes-back-as-a-draft · Restore always brings a template back as a draft
**When** the owner or a Legal Admin restores an Archived template, **the system shall** set it Draft, even when it was Published before it was archived, write the Activity line "restored", show "<name> is restored as a draft." with no Undo, and offer it nowhere until it is published again.

```rule
id: legal-template.restore.r.restore-always-comes-back-as-a-draft
ears: event
uses: [legal-template.f.status, legal-template.c.is-offered, legal-template.f.owner, legal-template.f.shared-with, legal-template.f.conversation]
cases: []
states: [legal-template.s.archived, legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.restore.x.roger-restores-old-msa]
sources:
  - pm:request-2026-11-26-templates.md "It always comes back as a **Draft**. Message"
  - pm:request-2026-11-26-templates.md "<name> is restored as a draft."
  - pm:request-2026-11-26-templates.md "2.4 Status: **Draft** · Being written; never published, or brought back from the archive · No · Yes"
  - pm:request-2026-11-26-templates.md "2.4 Status: Archived → Draft · Yes (Restore) · "
```

Its owner, share list and conversation are as they were before the archive. Its versions are all
there, so its Version cell still reads the last published one, and its next Publish makes the next
number after the newest (legal-template-version.r.version-numbers-are-never-reused).

#### legal-template.restore.r.only-an-archived-template-is-restored · Only an Archived template is restored
**If** a restore arrives for a template that is not Archived (two people restored it at once, or a page still showed it Archived), **then the system shall** change nothing and write no Activity line, and the page shall show the template as it is now.

```rule
id: legal-template.restore.r.only-an-archived-template-is-restored
ears: unwanted
uses: [legal-template.f.status]
cases: [same-time, changed-while-open]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.restore.x.grace-and-roger-restore-together]
sources:
  - pm:request-2026-11-26-templates.md "2.4 Status: Archived → Draft · Yes (Restore) · "
  - pm:request-2026-11-26-templates.md "but only the changes that make sense."
```

## 3. Examples

```example
id: legal-template.restore.x.lena-has-no-restore
rules: [legal-template.restore.r.who-may]
case: who-may
states: [legal-template.s.archived]
given:
  - Lena is a Commenter on the Archived "Old MSA"
when: Lena opens its row ⋯ and Name ▾
then:
  - neither offers Restore, and its Status is a plain mark and the word Archived
  - a restore call Lena sends straight to the server is refused, and "Old MSA" stays Archived
proof: none
```

```example
id: legal-template.restore.x.roger-restores-old-msa
rules: [legal-template.restore.r.restore-always-comes-back-as-a-draft, legal-template.restore.r.who-may]
case: happy path
states: [legal-template.s.archived, legal-template.s.draft]
given:
  - "Old MSA" was Published at v3 and is now Archived; Roger Bennett is a Legal Admin
when: Roger picks Restore in its row ⋯
then:
  - the message says "Old MSA is restored as a draft." with no Undo
  - Activity's top line reads "You restored" the template
  - read back: Roger reloads the list on All Status; "Old MSA" reads Draft, its Version cell reads v3, and Priya's New Request does not offer it
proof: none
```

```example
id: legal-template.restore.x.grace-and-roger-restore-together
rules: [legal-template.restore.r.only-an-archived-template-is-restored]
case: same-time
states: [legal-template.s.draft]
given:
  - "Old MSA" is Archived; Grace owns it and Roger is a Legal Admin
when: both press Restore at once
then:
  - "Old MSA" is a Draft, with one "restored" line in Activity
  - the second restore changes nothing
  - read back: Grace reopens Activity; it has one "restored" line, not two
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.restore~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a suggestion that waited through the archive is waiting again and can be accepted or rejected | legal-template.restore.r.restore-always-comes-back-as-a-draft | decided | see legal-template.restore.r.restore-always-comes-back-as-a-draft |
| legal-template.restore~legal-template-comment.l.template | legal-template-comment.l.template | keep | every thread is as the archive kept it, and can be replied to, resolved or reopened again | legal-template.restore.r.restore-always-comes-back-as-a-draft | decided | see legal-template.restore.r.restore-always-comes-back-as-a-draft |

## 5. People part way through
None: an Archived template cannot be opened in Word for editing, so no one is part way through a Word
session when it is restored (legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.restore.k.same-time | same-time | legal-template.restore.r.only-an-archived-template-is-restored |
| legal-template.restore.k.copy | copy | n/a: a restore copies nothing; it changes the status of the one template |
| legal-template.restore.k.outside | outside | n/a: a restore sends nothing out of the app |
| legal-template.restore.k.who-may | who-may | legal-template.restore.r.who-may |
| legal-template.restore.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.restore.k.time | time | n/a: a restore takes effect at once and its message has no Undo |
| legal-template.restore.k.changed-while-open | changed-while-open | legal-template.restore.r.only-an-archived-template-is-restored |
| legal-template.restore.k.empty-input | empty-input | n/a: Restore takes no input; it acts on the one template whose row, page or status menu it is in |
| legal-template.restore.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.restore.k.status-menu | status-menu | legal-template.r.only-the-allowed-status-changes-are-offered |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.restore.t.restored | screen.templates-list.row-restore | <name> is restored as a draft. | the template is a Draft again, offered nowhere until it is published; the same message follows Restore in Name ▾, the Status cell and Details, with no Undo | legal-template.restore.r.restore-always-comes-back-as-a-draft | n/a: no code yet |
| legal-template.restore.t.restore-to-a-draft-first | screen.templates-list.status-cell-option | Restore it to a draft first. | Published is not offered for an Archived template in the Status cell or in Details (screen.template-page.detail-status-option); sent anyway, from a page left open, it is refused with this message and changes nothing; the way there is Restore (screen.templates-list.row-restore), then Publish on the template page (screen.template-page.publish) | legal-template.r.only-the-allowed-status-changes-are-offered | n/a: no code yet |

## 8. Open questions
None: the request settles who restores and what a restored template is, and the open points it
touches have their homes elsewhere: Last updated, which a status change moves
(legal-template.r.a-status-change-and-last-updated), and the next version number
(legal-template-version.r.version-numbers-are-never-reused).
