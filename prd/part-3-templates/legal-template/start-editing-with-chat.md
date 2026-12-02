---
id: legal-template.start-editing-with-chat
kind: action
thing: legal-template
verb: domain
title: Send a change to a template in its conversation
feature: feat.template-edit-with-chat.scope.asks
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [chat-thread, legal-template-field]
ours: no-code-yet
status: draft
old_ids: [legal-template.edit-with-chat.r.who-may-send -> legal-template.start-editing-with-chat.r.who-may-send, legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send -> legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send, legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change -> legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change, legal-template.edit-with-chat.x.nora-reads-as-a-commenter -> legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter, legal-template.edit-with-chat.x.the-nda-is-deleted-while-matt-types -> legal-template.start-editing-with-chat.x.the-nda-is-deleted-while-matt-types, legal-template.edit-with-chat.k.same-time -> legal-template.start-editing-with-chat.k.same-time, legal-template.edit-with-chat.k.copy -> legal-template.start-editing-with-chat.k.copy, legal-template.edit-with-chat.k.outside -> legal-template.start-editing-with-chat.k.outside, legal-template.edit-with-chat.k.who-may -> legal-template.start-editing-with-chat.k.who-may, legal-template.edit-with-chat.k.server-check -> legal-template.start-editing-with-chat.k.server-check, legal-template.edit-with-chat.k.time -> legal-template.start-editing-with-chat.k.time, legal-template.edit-with-chat.k.call-fails -> legal-template.start-editing-with-chat.k.call-fails, legal-template.edit-with-chat.k.changed-while-open -> legal-template.start-editing-with-chat.k.changed-while-open, legal-template.edit-with-chat.k.input-while-busy -> legal-template.start-editing-with-chat.k.input-while-busy, legal-template.edit-with-chat.k.deleted-link -> legal-template.start-editing-with-chat.k.deleted-link, legal-template.edit-with-chat.k.read-cap -> legal-template.start-editing-with-chat.k.read-cap, legal-template.edit-with-chat.k.outside-value -> legal-template.start-editing-with-chat.k.outside-value, legal-template.edit-with-chat.k.outside-must-not-hold -> legal-template.start-editing-with-chat.k.outside-must-not-hold, legal-template.edit-with-chat.k.numeric-range -> legal-template.start-editing-with-chat.k.numeric-range, legal-template.edit-with-chat.t.commenter-box -> legal-template.start-editing-with-chat.t.commenter-box, legal-template.edit-with-chat.t.left-as-the-person-wrote-it -> legal-template.start-editing-with-chat.t.left-as-the-person-wrote-it, legal-template.edit-with-chat.t.publish-owner -> legal-template.start-editing-with-chat.t.publish-owner, legal-template.edit-with-chat.t.publish-anyone-else -> legal-template.start-editing-with-chat.t.publish-anyone-else, legal-template.edit-with-chat.t.archive-or-delete -> legal-template.start-editing-with-chat.t.archive-or-delete, legal-template.edit-with-chat.t.share -> legal-template.start-editing-with-chat.t.share, legal-template.edit-with-chat.t.change-owner -> legal-template.start-editing-with-chat.t.change-owner, legal-template.edit-with-chat.t.status -> legal-template.start-editing-with-chat.t.status]
---

# Send a change to a template in its conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-start-editing-with-chat.md](../../answers/legal-template-start-editing-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Edit with Chat's own start, since chg.2026-11-29.split-edit-with-chat: Send in a template's conversation, and this page holds who may send, what a Commenter may do, and a deleted template's conversation. In that same chat it runs legal-template.edit-with-chat-land-the-change, legal-template.edit-with-chat-change-wording-and-fields and legal-template.edit-with-chat-answer-other-asks, and legal-template.start-reworking-with-chat for a change of scope, where the rest of Edit with Chat sits: where a change lands, and what Clavia does with each kind of ask.

Edit with Chat's page said, before it was split:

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
into an open Word file (legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes). A small change runs three steps; a change of scope (a new clause, another
jurisdiction, a translation) runs all six, as legal-template.start-reworking-with-chat. Commenters read the
conversation and cannot send. Nothing of this is built (`ours: no-code-yet`).

