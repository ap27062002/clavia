---
id: book.answer-chat-thread-template-thread
kind: generated
title: What happens when someone does this: Open the conversation a template is changed in
status: generated
---

# What happens when: Open the conversation a template is changed in

Action `chat-thread.template-thread`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/template-thread.md](../part-1-chat/chat-thread/template-thread.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Edit with Chat" on One template's page (ours: the header, after Name ▾; not offered on an Archived template (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat)).
- **Where the code starts it:** `screen.template-page.edit-with-chat`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template.l.conversation → keep; people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-1-chat/chat-thread/template-thread.md](../part-1-chat/chat-thread/template-thread.md))

## 2. Rules it follows

#### chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside · Edit with Chat opens the chat the template keeps, with that template beside it
**When** somebody presses Edit with Chat on a template, **the system shall** open the chat whose id the template keeps as its conversation, the same chat for every person and every device, and put that template beside it in the canvas (canvas.open-template); when the chat is the conversation of several templates, it is this one that opens beside it and that the chat's changes go to.
- Status: decided.
- Example chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too: Given the Consulting agreement template keeps the id of the chat Grace made it in; Nora is shared on it as Editor. When Nora presses Edit with Chat on the template's page, on her own laptop. Then Grace's chat opens, with its earlier messages, and the Consulting agreement beside it; no new chat is started, because the template keeps one; read back: History does not gain a second chat about the Consulting agreement.
- Example chat-thread.template-thread.x.one-chat-three-templates: Given one Upload chat made Vendor MSA, Order Form and DPA (EU), and each keeps that chat as its conversation. When Roger presses Edit with Chat on DPA (EU). Then that chat opens with DPA (EU) beside it, not Vendor MSA, the first one it made; Roger asks to shorten the liability clause, and the change goes to DPA (EU); read back: DPA (EU)'s draft has the shorter clause, and Vendor MSA's and Order Form's are unchanged.
- Example chat-thread.template-thread.x.a-reply-still-running-goes-on: Given Grace asked for a change in the Consulting agreement's conversation, left for the Templates list while Clavia was still working, and its reply is still running. When Grace presses Edit with Chat on the Consulting agreement. Then the same conversation opens with the template beside it, its reply still running where it was; the box keeps anything she types, with send off, until the reply ends; read back: when the reply lands, the template beside the chat shows the change.

#### chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people · Sharing one of several templates made in one chat shares them all, with a warning first
**While** one chat is the conversation of several templates (Upload or Extract made them together), **when** a person shares one of them, from its Share dialog or on the chat's share, **the system shall** show a warning, before the share is made, that the other templates made together in that chat would also be shared, naming them (its words, Share and Cancel are legal-template.share.r.the-shared-chat-warning; a removal or a role change is legal-template.share.r.a-removal-or-role-change-in-a-shared-chat), and then write the share to the one list of each of them, so their share lists never differ and the chat stays the conversation of all of them.
- Status: decided.
- Example chat-thread.template-thread.x.matt-is-on-the-msa-only: Given one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one. When Roger opens Share on Vendor MSA and adds Matt as Editor, then Matt presses Edit with Chat on Vendor MSA. Then before Matt is added, the Share dialog warns that DPA (EU), made in the same chat, would also be shared, and Roger presses Share; Matt is added to both; he reads the whole chat, the turns about DPA (EU) too, and may send in it; read back: Roger reloads DPA (EU) and its Share lists Matt as Editor.

#### chat-thread.template-thread.r.a-template-with-no-conversation-gets-one · A template with no conversation gets a new one, which opens on two turns
**If** the template keeps no conversation (it was cloned, or made before conversations were kept), **then the system shall** start a new chat named after the template, store its id on the template as its conversation, share it with the template's share list as it stands, and open it with the template beside it on two turns: the person's message "Let's work on the <name> template." and Clavia's reply under the step "Read <name> · N fields" (chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands), with suggestions under it. If storing its id fails, the chat opens anyway, and its id is stored with the first message sent in it. When two people press Edit with Chat on it at the same moment, the first chat whose id is stored wins: the second press opens that chat instead of keeping its own, and nothing is left behind of the second.
- Status: decided; open: q.chat-thread-template-thread-the-new-chat-cannot-start; answered: q.chat-thread-template-thread-two-first-opens-at-once, q.chat-thread-template-thread-the-new-chat-is-not-kept.
- Example chat-thread.template-thread.x.a-clone-gets-a-new-conversation: Given Ben cloned the Mutual NDA into Mutual NDA (copy), a Draft at v1 that keeps no conversation; it has 9 sections and 7 fields. When Ben presses Edit with Chat on Mutual NDA (copy). Then a new chat opens with Mutual NDA (copy) beside it, its first message Ben's Let's work on the Mutual NDA (copy) template.; Clavia's reply, under the step Read Mutual NDA (copy) · 7 fields, says The template is open beside this chat: 9 sections and 7 fields. It is not published yet. Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again.; up to three suggestions sit under the reply; read back: Ben presses Edit with Chat again the next day, and the same chat opens, with the two turns and nothing written again.
- Example chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too: Given the Consulting agreement template keeps the id of the chat Grace made it in; Nora is shared on it as Editor. When Nora presses Edit with Chat on the template's page, on her own laptop. Then Grace's chat opens, with its earlier messages, and the Consulting agreement beside it; no new chat is started, because the template keeps one; read back: History does not gain a second chat about the Consulting agreement.
- Example chat-thread.template-thread.x.two-press-edit-with-chat-at-once: Given Mutual NDA (copy) keeps no conversation; Ben owns it and Nora is shared on it as Editor. When Ben and Nora press Edit with Chat on it at the same moment. Then Ben's chat is stored first, so it is the template's conversation; Nora's press opens Ben's chat instead of a chat of her own, and nothing of a second chat is left; read back: History holds one chat about Mutual NDA (copy), and pressing Edit with Chat again opens it for both.

#### chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands · The opening reply counts the template and says where its draft stands
**When** a new conversation for a template opens, **the system shall** have Clavia's first reply say "The template is open beside this chat: N sections and M fields.", then one of three sentences — "It is published as vN, and the draft has no changes yet" when it has a published version and no change since, "The draft has changes not yet published" when it has (legal-template.c.has-unpublished-changes), "It is not published yet" when it has no published version — then "Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again."
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish makes the next number. Worked out when read; nothing stores it
- Example chat-thread.template-thread.x.a-clone-gets-a-new-conversation: Given Ben cloned the Mutual NDA into Mutual NDA (copy), a Draft at v1 that keeps no conversation; it has 9 sections and 7 fields. When Ben presses Edit with Chat on Mutual NDA (copy). Then a new chat opens with Mutual NDA (copy) beside it, its first message Ben's Let's work on the Mutual NDA (copy) template.; Clavia's reply, under the step Read Mutual NDA (copy) · 7 fields, says The template is open beside this chat: 9 sections and 7 fields. It is not published yet. Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again.; up to three suggestions sit under the reply; read back: Ben presses Edit with Chat again the next day, and the same chat opens, with the two turns and nothing written again.
- Example chat-thread.template-thread.x.an-older-template-with-changes: Given the Supplier NDA template was made before conversations were kept; it is published as v3, and its draft has changes made since. When its owner presses Edit with Chat. Then the new chat's opening reply says The draft has changes not yet published in its middle sentence; read back: had the draft had no change since v3, the same sentence would read It is published as v3, and the draft has no changes yet.

#### chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat · An archived template offers no Edit with Chat
**While** a template is archived, **the system shall** not offer Edit with Chat on it, on its page or beside a chat, and so open no conversation for it from there; its conversation, if it has one, is still reached from History and takes no change (legal-template.edit-with-chat.r.an-archived-template-takes-no-change).
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example chat-thread.template-thread.x.an-archived-template-has-no-edit-with-chat: Given Lena owns the Old MSA template, which is archived and keeps a conversation. When Lena opens the Old MSA's page. Then no Edit with Chat is shown on the page; Lena opens the conversation from History instead, reads it, and its box says This template is archived. Restore it to a draft to change it..
- Example chat-thread.template-thread.x.restored-it-offers-edit-with-chat-again: Given Lena restores the Old MSA, so it is a Draft again. When Lena opens its page. Then Edit with Chat is shown, and pressing it opens the Old MSA's conversation with it beside; read back: a message Lena sends there changes the Old MSA's draft.

#### chat-thread.template-thread.r.who-may · Edit with Chat is offered to the people who may read the template's conversation
**If** the person is not the template's owner, a Legal Admin, or shared on it as Editor or Commenter, **then the system shall** not offer Edit with Chat to them and open no conversation for them; a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action). A Commenter it opens for reads and cannot send (legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send).
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example chat-thread.template-thread.x.someone-not-shared-gets-no-edit-with-chat: Given the Mutual NDA is published; Ben, a Legal Junior, is not its owner and not shared on it. When Ben opens the Mutual NDA's page, then calls the open directly without the screen. Then no Edit with Chat is shown to him; the direct call is refused at the server, and no chat is opened or started.
- Example chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too: Given the Consulting agreement template keeps the id of the chat Grace made it in; Nora is shared on it as Editor. When Nora presses Edit with Chat on the template's page, on her own laptop. Then Grace's chat opens, with its earlier messages, and the Consulting agreement beside it; no new chat is started, because the template keeps one; read back: History does not gain a second chat about the Consulting agreement.

## 3. What happens to linked things

### Links this action changes

