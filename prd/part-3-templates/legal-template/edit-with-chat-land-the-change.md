---
id: legal-template.edit-with-chat-land-the-change
kind: action
thing: legal-template
verb: domain
title: Land Clavia's change in the template beside the chat
feature: feat.template-edit-with-chat.scope.asks
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.start-editing-with-chat]
touches: [legal-template-version.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.title, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions -> legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft, legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat -> legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat, legal-template.edit-with-chat.r.the-template-beside-shows-the-change -> legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft -> legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft, legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft -> legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft, legal-template.edit-with-chat.r.the-ending-of-an-editors-reply -> legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply, legal-template.edit-with-chat.r.works-in-both-edit-modes -> legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes, legal-template.edit-with-chat.r.a-small-change-runs-three-steps -> legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps, legal-template.edit-with-chat.r.the-working-steps-of-edit -> legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit, legal-template.edit-with-chat.x.make-confidentiality-mutual -> legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual, legal-template.edit-with-chat.x.the-order-form-is-beside-the-chat -> legal-template.edit-with-chat-land-the-change.x.the-order-form-is-beside-the-chat, legal-template.edit-with-chat.x.matt-asks-to-shorten-the-indemnity -> legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity, legal-template.edit-with-chat.x.matt-adds-a-field-in-word-mode -> legal-template.edit-with-chat-land-the-change.x.matt-adds-a-field-in-word-mode, legal-template.edit-with-chat.t.saved-in-the-draft -> legal-template.edit-with-chat-land-the-change.t.saved-in-the-draft, legal-template.edit-with-chat.r.while-someone-has-it-open-in-word -> legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word, legal-template.edit-with-chat.x.roger-is-in-word-while-grace-asks -> legal-template.edit-with-chat-land-the-change.x.roger-is-in-word-while-grace-asks, legal-template.edit-with-chat~legal-template-version.l.template -> legal-template.edit-with-chat-land-the-change~legal-template-version.l.template, legal-template.edit-with-chat~legal-template.s.open-in-word -> legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word, legal-template.edit-with-chat.r.an-archived-template-takes-no-change -> legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change, legal-template.edit-with-chat.r.the-owner-and-share-list-are-left-alone -> legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone, legal-template.edit-with-chat.x.the-archived-dpa -> legal-template.edit-with-chat-land-the-change.x.the-archived-dpa, legal-template.edit-with-chat.t.archived-box -> legal-template.edit-with-chat-land-the-change.t.archived-box]
---

# Land Clavia's change in the template beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-edit-with-chat-land-the-change.md](../../answers/legal-template-edit-with-chat-land-the-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-edit-with-chat, where Clavia's change lands (the template beside the chat, a new version, the steps a small change shows, an archived template that takes none, and the owner and share list it leaves alone; the two Word rules were removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word) is an action of its own, run by legal-template.start-editing-with-chat; it holds what the run writes.

## 2. Rules

### Where Clavia's change lands

#### legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat · Changes go to the template open beside the chat
**When** a conversation is the conversation of several templates (any chat that made more than one: Describe, Rework, Upload or Extract), **the system shall** make every change asked there to the template open beside the chat, never to another of them, whichever was made last; **if** no template is open beside the chat, **then the system shall** ask on one question card "Which template should I change?", one option per template the chat made, newest first, and Something else, and change nothing until it is answered.

```rule
id: legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat
ears: complex
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: []
states: []
status: decided
decision: dec.2026-12-03.several-templates-in-any-template-chat
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.the-order-form-is-beside-the-chat, legal-template.edit-with-chat-land-the-change.x.nothing-is-beside-the-nda-and-dpa-chat]
sources:
  - pm:request-2026-11-26-templates.md "and Clavia's changes go to the template open beside the chat. (Fixes the design, which changed the last template made.)"
  - pm:request-2026-11-26-templates.md "When that chat made several templates, it opens with this template beside it, and changes go to it."
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Multiple templates possible in any chat, even in describe and rework"
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Yes need to change"
```