Field changes are made by legal-template-field.add, .rename and .delete, and detail changes by
legal-template.set-detail and legal-template.set-placeholder-style, each started from here, for an
Editor as for the owner. What every flow shares (never
publishing or managing a template, acting with the asker's rights, a person's words winning in the
paragraph both touched, the question card's template words, suggestions after a reply) is on
`conv.template-drafting`.

## 2. Rules

### Who may ask, and when nothing can change

#### legal-template.start-editing-with-chat.r.who-may-send · Only the owner, Legal Admins and Editors may send
**If** a person who is not the template's owner, a Legal Admin, or shared on it as Editor (Admin or Contributor in chat share) tries to send a message in the template's conversation, **then the system shall** not send it, and change nothing; a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.start-editing-with-chat.r.who-may-send
ears: unwanted
uses: [legal-template.c.may-change, legal-template.f.shared-with, legal-template.f.owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter, legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share)."
```

#### legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the template as Commenter, **the system shall** show them the conversation to read, keep its box closed to typing, and show in the box "You can comment on this template but not change it." (legal-template.start-editing-with-chat.t.commenter-box).

```rule
id: legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send
ears: state
uses: [legal-template.c.may-comment, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter]
sources:
  - pm:request-2026-11-26-templates.md "The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says"
  - pm:request-2026-11-26-templates.md "You can comment on this template but not change it."
```

#### legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change · A deleted template's conversation takes no change
**If** the template beside the conversation is deleted, **then the system shall** change nothing from that conversation: it reads as before, and the box says "This template was deleted."; the person may still send, and Clavia answers with no context of the deleted template. The conversation itself stays in History (legal-template.delete.r.what-a-delete-takes): it stays in the History of every person who had it when the template was deleted (the people who read it while the template lived, chat-thread.r.a-templates-conversation-is-read-by-its-templates-people), and they read it and send in it as before, with no context of the deleted template (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people).

```rule
id: legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change
ears: unwanted
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: [deleted-link]
states: []
level: edge
status: decided
questions: [q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation]
decision: dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people
examples: [legal-template.start-editing-with-chat.x.the-nda-is-deleted-while-matt-types]
sources:
  - pm:answers.md "the conversation reads as before and the box says This template was deleted.; the person may still send, and Clavia answers with no context of the deleted template"
  - pm:answers.md "it stays in the History of the people who had it when the template was deleted, who read and send as before, with no template context"
  - pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed."
```

## 3. Examples

```example
id: legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter
rules: [legal-template.start-editing-with-chat.r.who-may-send, legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send]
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
id: legal-template.start-editing-with-chat.x.the-nda-is-deleted-while-matt-types
rules: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change]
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

## 4. Ripple
None: it writes no record itself. What the run writes, and its ripple rows, are on legal-template.edit-with-chat-land-the-change.

## 5. People part way through
None: it writes nothing a person part way through could meet. What the run writes, and what happens to people part way through it, is on legal-template.edit-with-chat-land-the-change.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.start-editing-with-chat.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.start-editing-with-chat.k.copy | copy | n/a: an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat |
| legal-template.start-editing-with-chat.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.start-editing-with-chat.k.who-may | who-may | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.start-editing-with-chat.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.start-editing-with-chat.k.time | time | n/a: the change is made when Clavia's reply ends; nothing waits on a clock |
| legal-template.start-editing-with-chat.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.start-editing-with-chat.k.changed-while-open | changed-while-open | conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent |
| legal-template.start-editing-with-chat.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.start-editing-with-chat.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.start-editing-with-chat.k.read-cap | read-cap | n/a: an edit reads the one template it changes, whole, and the one file attached to the message |
| legal-template.start-editing-with-chat.k.outside-value | outside-value | conv.template-drafting.r.what-the-model-is-given |
| legal-template.start-editing-with-chat.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.start-editing-with-chat.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |
| legal-template.start-editing-with-chat.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-editing-with-chat.t.commenter-box | screen.composer.box | You can comment on this template but not change it. | the box of a Commenter takes no typing; comments are made on the template page (screen.template-page.comment-on-selection) | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | yes |
| legal-template.start-editing-with-chat.t.left-as-the-person-wrote-it | screen.bot-turn | <Section> was left as <person> wrote it. | a person changed the same paragraph while Clavia worked; their words stay, and Clavia's changes elsewhere are kept | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph | yes |
| legal-template.start-editing-with-chat.t.publish-owner | screen.bot-turn | Use Publish above the template when it reads right. | said to the owner or a Legal Admin who asks Clavia to publish; Clavia publishes nothing, and the Publish button is on the template (screen.template-page.publish) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.start-editing-with-chat.t.publish-anyone-else | screen.bot-turn | Only <owner> or a Legal Admin can publish this template. | said to anyone else who asks; nothing is published | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.start-editing-with-chat.t.archive-or-delete | screen.bot-turn | Only <owner> or a Legal Admin can do that, from the template's menu. | nothing is archived or deleted; Archive and Delete are in Name ▾ (screen.template-page.archive, screen.template-page.delete) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.start-editing-with-chat.t.share | screen.bot-turn | Use Share to add people. | no one is added; Share is in the template page's header (screen.template-page.share) | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.start-editing-with-chat.t.change-owner | screen.bot-turn | A template's owner can't be changed. | nothing is changed; no control changes an owner | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |
| legal-template.start-editing-with-chat.t.status | screen.bot-turn | Status changes are made from the template's status, not in this chat. | nothing is changed; the Status row in Details (screen.template-page.detail-status-option) changes it, for the owner or a Legal Admin | conv.template-drafting.r.never-publishes-or-manages-a-template | yes |

## 8. Open questions

```question
id: q.legal-template-who-reads-a-deleted-templates-conversation
blocks: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change]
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
id: q.legal-template-edit-with-chat-after-delete
blocks: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change]
ask: A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there?
options: [the conversation reads as before; the box says "This template was deleted." and has no send (recommended); the conversation opens as an ordinary New Chat, and asks there make nothing]
default_if_no_answer: the conversation reads as before; the box says "This template was deleted." and has no send
door: two-way
level: edge
who: [product]
status: answered
answer: the conversation reads as before and the box says This template was deleted., with send kept — pm:answers.md "yes, but conversation can still happen but no context of the deleted template". Decided by Hitansh Chandra, 2026-11-27
```
