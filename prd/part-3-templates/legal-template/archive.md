---
id: legal-template.archive
kind: action
thing: legal-template
verb: archive
title: Archive a template, with Undo
feature: feat.templates-library.scope.archive
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.templates-list.row-archive, screen.template-page.archive, screen.templates-list.status-cell-option, screen.template-page.detail-status-option]
started_by: []
touches: [legal-template-version.l.template, legal-template-field.l.template, legal-template-suggestion.l.template, legal-template-comment.l.template, legal-request.l.templates, canvas.l.template]
writes_fields: [legal-template.f.status, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.archived]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.archive.x.matt-suggests-before-the-archive -> legal-template.archive.x.matt-types-before-the-archive]
---

# Archive a template, with Undo

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-archive.md](../../answers/legal-template-archive.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of a template, or a Legal Admin, archives it from the row ⋯ on the list, from Name ▾ on the
template page, or by picking Archived in the list's Status cell or the Status row of Details. There is
no dialog: the template becomes Archived at once and the message "<name> is archived." offers Undo for
10 seconds. An Archived template is the way to take a template out of use, since there is no
Unpublish (legal-template.r.there-is-no-unpublish): it is read only, offered nowhere, and keeps its
versions, comments, activity, fields and waiting suggestions. Documents already drafted from it are
not touched. Restore brings it back as a Draft (legal-template.restore). Clavia never archives a
template (conv.template-drafting.r.never-publishes-or-manages-a-template). Nothing of it is built
(`ours: no-code-yet`).

An Archived template is seen in All Status and Archived by the same people as a draft: the owner, Legal
Admins and the people it is shared with (legal-template.c.may-see, dec.2026-11-27.an-archived-template-is-seen-as-a-draft). The archive is sent at once; Undo sends a second call that sets the old status again (legal-template.r.what-undo-takes-back).

## 2. Rules

#### legal-template.archive.r.who-may · Only the owner or a Legal Admin archives
**The system shall** offer Archive in the row ⋯, in Name ▾, and as the Archived choice of the Status cell and of the Status row in Details, only to the template's owner and Legal Admins, and accept an archive only from them; everyone else sees the Status as a plain mark and word.

```rule
id: legal-template.archive.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template.archive.x.matt-has-no-archive, legal-template.archive.x.roger-archives-saas-msa]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Archive, Restore, Delete · The owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). No dialog; message"
  - pm:request-2026-11-26-templates.md "**Archive** or **Restore** — the owner or a Legal Admin."
```

The server refuses an archive from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template.archive.r.archive-with-no-dialog-and-undo · Archive asks nothing, and offers Undo
**When** the owner or a Legal Admin archives a Draft or a Published template, **the system shall** set it Archived at once, with no dialog, show "<name> is archived." with Undo for 10 seconds, and write the Activity line "archived" once the message goes without Undo (legal-template.r.what-an-undo-writes); Undo puts back the status it had.

```rule
id: legal-template.archive.r.archive-with-no-dialog-and-undo
ears: event
uses: [legal-template.f.status, legal-template.f.owner, legal-template.f.shared-with, legal-template.f.conversation, legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back]
cases: [confirm-first, time]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.archive.x.roger-archives-saas-msa, legal-template.archive.x.roger-undoes-the-archive]
sources:
  - pm:request-2026-11-26-templates.md "From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). No dialog; message"
  - pm:request-2026-11-26-templates.md "14. Messages: Archived · "
  - pm:request-2026-11-26-templates.md "2.4 Status: Draft → Archived · Yes · "
  - pm:request-2026-11-26-templates.md "2.4 Status: Published → Archived · Yes · "
```

The owner, the share list and the conversation stay as they were: an archive changes who may work on
the draft only by making it read only (legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere).
How long the message stays is legal-template.r.undo-messages-stay-ten-seconds; the archive is sent at
once, and Undo sends a second call (legal-template.r.what-undo-takes-back). An Archived template is not offered
Archive again; Draft is not offered for a Published template, and sent anyway it is refused with "Archive it,
then restore it as a draft." (legal-template.r.only-the-allowed-status-changes-are-offered).

#### legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere · An archived template is read only and offered nowhere
**While** a template is Archived, **the system shall** let no one change or suggest a change to its wording, fields, name or details, offer it nowhere, neither in Intake (the New Request form, the Slack and Teams forms, Submit with AI) nor in Use Template, and show a request form where it was picked that it is no longer available, by Intake's rule.

```rule
id: legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere
ears: state
uses: [legal-template.c.is-read-only, legal-template.c.is-offered, legal-template.c.may-change, legal-template.c.may-suggest]
cases: [locked]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.archive.x.priya-no-longer-sees-saas-msa, legal-template.archive.x.roger-types-in-an-archived-template]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "A request form where it was picked says it is no longer available (Intake's rule)."
  - pm:request-2026-11-26-templates.md "2.4 Status: **Archived** · Kept for the record, offered to no one · No · No — read only"
```

What the request form says, and what a request that picked it does, is part-4's
(legal-request.l.templates). Edit with Chat on an Archived template is
chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat.

#### legal-template.archive.r.archive-keeps-versions-comments-and-activity · Archive keeps versions, comments, activity, fields and waiting suggestions
**When** a template is archived, **the system shall** keep its published versions, its fields, its comment threads, its Activity lines and every suggestion still waiting, unchanged, so a Restore brings all of them back; a waiting suggestion stays waiting and cannot be accepted while it is Archived, because its wording is read only. What may still be done on a thread while it is Archived is not decided here: it is legal-template-comment.r.an-archived-templates-threads-are-read-only.

```rule
id: legal-template.archive.r.archive-keeps-versions-comments-and-activity
ears: event
uses: [legal-template.f.versions, legal-template.f.field-list, legal-template-suggestion.f.state, legal-template-comment.f.state, legal-template-comment.r.an-archived-templates-threads-are-read-only]
cases: [link]
states: [legal-template.s.archived, legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.archive.x.roger-archives-saas-msa]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "No — read only"
```

Whether a thread on an Archived template can still be replied to or resolved is
legal-template-comment.r.an-archived-templates-threads-are-read-only. A waiting suggestion waits and
cannot be accepted while the template is Archived (legal-template-suggestion.s.waiting).

#### legal-template.archive.r.drafted-documents-are-untouched · Documents already drafted from it are untouched
**When** a template is archived, **the system shall** leave every document already drafted from it as it is, in its request or its chat.

```rule
id: legal-template.archive.r.drafted-documents-are-untouched
ears: event
uses: []
cases: [link]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.archive.x.northwinds-nda-stays]
sources:
  - pm:request-2026-11-26-templates.md "Documents already drafted from it are not touched."
```

#### legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused · A change that arrives after the archive is refused
**If** a change to an Archived template arrives from a page still open on it (typing, a field change, a detail, a suggestion, an accept), **then the system shall** refuse it, keep nothing of it, and the page shall show the template Archived and read only.

```rule
id: legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused
ears: unwanted
uses: [legal-template.c.is-read-only]
cases: [changed-while-open, same-time]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.archive.x.roger-types-in-an-archived-template, legal-template.archive.x.matt-types-before-the-archive]
sources:
  - pm:request-2026-11-26-templates.md "2.4 Status: **Archived** · Kept for the record, offered to no one · No · No — read only"
```

#### legal-template.archive.r.an-open-word-session-goes-into-the-draft-first · A Word session open at the archive comes into the draft first
**While** someone has the template open in Word, **when** the owner or a Legal Admin archives it, **the system shall** bring the session's changes into the draft, the owner's, a Legal Admin's and an Editor's alike, a change Word tracked coming in as a waiting suggestion (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion), and only then make it read only.

```rule
id: legal-template.archive.r.an-open-word-session-goes-into-the-draft-first
ears: complex
uses: [legal-template.f.editor-file, legal-template.reclaim-into-the-draft, legal-template.c.may-change, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.archive.x.archive-while-grace-is-in-word]
sources:
  - pm:request-2026-11-26-templates.md "when the Word session closes, its changes come back into the **draft** (no version)."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
```

The answer of 27 Nov that an Editor's session comes in as suggestions (q.legal-template-archive-while-open-in-word)
ended the same day, when Editors began to edit the draft directly (dec.2026-11-27.editors-edit-the-draft-directly):
only a change Word tracked comes in as a suggestion, whoever made it.

## 3. Examples

```example
id: legal-template.archive.x.matt-has-no-archive
rules: [legal-template.archive.r.who-may]
case: who-may
states: [legal-template.s.published]
given:
  - Matt Rivera is an Editor of the Published "SaaS MSA", which Roger Bennett keeps as a Legal Admin
when: Matt opens its row ⋯, Name ▾, the Status cell and Details
then:
  - no Archive is offered, and Status shows only its mark and the word Published
  - an archive call Matt sends straight to the server is refused, and "SaaS MSA" stays Published
proof: none
```

```example
id: legal-template.archive.x.roger-archives-saas-msa
rules: [legal-template.archive.r.who-may, legal-template.archive.r.archive-with-no-dialog-and-undo, legal-template.archive.r.archive-keeps-versions-comments-and-activity]
case: happy path
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published at v4, with 2 open threads, 1 waiting suggestion of Matt Rivera's and 23 Activity lines
when: Roger, a Legal Admin, picks Archive in its row ⋯ and lets "SaaS MSA is archived." go after 10 seconds
then:
  - no dialog shows; the row's Status reads Archived
  - Activity's top line reads "You archived" the template
  - read back: Roger reloads the list on Archived and opens "SaaS MSA"; Versions ▸ lists v1 to v4, Comments shows 2 open threads, Matt's suggestion is still marked, and Activity has 24 lines
proof: none
```

```example
id: legal-template.archive.x.roger-undoes-the-archive
rules: [legal-template.archive.r.archive-with-no-dialog-and-undo]
case: time
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published at v4
when: Roger archives it from Name ▾ and presses Undo 3 seconds later
then:
  - "SaaS MSA" is Published at v4 again, highlighted once in the list
  - read back: Priya reloads New Request; "Our templates" still offers "SaaS MSA"
proof: none
```

```example
id: legal-template.archive.x.priya-no-longer-sees-saas-msa
rules: [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere]
case: locked
states: [legal-template.s.archived]
given:
  - "Vendor MSA" and "SaaS MSA" are both Published with type MSA; Priya, Non-legal, picked "SaaS MSA" on a New Request form she has not sent
when: Roger archives "SaaS MSA" and the message goes
then:
  - Priya's form says the template she picked is no longer available, by Intake's rule
  - read back: Priya reloads New Request and the Slack form; both offer "Vendor MSA" and not "SaaS MSA"
proof: none
```

```example
id: legal-template.archive.x.roger-types-in-an-archived-template
rules: [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere, legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived; Roger is a Legal Admin
when: Roger opens it and tries to type in clause 3, rename a field and change its Jurisdiction
then:
  - nothing he types goes in, Fields offers no Rename or Delete, and Details offers no choices except Restore in Status
  - read back: Roger reloads "Old MSA"; clause 3, its fields and its Jurisdiction are as before
proof: none
```

```example
id: legal-template.archive.x.matt-types-before-the-archive
rules: [legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused]
case: same-time
states: [legal-template.s.archived]
given:
  - the company edits templates in Clavia; Matt Rivera, an Editor, is typing in clause 3 of "SaaS MSA" when Roger archives it in another tab, and the message goes
when: Matt's typing is saved a moment later
then:
  - the save is refused and nothing of it goes into the draft
  - Matt's page shows "SaaS MSA" Archived and read only
proof: none
```

```example
id: legal-template.archive.x.northwinds-nda-stays
rules: [legal-template.archive.r.drafted-documents-are-untouched]
case: link
states: [legal-template.s.archived]
given:
  - Priya made a draft for Northwind Ltd from "Mutual NDA (UK)" v4; it is the document of her request LR-0412
when: Roger archives "Mutual NDA (UK)"
then:
  - the document in LR-0412 is unchanged
  - read back: Priya opens LR-0412; its document reads as before
proof: none
```

```example
id: legal-template.archive.x.archive-while-grace-is-in-word
rules: [legal-template.archive.r.an-open-word-session-goes-into-the-draft-first]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Grace owns "Mutual NDA" and has it open in Word, with a changed clause 5 not yet back
  - Matt Rivera, an Editor, has it open in Word too, with a changed clause 8 and, with Track changes on, a tracked change to clause 11
when: Roger archives it
then:
  - Grace's clause 5 and Matt's clause 8 are brought into the draft, Matt's tracked change to clause 11 comes in as a waiting suggestion, and then the template is Archived and read only
  - read back: Roger opens the Archived "Mutual NDA"; clauses 5 and 8 read as Grace and Matt left them in Word, and Matt's suggestion on clause 11 is still marked
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.archive~legal-template-version.l.template | legal-template-version.l.template | keep | every published version is kept and still opens read only | legal-template.archive.r.archive-keeps-versions-comments-and-activity | decided | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-template-field.l.template | legal-template-field.l.template | keep | every field is kept with its name and example; Fields shows them read only | legal-template.archive.r.archive-keeps-versions-comments-and-activity | decided | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a waiting suggestion stays waiting and marked, and cannot be accepted or rejected until a Restore | legal-template.archive.r.archive-keeps-versions-comments-and-activity | decided | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-template-comment.l.template | legal-template-comment.l.template | keep | every thread is kept, open or resolved, with its replies | legal-template.archive.r.archive-keeps-versions-comments-and-activity | decided | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-request.l.templates | legal-request.l.templates | keep | a request keeps the template it named; the template is no longer offered, and a form where it was picked says it is no longer available, by Intake's rule | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | decided | see legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.archive~canvas.l.template | canvas.l.template | keep | a template open beside a chat stays open there, Archived and read only | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | decided | see legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.archive~legal-template.s.open-in-word | legal-template.s.open-in-word | clear | the person's Word changes come into the draft, a change Word tracked as a waiting suggestion, and then the template is read only | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | decided | see legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |

**Word follows Intake.** For a person still in Word when the archive lands, this page copies Intake's Word handling ([legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md)) and will track its coming revision.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.archive.k.same-time | same-time | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused |
| legal-template.archive.k.copy | copy | n/a: archiving copies nothing; a clone of an Archived template is legal-template.clone |
| legal-template.archive.k.outside | outside | n/a: an archive sends nothing out of the app; the template's Word file stays in the shared library folder |
| legal-template.archive.k.who-may | who-may | legal-template.archive.r.who-may |
| legal-template.archive.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.archive.k.time | time | legal-template.archive.x.roger-undoes-the-archive |
| legal-template.archive.k.changed-while-open | changed-while-open | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused |
| legal-template.archive.k.empty-input | empty-input | n/a: Archive takes no input; it acts on the one template whose row, page or status menu it is in |
| legal-template.archive.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.archive.k.confirm-first | confirm-first | legal-template.archive.r.archive-with-no-dialog-and-undo |
| legal-template.archive.k.status-menu | status-menu | legal-template.r.only-the-allowed-status-changes-are-offered |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.archive.t.archived | screen.templates-list.row-archive | <name> is archived. Undo | the template is Archived, read only and offered nowhere; Undo (screen.template-toast.undo) for 10 seconds puts back the status it had; the same message follows Archive in Name ▾, the Status cell and Details | legal-template.archive.r.archive-with-no-dialog-and-undo | n/a: no code yet |
| legal-template.archive.t.archive-then-restore | screen.templates-list.status-cell-option | Archive it, then restore it as a draft. | Draft is not offered for a Published template in the Status cell or in Details (screen.template-page.detail-status-option); sent anyway, from a page left open, it is refused with this message and changes nothing; the way there is Archive (screen.templates-list.row-archive), then Restore (screen.templates-list.row-restore), which brings it back as a Draft | legal-template.r.only-the-allowed-status-changes-are-offered | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-archive-while-open-in-word
blocks: [legal-template.archive.r.an-open-word-session-goes-into-the-draft-first, legal-template.archive~legal-template.s.open-in-word]
ask: Someone has the template open in Word when it is archived. What happens to their changes not yet back?
options: [the session's changes go into the draft first (as suggestions for an Editor), then it is read only (recommended) | the session is cut off and its changes not yet back are lost | Archive is refused while anyone has the template open in Word]
recommended: the session's changes go into the draft first (as suggestions for an Editor), then it is read only
default_if_no_answer: the session's changes go into the draft first (as suggestions for an Editor), then it is read only
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the session's changes go into the draft first (as suggestions for an Editor), then it is read only"
```

Recommended because nothing anyone typed is lost, and the archive keeps everything else whole
(legal-template.archive.r.archive-keeps-versions-comments-and-activity).
