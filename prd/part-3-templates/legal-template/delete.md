---
id: legal-template.delete
kind: action
thing: legal-template
verb: delete
title: Delete a template, after a dialog, with Undo
feature: feat.templates-library.scope.delete
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.template-delete-dialog.delete]
started_by: []
touches: [legal-template-version.l.template, legal-template-field.l.template, legal-template-suggestion.l.template, legal-template-comment.l.template, legal-request.l.templates, canvas.l.template, legal-template.l.conversation]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.delete.x.delete-while-matt-is-in-word -> legal-template.delete.x.delete-while-matt-has-it-open]
---

# Delete a template, after a dialog, with Undo

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-delete.md](../../answers/legal-template-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of a template, or a Legal Admin, picks Delete in its row ⋯ or in Name ▾, in any status. A
dialog asks first. On Delete the template leaves Templates for everyone and the message "<name>
deleted." offers Undo while it is on screen; Undo puts it back where it was, highlighted. Documents
already drafted from it are not changed. A link to it then reads "This template has been deleted."
(legal-template.r.a-deleted-templates-link-says-so), and it is offered nowhere. Clavia never deletes a
template (conv.template-drafting.r.never-publishes-or-manages-a-template). Unlike a playbook, a
template's delete has Undo and its owner may delete it. Nothing of it is built (`ours: no-code-yet`).

What a delete takes, and when it is final, Hitansh Chandra decided on 2026-11-27
(dec.2026-11-27.a-template-delete-is-for-good): the delete is held while the message shows, then
removes the template for good with its versions, fields, suggestions, comments, Activity and Word
file, keeps its conversation in History, leaves drafted documents alone, and has a request that named
it say it is no longer available. The delete writes no Activity line: the template's own
Activity goes with it.

## 2. Rules

#### legal-template.delete.r.who-may · Only the owner or a Legal Admin deletes, in any status
**The system shall** offer Delete in the row ⋯ and in Name ▾ of a template, in any status, only to its owner and Legal Admins, and accept a delete only from them.

```rule
id: legal-template.delete.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template.delete.x.nora-has-no-delete, legal-template.delete.x.grace-deletes-and-undoes]
sources:
  - pm:request-2026-11-26-templates.md "From the row ⋯ and Name ▾ (owner, Legal Admin), any status."
  - pm:request-2026-11-26-templates.md "3.2 Roles: Archive, Restore, Delete · The owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "**Delete** — the owner or a Legal Admin; asks first (10.4)."
```

The server refuses a delete from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template.delete.r.asks-first · Delete asks first, naming the template
**When** the owner or a Legal Admin picks Delete, **the system shall** open a dialog titled "Delete “<name>”?" that says "It is removed from Templates for everyone. Documents already drafted from it are not changed.", with Cancel and a Delete button shown as dangerous; Cancel closes it and changes nothing.

```rule
id: legal-template.delete.r.asks-first
ears: event
uses: []
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.delete.x.roger-cancels]
sources:
  - pm:request-2026-11-26-templates.md "A dialog: **"
  - pm:request-2026-11-26-templates.md "Delete “<name>”?"
  - pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed."
  - pm:request-2026-11-26-templates.md "(shown as dangerous)."
```

#### legal-template.delete.r.the-template-goes-and-undo-shows · Delete takes the template away and offers Undo while the message shows
**When** the owner or a Legal Admin presses Delete in the dialog, **the system shall** take the template off Templates for everyone and show "<name> deleted." with Undo for 10 seconds; Undo, pressed while the message is on screen, puts the template back where it was, highlighted, as it was before.

```rule
id: legal-template.delete.r.the-template-goes-and-undo-shows
ears: event
uses: [legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back]
cases: [time]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.delete.x.grace-deletes-and-undoes]
sources:
  - pm:request-2026-11-26-templates.md "removes it and says"
  - pm:request-2026-11-26-templates.md "<name> deleted."
  - pm:request-2026-11-26-templates.md "(while the message is on screen). Undo puts it back where it was, highlighted."
```

#### legal-template.delete.r.what-a-delete-takes · What a delete takes, and when it is final
**When** the "<name> deleted." message goes without Undo, **the system shall** remove the template for good with its published versions, its fields, its suggestions, its comment threads, its Activity and its Word file, keep its conversation in History with the people who had it at that moment, kept on the conversation as its readers (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people, dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people), leave documents drafted from it as they are, and end any Word session open on it.

```rule
id: legal-template.delete.r.what-a-delete-takes
ears: event
uses: [legal-template.f.versions, legal-template.f.field-list, legal-template.f.blocks, legal-template.f.conversation, legal-template.f.owner, legal-template.f.shared-with]
cases: [link, time, in-progress]
states: [legal-template.s.open-in-word]
level: main
status: decided
decision: dec.2026-11-27.a-template-delete-is-for-good
questions: []
examples: [legal-template.delete.x.old-msa-gone-for-good, legal-template.delete.x.delete-while-matt-has-it-open]
sources:
  - pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed."
  - pm:request-2026-11-26-templates.md "(while the message is on screen). Undo puts it back where it was, highlighted."
  - pm:answers.md "held while the message shows; then gone for good with its versions, fields, suggestions, comments, Activity and Word file; its conversation stays in History; drafted documents untouched; a request that named it says it is no longer available"
  - pm:answers.md "it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context"
```

Its owner and share list are fields of the template and go with it; that erases the personal values it
holds (legal-template.keep.until-deleted).

#### legal-template.delete.r.a-deleted-template-is-offered-nowhere · A deleted template is offered nowhere
**When** a template is deleted, **the system shall** offer it no longer in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) nor in Use Template, and a form where it was picked shall say it is no longer available, by Intake's rule.