Until 2026-12-03 this was stated for one Upload or Extract chat only, as only those made several templates.
Hitansh Chandra let any template chat make several (dec.2026-12-03.several-templates-in-any-template-chat), and agreed that a change goes to the template
open beside the chat, with a question when none is.

#### legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change · The template beside the chat shows the change, saved as a new version
**When** Clavia has made a change, **the system shall** save it as a new version marked as made by Clavia, not in use (legal-template-version.r.each-clavia-change-saves-a-version), bring the template beside the chat back to its latest draft (if an older version was on show), highlight the place that changed and scroll it into view.

```rule
id: legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change
ears: event
uses: [legal-template.f.blocks, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.made-by, legal-template-version.f.number, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.an-agent-change-saves-a-version
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "The template beside the chat returns to the latest draft; the changed place is highlighted and scrolled into view."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

#### legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft · An owner's or Legal Admin's ask changes the draft directly
**When** the person asking is the template's owner or a Legal Admin (legal-template.c.may-change), **the system shall** make the change in the draft directly, move Last updated, mark each waiting suggestion whose text it changed (legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text), and end each reply that changed something with "Saved in the draft, not yet published." (legal-template.edit-with-chat-land-the-change.t.saved-in-the-draft).

```rule
id: legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Each reply that changed something ends:"
  - pm:request-2026-11-26-templates.md "Saved in the draft, not yet published."
  - pm:request-2026-11-26-templates.md "an Owner's or Legal Admin's ask in chat changes the draft directly"
```

#### legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft · An Editor's ask changes the draft and saves a version, as anyone's does
**When** the person asking is an Editor of the template (legal-template.c.may-change), **the system shall** make the change in the draft directly, as for the owner or a Legal Admin (legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft): move Last updated, save a new version marked as made by Clavia (legal-template-version.r.each-clavia-change-saves-a-version, legal-template-version.r.an-editors-ask-of-clavia-saves-a-version), and end the reply as legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply says; no part of the change waits as a suggested change (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion).

```rule
id: legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.f.last-updated, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity]
sources:
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

Before 27 Nov this rule was legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft: the
request left the draft alone on an Editor's ask and made each change a suggestion for the owner or a Legal
Admin to accept. dec.2026-11-27.editors-edit-the-draft-directly ended that.

#### legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply · How a reply to an Editor ends
**When** Clavia replies to an Editor of the template in its conversation after a change, **the system shall** end a reply in a B10.3 shape (a reword, a field, a rename and the like) as it ends anyone's, with "Saved in the draft, not yet published." (legal-template.edit-with-chat-land-the-change.t.saved-in-the-draft), and a reply shaped as after drafting (B2.9, such as another jurisdiction with Change this one) with B4.2's next step, "…and the owner or a Legal Admin can publish it.", since an Editor does not publish.

```rule
id: legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply
ears: event
uses: [legal-template.c.may-change, legal-template.f.owner, legal-template.c.may-manage]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: [q.legal-template-the-ending-of-an-editors-reply]
examples: [legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity, conv.template-drafting.x.the-reply-ending-for-an-editor]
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

#### legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes · (removed) Edit with Chat works in both edit modes; in Word mode it is Clavia's only way to change the content
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there are no edit modes; a template is changed in Clavia, by hand or by asking Clavia in its chat (legal-template.r.wording-changes-in-clavia-only). As it was: **When** the template's owner, a Legal Admin or an Editor asks for a change in the template's conversation, **the system shall** make it whichever edit mode the company has set; **while** that mode is Word (legal-template.c.wording-is-edited-in-word), where the content is read only in Clavia (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), it shall still make content changes asked there, the wording, fields and placeholders included (a field in Clavia comes through the chat, not the template's own controls), and sync them live into a Word file someone has open (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word).

```rule
id: legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes
ears: complex
uses: [legal-template.c.wording-is-edited-in-word, legal-template.c.may-change, legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.matt-adds-a-field-in-word-mode]
sources:
  - pm:request-2026-11-26-templates.md "But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
  - pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls."
  - pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent."
