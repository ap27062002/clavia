---
id: legal-template.edit-with-chat
kind: action
thing: legal-template
verb: update
title: Change a template by asking Clavia in its conversation
feature: feat.template-edit-with-chat.scope.asks
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.composer.send]
started_by: []
touches: [legal-template-version.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.title, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [chat-thread, legal-template-field]
ours: no-code-yet
status: draft
old_ids: [legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions -> legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft]
---

# Change a template by asking Clavia in its conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-edit-with-chat.md](../../answers/legal-template-edit-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Edit with Chat on the template page opens the template's conversation with the template beside it
(chat-thread.template-thread, the Playbook way). There the template's owner, a Legal Admin, or a
person shared on it as Editor types what to change, in plain words. Clavia works on the draft as it
stands when the message is sent, makes the change in the template beside the chat, and replies with
what it changed. Every change goes into the draft (legal-template.r.every-change-goes-into-the-draft),
and each reply that changes the draft also saves a new numbered version, marked as made by Clavia
(legal-template-version.r.each-clavia-change-saves-a-version); Intake keeps using the published
version until someone publishes. Whichever of the three asks, the change goes straight into the draft
and never waits for anyone to accept it (dec.2026-11-27.editors-edit-the-draft-directly). Edit with
Chat works in both of the company's edit modes. In Clavia mode it is one of two ways to change the
content, beside typing in Clavia's own .docx editor; in Word mode, where the content is read only in
Clavia, it is the only way to change the content from Clavia, fields included, and its changes sync live
into an open Word file (legal-template.edit-with-chat.r.works-in-both-edit-modes). A small change runs three steps; a change of scope (a new clause, another
jurisdiction, a translation) runs all six, as legal-template.rework-with-chat. Commenters read the
conversation and cannot send. Nothing of this is built (`ours: no-code-yet`).

Field changes are made by legal-template-field.add, .rename and .delete, and detail changes by
legal-template.set-detail and legal-template.set-placeholder-style, each started from here, for an
Editor as for the owner. What every flow shares (never
publishing or managing a template, acting with the asker's rights, a person's words winning in the
paragraph both touched, the question card's template words, suggestions after a reply) is on
`conv.template-drafting`.

## 2. Rules

### Who may ask, and when nothing can change

#### legal-template.edit-with-chat.r.who-may-send · Only the owner, Legal Admins and Editors may send
**If** a person who is not the template's owner, a Legal Admin, or shared on it as Editor (Admin or Contributor in chat share) tries to send a message in the template's conversation, **then the system shall** not send it, and change nothing; a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.edit-with-chat.r.who-may-send
ears: unwanted
uses: [legal-template.c.may-change, legal-template.f.shared-with, legal-template.f.owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.nora-reads-as-a-commenter, legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share)."
```

#### legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the template as Commenter, **the system shall** show them the conversation to read, keep its box closed to typing, and show in the box "You can comment on this template but not change it." (legal-template.edit-with-chat.t.commenter-box).

```rule
id: legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send
ears: state
uses: [legal-template.c.may-comment, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.nora-reads-as-a-commenter]
sources:
  - pm:request-2026-11-26-templates.md "The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says"
  - pm:request-2026-11-26-templates.md "You can comment on this template but not change it."
```

#### legal-template.edit-with-chat.r.an-archived-template-takes-no-change · An archived template's conversation takes no change
**If** the template is archived, **then the system shall** change nothing from its conversation: Edit with Chat is not offered (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat), the conversation can still be read from History, and its box says "This template is archived. Restore it to a draft to change it." (legal-template.edit-with-chat.t.archived-box), with no send.

```rule
id: legal-template.edit-with-chat.r.an-archived-template-takes-no-change
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.f.status, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.the-archived-dpa, legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Edit with Chat is not offered; the conversation can be read from History, and the box says"
  - pm:request-2026-11-26-templates.md "This template is archived. Restore it to a draft to change it."
```

#### legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change · A deleted template's conversation takes no change
**If** the template beside the conversation is deleted, **then the system shall** change nothing from that conversation: it reads as before, and the box says "This template was deleted."; the person may still send, and Clavia answers with no context of the deleted template. The conversation itself stays in History (legal-template.delete.r.what-a-delete-takes): it stays in the History of every person who had it when the template was deleted (the people who read it while the template lived, chat-thread.r.a-templates-conversation-is-read-by-its-templates-people), and they read it and send in it as before, with no context of the deleted template (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people).

```rule
id: legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change
ears: unwanted
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: [deleted-link]
states: []
level: edge
status: decided
questions: [q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation]
decision: dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people
examples: [legal-template.edit-with-chat.x.the-nda-is-deleted-while-matt-types]
sources:
  - pm:answers.md "the conversation reads as before and the box says This template was deleted.; the person may still send, and Clavia answers with no context of the deleted template"
  - pm:answers.md "it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context"
  - pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed."
```

#### legal-template.edit-with-chat.r.the-owner-and-share-list-are-left-alone · Edit with Chat never touches the owner or the share list
**When** Clavia changes a template from its conversation, **the system shall** leave its owner and its share list as they are, whoever asks and whatever is asked; an ask to change either gets the words of conv.template-drafting.r.never-publishes-or-manages-a-template.

```rule
id: legal-template.edit-with-chat.r.the-owner-and-share-list-are-left-alone
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.asked-to-publish-share-and-change-the-owner]
sources:
  - pm:request-2026-11-26-templates.md "and never changes its owner or its status."
  - pm:request-2026-11-26-templates.md "A template's owner can't be changed."
```

### Where Clavia's change lands

#### legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat · Changes go to the template open beside the chat
**When** a conversation is the conversation of several templates (one Upload or Extract chat made them), **the system shall** make every change asked there to the template open beside the chat, never to another of them, whichever was made last.

```rule
id: legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat
ears: event
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.the-order-form-is-beside-the-chat]
sources:
  - pm:request-2026-11-26-templates.md "and Clavia's changes go to the template open beside the chat. (Fixes the design, which changed the last template made.)"
  - pm:request-2026-11-26-templates.md "When that chat made several templates, it opens with this template beside it, and changes go to it."