```rule
id: legal-template.delete.r.a-deleted-template-is-offered-nowhere
ears: event
uses: [legal-template.c.is-offered]
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.delete.x.priyas-form-says-no-longer-available]
sources:
  - pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)."
```

#### legal-template.delete.r.drafted-documents-are-not-changed · Documents already drafted from it are not changed
**When** a template is deleted, **the system shall** change no document drafted from it before: each stays in its request or chat as it was.

```rule
id: legal-template.delete.r.drafted-documents-are-not-changed
ears: event
uses: []
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.delete.x.old-msa-gone-for-good]
sources:
  - pm:request-2026-11-26-templates.md "Documents already drafted from it are not changed."
```

#### legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends · A gone template refuses what a page still showing it sends
**If** a change, a publish, an archive, a share, a download, a Use Template or a second delete arrives for a template that is already deleted, **then the system shall** refuse it, change nothing, and the page that sent it shall show "This template has been deleted." with the way back to the list.

```rule
id: legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends
ears: unwanted
uses: [legal-template.r.a-deleted-templates-link-says-so, conv.deleted-link.r.a-deleted-link-reads-as-deleted]
cases: [deleted-link, same-time, changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.delete.x.matt-types-in-a-deleted-template, legal-template.delete.x.two-people-delete-one-template]
sources:
  - pm:request-2026-11-26-templates.md "A link to a deleted template shows "
  - pm:request-2026-11-26-templates.md "This template has been deleted."
  - pm:answers.md "the call is refused and changes nothing, and the page shows This template has been deleted. with the way back"
```

#### legal-template.delete.r.a-delete-that-stops-part-way · A delete that stops part way finishes on retry
**If** a delete stops part way (the template is gone but a version, a suggestion, a thread or its Word file is not), **then the system shall** retry the rest by itself, keep the template off every list and read it as deleted meanwhile, and, when it still cannot finish, bring it back with a message that it could not be fully deleted, so Delete can be pressed again. It retries up to 3 times over 10 minutes; then the template comes back, and the person who deleted it is told by a message on the Templates list the next time they open it (a notice wherever they are waits for notifications, later).