```

#### legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps · A small change runs three steps; a change of scope runs all six
**When** the ask is a small change (a rename, rewording one clause), **the system shall** run only Understand, Draft and Check (conv.template-drafting.r.every-flow-runs-its-steps); **when** the ask is a change of scope (add a clause, change the jurisdiction, make a version for another country, translate), it shall start legal-template.start-reworking-with-chat, which runs all six on the part it touches.

```rule
id: legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual, legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "A small change (rename, reword one clause): Understand, Draft, Check. A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit · The working steps of an edit
**While** Clavia makes a change, **the system shall** show the working steps "Read <name>", "Found <section or field>" and "Changed N paragraphs".

```rule
id: legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit
ears: state
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Clavia understands plain words; these are the cases it must handle. Steps:"
  - pm:request-2026-11-26-templates.md "Found <section or field>"
  - pm:request-2026-11-26-templates.md "Changed N paragraphs"
```

### People changing the template while Clavia works

#### legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word · (removed) Clavia changes the draft at once, with live sync into an open Word file
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: nobody opens a template in Word, so Clavia never changes a draft someone has open there. As it was: **While** someone has the template open in Word (legal-template.s.open-in-word), **when** Clavia is to change its draft, **the system shall** make the change at once, sync it into the open Word file, and have the chat say it is done; a paragraph the person is changing in Word at that moment keeps their words (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph, B1.6). This replaces the earlier answer that Clavia waits until Word is closed.

```rule
id: legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word
ears: complex
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-template-clavia-changes-the-draft-while-open-in-word, q.legal-template-what-the-chat-shows-while-clavia-waits-for-word]
examples: [legal-template.edit-with-chat-land-the-change.x.roger-is-in-word-while-grace-asks, legal-template.edit-with-chat-land-the-change.x.matt-adds-a-field-in-word-mode]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the"
  - pm:request-2026-11-26-templates.md "the person's words win in the paragraph both touched, and the reply says"
  - pm:answers.md "every Word case follows Intake's Word behaviour once Intake's update lands"
  - pm:request-2026-11-26-templates.md "Every Word behaviour of templates follows Intake's Word behaviour"
  - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
  - pm:request-2026-11-26-templates.md "the change is made at once and syncs into the open Word file; this replaces the earlier"
```

### Who may ask, and when nothing can change


#### legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone · Edit with Chat never touches the owner or the share list
**When** Clavia changes a template from its conversation, **the system shall** leave its owner and its share list as they are, whoever asks and whatever is asked; an ask to change either gets the words of conv.template-drafting.r.never-publishes-or-manages-a-template.

```rule
id: legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.asked-to-publish-share-and-change-the-owner]
sources:
  - pm:request-2026-11-26-templates.md "and never changes its owner or its status."
  - pm:request-2026-11-26-templates.md "A template's owner can't be changed."
```

#### legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change · An archived template's conversation takes no change
**If** the template is archived, **then the system shall** change nothing from its conversation: Edit with Chat is not offered (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat), the conversation can still be read from History, and its box says "This template is archived. Restore it to a draft to change it." (legal-template.edit-with-chat-land-the-change.t.archived-box), with no send.

```rule
id: legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.f.status, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-land-the-change.x.the-archived-dpa, legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Edit with Chat is not offered; the conversation can be read from History, and the box says"
  - pm:request-2026-11-26-templates.md "This template is archived. Restore it to a draft to change it."
```

## 3. Examples

```example
id: legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual
rules: [legal-template.start-editing-with-chat.r.who-may-send, legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft, legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps, legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit, legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template, legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document, legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does]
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
id: legal-template.edit-with-chat-land-the-change.x.the-order-form-is-beside-the-chat
rules: [legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat]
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
id: legal-template.edit-with-chat-land-the-change.x.nothing-is-beside-the-nda-and-dpa-chat
rules: [legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat]
case: happy
states: [legal-template.s.draft]
given:
  - one Describe chat of Grace's made "Mutual NDA" and then "DPA (EU)"; she has closed the template beside the chat
when: Grace types "make the term two years"
then:
  - nothing changes yet; a question card asks "Which template should I change?" with DPA (EU), Mutual NDA and Something else, in that order
  - she picks Mutual NDA: its term becomes two years, it opens beside the chat, and DPA (EU) is not changed
  - read back: Grace reloads both templates; Mutual NDA's draft reads two years, DPA (EU)'s draft is as it was
proof: none
```

