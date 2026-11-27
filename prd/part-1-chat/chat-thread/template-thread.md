---
id: chat-thread.template-thread
kind: action
thing: chat-thread
verb: domain
title: Open the conversation a template is changed in
feature: feat.template-edit-with-chat.scope.open
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.edit-with-chat]
started_by: []
touches: [legal-template.l.conversation]
writes_fields: [legal-template.f.conversation, chat-thread.f.id, chat-thread.f.title, chat-thread.f.messages]
writes_history: []
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Open the conversation a template is changed in

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-template-thread.md](../../answers/chat-thread-template-thread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Edit with Chat, on a template's page or on the template beside a chat, opens the template's
conversation with the template beside it: the Playbook way (chat-thread.playbook-thread). The
template keeps its conversation's id (legal-template.f.conversation), so whoever presses it, on
whichever device, lands in the same chat, shared with the template's chat-share people. A template
with no conversation yet, a clone or one made before conversations were kept, gets a new one, which
opens on two turns: the person's "Let's work on the <name> template." and Clavia's reply saying what
the template holds and where its draft stands. An archived template offers no Edit with Chat.

What Clavia does with a message there is legal-template.edit-with-chat, and with a change of scope
legal-template.rework-with-chat. Which chat a template made in a chat keeps is
legal-template.r.the-chat-a-template-was-made-in-is-its-conversation.

## 2. Rules

#### chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside · Edit with Chat opens the chat the template keeps, with that template beside it
**When** somebody presses Edit with Chat on a template, **the system shall** open the chat whose id the template keeps as its conversation, the same chat for every person and every device, and put that template beside it in the canvas (canvas.open-template); when the chat is the conversation of several templates, it is this one that opens beside it and that the chat's changes go to.

```rule
id: chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside
ears: event
uses: [legal-template.f.conversation, legal-template.l.conversation, chat-thread.f.id, canvas.open-template, legal-template.r.list-share-and-chat-share-are-one-list]
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too, chat-thread.template-thread.x.one-chat-three-templates, chat-thread.template-thread.x.a-reply-still-running-goes-on]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "on the template page opens the template's conversation with the template beside it (the Playbook way). Shared with the template's chat-share people (§B1.1)."
  - pm:request-2026-11-26-templates.md "When that chat made several templates, it opens with this template beside it, and changes go to it."
  - pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it. Same as Playbook."
```

The Playbook way is the decided one, chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat:
the thing keeps its chat's id, so no browser finds a chat for itself. Who reads and who sends in it
is the template's one share list (legal-template.r.list-share-and-chat-share-are-one-list), and
pressing it opens the chat for everyone who may read it; whether they may send is
legal-template.edit-with-chat.r.who-may-send. Who reads the chat is that one list, as the Templates
request says; that it is not the chat's own starter alone (chat-thread.r.only-the-starter-may-read-it)
is open, chat-thread.conflict.who-reads-a-templates-conversation. A chat that is the conversation of
several templates is chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people.

#### chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people · Sharing one of several templates made in one chat shares them all, with a warning first
**While** one chat is the conversation of several templates (Upload or Extract made them together), **when** a person shares one of them, from its Share dialog or on the chat's share, **the system shall** show a warning, before the share is made, that the other templates made together in that chat would also be shared, naming them (its words, Share and Cancel are legal-template.share.r.the-shared-chat-warning; a removal or a role change is legal-template.share.r.a-removal-or-role-change-in-a-shared-chat), and then write the share to the one list of each of them, so their share lists never differ and the chat stays the conversation of all of them.

```rule
id: chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people
ears: complex
uses: [legal-template.f.conversation, legal-template.f.shared-with, legal-template.r.list-share-and-chat-share-are-one-list]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.sharing-one-template-of-a-chat-shares-them-all
questions: []
examples: [chat-thread.template-thread.x.matt-is-on-the-msa-only]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "When one chat made several templates, it is the conversation of all of them"
  - pm:request-2026-11-26-templates.md "List Share and chat share are one list."
  - pm:answers.md "While sharing template A, we should show a warning that other templates created together in same chat would also be shared. Please note this behaviour for now."
```

#### chat-thread.template-thread.r.a-template-with-no-conversation-gets-one · A template with no conversation gets a new one, which opens on two turns
**If** the template keeps no conversation (it was cloned, or made before conversations were kept), **then the system shall** start a new chat named after the template, store its id on the template as its conversation, share it with the template's share list as it stands, and open it with the template beside it on two turns: the person's message "Let's work on the <name> template." and Clavia's reply under the step "Read <name> · N fields" (chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands), with suggestions under it. If storing its id fails, the chat opens anyway, and its id is stored with the first message sent in it. When two people press Edit with Chat on it at the same moment, the first chat whose id is stored wins: the second press opens that chat instead of keeping its own, and nothing is left behind of the second.

```rule
id: chat-thread.template-thread.r.a-template-with-no-conversation-gets-one
ears: unwanted
uses: [legal-template.f.conversation, legal-template.f.shared-with, legal-template.f.owner, legal-template.f.status, legal-template.f.editor-file, chat-thread.f.messages, chat-thread.f.title, conv.template-drafting.r.up-to-three-suggestions]
cases: [empty-input]
states: []
remembers: legal-template.f.conversation, until that chat is deleted (legal-template.r.a-deleted-conversation-clears-the-link)
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-template-thread-two-first-opens-at-once, q.chat-thread-template-thread-the-new-chat-is-not-kept, q.chat-thread-template-thread-the-new-chat-cannot-start]
examples: [chat-thread.template-thread.x.a-clone-gets-a-new-conversation, chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too, chat-thread.template-thread.x.two-press-edit-with-chat-at-once]
proofs: []
sources:
  - pm:answers.md "the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second"
  - pm:answers.md "Open anyway and link it on the first message - yes, start new thread"
  - pm:request-2026-11-26-templates.md "- A template with no conversation yet (cloned, or made before conversations were kept) gets a new one that starts:"
  - pm:request-2026-11-26-templates.md "Let's work on the <name> template."
  - pm:request-2026-11-26-templates.md "Read <name> · N fields"
```

The id is stored the first time only: from then on the template keeps it, and the next Edit with
Chat opens that chat under the rule above. The new chat changes nobody's access: the template's
owner stays its owner (legal-template.r.the-owner-never-changes), and its share list is used as it
is, neither added to nor cut. Nothing else of the template is written either: its status, its
versions and its Word file are left as they are. The two opening turns are written by Clavia's agent as the chat's
first exchange, so the person's bubble holds words the person did not type; that is the request's
own opener, and the same is done by a playbook's Edit with chat today.

#### chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands · The opening reply counts the template and says where its draft stands
**When** a new conversation for a template opens, **the system shall** have Clavia's first reply say "The template is open beside this chat: N sections and M fields.", then one of three sentences — "It is published as vN, and the draft has no changes yet" when it has a published version and no change since, "The draft has changes not yet published" when it has (legal-template.c.has-unpublished-changes), "It is not published yet" when it has no published version — then "Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again."

```rule
id: chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands
ears: event
uses: [legal-template.c.has-unpublished-changes, legal-template.f.versions, legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.template-thread.x.a-clone-gets-a-new-conversation, chat-thread.template-thread.x.an-older-template-with-changes]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "The template is open beside this chat: N sections and M fields."
  - pm:request-2026-11-26-templates.md "<It is published as vN, and the draft has no changes yet | The draft has changes not yet published | It is not published yet>"
  - pm:request-2026-11-26-templates.md "Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again."
```

#### chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat · An archived template offers no Edit with Chat
**While** a template is archived, **the system shall** not offer Edit with Chat on it, on its page or beside a chat, and so open no conversation for it from there; its conversation, if it has one, is still reached from History and takes no change (legal-template.edit-with-chat.r.an-archived-template-takes-no-change).

```rule
id: chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat
ears: state
uses: [legal-template.f.status, legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.template-thread.x.an-archived-template-has-no-edit-with-chat, chat-thread.template-thread.x.restored-it-offers-edit-with-chat-again]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "- An **archived** template: Edit with Chat is not offered; the conversation can be read from History, and the box says "
```

#### chat-thread.template-thread.r.who-may · Edit with Chat is offered to the people who may read the template's conversation
**If** the person is not the template's owner, a Legal Admin, or shared on it as Editor or Commenter, **then the system shall** not offer Edit with Chat to them and open no conversation for them; a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action). A Commenter it opens for reads and cannot send (legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send).

```rule
id: chat-thread.template-thread.r.who-may
ears: unwanted
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.c.may-comment, legal-template.r.every-control-shows-only-to-who-may]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.template-thread.x.someone-not-shared-gets-no-edit-with-chat, chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share)."
  - pm:request-2026-11-26-templates.md "The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says"
```

## 3. Examples

```example
id: chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too
rules: [chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside, chat-thread.template-thread.r.who-may, chat-thread.template-thread.r.a-template-with-no-conversation-gets-one]
case: link
states: []
given:
  - the Consulting agreement template keeps the id of the chat Grace made it in
  - Nora is shared on it as Editor
when: Nora presses Edit with Chat on the template's page, on her own laptop
then:
  - Grace's chat opens, with its earlier messages, and the Consulting agreement beside it
  - no new chat is started, because the template keeps one
  - read back: History does not gain a second chat about the Consulting agreement
proof: none
```

```example
id: chat-thread.template-thread.x.a-reply-still-running-goes-on
rules: [chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside]
case: same-time
states: [chat-turn.s.running]
given:
  - Grace asked for a change in the Consulting agreement's conversation, left for the Templates list while Clavia was still working, and its reply is still running
when: Grace presses Edit with Chat on the Consulting agreement
then:
  - the same conversation opens with the template beside it, its reply still running where it was
  - the box keeps anything she types, with send off, until the reply ends
  - read back: when the reply lands, the template beside the chat shows the change
proof: none
```

```example
id: chat-thread.template-thread.x.matt-is-on-the-msa-only
rules: [chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people]
case: who-may
states: []
given:
  - one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one
when: Roger opens Share on Vendor MSA and adds Matt as Editor, then Matt presses Edit with Chat on Vendor MSA
then:
  - before Matt is added, the Share dialog warns that DPA (EU), made in the same chat, would also be shared, and Roger presses Share
  - Matt is added to both; he reads the whole chat, the turns about DPA (EU) too, and may send in it
  - read back: Roger reloads DPA (EU) and its Share lists Matt as Editor
proof: none
```

```example
id: chat-thread.template-thread.x.one-chat-three-templates
rules: [chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside]
case: n/a: a plain behaviour, not a case
states: []
given:
  - one Upload chat made Vendor MSA, Order Form and DPA (EU), and each keeps that chat as its conversation
when: Roger presses Edit with Chat on DPA (EU)
then:
  - that chat opens with DPA (EU) beside it, not Vendor MSA, the first one it made
  - Roger asks to shorten the liability clause, and the change goes to DPA (EU)
  - read back: DPA (EU)'s draft has the shorter clause, and Vendor MSA's and Order Form's are unchanged
proof: none
```

```example
id: chat-thread.template-thread.x.two-press-edit-with-chat-at-once
rules: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one]
case: same-time
states: []
given:
  - Mutual NDA (copy) keeps no conversation; Ben owns it and Nora is shared on it as Editor
when: Ben and Nora press Edit with Chat on it at the same moment
then:
  - Ben's chat is stored first, so it is the template's conversation
  - Nora's press opens Ben's chat instead of a chat of her own, and nothing of a second chat is left
  - read back: History holds one chat about Mutual NDA (copy), and pressing Edit with Chat again opens it for both
proof: none
```

```example
id: chat-thread.template-thread.x.a-clone-gets-a-new-conversation
rules: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one, chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands]
case: empty-input
states: []
given:
  - Ben cloned the Mutual NDA into Mutual NDA (copy), a Draft at v1 that keeps no conversation; it has 9 sections and 7 fields
when: Ben presses Edit with Chat on Mutual NDA (copy)
then:
  - a new chat opens with Mutual NDA (copy) beside it, its first message Ben's Let's work on the Mutual NDA (copy) template.
  - Clavia's reply, under the step Read Mutual NDA (copy) · 7 fields, says The template is open beside this chat: 9 sections and 7 fields. It is not published yet. Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again.
  - up to three suggestions sit under the reply
  - read back: Ben presses Edit with Chat again the next day, and the same chat opens, with the two turns and nothing written again
proof: none
```

```example
id: chat-thread.template-thread.x.an-older-template-with-changes
rules: [chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands]
case: n/a: a plain behaviour, not a case
states: [legal-template.s.published]
given:
  - the Supplier NDA template was made before conversations were kept; it is published as v3, and its draft has changes made since
when: its owner presses Edit with Chat
then:
  - the new chat's opening reply says The draft has changes not yet published in its middle sentence
  - read back: had the draft had no change since v3, the same sentence would read It is published as v3, and the draft has no changes yet
proof: none
```

```example
id: chat-thread.template-thread.x.an-archived-template-has-no-edit-with-chat
rules: [chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat]
case: locked
states: [legal-template.s.archived]
given:
  - Lena owns the Old MSA template, which is archived and keeps a conversation
when: Lena opens the Old MSA's page
then:
  - no Edit with Chat is shown on the page
  - Lena opens the conversation from History instead, reads it, and its box says This template is archived. Restore it to a draft to change it.
proof: none
```

```example
id: chat-thread.template-thread.x.restored-it-offers-edit-with-chat-again
rules: [chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat]
case: n/a: just across the line, the template is a draft again
states: [legal-template.s.draft]
given:
  - Lena restores the Old MSA, so it is a Draft again
when: Lena opens its page
then:
  - Edit with Chat is shown, and pressing it opens the Old MSA's conversation with it beside
  - read back: a message Lena sends there changes the Old MSA's draft
proof: none
```

```example
id: chat-thread.template-thread.x.someone-not-shared-gets-no-edit-with-chat
rules: [chat-thread.template-thread.r.who-may]
case: who-may
states: [legal-template.s.published]
given:
  - the Mutual NDA is published; Ben, a Legal Junior, is not its owner and not shared on it
when: Ben opens the Mutual NDA's page, then calls the open directly without the screen
then:
  - no Edit with Chat is shown to him
  - the direct call is refused at the server, and no chat is opened or started
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.template-thread~legal-template.l.conversation | legal-template.l.conversation | keep | the chat id the template keeps is read and left as it is; a template with none gets the new chat's id, once | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one | decided | see chat-thread.template-thread.r.a-template-with-no-conversation-gets-one |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.template-thread~chat-turn.s.running | chat-turn.s.running | keep | nothing is stopped: a reply still running in the template's conversation goes on, and opening the chat again shows it as it stands, with send off until it ends (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | decided | see chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.template-thread.k.same-time | same-time | chat-thread.template-thread.x.two-press-edit-with-chat-at-once |
| chat-thread.template-thread.k.copy | copy | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| chat-thread.template-thread.k.outside | outside | n/a: nothing leaves the app; the chat is the platform's own record in the same tenant |
| chat-thread.template-thread.k.who-may | who-may | chat-thread.template-thread.r.who-may |
| chat-thread.template-thread.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| chat-thread.template-thread.k.time | time | n/a: the chat opens the moment the control is pressed, and nothing waits for a time |
| chat-thread.template-thread.k.deleted-link | deleted-link | legal-template.r.a-deleted-conversation-clears-the-link |
| chat-thread.template-thread.k.empty-input | empty-input | n/a: Edit with Chat takes no typed input; the first message is typed in the chat's own box, which is chat-thread.ask |
| chat-thread.template-thread.k.read-cap | read-cap | n/a: it reads one template by its key and one chat by its id, never a list |
| chat-thread.template-thread.k.part-done | part-done | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one |
| chat-thread.template-thread.k.call-fails | call-fails | q.chat-thread-template-thread-the-new-chat-cannot-start |
| chat-thread.template-thread.k.changed-while-open | changed-while-open | n/a: it writes the template's conversation only once, when it has none, and never a field another action writes while the page is open; a template archived while its page is open loses Edit with Chat when the page reads it again (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.template-thread.t.edit-with-chat | screen.template-page.edit-with-chat | Edit with Chat | opens the template's conversation with the template beside it; for a template with none, a new conversation | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | yes |
| chat-thread.template-thread.t.lets-work-on | screen.template-page.edit-with-chat | Let's work on the <name> template. | the first message of a new conversation, put in the person's bubble though they did not type it; it is written once, when the template had no conversation | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one | yes |
| chat-thread.template-thread.t.the-template-is-open-beside | screen.template-page.edit-with-chat | The template is open beside this chat: N sections and M fields. <It is published as vN, and the draft has no changes yet \| The draft has changes not yet published \| It is not published yet>. Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again. | Clavia's first reply in that new conversation, under the step Read <name> · N fields, with suggestions under it. N and M are the draft's sections and fields; the middle sentence is picked from the template's versions and whether its draft changed since the last Publish; and the promise about Intake is legal-template.r.drafts-come-from-the-published-version | chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands | yes |

## 8. Open questions

```question
id: q.chat-thread-one-chat-several-templates-share-lists
blocks: [chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people]
ask: Upload and Extract can make several templates in one chat, and that chat is the conversation of all of them. Each template has one share list, kept as its conversation's chat share. When template A is shared with Matt and template B is not, does Matt read the turns about B in the shared chat, and may he send while B is beside it? And when someone is added on the chat's own share, do they join A, B or both?
options: [the chat stays the conversation of all of them while their share lists are the same; the first share that makes them differ gives that template a conversation of its own, a copy of the chat as it stood, and from then each conversation follows its own template's list; a share made on the shared chat while the lists are the same adds the person to every template whose conversation it is (recommended) | the chat is read by everyone on any of its templates' lists; a person sends only while a template they may edit is beside the chat; a share made on the chat adds the person to every template whose conversation it is | the chat is read only by those on every one of its templates' lists; a person on some of them opens Edit with Chat on a new conversation of that template]
recommended: the chat stays the conversation of all of them while their share lists are the same; the first share that makes them differ gives that template a conversation of its own, a copy of the chat as it stood, and from then each conversation follows its own template's list; a share made on the shared chat while the lists are the same adds the person to every template whose conversation it is
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: his own words, none of the options, Hitansh Chandra on 2026-11-27 - pm:answers.md "While sharing template A, we should show a warning that other templates created together in same chat would also be shared. Please note this behaviour for now." Sharing one template of the chat shares every template made in it, after a warning; their lists never differ. Carried by dec.2026-11-27.sharing-one-template-of-a-chat-shares-them-all
```

```question
id: q.chat-thread-template-thread-two-first-opens-at-once
blocks: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one]
ask: Two people press Edit with Chat at the same moment on a template that keeps no conversation yet. Each would start a new chat. What happens?
options: [the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second | each keeps the chat it started, and the template keeps whichever id was stored last | the second press waits until the first chat exists, then opens it]
recommended: the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second
default_if_no_answer: the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.chat-thread-template-thread-the-new-chat-is-not-kept
blocks: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one]
ask: For a template with no conversation, Edit with Chat starts a chat and then stores its id on the template. If the chat is started but storing its id fails, or the chat cannot be started at all, what does the person see, and what is left?
options: [nothing opens, a message says the conversation could not be opened and to try again, and a chat started without its id stored is not kept, so the next press starts one again | the chat opens anyway and its id is stored with the first message sent in it | the chat opens, and the template is left with no conversation until the next press]
recommended: nothing opens, a message says the conversation could not be opened and to try again, and a chat started without its id stored is not kept, so the next press starts one again
default_if_no_answer: nothing opens, a message says the conversation could not be opened and to try again, and a chat started without its id stored is not kept, so the next press starts one again
door: two-way
level: edge
who: [product]
status: answered
answer: the chat opens anyway and its id is stored with the first message sent in it — pm:answers.md "Open anyway and link it on the first message - yes, start new thread". A chat that cannot be started at all is asked in q.chat-thread-template-thread-the-new-chat-cannot-start. Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.chat-thread-template-thread-the-new-chat-cannot-start
blocks: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one]
ask: For a template with no conversation, the PM settled that a chat whose id could not be stored opens anyway and is linked with its first message (q.chat-thread-template-thread-the-new-chat-is-not-kept). What does the person see when the chat cannot be started at all?
options: [nothing opens; a message says the conversation could not be opened and to try again, and the template keeps no conversation until the next press (recommended) | an empty chat opens with the template beside it, and its first message starts the chat | the template page shows Couldn't load in the chat's place with Try again]
recommended: nothing opens; a message says the conversation could not be opened and to try again, and the template keeps no conversation until the next press
default_if_no_answer: nothing opens; a message says the conversation could not be opened and to try again, and the template keeps no conversation until the next press
door: two-way
level: edge
who: [product]
status: open
answer: none
```