```rule
id: legal-template.delete.r.a-delete-that-stops-part-way
ears: unwanted
uses: [legal-template.f.blocks]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-delete-retries-and-who-is-told]
examples: [legal-template.delete.x.sharepoint-does-not-answer]
sources:
  - pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed."
  - pm:answers.md "retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again"
  - pm:answers.md "up to 3 retries over 10 minutes; then the template comes back and the person who deleted it is told by a message on the Templates list the next time they open it"
```

## 3. Examples

```example
id: legal-template.delete.x.nora-has-no-delete
rules: [legal-template.delete.r.who-may]
case: who-may
states: [legal-template.s.published]
given:
  - Nora, a Legal Junior, neither owns "Vendor MSA" nor is a Legal Admin
when: Nora opens its row ⋯ and Name ▾
then:
  - neither offers Delete
  - a delete call Nora sends straight to the server is refused, and "Vendor MSA" stays in the list
proof: none
```

```example
id: legal-template.delete.x.roger-cancels
rules: [legal-template.delete.r.asks-first]
case: confirm-first
states: [legal-template.s.draft]
given:
  - "DPA (EU)" is a Draft owned by Roger Bennett
when: Roger picks Delete in Name ▾, then presses Cancel
then:
  - the dialog read "Delete “DPA (EU)”?" and "It is removed from Templates for everyone. Documents already drafted from it are not changed."
  - it closes and nothing changes
  - read back: Roger reloads the list; "DPA (EU)" is there as before
proof: none
```

```example
id: legal-template.delete.x.grace-deletes-and-undoes
rules: [legal-template.delete.r.the-template-goes-and-undo-shows, legal-template.delete.r.who-may]
case: time
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior, owns the Draft "SoW (US)", with 3 fields and 1 open thread
when: Grace deletes it in the dialog, then presses Undo 4 seconds into "SoW (US) deleted."
then:
  - the row left the list at once, and comes back in its place, highlighted once
  - read back: Grace opens "SoW (US)"; its 3 fields, its thread and its Activity are as before
proof: none
```

```example
id: legal-template.delete.x.old-msa-gone-for-good
rules: [legal-template.delete.r.what-a-delete-takes, legal-template.delete.r.drafted-documents-are-not-changed]
case: link
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived with v1 to v3, 4 fields, 2 threads and a Word file; Priya's request LR-0388 holds a document drafted from v2; it was made in a chat now in History
when: Roger deletes it and lets "Old MSA deleted." go
then:
  - its versions, fields, threads, Activity and Word file are gone, and the chat stays in History
  - the document in LR-0388 is unchanged
  - read back: Grace reloads Templates on All Status and searches "Old MSA": nothing; a link to it reads "This template has been deleted."; LR-0388's document reads as before
proof: none
```

```example
id: legal-template.delete.x.delete-while-matt-has-it-open
rules: [legal-template.delete.r.what-a-delete-takes]
case: in-progress
states: []
given:
  - Matt Rivera, an Editor, has "DPA (EU)" open on its template page in Clavia
when: Roger deletes it and the message goes
then:
  - Matt's next change is refused, and the template's stored .docx file goes with it
  - read back: Matt goes back to Clavia; the template page reads "This template has been deleted."
proof: none
```

```example
id: legal-template.delete.x.priyas-form-says-no-longer-available
rules: [legal-template.delete.r.a-deleted-template-is-offered-nowhere]
case: link
states: [legal-template.s.published]
given:
  - Priya picked the Published "SaaS MSA" on a New Request form she has not sent
when: Roger deletes "SaaS MSA" and the message goes
then:
  - Priya's form says the template she picked is no longer available, by Intake's rule
  - read back: Priya reloads New Request and the Slack form; neither offers "SaaS MSA"
proof: none
```

```example
id: legal-template.delete.x.matt-types-in-a-deleted-template
rules: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends]
case: deleted-link
states: []
given:
  - Matt Rivera has "DPA (EU)" open; Roger deletes it and the message goes
when: Matt types in clause 2 and the page saves
then:
  - the save is refused and no suggestion is made
  - Matt's page reads "This template has been deleted." with ‹ Back to Templates
proof: none
```