```example
id: legal-template.edit-with-chat-land-the-change.x.matt-asks-to-shorten-the-indemnity
rules: [legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft, legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply]
case: happy
states: [legal-template.s.published]
given:
  - "Customer MSA" is owned by Roger Bennett and published at v4; Matt Rivera, Non-legal, is its Editor
when: Matt types "shorten the indemnity"
then:
  - Clavia shortens the indemnity in the draft at once; nothing waits as a suggestion, and Clavia saves v5, marked as made by Clavia, not in use (legal-template-version.r.an-editors-ask-of-clavia-saves-a-version)
  - the reply reads "Changed Indemnity: …" and ends "Saved in the draft, not yet published.", since a reword is a B10.3 shape
  - read back: Roger, reopening Customer MSA, reads the shorter indemnity in the draft with no suggestion on it, and its Versions list ends at v5, made by Clavia, and Intake still drafts from v4
proof: none
```

```example
id: legal-template.edit-with-chat-land-the-change.x.matt-adds-a-field-in-word-mode
rules: [legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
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
id: legal-template.edit-with-chat-land-the-change.x.roger-is-in-word-while-grace-asks
rules: [legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word]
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

```example
id: legal-template.edit-with-chat-land-the-change.x.the-archived-dpa
rules: [legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change]
case: locked
states: [legal-template.s.archived]
given:
  - "DPA (EU)" is archived; Grace opens its conversation from History
when: an Edit with Chat message is sent for it (legal-template.start-editing-with-chat)
then:
  - the template page offers no Edit with Chat; the box says "This template is archived. Restore it to a draft to change it." and has no send
  - nothing changes; Restore from the template's menu brings it back as a draft
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change~legal-template-version.l.template | legal-template-version.l.template | keep | each reply that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | decided | see legal-template-version.r.each-clavia-change-saves-a-version |

An edit also changes the template's draft wording, its name and its Last updated, and no other link it
holds; its owner and share list stay as they are (legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone).
Field, detail and suggestion changes are their own actions, each with its own ripple table.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word | legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so Clavia never meets a Word session | nothing: since 2026-12-03 no template is opened in Word | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) | decided | see legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.edit-with-chat-land-the-change.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.edit-with-chat-land-the-change.k.copy | copy | n/a: an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat |
| legal-template.edit-with-chat-land-the-change.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-land-the-change.k.who-may | who-may | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply |
| legal-template.edit-with-chat-land-the-change.k.time | time | n/a: the change is made when Clavia's reply ends; nothing waits on a clock |
| legal-template.edit-with-chat-land-the-change.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.edit-with-chat-land-the-change.k.part-done | part-done | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes |
| legal-template.edit-with-chat-land-the-change.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.edit-with-chat-land-the-change.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| legal-template.edit-with-chat-land-the-change.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |
| legal-template.edit-with-chat-land-the-change.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.edit-with-chat-land-the-change.k.outside-value | outside-value | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-land-the-change.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change.t.saved-in-the-draft | screen.bot-turn | Saved in the draft, not yet published. | the change is in the draft and saved as a new version marked as made by Clavia, not in use; Intake keeps using the published version until Publish | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | yes |
| legal-template.edit-with-chat-land-the-change.t.which-template | screen.question-card.option | Which template should I change? | asked only when the chat made more than one template and none is open beside it: one option per template the chat made, newest first, and Something else; nothing changes until it is answered | legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | n/a: no code yet |
| legal-template.edit-with-chat-land-the-change.t.archived-box | screen.composer.box | This template is archived. Restore it to a draft to change it. | nothing can be sent; Restore in the template's menu (screen.template-page.restore) brings it back as a draft, for its owner or a Legal Admin | legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change | yes |

## 8. Open questions

```question
id: q.legal-template-the-ending-of-an-editors-reply
blocks: [legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply]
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
id: q.legal-template-what-the-chat-shows-while-clavia-waits-for-word
blocks: [legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word, legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word]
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
blocks: [legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word, legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word]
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