- **legal-template.l.conversation** (legal-template → chat-thread): **keep**. The chat id the template keeps is read and left as it is; a template with none gets the new chat's id, once.
  - Rule [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one](../part-1-chat/chat-thread/template-thread.md) · A template with no conversation gets a new one, which opens on two turns (its words are above).

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. Nothing is stopped: a reply still running in the template's conversation goes on, and opening the chat again shows it as it stands, with send off until it ends (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box).
  - Rule [chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside](../part-1-chat/chat-thread/template-thread.md) · Edit with Chat opens the chat the template keeps, with that template beside it (its words are above).
  - Rule [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box](../part-1-chat/chat-thread/ask.md) (decided): **While** Clavia is still working on a reply in a chat a template flow runs in (Describe, Upload, Extract, or a template's conversation), **when** somebody types a message, **the system shall** not send it: the words stay in the box, and the send button stays off until the reply ends, when it comes on again with the words still there.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.chat-thread-template-thread-the-new-chat-cannot-start](../part-1-chat/chat-thread/template-thread.md). Open question: For a template with no conversation, the PM settled that a chat whose id could not be stored opens anyway and is linked with its first message (q.chat-thread-template-thread-the-new-chat-is-not-kept). What does the person see when the chat cannot be started at all?
- **changed-while-open**: n/a, it writes the template's conversation only once, when it has none, and never a field another action writes while the page is open; a template archived while its page is open loses Edit with Chat when the page reads it again (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat).
- **copy**: [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (decided).
- **deleted-link**: [legal-template.r.a-deleted-conversation-clears-the-link](../part-3-templates/legal-template/00-about.md) · A deleted conversation clears the template's link to it (decided).
- **empty-input**: n/a, Edit with Chat takes no typed input; the first message is typed in the chat's own box, which is chat-thread.ask.
- **outside**: n/a, nothing leaves the app; the chat is the platform's own record in the same tenant.
- **part-done**: [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one](../part-1-chat/chat-thread/template-thread.md) · A template with no conversation gets a new one, which opens on two turns (decided; open: q.chat-thread-template-thread-the-new-chat-cannot-start; answered: q.chat-thread-template-thread-two-first-opens-at-once, q.chat-thread-template-thread-the-new-chat-is-not-kept).
- **read-cap**: n/a, it reads one template by its key and one chat by its id, never a list.
- **same-time**: [chat-thread.template-thread.x.two-press-edit-with-chat-at-once](../part-1-chat/chat-thread/template-thread.md). Given Mutual NDA (copy) keeps no conversation; Ben owns it and Nora is shared on it as Editor. When Ben and Nora press Edit with Chat on it at the same moment. Then Ben's chat is stored first, so it is the template's conversation; Nora's press opens Ben's chat instead of a chat of her own, and nothing of a second chat is left; read back: History holds one chat about Mutual NDA (copy), and pressing Edit with Chat again opens it for both.
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the chat opens the moment the control is pressed, and nothing waits for a time.
- **who-may**: [chat-thread.template-thread.r.who-may](../part-1-chat/chat-thread/template-thread.md) · Edit with Chat is offered to the people who may read the template's conversation (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box](../part-1-chat/chat-thread/ask.md) · In a template's chat, a typed message waits in the box with send off until the reply ends (decided).
- [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (decided).
- [legal-template.r.a-deleted-conversation-clears-the-link](../part-3-templates/legal-template/00-about.md) · A deleted conversation clears the template's link to it (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.chat-thread-one-chat-several-templates-share-lists](../part-1-chat/chat-thread/template-thread.md) (one-way door, answered): Upload and Extract can make several templates in one chat, and that chat is the conversation of all of them. Each template has one share list, kept as its conversation's chat share. When template A is shared with Matt and template B is not, does Matt read the turns about B in the shared chat, and may he send while B is beside it? And when someone is added on the chat's own share, do they join A, B or both? If no answer: wait.
- [q.chat-thread-template-thread-the-new-chat-cannot-start](../part-1-chat/chat-thread/template-thread.md) (two-way door, open): For a template with no conversation, the PM settled that a chat whose id could not be stored opens anyway and is linked with its first message (q.chat-thread-template-thread-the-new-chat-is-not-kept). What does the person see when the chat cannot be started at all? If no answer: nothing opens; a message says the conversation could not be opened and to try again, and the template keeps no conversation until the next press.
- [q.chat-thread-template-thread-the-new-chat-is-not-kept](../part-1-chat/chat-thread/template-thread.md) (two-way door, answered): For a template with no conversation, Edit with Chat starts a chat and then stores its id on the template. If the chat is started but storing its id fails, or the chat cannot be started at all, what does the person see, and what is left? If no answer: nothing opens, a message says the conversation could not be opened and to try again, and a chat started without its id stored is not kept, so the next press starts one again.
- [q.chat-thread-template-thread-two-first-opens-at-once](../part-1-chat/chat-thread/template-thread.md) (two-way door, answered): Two people press Edit with Chat at the same moment on a template that keeps no conversation yet. Each would start a new chat. What happens? If no answer: the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