```example
id: legal-template.delete.x.two-people-delete-one-template
rules: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends]
case: same-time
states: []
given:
  - Grace and Roger both have the list open on "SoW (US)", which Grace owns
when: both delete it, and Grace's message goes first
then:
  - Grace's delete takes it; Roger's, when his message goes, is refused as deleted and changes nothing
proof: none
```

```example
id: legal-template.delete.x.sharepoint-does-not-answer
rules: [legal-template.delete.r.a-delete-that-stops-part-way]
case: call-fails
states: []
given:
  - Roger's delete of "Old MSA" removes the template, its versions and its threads, and the file store does not answer for its .docx file
when: Grace searches Templates for "Old MSA" a minute later
then:
  - the list does not show it, and the .docx file is removed on a later retry with nothing for anyone to do
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.delete~legal-template-version.l.template | legal-template-version.l.template | cascade | every published version goes with the template, for good | legal-template.delete.r.what-a-delete-takes | decided | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template-field.l.template | legal-template-field.l.template | cascade | the fields go with the template's row | legal-template.delete.r.what-a-delete-takes | decided | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template-suggestion.l.template | legal-template-suggestion.l.template | cascade | every suggestion, waiting or settled, goes with the template | legal-template.delete.r.what-a-delete-takes | decided | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-template-comment.l.template | legal-template-comment.l.template | cascade | every thread and its replies go with the template | legal-template.delete.r.what-a-delete-takes | decided | see legal-template.delete.r.what-a-delete-takes |
| legal-template.delete~legal-request.l.templates | legal-request.l.templates | keep | a request keeps what it named; the template is offered nowhere, and a form where it was picked says it is no longer available, by Intake's rule | legal-template.delete.r.a-deleted-template-is-offered-nowhere | decided | see legal-template.delete.r.a-deleted-template-is-offered-nowhere |
| legal-template.delete~canvas.l.template | canvas.l.template | keep | a template open beside a chat reads "This template has been deleted." | legal-template.r.a-deleted-templates-link-says-so | decided | see legal-template.r.a-deleted-templates-link-says-so |
| legal-template.delete~legal-template.l.conversation | legal-template.l.conversation | keep | the template's conversation stays in History, and keeps the people who had it at the delete (its owner, the Legal Admins of that moment and its share list) as its readers, who read and send as before; its template card reads as deleted | legal-template.delete.r.what-a-delete-takes | decided | see legal-template.delete.r.what-a-delete-takes |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.delete~legal-template.s.open-in-word | legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a delete ends no Word session | nothing: since 2026-12-03 no template is opened in Word | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) | decided | see legal-template.delete.r.what-a-delete-takes |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.delete.k.same-time | same-time | legal-template.delete.x.two-people-delete-one-template |
| legal-template.delete.k.copy | copy | n/a: a delete copies nothing; a clone made before it is a template of its own and stays (legal-template.clone) |
| legal-template.delete.k.outside | outside | n/a: the delete sends nothing out of the app; the .docx file it removes is the template's own, kept in Clavia |
| legal-template.delete.k.who-may | who-may | legal-template.delete.r.who-may |
| legal-template.delete.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.delete.k.time | time | legal-template.delete.r.the-template-goes-and-undo-shows |
| legal-template.delete.k.part-done | part-done | legal-template.delete.r.a-delete-that-stops-part-way |
| legal-template.delete.k.call-fails | call-fails | legal-template.delete.x.sharepoint-does-not-answer |
| legal-template.delete.k.changed-while-open | changed-while-open | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the one template whose row or page it is in |
| legal-template.delete.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.delete.k.confirm-first | confirm-first | legal-template.delete.r.asks-first |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.delete.t.confirm | screen.template-delete-dialog.delete | Delete “<name>”? It is removed from Templates for everyone. Documents already drafted from it are not changed. Cancel · Delete | once the message after it goes, the template is gone for everyone, for good, with its versions, fields, suggestions, threads, Activity and Word file; drafted documents stay | legal-template.delete.r.what-a-delete-takes | n/a: no code yet |
| legal-template.delete.t.deleted | screen.template-delete-dialog.delete | <name> deleted. Undo | the template is off Templates for everyone; Undo (screen.template-toast.undo), while the message shows for 10 seconds, puts it back where it was, highlighted | legal-template.delete.r.the-template-goes-and-undo-shows | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-delete-retries-and-who-is-told
blocks: [legal-template.delete.r.a-delete-that-stops-part-way]
ask: A delete that stops part way is retried by itself and, when it still cannot finish, the template comes back with a message (your answer of 2026-11-27). How many retries, over how long, before it comes back? And who is sent the message when the person who deleted it has left the page?
options: [up to 3 retries over 10 minutes; then the template comes back and the person who deleted it is told by a message on the Templates list the next time they open it (a notice wherever they are waits for notifications, later) (recommended) | up to 3 retries over 10 minutes; then it comes back, and the message shows only on the template's page, to whoever opens it next | retries for up to 24 hours; then it comes back and the owner and the person who deleted it are told]
recommended: up to 3 retries over 10 minutes; then the template comes back and the person who deleted it is told by a message on the Templates list the next time they open it (a notice wherever they are waits for notifications, later)
default_if_no_answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "up to 3 retries over 10 minutes; then the template comes back and the person who deleted it is told by a message on the Templates list the next time they open it"
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: none
```

