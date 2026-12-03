---
id: canvas.open-template
kind: action
thing: canvas
verb: domain
title: Open a template beside the conversation
feature: feat.template-page.scope.beside-the-chat
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.bot-turn.artifact-card]
started_by: [chat-thread.template-thread, legal-template.start-describing, legal-template.upload-build-and-reply, legal-template.extract-build-and-reply]
touches: [canvas.l.template]
writes_fields: [canvas.f.kind, canvas.f.id, canvas.f.vi, canvas.f.route, canvas.f.from-list, canvas.f.expanded]
writes_history: []
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Open a template beside the conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-open-template.md](../../answers/canvas-open-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Today the canvas takes a playbook or a request, and a template
card navigates to the template's own page, leaving the conversation (canvas.conflict.five-card-kinds-two-canvas-kinds).

A template is an artifact handled as a playbook is: this action puts one template in the canvas,
beside the conversation the person is in. Four things start it: pressing a template's card under a
reply; a template flow (Describe, Upload or Extract) that has just made templates, which opens the
first of them (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); and Edit
with Chat on a template, which opens the template's conversation with it beside
(chat-thread.template-thread). It writes the frame's values: the kind `Template`, the template's
key, the page it belongs to, and that it is not from a list. What is drawn in the frame is the
template page, with its versions, Publish, Edit with Chat, Share and comments, all part-3-templates'.
From the Templates list a template opens as that page at its own address, not in the canvas.

## 2. Rules

#### canvas.open-template.r.a-template-opens-beside-the-conversation · A template opens in the canvas beside the conversation, tied to that conversation's page
**When** a template card is pressed, or a template flow or Edit with Chat opens a template, **the system shall** put that template in the canvas beside the conversation, with the kind `Template` and the template's key, record the conversation's page as the page the canvas belongs to, and keep the conversation on screen; whatever the canvas held before is replaced (canvas.r.one-at-a-time).

```rule
id: canvas.open-template.r.a-template-opens-beside-the-conversation
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.route, legal-template.f.key, canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.a-card-opens-the-template-beside, canvas.open-template.x.a-second-card-replaces-the-first]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "it opens **beside the conversation** (with its versions, Publish, Edit with Chat, Share and comments)"
  - pm:request-2026-11-26-templates.md "and its card in a chat reply opens it beside that chat."
  - pm:request-2026-11-26-templates.md "Clicking a card opens that template beside the chat."
```

#### canvas.open-template.r.the-frame-draws-the-template-page · The frame draws the template page, with every control the person may use
**While** a template is in the canvas, **the system shall** draw in it the template page as the template's own address draws it — its wording, Fields, Details and Activity, Versions, Publish, Edit with Chat, Share and comments — each under its part-3 rule and each shown only to the people who may use it (legal-template.r.every-control-shows-only-to-who-may), so working on a template beside a conversation is the same work as on its own page.

```rule
id: canvas.open-template.r.the-frame-draws-the-template-page
ears: state
uses: [legal-template.r.every-control-shows-only-to-who-may, legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.may-comment]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.a-card-opens-the-template-beside, canvas.open-template.x.an-editor-sees-what-an-editor-may-use]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is"
  - pm:request-2026-11-26-templates.md "it opens **beside the conversation** (with its versions, Publish, Edit with Chat, Share and comments)"
```

#### canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version · It opens on the latest draft for those who may see it, the published version for everyone else
**When** a template is opened in the canvas, **the system shall** start from the latest draft for a person who may see the draft (legal-template.c.may-see-the-draft), and from the last published version for anyone else who may see the template, leaving the frame's version empty, so an older version on show for one template is never carried to the next.

```rule
id: canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version
ears: event
uses: [canvas.f.vi, legal-template.c.may-see-the-draft, legal-template.c.may-see, legal-template-version.c.is-the-last-published]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.a-card-opens-the-template-beside, canvas.open-template.x.someone-else-opens-on-the-published-version]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is"
```

"Exactly as a playbook" is the line this rests on: a playbook canvas starts at the latest version for
its owner and at the published one for anyone else (canvas.open-playbook.r.always-starts-at-the-latest-version).
Reading an older version beside the chat is then the template page's own Versions, read only
(legal-template-version.r.every-published-version-is-kept-and-opens-read-only).

#### canvas.open-template.r.never-from-the-list · The canvas takes a template beside a conversation only; from the list it is the template's own page
**The system shall** open a template in the canvas only beside a conversation, never full screen on opening and never from a list: opened from the Templates list it is the template page at its own address (legal-template.r.the-template-page-has-its-own-address), and this action leaves the frame's from-a-list and full-screen values off.

```rule
id: canvas.open-template.r.never-from-the-list
ears: ubiquitous
uses: [canvas.f.from-list, canvas.f.expanded, legal-template.r.the-template-page-has-its-own-address]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.from-the-list-it-is-the-page]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "full page from the Templates list"
```

Putting it full screen afterwards is the frame's own control, as for any kind (canvas.set-expanded).

#### canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it · A person who may not see the template sees nothing of it in the canvas
**If** the person may not see the template (legal-template.c.may-see), **then the system shall** show in the canvas what its own address shows such a person, "You don't have access to this template. Ask its owner to share it." (legal-template.r.a-draft-you-may-not-see-says-ask-the-owner), and nothing of the template, its name included; the server gives the frame nothing to draw (legal-template.r.the-server-checks-every-action).

```rule
id: canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it
ears: unwanted
uses: [legal-template.c.may-see, legal-template.f.shared-with, legal-template.f.owner, legal-template.r.a-draft-you-may-not-see-says-ask-the-owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.a-card-for-a-draft-not-shared, canvas.open-template.x.an-editor-sees-what-an-editor-may-use]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "You don't have access to this template. Ask its owner to share it."
```

The frame itself checks nobody, as for every kind (canvas.r.who-may); the check sits in the template
page drawn inside it. A card reaches such a person when a conversation is shared with someone the
template is not, which the one share list should make rare (legal-template.r.list-share-and-chat-share-are-one-list); a chat that is
the conversation of several templates shared with different people is the open case
chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people.

#### canvas.open-template.r.a-gone-template-keeps-the-frame-open · A template deleted before or while it is beside the chat keeps the frame open and says so
**If** the template in the canvas has been deleted, **then the system shall** keep the canvas open with the template's key, show in it "This template has been deleted." (legal-template.r.a-deleted-templates-link-says-so), and close nothing; the conversation beside it stays as it was.

```rule
id: canvas.open-template.r.a-gone-template-keeps-the-frame-open
ears: unwanted
uses: [canvas.f.id, legal-template.r.a-deleted-templates-link-says-so, canvas.r.the-frame-never-checks-what-it-points-at]
cases: [deleted-link]
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-template.x.a-card-for-a-deleted-template, canvas.open-template.x.a-card-opens-the-template-beside]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "This template has been deleted."
```

#### canvas.open-template.r.the-template-chats-header-brings-it-back · A template chat's header opens its template beside the chat again
**When** somebody presses Open <the template's name> or picks the template in Outputs and files in a template chat's header, **the system shall** put that template beside the chat again on its latest version (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version), also after the panel was closed; an Edit with Chat chat names the template it edits, a Describe, Upload or Extract chat names the templates its replies made (the shortcut the one beside the chat, else the first, and Outputs and files every one, shown only while it lists two or more), and a chat with no template yet shows neither control.

```rule
id: canvas.open-template.r.the-template-chats-header-brings-it-back
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.route, legal-template.f.key, legal-template.f.title, canvas.open-template.r.a-template-opens-beside-the-conversation, canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more
questions: []
examples: [canvas.open-template.x.the-header-brings-the-template-back]
proofs: [proof.tec-the-template-chats-header-brings-its-template-back]
sources:
  - pm:request-2026-12-02-template-chat-header-link.md "the template chat's header gets an Open <the template's name> control, and its Outputs and files list holds the template; both open it beside the chat at its latest version"
```

## 3. Examples

```example
id: canvas.open-template.x.a-card-opens-the-template-beside
rules: [canvas.open-template.r.a-template-opens-beside-the-conversation, canvas.open-template.r.the-frame-draws-the-template-page, canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version, canvas.open-template.r.a-gone-template-keeps-the-frame-open]
case: n/a: a plain behaviour, not a case
states: [canvas.s.beside]
given:
  - Grace, a Lawyer, owns the Consulting agreement template, a Draft at v1 that Clavia made in this conversation, and the canvas is closed
when: Grace presses Open on its card, which reads Consulting agreement and Template · Draft
then:
  - the template opens in the canvas beside the conversation, on its latest draft, and the address does not change
  - the frame shows its wording with Fields, Details and Activity, Name ▾ with Versions, Publish, Edit with Chat, Share and comments, because Grace owns it
  - read back: Grace types a new sentence into the template beside the chat, then opens the template from the Templates list, and the sentence is in its draft there
proof: none
```

```example
id: canvas.open-template.x.a-second-card-replaces-the-first
rules: [canvas.open-template.r.a-template-opens-beside-the-conversation]
case: n/a: a plain behaviour, not a case
states: [canvas.s.beside]
given:
  - one Upload chat made Vendor MSA, Order Form and DPA (EU); Vendor MSA, the first, opened beside the chat
when: Roger presses Open on the Order Form card
then:
  - Order Form takes the canvas in place of Vendor MSA; only one template is beside the chat at a time
  - read back: pressing the Vendor MSA card again puts Vendor MSA back beside the chat
proof: none
```

```example
id: canvas.open-template.x.an-editor-sees-what-an-editor-may-use
rules: [canvas.open-template.r.the-frame-draws-the-template-page, canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it]
case: n/a: just across the line, the person may see the draft
states: [canvas.s.beside]
given:
  - Nora is shared on the Consulting agreement template as Editor, and its conversation is shared with her too
when: Nora presses Open on the template's card in that conversation
then:
  - the template opens beside the chat on its latest draft
  - she sees Edit with Chat and comments, and no Publish and no Share, which are for the owner or a Legal Admin
  - read back: what she types beside the chat is kept as her suggested change, as it is on the template's own page
proof: none
```

```example
id: canvas.open-template.x.someone-else-opens-on-the-published-version
rules: [canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version]
case: who-may
states: [canvas.s.beside]
given:
  - the Mutual NDA template is published as v4, and its draft has changes not yet published
  - Ben, a Legal Junior, is neither its owner nor shared on it
when: Ben presses a card for the Mutual NDA in his own conversation
then:
  - the template opens beside his conversation on v4, the published version, read only
  - none of the draft's unpublished changes show
proof: none
```

```example
id: canvas.open-template.x.from-the-list-it-is-the-page
rules: [canvas.open-template.r.never-from-the-list]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Grace is on the Templates list, and no conversation is open
when: Grace opens the Consulting agreement from its row
then:
  - the template page opens full page over the list, at the template's own address
  - nothing is put in the canvas, and no conversation is opened
  - read back: Grace presses Back to Templates and then opens New Chat, and no template is beside the empty chat
proof: none
```

```example
id: canvas.open-template.x.a-card-for-a-draft-not-shared
rules: [canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it]
case: who-may
states: [canvas.s.beside]
given:
  - Grace's conversation, in which Clavia made a draft template, is shared with Priya, a Requester, and the template's draft is not shared with her
when: Priya presses Open on the template's card
then:
  - the canvas says You don't have access to this template. Ask its owner to share it.
  - nothing of the template shows, its name included
proof: none
```

```example
id: canvas.open-template.x.a-card-for-a-deleted-template
rules: [canvas.open-template.r.a-gone-template-keeps-the-frame-open]
case: deleted-link
states: [canvas.s.beside]
given:
  - Grace deleted the Old MSA template yesterday, and an older reply in her conversation still carries its card
when: Grace presses Open on that card
then:
  - the canvas opens beside the conversation and says This template has been deleted.
  - the conversation stays on screen, and Close shuts the canvas as for any kind
proof: none
```

```example
id: canvas.open-template.x.the-header-brings-the-template-back
rules: [canvas.open-template.r.the-template-chats-header-brings-it-back]
case: n/a: a plain behaviour, not a case
states: [canvas.s.beside]
given:
  - Grace, a Lawyer, owns the Supplier NDA template, a Draft at v2, and opened its chat with Edit with Chat; the template is beside the chat
when: Grace closes the template with Close, then presses Open Supplier NDA in the chat's header
then:
  - Supplier NDA is beside the chat again, on its latest draft, and the address does not change
  - the header shows no Outputs and files: the chat is about one template, and Open Supplier NDA is its way back
  - read back: Grace reloads the chat, closes the template again and opens it with Open Supplier NDA, and it shows v2's wording
proof: proof.tec-the-template-chats-header-brings-its-template-back
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| canvas.open-template~canvas.l.template | canvas.l.template | keep | nothing happens to the template: opening it in the canvas writes a handle into the browser's memory and changes no record. The template page inside the frame then reads it, and what it writes there is part-3's | canvas.open-template.r.a-template-opens-beside-the-conversation | decided | see canvas.open-template.r.a-template-opens-beside-the-conversation |

## 5. People part way through
None: the canvas holds nobody part way through anything (canvas/00-about.md, section 4), so no reach
row brings a part-way state to this action, and a template has none since 2026-12-03 (dec.2026-12-03.templates-have-no-open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.open-template.k.same-time | same-time | canvas.r.one-at-a-time |
| canvas.open-template.k.copy | copy | n/a: a canvas is never copied; opening a second thing replaces the first, and there is no second canvas to copy into |
| canvas.open-template.k.outside | outside | n/a: opening writes the frame's values in the browser's memory and sends nothing; what the template page inside it reads and writes is part-3's actions' |
| canvas.open-template.k.who-may | who-may | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it |
| canvas.open-template.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| canvas.open-template.k.time | time | n/a: the canvas opens at once, and nothing about it is timed |
| canvas.open-template.k.empty-input | empty-input | n/a: the action takes no typed input; a card or a flow names the one template to open |
| canvas.open-template.k.deleted-link | deleted-link | canvas.open-template.r.a-gone-template-keeps-the-frame-open |
| canvas.open-template.k.read-cap | read-cap | n/a: the template page reads one template by its key, never a list, so no cap is reached |
| canvas.open-template.k.changed-while-open | changed-while-open | n/a: the frame keeps a handle and never a record (canvas.r.the-frame-never-checks-what-it-points-at), so another writer's change to the template reaches none of the values this action writes; the template page beside the chat shows Clavia's and other people's changes as its own page does (legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change) |
| canvas.open-template.k.input-while-busy | input-while-busy | n/a: the open writes one browser store and calls nothing of its own; pressing a second card while the template page is still reading replaces the frame at once (canvas.r.one-at-a-time) |
| canvas.open-template.k.numeric-range | numeric-range | canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-template.t.card | screen.bot-turn.artifact-card | the template's name, Template · Draft, and Open | Open puts that template beside the conversation; the conversation stays on screen, also after the panel was closed. The prototype's card reads Template · Version N; the request's words and behaviour win | canvas.open-template.r.a-template-opens-beside-the-conversation | yes |
| canvas.open-template.t.no-access | screen.bot-turn.artifact-card | You don't have access to this template. Ask its owner to share it. | the canvas opens and shows nothing of the template, because the person may not see it | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | yes |
| canvas.open-template.t.deleted | screen.bot-turn.artifact-card | This template has been deleted. | true, and the canvas stays open with the old key; Close shuts it | canvas.open-template.r.a-gone-template-keeps-the-frame-open | yes |
| canvas.open-template.t.template-chat-shortcut | screen.template-chat.open-template | Open \<the template's name\> | true, and it is the same control and words a playbook's chat draws (canvas.open-playbook.t.playbook-chat-shortcut): the template comes back beside this chat on its latest version, and the address does not change | canvas.open-template.r.the-template-chats-header-brings-it-back | yes |
| canvas.open-template.t.template-chat-outputs | screen.template-chat.outputs | Outputs and files, listing \<the template's name\> · Template | true: shown only while the chat is about two or more templates; each is listed once, and picking one puts it beside this chat on its latest version | canvas.open-template.r.the-template-chats-header-brings-it-back | yes |

## 8. Open questions
None of its own. Whether a contract card should open beside the conversation as a template card now
does is q.canvas-which-card-kinds-open-beside-the-conversation, on canvas/00-about.md.