```

#### legal-template.edit-with-chat.r.the-template-beside-shows-the-change · The template beside the chat shows the change, saved as a new version
**When** Clavia has made a change, **the system shall** save it as a new version marked as made by Clavia, not in use (legal-template-version.r.each-clavia-change-saves-a-version), bring the template beside the chat back to its latest draft (if an older version was on show), highlight the place that changed and scroll it into view.

```rule
id: legal-template.edit-with-chat.r.the-template-beside-shows-the-change
ears: event
uses: [legal-template.f.blocks, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.made-by, legal-template-version.f.number, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.an-agent-change-saves-a-version
questions: []
examples: [legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "The template beside the chat returns to the latest draft; the changed place is highlighted and scrolled into view."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

#### legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft · An owner's or Legal Admin's ask changes the draft directly
**When** the person asking is the template's owner or a Legal Admin (legal-template.c.may-change), **the system shall** make the change in the draft directly, move Last updated, mark each waiting suggestion whose text it changed (legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text), and end each reply that changed something with "Saved in the draft, not yet published." (legal-template.edit-with-chat.t.saved-in-the-draft).

```rule
id: legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Each reply that changed something ends:"
  - pm:request-2026-11-26-templates.md "Saved in the draft, not yet published."
  - pm:request-2026-11-26-templates.md "an Owner's or Legal Admin's ask in chat changes the draft directly"
```

#### legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft · An Editor's ask changes the draft and saves a version, as anyone's does
**When** the person asking is an Editor of the template (legal-template.c.may-change), **the system shall** make the change in the draft directly, as for the owner or a Legal Admin (legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft): move Last updated, save a new version marked as made by Clavia (legal-template-version.r.each-clavia-change-saves-a-version, legal-template-version.r.an-editors-ask-of-clavia-saves-a-version), and end the reply as legal-template.edit-with-chat.r.the-ending-of-an-editors-reply says; no part of the change waits as a suggested change (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion).

```rule
id: legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.f.last-updated, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.edit-with-chat.x.matt-asks-to-shorten-the-indemnity]
sources:
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

Before 27 Nov this rule was legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft: the
request left the draft alone on an Editor's ask and made each change a suggestion for the owner or a Legal
Admin to accept. dec.2026-11-27.editors-edit-the-draft-directly ended that.

#### legal-template.edit-with-chat.r.the-ending-of-an-editors-reply · How a reply to an Editor ends
**When** Clavia replies to an Editor of the template in its conversation after a change, **the system shall** end a reply in a B10.3 shape (a reword, a field, a rename and the like) as it ends anyone's, with "Saved in the draft, not yet published." (legal-template.edit-with-chat.t.saved-in-the-draft), and a reply shaped as after drafting (B2.9, such as another jurisdiction with Change this one) with B4.2's next step, "…and the owner or a Legal Admin can publish it.", since an Editor does not publish.

```rule
id: legal-template.edit-with-chat.r.the-ending-of-an-editors-reply
ears: event
uses: [legal-template.c.may-change, legal-template.f.owner, legal-template.c.may-manage]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: [q.legal-template-the-ending-of-an-editors-reply]
examples: [legal-template.edit-with-chat.x.matt-asks-to-shorten-the-indemnity, conv.template-drafting.x.the-reply-ending-for-an-editor]
sources:
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
  - pm:request-2026-11-26-templates.md "Saved in the draft, not yet published."
  - pm:request-2026-11-26-templates.md "(When the person is not the owner, e.g. an Editor in Edit with Chat: "
  - pm:request-2026-11-26-templates.md "…and the owner or a Legal Admin can publish it."
```

The request ended a B10.3-shaped reply to an Editor with "Suggested for <owner> to review.", and
q.legal-template-the-ending-of-an-editors-reply chose that line for it. Since an Editor's ask no longer
lands as suggestions, that line ended on 27 Nov under dec.2026-11-27.editors-edit-the-draft-directly; the
B4.2 next step still holds.

#### legal-template.edit-with-chat.r.works-in-both-edit-modes · Edit with Chat works in both edit modes; in Word mode it is Clavia's only way to change the content
**When** the template's owner, a Legal Admin or an Editor asks for a change in the template's conversation, **the system shall** make it whichever edit mode the company has set; **while** that mode is Word (legal-template.c.wording-is-edited-in-word), where the content is read only in Clavia (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), it shall still make content changes asked there, the wording, fields and placeholders included (a field in Clavia comes through the chat, not the template's own controls), and sync them live into a Word file someone has open (legal-template.edit-with-chat.r.while-someone-has-it-open-in-word).

```rule
id: legal-template.edit-with-chat.r.works-in-both-edit-modes
ears: complex
uses: [legal-template.c.wording-is-edited-in-word, legal-template.c.may-change, legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
questions: []
examples: [legal-template.edit-with-chat.x.matt-adds-a-field-in-word-mode]
sources:
  - pm:request-2026-11-26-templates.md "But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
  - pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls."
  - pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent."
```

#### legal-template.edit-with-chat.r.a-small-change-runs-three-steps · A small change runs three steps; a change of scope runs all six
**When** the ask is a small change (a rename, rewording one clause), **the system shall** run only Understand, Draft and Check (conv.template-drafting.r.every-flow-runs-its-steps); **when** the ask is a change of scope (add a clause, change the jurisdiction, make a version for another country, translate), it shall start legal-template.rework-with-chat, which runs all six on the part it touches.

```rule
id: legal-template.edit-with-chat.r.a-small-change-runs-three-steps
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.edit-with-chat.x.make-confidentiality-mutual, legal-template.rework-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "A small change (rename, reword one clause): Understand, Draft, Check. A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.edit-with-chat.r.the-working-steps-of-edit · The working steps of an edit
**While** Clavia makes a change, **the system shall** show the working steps "Read <name>", "Found <section or field>" and "Changed N paragraphs".

```rule
id: legal-template.edit-with-chat.r.the-working-steps-of-edit
ears: state
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Clavia understands plain words; these are the cases it must handle. Steps:"
  - pm:request-2026-11-26-templates.md "Found <section or field>"
  - pm:request-2026-11-26-templates.md "Changed N paragraphs"
```

### What Clavia does with each kind of ask

#### legal-template.edit-with-chat.r.ask-reword-a-clause · Reword a clause
**When** the person asks to reword a clause ("make confidentiality mutual", "shorten the indemnity"), **the system shall** rewrite that clause only, in the template's language and jurisdiction, and reply "Changed **<section>**: <one-line summary of what changed>." (legal-template.edit-with-chat.t.changed-a-section).

```rule
id: legal-template.edit-with-chat.r.ask-reword-a-clause
ears: event
uses: [legal-template.f.blocks, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.make-confidentiality-mutual, legal-template.edit-with-chat.x.matt-asks-to-shorten-the-indemnity]
sources:
  - pm:request-2026-11-26-templates.md "Rewrites that clause only, in the template's language and jurisdiction"
  - pm:request-2026-11-26-templates.md "<one-line summary of what changed>."
```

#### legal-template.edit-with-chat.r.ask-remove-a-section · Remove a section
**When** the person asks to remove a section, **the system shall** remove its heading and its paragraphs, remove too each field used only there (legal-template-field.delete), and reply "Removed **<heading>** and its N paragraphs. <Fields> were only used there and are removed too." (legal-template.edit-with-chat.t.removed-a-section).

```rule
id: legal-template.edit-with-chat.r.ask-remove-a-section
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.remove-the-publicity-section]
sources:
  - pm:request-2026-11-26-templates.md "Removes the heading and its paragraphs; fields used only there are removed too"
  - pm:request-2026-11-26-templates.md "and its N paragraphs. <Fields> were only used there and are removed too."
```

#### legal-template.edit-with-chat.r.ask-move-a-section · Move a section
**When** the person asks to move a section, **the system shall** move it, and reply "Moved **<heading>** after **<heading>**." (legal-template.edit-with-chat.t.moved-a-section).

```rule
id: legal-template.edit-with-chat.r.ask-move-a-section
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.remove-the-publicity-section]
sources:
  - pm:request-2026-11-26-templates.md "Moved **<heading>** after **<heading>**."
```

#### legal-template.edit-with-chat.r.ask-add-a-field · Add a field
**When** the person asks to add a field ("add a field for the notice address"), **the system shall** start legal-template-field.add with the placeholder where it belongs, or, with no clear place, in the most relevant paragraph, saying which; and reply "Added **[Notice address]** in **<section>**." (legal-template.edit-with-chat.t.added-a-field).

```rule
id: legal-template.edit-with-chat.r.ask-add-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Puts the placeholder where it belongs; if there is no clear place, adds it to the most relevant paragraph and says which"
```

#### legal-template.edit-with-chat.r.ask-rename-a-field · Rename a field
**When** the person asks to rename a field, **the system shall** start legal-template-field.rename, renaming it in every place, and reply "Renamed [Counterparty] to [Other party] in N places." (legal-template.edit-with-chat.t.renamed-a-field).

```rule
id: legal-template.edit-with-chat.r.ask-rename-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Renames it everywhere"
  - pm:request-2026-11-26-templates.md "Renamed [Counterparty] to [Other party] in N places."
```

#### legal-template.edit-with-chat.r.ask-remove-a-field · Remove a field: Clavia asks what stands instead
**When** the person asks to remove a field, **the system shall** first ask, on one needed question card (kind.template-card.replace-a-field), "What should stand where [<field>] was?" (legal-template.edit-with-chat.t.what-should-stand) with Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4's words, not B3.4's shorter Its name as text · A value you type · Remove the sentence), and then start legal-template-field.delete with that answer standing in each place.

```rule
id: legal-template.edit-with-chat.r.ask-remove-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.edit-with-chat.x.remove-the-region-field]
sources:
  - pm:request-2026-11-26-templates.md "Asks what should stand instead (question card, §B10.4)"
  - pm:request-2026-11-26-templates.md "What should stand where [<field>] was?"
  - pm:request-2026-11-26-templates.md "Its name as plain text · A value you type (Something else) · Remove the sentence it's in."
  - pm:answers.md "B10.4 for Replace a field and the Undo clash"
```

#### legal-template.edit-with-chat.r.ask-turn-text-into-a-field · Turn written text into a field
**When** the person asks to turn written text into a field ("make the 30 days to pay a field"), **the system shall** start legal-template-field.add with a new field standing in every place the matching value is written, and reply "**[Payment days]** now stands where 30 days was, in 2 places." (legal-template.edit-with-chat.t.turned-into-a-field).

```rule
id: legal-template.edit-with-chat.r.ask-turn-text-into-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Replaces every matching value with a new field"
  - pm:request-2026-11-26-templates.md "now stands where 30 days was, in 2 places."
```

#### legal-template.edit-with-chat.r.ask-write-a-value-in · Write a value in
**When** the person asks to write a value in ("write England and Wales into governing law"), **the system shall** put the value in every place of the field and start legal-template-field.delete for the field, and reply "Governing law now reads England and Wales; the field is gone." (legal-template.edit-with-chat.t.wrote-a-value-in).

```rule
id: legal-template.edit-with-chat.r.ask-write-a-value-in
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Replaces the field with the value everywhere"
  - pm:request-2026-11-26-templates.md "Governing law now reads England and Wales; the field is gone."
```

#### legal-template.edit-with-chat.r.ask-change-a-written-value · Change a written value
**When** the person asks to change a value written in the wording ("make the cap 24 months"), **the system shall** change it, and reply "Liability cap is now 24 months of fees." (legal-template.edit-with-chat.t.changed-a-value).

```rule
id: legal-template.edit-with-chat.r.ask-change-a-written-value
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.make-the-cap-24-months]
sources:
  - pm:request-2026-11-26-templates.md "Liability cap is now 24 months of fees."
```

#### legal-template.edit-with-chat.r.ask-rename-the-template · Rename the template; a published name is never taken twice
**When** the person asks to rename the template, **the system shall** rename it and reply "Renamed to **<name>**." (legal-template.edit-with-chat.t.renamed-template). A template that is not Published keeps the new name whatever other templates are called, and Publish checks it (legal-template.update.r.when-a-new-name-is-checked); **if** the template is Published and the new name is another Published template's name (legal-template.c.name-is-free, legal-template.update.r.renaming-a-published-template), **then the system shall** refuse the rename at once and reply "<name> is already a published template's name. Pick another." (legal-template.edit-with-chat.t.name-taken).

```rule
id: legal-template.edit-with-chat.r.ask-rename-the-template
ears: complex
uses: [legal-template.f.title, legal-template.c.name-is-free]
cases: [bad-input]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-when-a-new-name-is-checked, q.legal-template-renaming-a-published-template]
examples: [legal-template.edit-with-chat.x.rename-to-a-taken-name, legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Renames it (published names must be unique: a clash is refused)"
  - pm:request-2026-11-26-templates.md "is already a published template's name. Pick another."
  - pm:answers.md "the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name"
  - pm:answers.md "renaming a Published template to another Published template's name is refused at once"
```

#### legal-template.edit-with-chat.r.ask-change-a-detail · Change Type, Language, Jurisdiction or Placeholder Style
**When** the person asks to change the Type, Language, Jurisdiction or Placeholder Style, **the system shall** set it as Details does, by starting legal-template.set-detail or legal-template.set-placeholder-style, and reply "Type set to DPA." and the like (legal-template.edit-with-chat.t.detail-set); **when** the new Language is not the language the wording is in, it shall first ask, on a needed question card (kind.template-card.translate-or-only-the-label), "The wording is in English. Translate it into German, make it bilingual, or only change the label?" (legal-template.edit-with-chat.t.translate-or-label): Translate and make it bilingual go on as legal-template.rework-with-chat.r.ask-translate-or-bilingual, and only the label sets Language alone.

```rule
id: legal-template.edit-with-chat.r.ask-change-a-detail
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.set-the-language-to-german]
sources:
  - pm:request-2026-11-26-templates.md "Sets it, as in Details"
  - pm:request-2026-11-26-templates.md "Language: setting it to another language than the wording is in asks first:"
  - pm:request-2026-11-26-templates.md "The wording is in English. Translate it into German, make it bilingual, or only change the label?"
```

#### legal-template.edit-with-chat.r.ask-several-changes · Several changes in one message
**When** one message asks several changes, **the system shall** make all of them, each as its own row of this section says, and reply with one line per change; a change that its row refuses (a taken name) is said in its own line, and the other changes are still made.

```rule
id: legal-template.edit-with-chat.r.ask-several-changes
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Does all of them; lists each"
  - pm:request-2026-11-26-templates.md "One line per change"
```

#### legal-template.edit-with-chat.r.ask-a-question-about-the-template · A question about the template is answered; nothing changes
**When** the person asks a question about the template ("what's our cap?", "where's the governing law?"), **the system shall** answer it, highlight the place in the template beside the chat, change nothing, and end the reply with no "Saved…" line.

```rule
id: legal-template.edit-with-chat.r.ask-a-question-about-the-template
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.whats-our-cap]
sources:
  - pm:request-2026-11-26-templates.md "Answers; highlights the place; changes nothing"
  - pm:request-2026-11-26-templates.md "Answer, no"
```

#### legal-template.edit-with-chat.r.ask-use-a-files-wording · Use a file's wording
**When** the person attaches a file and asks to use some of its wording ("use the termination clause from this"), **the system shall** read the file (PDF, DOC or DOCX), take only what is asked, make its deal values fields (conv.template-drafting.r.never-keeps-deal-values), and reply as for a reword, or as for an added clause when it adds one.

```rule
id: legal-template.edit-with-chat.r.ask-use-a-files-wording
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.use-the-termination-clause-from-this]
sources:
  - pm:request-2026-11-26-templates.md "Reads it (PDF, DOC, DOCX); takes what is asked; deal values become fields"
  - pm:request-2026-11-26-templates.md "As for a reword or add"
```

#### legal-template.edit-with-chat.r.ask-undo · Undo puts back Clavia's last change, unless someone changed it since
**When** the person asks to undo ("undo that", "put it back"), **the system shall** put the draft back as it was before Clavia's last change and reply "Put back <section> as it was." (legal-template.edit-with-chat.t.put-back); **if** someone has changed those paragraphs since, **then the system shall** first ask, on one needed question card (kind.template-card.whose-words), "<Name> changed <section> since. Which should stay?" (legal-template.edit-with-chat.t.whose-words), Their words (Recommended) · The version before my change (B10.4's words).

```rule
id: legal-template.edit-with-chat.r.ask-undo
ears: complex
uses: [legal-template.f.blocks]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.edit-with-chat.x.undo-after-roger-typed]
sources:
  - pm:request-2026-11-26-templates.md "Puts back the draft as it was before Clavia's last change, if nobody has changed those paragraphs since; otherwise asks which to keep"
  - pm:request-2026-11-26-templates.md "Put back <section> as it was."
  - pm:request-2026-11-26-templates.md "changed <section> since. Which should stay?"
  - pm:answers.md "B10.4 for Replace a field and the Undo clash, with "
```

#### legal-template.edit-with-chat.r.ask-unclear-which-clause-or-field · Unclear which clause or field: Clavia asks which
**When** a change could apply to more than one place, **the system shall** ask, on one needed question card (kind.template-card.which-part), "Which section do you mean?" (legal-template.edit-with-chat.t.which-section), with up to four likely sections by name and Something else, and change nothing until it is answered.

```rule
id: legal-template.edit-with-chat.r.ask-unclear-which-clause-or-field
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.which-notice-period]
sources:
  - pm:request-2026-11-26-templates.md "Which section do you mean?"
  - pm:request-2026-11-26-templates.md "up to four likely sections by name, + Something else."
```

#### legal-template.edit-with-chat.r.ask-make-a-document · Make a document: nothing is done to the template
**If** the person asks for a document from the template ("draft one for Brightwell"), **then the system shall** do nothing to the template and reply "This chat changes the template. To make a document from it, use Use Template once it's published." (legal-template.edit-with-chat.t.make-a-document).

```rule
id: legal-template.edit-with-chat.r.ask-make-a-document
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-words-that-name-use-template]
examples: [legal-template.edit-with-chat.x.draft-one-for-brightwell, legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Does nothing to the template"
  - pm:request-2026-11-26-templates.md "This chat changes the template. To make a document from it, use Use Template once it's published."
  - pm:answers.md "keep the request's words; Use Template is the Intake part's screen, as it already stands"
```

#### legal-template.edit-with-chat.r.ask-something-unrelated · Something unrelated: nothing is done
**If** the person asks something unrelated to the template ("review this NDA"), **then the system shall** do nothing and reply "This chat changes the <name> template. For that, start a new chat." (legal-template.edit-with-chat.t.something-unrelated).

```rule
id: legal-template.edit-with-chat.r.ask-something-unrelated
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.draft-one-for-brightwell]
sources:
  - pm:request-2026-11-26-templates.md "This chat changes the <name> template. For that, start a new chat."
```

#### legal-template.edit-with-chat.r.ask-something-clavia-never-does · Publish, approval, archive, delete, share, owner or status: Clavia does nothing
**If** the person asks Clavia to publish, send for approval, archive, delete, share, change the owner or change the status, **then the system shall** do nothing and reply with who can do it and where, as conv.template-drafting.r.never-publishes-or-manages-a-template says, in the words of legal-template.edit-with-chat.t.publish-owner, .t.publish-anyone-else, .t.archive-or-delete, .t.share, .t.change-owner and .t.status.

```rule
id: legal-template.edit-with-chat.r.ask-something-clavia-never-does
ears: unwanted
uses: [legal-template.f.status, legal-template.f.owner, legal-template-version.publish, legal-template.archive, legal-template.delete, legal-template.share]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.asked-to-publish-share-and-change-the-owner, legal-template.edit-with-chat.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "**Publish, send for approval, archive, delete, share, change owner or status**"
```

#### legal-template.edit-with-chat.r.ask-not-understood · Not understood at all: nothing changes
**If** Clavia cannot tell what to change, **then the system shall** change nothing, reply "I couldn't tell what to change. Say which clause or field, and what it should say." (legal-template.edit-with-chat.t.not-understood), and offer suggestions under the reply (conv.template-drafting.r.up-to-three-suggestions).

```rule
id: legal-template.edit-with-chat.r.ask-not-understood
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat.x.make-it-better]
sources:
  - pm:request-2026-11-26-templates.md "I couldn't tell what to change. Say which clause or field, and what it should say."
  - pm:request-2026-11-26-templates.md "+ suggestions"
```

### People changing the template while Clavia works

#### legal-template.edit-with-chat.r.while-someone-has-it-open-in-word · Clavia changes the draft at once, with live sync into an open Word file
**While** someone has the template open in Word (legal-template.s.open-in-word), **when** Clavia is to change its draft, **the system shall** make the change at once, sync it into the open Word file, and have the chat say it is done; a paragraph the person is changing in Word at that moment keeps their words (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph, B1.6). This replaces the earlier answer that Clavia waits until Word is closed.

```rule
id: legal-template.edit-with-chat.r.while-someone-has-it-open-in-word
ears: complex
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-clavia-changes-the-draft-while-open-in-word, q.legal-template-what-the-chat-shows-while-clavia-waits-for-word]
examples: [legal-template.edit-with-chat.x.roger-is-in-word-while-grace-asks, legal-template.edit-with-chat.x.matt-adds-a-field-in-word-mode]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the"
  - pm:request-2026-11-26-templates.md "the person's words win in the paragraph both touched, and the reply says"
  - pm:answers.md "every Word case follows Intake's Word behaviour once Intake's update lands"
  - pm:request-2026-11-26-templates.md "Every Word behaviour of templates follows Intake's Word behaviour"
  - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
  - pm:request-2026-11-26-templates.md "the change is made at once and syncs into the open Word file; this replaces the earlier"
```

## 3. Examples

```example
id: legal-template.edit-with-chat.x.make-confidentiality-mutual
rules: [legal-template.edit-with-chat.r.who-may-send, legal-template.edit-with-chat.r.an-archived-template-takes-no-change, legal-template.edit-with-chat.r.the-template-beside-shows-the-change, legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft, legal-template.edit-with-chat.r.a-small-change-runs-three-steps, legal-template.edit-with-chat.r.the-working-steps-of-edit, legal-template.edit-with-chat.r.ask-reword-a-clause, legal-template.edit-with-chat.r.ask-rename-the-template, legal-template.edit-with-chat.r.ask-make-a-document, legal-template.edit-with-chat.r.ask-something-clavia-never-does]
case: happy
states: [legal-template.s.published]
given:
  - "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation
when: Grace types "make confidentiality mutual"
then:
  - the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question
  - the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view
  - the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."
  - read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2
proof: none
```

```example
id: legal-template.edit-with-chat.x.nora-reads-as-a-commenter
rules: [legal-template.edit-with-chat.r.who-may-send, legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send]
case: who-may
states: [legal-template.s.draft]
given:
  - Nora, Non-legal, is shared on "Mutual NDA" as Commenter
when: Nora opens its conversation from History and tries to type, and her browser sends a message by hand
then:
  - she reads every turn; the box says "You can comment on this template but not change it." and takes no typing
  - the call is refused, and the draft does not change
proof: none
```

```example
id: legal-template.edit-with-chat.x.the-archived-dpa
rules: [legal-template.edit-with-chat.r.an-archived-template-takes-no-change]
case: locked
states: [legal-template.s.archived]
given:
  - "DPA (EU)" is archived; Grace opens its conversation from History
when: an Edit with Chat message is sent for it (legal-template.edit-with-chat)
then:
  - the template page offers no Edit with Chat; the box says "This template is archived. Restore it to a draft to change it." and has no send
  - nothing changes; Restore from the template's menu brings it back as a draft
proof: none
```

```example
id: legal-template.edit-with-chat.x.the-nda-is-deleted-while-matt-types
rules: [legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change]
case: deleted-link
states: []
given:
  - Matt Rivera, an Editor, has the Mutual NDA's conversation open
when: Grace deletes Mutual NDA, and Matt then sends "add a non-solicitation clause"
then:
  - the box says "This template was deleted."; nothing is changed or made
  - Matt, an Editor who did not start the chat, had it when Mutual NDA was deleted, so he still reads it and may send: his message is sent, Clavia answers with no context of the deleted template, and the chat stays in his History
  - read back: the conversation in Matt's History after a reload shows his message, Clavia's answer and the same line in the box
proof: none
```

```example
id: legal-template.edit-with-chat.x.asked-to-publish-share-and-change-the-owner
rules: [legal-template.edit-with-chat.r.ask-something-clavia-never-does, legal-template.edit-with-chat.r.the-owner-and-share-list-are-left-alone]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace owns "Mutual NDA"; Matt Rivera is its Editor
when: Grace types "publish it", and Matt types "publish it", "share it with Nora", "make me the owner" and "set it to Published"
then:
  - to Grace: "Use Publish above the template when it reads right."
  - to Matt: "Only Grace or a Legal Admin can publish this template.", "Use Share to add people.", "A template's owner can't be changed.", "Status changes are made from the template's status, not in this chat."
  - nothing is published, shared or changed
  - read back: Mutual NDA after a reload is still a Draft owned by Grace, shared only with Matt
proof: none
```

```example
id: legal-template.edit-with-chat.x.the-order-form-is-beside-the-chat
rules: [legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat]
case: happy
states: [legal-template.s.draft]
given:
  - one Upload chat made "Vendor MSA", "Order Form" and "DPA (EU)", in that order
when: Grace opens Edit with Chat on Order Form and types "rename the Customer field to Client"
then:
  - Order Form's field is renamed; DPA (EU), the last made, is not changed
  - read back: Order Form's Fields tab after a reload lists Client, and DPA (EU) still lists Customer
proof: none
```

```example
id: legal-template.edit-with-chat.x.matt-asks-to-shorten-the-indemnity
rules: [legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft, legal-template.edit-with-chat.r.ask-reword-a-clause, legal-template.edit-with-chat.r.the-ending-of-an-editors-reply]
case: happy
states: [legal-template.s.published]
given:
  - "Customer MSA" is owned by Roger Bennett and published at v4; Matt Rivera, Non-legal, is its Editor
when: Matt types "shorten the indemnity"
then:
  - Clavia shortens the indemnity in the draft at once; nothing waits as a suggestion, and Clavia saves v5, marked as made by Clavia, not in use (legal-template-version.r.an-editors-ask-of-clavia-saves-a-version)
  - the reply reads "Changed Indemnity: …" and ends "Saved in the draft, not yet published.", since a reword is a B10.3 shape
  - read back: Roger, reopening Customer MSA, reads the shorter indemnity in the draft with no suggestion on it, and its Versions list ends at v5, made by Clavia, with v4 still in use
proof: none
```

```example
id: legal-template.edit-with-chat.x.matt-adds-a-field-in-word-mode
rules: [legal-template.edit-with-chat.r.works-in-both-edit-modes, legal-template.edit-with-chat.r.while-someone-has-it-open-in-word]
case: happy
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; "Customer MSA" is owned by Roger Bennett, and Matt Rivera is its Editor
  - Roger has Customer MSA open in Word; on the template page in Clavia the Fields tab offers no Create, Rename or Delete
when: Matt types in the template's conversation "add a field for the notice address"
then:
  - Clavia adds the field [Notice Address] in the draft, saves a version marked as made by Clavia, and the change shows in Roger's open Word file
  - the reply ends "Saved in the draft, not yet published."
  - read back: Matt reloads the template page; the Fields tab lists Notice Address, still with no Create, Rename or Delete
proof: none
```

```example
id: legal-template.edit-with-chat.x.remove-the-publicity-section
rules: [legal-template.edit-with-chat.r.ask-remove-a-section, legal-template.edit-with-chat.r.ask-move-a-section]
case: happy
states: [legal-template.s.draft]
given:
  - "Mutual NDA" has a Publicity section of 2 paragraphs, the only place [Press contact] is used
when: Grace types "remove publicity", then "move Non-solicitation after Confidentiality"
then:
  - the replies read "Removed Publicity and its 2 paragraphs. Press contact was only used there and is removed too." and "Moved Non-solicitation after Confidentiality."
  - read back: the template after a reload has no Publicity section and no Press contact field, and Non-solicitation follows Confidentiality
proof: none
```

```example
id: legal-template.edit-with-chat.x.fields-in-one-message
rules: [legal-template.edit-with-chat.r.ask-several-changes, legal-template.edit-with-chat.r.ask-add-a-field, legal-template.edit-with-chat.r.ask-rename-a-field, legal-template.edit-with-chat.r.ask-turn-text-into-a-field, legal-template.edit-with-chat.r.ask-write-a-value-in]
case: part-done
states: [legal-template.s.draft]
given:
  - "Supply Agreement" holds [Counterparty] in 6 places, "30 days" to pay in 2, and a [Governing law] field
when: Grace types "add a field for the notice address, rename Counterparty to Other party, make the 30 days to pay a field, and write England and Wales into governing law"
then:
  - the reply has one line per change: "Added [Notice address] in Notices.", "Renamed [Counterparty] to [Other party] in 6 places.", "[Payment days] now stands where 30 days was, in 2 places.", "Governing law now reads England and Wales; the field is gone."
  - read back: the Fields tab after a reload lists Notice address, Other party and Payment days, and no Governing law
proof: none
```

```example
id: legal-template.edit-with-chat.x.remove-the-region-field
rules: [legal-template.edit-with-chat.r.ask-remove-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - "DPA (EU)" has a [Region] field in 2 places
when: Grace types "remove the Region field"
then:
  - the card asks "What should stand where [Region] was?" with Its name as plain text · A value you type · Remove the sentence it's in
  - she types "the European Economic Area"; both places now read it
  - read back: the Fields tab after a reload has no Region field
proof: none
```

```example
id: legal-template.edit-with-chat.x.make-the-cap-24-months
rules: [legal-template.edit-with-chat.r.ask-change-a-written-value]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" caps liability at 12 months of fees
when: Grace types "make the cap 24 months"
then:
  - the reply reads "Liability cap is now 24 months of fees." then "Saved in the draft, not yet published."
  - read back: the liability clause after a reload reads 24 months of fees
proof: none
```

```example
id: legal-template.edit-with-chat.x.rename-to-a-taken-name
rules: [legal-template.edit-with-chat.r.ask-rename-the-template]
case: bad-input
states: [legal-template.s.draft, legal-template.s.published]
given:
  - "Mutual NDA (UK)" and "Partner NDA" are published; Grace owns Partner NDA and a never-published draft "Mutual NDA (2)"
when: in Mutual NDA (2)'s conversation Grace types "rename it to Mutual NDA (UK)", and in Partner NDA's conversation she types "rename it to Mutual NDA (UK)"
then:
  - the draft is renamed: "Renamed to Mutual NDA (UK)."; its Publish will refuse the taken name until it is renamed
  - Partner NDA's rename is refused at once: "Mutual NDA (UK) is already a published template's name. Pick another."
  - read back: the Templates list after a reload shows the draft as "Mutual NDA (UK)", the published "Mutual NDA (UK)", and "Partner NDA" unchanged
proof: none
```

```example
id: legal-template.edit-with-chat.x.set-the-language-to-german
rules: [legal-template.edit-with-chat.r.ask-change-a-detail]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" is worded in English, type MSA
when: Grace types "set the type to DPA", then "set the language to German"
then:
  - the first reply reads "Type set to DPA."
  - the second asks "The wording is in English. Translate it into German, make it bilingual, or only change the label?"; she picks only the label
  - read back: Details after a reload show Type DPA and Language German, and the wording is still English
proof: none
```

```example
id: legal-template.edit-with-chat.x.whats-our-cap
rules: [legal-template.edit-with-chat.r.ask-a-question-about-the-template]
case: happy
states: [legal-template.s.published]
given:
  - "Customer MSA" caps liability at 12 months of fees, in clause 9
when: Grace types "what's our cap?"
then:
  - Clavia answers that clause 9 caps it at 12 months of fees and highlights clause 9; the reply has no "Saved…" line
  - read back: the template's Last updated after a reload has not moved
proof: none
```

```example
id: legal-template.edit-with-chat.x.use-the-termination-clause-from-this
rules: [legal-template.edit-with-chat.r.ask-use-a-files-wording]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "Harbor MSA – signed.pdf", whose termination clause names Harbor Retail Ltd and 60 days
when: she types "use the termination clause from this"
then:
  - Clavia takes only the termination clause; "Harbor Retail Ltd" becomes [Customer], and the reply reads as for a reword: "Changed Termination: …"
  - read back: the template's termination clause after a reload holds no "Harbor"
proof: none
```

```example
id: legal-template.edit-with-chat.x.undo-after-roger-typed
rules: [legal-template.edit-with-chat.r.ask-undo]
case: same-time
states: [legal-template.s.draft]
given:
  - Clavia's last change, on Grace's ask, rewrote Indemnity; Roger Bennett has since typed in its second paragraph
when: Grace types "undo that"
then:
  - the card asks "Roger Bennett changed Indemnity since. Which should stay?" with Their words (Recommended) and the version before Clavia's change
  - she picks the version before; the reply reads "Put back Indemnity as it was."
  - had nobody changed it since, it would be put back with no card
  - read back: Indemnity after a reload reads as it did before Clavia's change
proof: none
```

```example
id: legal-template.edit-with-chat.x.which-notice-period
rules: [legal-template.edit-with-chat.r.ask-unclear-which-clause-or-field]
case: bad-input
states: [legal-template.s.draft]
given:
  - "Supply Agreement" has a notice period in Termination, Renewal and Notices
when: Grace types "make the notice period 60 days"
then:
  - the card asks "Which section do you mean?" with Termination, Renewal, Notices and Something else; nothing changes until she answers
  - read back: after she picks Renewal, the template after a reload has 60 days in Renewal only
proof: none
```

```example
id: legal-template.edit-with-chat.x.draft-one-for-brightwell
rules: [legal-template.edit-with-chat.r.ask-make-a-document, legal-template.edit-with-chat.r.ask-something-unrelated]
case: bad-input
states: [legal-template.s.published]
given:
  - Grace is in the conversation of "Customer MSA"
when: she types "draft one for Brightwell", then "review this NDA"
then:
  - the replies read "This chat changes the template. To make a document from it, use Use Template once it's published." and "This chat changes the Customer MSA template. For that, start a new chat."
  - nothing changes
proof: none
```

```example
id: legal-template.edit-with-chat.x.make-it-better
rules: [legal-template.edit-with-chat.r.ask-not-understood]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace is in the conversation of "Mutual NDA"
when: she types "hmm, better"
then:
  - the reply reads "I couldn't tell what to change. Say which clause or field, and what it should say." with suggestions under it; nothing changes
proof: none
```

```example
id: legal-template.edit-with-chat.x.roger-is-in-word-while-grace-asks
rules: [legal-template.edit-with-chat.r.while-someone-has-it-open-in-word]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - Roger Bennett has "Customer MSA" open in Word
when: Grace asks Clavia "make the cap 24 months"
then:
  - Clavia makes the cap 24 months in the draft at once, the change shows in Roger's open Word file, and the reply says it is done
  - Roger's own words stay in the paragraph he was changing at that moment
  - read back: Grace reloads the template page; the draft holds the 24-month cap, and Roger's Word file shows it too
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.edit-with-chat~legal-template-version.l.template | legal-template-version.l.template | keep | each reply that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | decided | see legal-template-version.r.each-clavia-change-saves-a-version |

An edit also changes the template's draft wording, its name and its Last updated, and no other link it
holds; its owner and share list stay as they are (legal-template.edit-with-chat.r.the-owner-and-share-list-are-left-alone).
Field, detail and suggestion changes are their own actions, each with its own ripple table.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.edit-with-chat~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | someone has the template open in Word when Clavia changes its draft: the change is made at once and syncs into their open Word file, and a paragraph they are changing at that moment keeps their words | legal-template.edit-with-chat.r.while-someone-has-it-open-in-word | decided | see legal-template.edit-with-chat.r.while-someone-has-it-open-in-word |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.edit-with-chat.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.edit-with-chat.k.copy | copy | n/a: an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.rework-with-chat |
| legal-template.edit-with-chat.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat.k.who-may | who-may | legal-template.edit-with-chat.r.who-may-send |
| legal-template.edit-with-chat.k.server-check | server-check | legal-template.edit-with-chat.r.who-may-send |
| legal-template.edit-with-chat.k.time | time | n/a: the change is made when Clavia's reply ends; nothing waits on a clock |
| legal-template.edit-with-chat.k.part-done | part-done | legal-template.edit-with-chat.r.ask-several-changes |
| legal-template.edit-with-chat.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.edit-with-chat.k.changed-while-open | changed-while-open | conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent |
| legal-template.edit-with-chat.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.edit-with-chat.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat.r.ask-not-understood |
| legal-template.edit-with-chat.k.deleted-link | deleted-link | legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.edit-with-chat.k.read-cap | read-cap | n/a: an edit reads the one template it changes, whole, and the one file attached to the message |
| legal-template.edit-with-chat.k.outside-value | outside-value | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.edit-with-chat.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.edit-with-chat.t.commenter-box | screen.composer.box | You can comment on this template but not change it. | the box of a Commenter takes no typing; comments are made on the template page (screen.template-page.comment-on-selection) | legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send | yes |
| legal-template.edit-with-chat.t.archived-box | screen.composer.box | This template is archived. Restore it to a draft to change it. | nothing can be sent; Restore in the template's menu (screen.template-page.restore) brings it back as a draft, for its owner or a Legal Admin | legal-template.edit-with-chat.r.an-archived-template-takes-no-change | yes |
| legal-template.edit-with-chat.t.saved-in-the-draft | screen.bot-turn | Saved in the draft, not yet published. | the change is in the draft and saved as a new version marked as made by Clavia, not in use; Intake keeps using the published version until Publish | legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft | yes |
| legal-template.edit-with-chat.t.changed-a-section | screen.bot-turn | Changed <section>: <one-line summary of what changed>. | that clause only was rewritten, in the template's language and jurisdiction | legal-template.edit-with-chat.r.ask-reword-a-clause | yes |
| legal-template.edit-with-chat.t.removed-a-section | screen.bot-turn | Removed <heading> and its N paragraphs. <Fields> were only used there and are removed too. | the heading, its paragraphs and the fields used only there are gone from the draft | legal-template.edit-with-chat.r.ask-remove-a-section | yes |
| legal-template.edit-with-chat.t.moved-a-section | screen.bot-turn | Moved <heading> after <heading>. | the section now sits after the named one | legal-template.edit-with-chat.r.ask-move-a-section | yes |
| legal-template.edit-with-chat.t.added-a-field | screen.bot-turn | Added [Notice address] in <section>. | a new field stands in that section; with no clear place, the reply names the paragraph it chose | legal-template.edit-with-chat.r.ask-add-a-field | yes |
| legal-template.edit-with-chat.t.renamed-a-field | screen.bot-turn | Renamed [Counterparty] to [Other party] in N places. | the field and every place of it carry the new name | legal-template.edit-with-chat.r.ask-rename-a-field | yes |
| legal-template.edit-with-chat.t.what-should-stand | screen.question-card | What should stand where [<field>] was? | asked before a field is removed; its options are its name as plain text, a value typed, or removing the sentence, in B10.4's words, not B3.4's (the title is the same in both) | legal-template.edit-with-chat.r.ask-remove-a-field | yes |
| legal-template.edit-with-chat.t.turned-into-a-field | screen.bot-turn | [Payment days] now stands where 30 days was, in 2 places. | every place the value was written now holds the new field | legal-template.edit-with-chat.r.ask-turn-text-into-a-field | yes |
| legal-template.edit-with-chat.t.wrote-a-value-in | screen.bot-turn | Governing law now reads England and Wales; the field is gone. | the value is written in every place and the field is deleted | legal-template.edit-with-chat.r.ask-write-a-value-in | yes |
| legal-template.edit-with-chat.t.changed-a-value | screen.bot-turn | Liability cap is now 24 months of fees. | the written value is changed where it stands | legal-template.edit-with-chat.r.ask-change-a-written-value | yes |
| legal-template.edit-with-chat.t.renamed-template | screen.bot-turn | Renamed to <name>. | the template's name is changed in the list, the header and the document | legal-template.edit-with-chat.r.ask-rename-the-template | yes |
| legal-template.edit-with-chat.t.name-taken | screen.bot-turn | <name> is already a published template's name. Pick another. | a Published template's rename to another Published template's name is refused at once and the name stays; a template that is not Published keeps the new name, and Publish checks it | legal-template.edit-with-chat.r.ask-rename-the-template | yes |
| legal-template.edit-with-chat.t.detail-set | screen.bot-turn | Type set to DPA. | the detail is set as in Details, and Details shows it | legal-template.edit-with-chat.r.ask-change-a-detail | yes |
| legal-template.edit-with-chat.t.translate-or-label | screen.question-card | The wording is in English. Translate it into German, make it bilingual, or only change the label? | asked before Language is set to a language the wording is not in; only the label changes Language alone | legal-template.edit-with-chat.r.ask-change-a-detail | yes |
| legal-template.edit-with-chat.t.which-section | screen.question-card | Which section do you mean? | up to four likely sections by name and Something else; nothing changes until it is answered | legal-template.edit-with-chat.r.ask-unclear-which-clause-or-field | yes |
| legal-template.edit-with-chat.t.put-back | screen.bot-turn | Put back <section> as it was. | the section reads as before Clavia's last change | legal-template.edit-with-chat.r.ask-undo | yes |
| legal-template.edit-with-chat.t.whose-words | screen.question-card | <Name> changed <section> since. Which should stay? Their words (Recommended) · The version before my change | asked when someone changed the paragraphs since Clavia's change (legal-template.edit-with-chat.r.ask-undo); B10.4's words are used, not B3.4's "As it was before my change" | kind.template-card.whose-words | yes |
| legal-template.edit-with-chat.t.left-as-the-person-wrote-it | screen.bot-turn | <Section> was left as <person> wrote it. | a person changed the same paragraph while Clavia worked; their words stay, and Clavia's changes elsewhere are kept | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph | yes |
| legal-template.edit-with-chat.t.make-a-document | screen.bot-turn | This chat changes the template. To make a document from it, use Use Template once it's published. | nothing is done to the template; Use Template itself is the Intake part's (section 12 of the request, 2026-11-27), as it already stands; the words are kept, Hitansh Chandra's answer of 2026-11-27 (q.legal-template-words-that-name-use-template) | legal-template.edit-with-chat.r.ask-make-a-document | yes |
| legal-template.edit-with-chat.t.something-unrelated | screen.bot-turn | This chat changes the <name> template. For that, start a new chat. | nothing is done; New Chat in the rail starts another chat | legal-template.edit-with-chat.r.ask-something-unrelated | yes |
| legal-template.edit-with-chat.t.not-understood | screen.bot-turn | I couldn't tell what to change. Say which clause or field, and what it should say. | nothing changes; suggestions show under the reply | legal-template.edit-with-chat.r.ask-not-understood | yes |
| legal-template.edit-with-chat.t.publish-owner | screen.bot-turn | Use Publish above the template when it reads right. | said to the owner or a Legal Admin who asks Clavia to publish; Clavia publishes nothing, and the Publish button is on the template (screen.template-page.publish) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.edit-with-chat.t.publish-anyone-else | screen.bot-turn | Only <owner> or a Legal Admin can publish this template. | said to anyone else who asks; nothing is published | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.edit-with-chat.t.archive-or-delete | screen.bot-turn | Only <owner> or a Legal Admin can do that, from the template's menu. | nothing is archived or deleted; Archive and Delete are in Name ▾ (screen.template-page.archive, screen.template-page.delete) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.edit-with-chat.t.share | screen.bot-turn | Use Share to add people. | no one is added; Share is in the template page's header (screen.template-page.share) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.edit-with-chat.t.change-owner | screen.bot-turn | A template's owner can't be changed. | nothing is changed; no control changes an owner | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.edit-with-chat.t.status | screen.bot-turn | Status changes are made from the template's status, not in this chat. | nothing is changed; the Status row in Details (screen.template-page.detail-status-option) changes it, for the owner or a Legal Admin | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |

## 8. Open questions

```question
id: q.legal-template-who-reads-a-deleted-templates-conversation
blocks: [legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change]
ask: A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals.
options: [it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context (recommended) | only the person who started it keeps it, as any other chat; everyone else loses it at once | the people who had it keep reading it, and nobody may send in it any more]
recommended: it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context". Decided by Hitansh Chandra, 2026-11-27 (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people)
```

Recommended because it is what the answer of 2026-11-27 already lets them do ("the person may still
send"), and nobody loses a conversation they were working in; it is one-way, since it decides who
reads people's words after the record that gave them access is gone.

```question
id: q.legal-template-words-that-name-use-template
blocks: [legal-template.edit-with-chat.r.ask-make-a-document, legal-template.edit-with-chat.t.make-a-document, conv.template-drafting.r.edge-not-a-template]
ask: Two of the request's lines send the person to Use Template: Edit with Chat's reply "This chat changes the template. To make a document from it, use Use Template once it's published.", and the It isn't a template question, "a reusable template, or one document from a template (Use Template)?". On 2026-11-27 Use Template (section 12) went to the Intake part, as it already stands, so no page of Templates draws it. Keep the words?
options: [keep the request's words; Use Template is the Intake part's screen, as it already stands (recommended) | name Intake instead, for example "To make a document from it, start a request in Intake once it's published." | leave the second sentence out of the reply, and ask only "a reusable template, or one document?"]
recommended: keep the request's words; Use Template is the Intake part's screen, as it already stands
default_if_no_answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "keep the request's words; Use Template is the Intake part's screen, as it already stands"
door: two-way
level: edge
who: [product]
status: answered
answer: none
```

Recommended because they are the request's own words, and the screen they name is Intake's as it
already stands (today's Create Draft, screen.template-page.create-draft); the same was asked and kept
for the Settings words (q.legal-template-settings-words-before-settings).

```question
id: q.legal-template-what-the-chat-shows-while-clavia-waits-for-word
blocks: [legal-template.edit-with-chat.r.while-someone-has-it-open-in-word, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word, legal-template.rework-with-chat.r.while-someone-has-it-open-in-word]
ask: For now Clavia waits until the person who has the template open in Word closes it, then makes its change (q.legal-template-clavia-changes-the-draft-while-open-in-word). What does the chat show while Clavia waits, and can the person still send?
options: [the reply says <name> has the template open in Word and Clavia will make the change when Word is closed; the step stays working until then, and the box keeps a new message until the change is made (recommended) | the reply says the template is open in Word and to ask again once it is closed; nothing is kept waiting | the step only shows as working, with no words, until Word is closed]
recommended: the reply says <name> has the template open in Word and Clavia will make the change when Word is closed; the step stays working until then, and the box keeps a new message until the change is made
default_if_no_answer: not the recommended option: Clavia does not wait, there is live sync, Hitansh Chandra on 2026-11-27 - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
door: two-way
level: edge
who: [product]
status: answered
answer: none
```

```question
id: q.legal-template-clavia-changes-the-draft-while-open-in-word
blocks: [legal-template.edit-with-chat.r.while-someone-has-it-open-in-word, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word, legal-template.rework-with-chat.r.while-someone-has-it-open-in-word]
ask: Clavia changes a template's draft (an ask in chat, or a new version from a file) while someone has the template open in Word. What does the Word session see, and what happens to that person's own changes when it closes? This is Clavia against a person, not two people: between two people, legal-template.update.r.two-people-in-one-paragraph keeps the later save of a paragraph; between Clavia and a person, B1.6 has the person's words win in the same paragraph (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph). The recommended option keeps both: the update rule for how Word and the page meet, and B1.6 for a paragraph Clavia and the Word user both changed.
options: [as a change typed on the template page while Word has the file (legal-template.update.r.two-people-in-one-paragraph), except that in a paragraph both changed the Word user's words win (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph) (recommended); Clavia waits until the Word session closes, and the chat says the template is open in Word; Clavia changes the draft and the Word session's later changes go in as they come, the last one winning]
default_if_no_answer: as a change typed on the template page while Word has the file (legal-template.update.r.two-people-in-one-paragraph), except that in a paragraph both changed the Word user's words win (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph)
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: for now, Clavia waits until the person closes Word, then makes its change; every Word case follows Intake's Word behaviour once Intake's update lands — pm:answers.md "for now Clavia waits until the person closes Word, then makes its change". The PM typed "for now a" and the saved row reads it as the waiting option; what the chat shows meanwhile is asked in q.legal-template-what-the-chat-shows-while-clavia-waits-for-word. Decided by Hitansh Chandra, 2026-11-27
```

On 2026-11-27 Hitansh Chandra replaced this "for now" answer with live sync (q.legal-template-what-the-chat-shows-while-clavia-waits-for-word): Clavia changes the draft at once and the change syncs into the open Word file.

```question
id: q.legal-template-the-ending-of-an-editors-reply
blocks: [legal-template.edit-with-chat.r.the-ending-of-an-editors-reply]
ask: An Editor asks Clavia for a change in a template's conversation, and the change lands as suggestions. B10.2 says the reply then ends "Suggested for <owner> to review." B4.2 says a reply ends with the next step, and, "when the person is not the owner, e.g. an Editor in Edit with Chat", with "…and the owner or a Legal Admin can publish it." Which line ends an Editor's reply?
options: [a reply in a B10.3 shape (a reword, a field, a rename and the like) ends "Suggested for <owner> to review."; a reply as after drafting (B2.9, such as another jurisdiction with Change this one) ends with B4.2's next step, "…and the owner or a Legal Admin can publish it." (recommended) | every Editor reply that changed something ends "Suggested for <owner> to review." only | every Editor reply ends with B4.2's next step, then "Suggested for <owner> to review."]
recommended: a reply in a B10.3 shape (a reword, a field, a rename and the like) ends "Suggested for <owner> to review."; a reply as after drafting (B2.9, such as another jurisdiction with Change this one) ends with B4.2's next step, "…and the owner or a Legal Admin can publish it."
default_if_no_answer: a reply in a B10.3 shape (a reword, a field, a rename and the like) ends "Suggested for <owner> to review."; a reply as after drafting (B2.9, such as another jurisdiction with Change this one) ends with B4.2's next step, "…and the owner or a Legal Admin can publish it."
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "a reply in a B10.3 shape (a reword, a field, a rename and the like) ends ". Decided by Hitansh Chandra, 2026-11-27
```

On 2026-11-27 Hitansh Chandra made Editors edit the draft directly (dec.2026-11-27.editors-edit-the-draft-directly), so an Editor's ask no longer lands as suggestions: "Suggested for <owner> to review." ends no reply now, a B10.3-shaped reply to an Editor ends "Saved in the draft, not yet published." as anyone's does, and the B4.2 next step of this answer still holds.

```question
id: q.legal-template-edit-with-chat-after-delete
blocks: [legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change]
ask: A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there?
options: [the conversation reads as before; the box says "This template was deleted." and has no send (recommended); the conversation opens as an ordinary New Chat, and asks there make nothing]
default_if_no_answer: the conversation reads as before; the box says "This template was deleted." and has no send
door: two-way
level: edge
who: [product]
status: answered
answer: the conversation reads as before and the box says This template was deleted., with send kept — pm:answers.md "yes, but conversation can still happen but no context of the deleted template". Decided by Hitansh Chandra, 2026-11-27
```