Recommended because a short bound brings the template back while the person still remembers the
delete, and the person who pressed Delete is the one who can press it again.

```question
id: q.legal-template-delete-is-for-good
blocks: [legal-template.delete.r.what-a-delete-takes, legal-template.delete~legal-template-version.l.template, legal-template.delete~legal-template-field.l.template, legal-template.delete~legal-template-suggestion.l.template, legal-template.delete~legal-template-comment.l.template, legal-template.delete~legal-template.l.conversation, legal-template.delete~legal-template.s.open-in-word]
ask: A deleted template is removed from Templates for everyone, with Undo while the message shows. What goes with it, and when is it final?
options: [held while the message shows; then gone for good with its versions, fields, suggestions, comments, Activity and Word file; its conversation stays in History; drafted documents untouched; a request that named it says it is no longer available (recommended) | the same, but a Legal Admin can bring it back for 30 days | the same, but its comments and Activity are kept, read only, for the record]
recommended: held while the message shows; then gone for good with its versions, fields, suggestions, comments, Activity and Word file; its conversation stays in History; drafted documents untouched; a request that named it says it is no longer available
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "held while the message shows; then gone for good with its versions, fields, suggestions, comments, Activity and Word file; its conversation stays in History; drafted documents untouched; a request that named it says it is no longer available". Carried by dec.2026-11-27.a-template-delete-is-for-good
```

A one-way door: it decides when stored templates and the people's comments on them are erased for
good. Recommended because the request takes the template off "for everyone" with Undo only while the
message shows, and keeps the documents already drafted; the conversation is a chat of its own, which
History keeps.

```question
id: q.legal-template-a-gone-template-on-an-open-page
blocks: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends]
ask: A person has a template open, or its row, while someone else deletes it for good; then they type, publish, share, download or delete it too. What happens?
options: [the call is refused and changes nothing, and the page shows This template has been deleted. with the way back (recommended) | the page keeps working until it is reloaded, and the calls fail with a general error]
recommended: the call is refused and changes nothing, and the page shows This template has been deleted. with the way back
default_if_no_answer: the call is refused and changes nothing, and the page shows This template has been deleted. with the way back
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the call is refused and changes nothing, and the page shows This template has been deleted. with the way back"
```

```question
id: q.legal-template-delete-stops-part-way
blocks: [legal-template.delete.r.a-delete-that-stops-part-way]
ask: A delete removes the template and its versions, suggestions, threads and Word file. One part fails (SharePoint does not answer). What then?
options: [retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again (recommended) | bring it back at once with a message | leave what is left and say nothing]
recommended: retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again
default_if_no_answer: retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again"
```
