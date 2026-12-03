---
id: book.answer-canvas-open-template
kind: generated
title: What happens when someone does this: Open a template beside the conversation
status: generated
---

# What happens when: Open a template beside the conversation

Action `canvas.open-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/open-template.md](../part-1-chat/canvas/open-template.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "the carded thing's name, with a line under it" on One reply (at most one per reply, under the words, except in a template flow, where a reply carries one card for each template made (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); a template card reads the template's name, Template · Draft and Open (ours: in a server template chat each card sits in its own message's row of the thread, with the template's mark); a review table card reads <table name> · Review table · N documents · N columns, with · reading while it is read (legal-review-table.r.the-chat-shows-the-table-card; ours: not built)); "Open \<the template's name\> (the aria-label)" on Template chat (the chat's header, beside the title and its other controls, while the chat has a template: the one it edits, else the one beside it, else the first a reply made); "Outputs and files (the aria-label), listing \<the template's name\> · Template" on Template chat (the chat's header, beside Open \<the template's name\>, only while the chat is about two or more templates; one row per template it is about); the Template kind on Canvas kinds; the a template, opened beside the conversation kind on What a card under a reply leads to; Clavia (agent); the action Open the conversation a template is changed in; the action Start describing a template, and get one Draft back; the action Build the uploaded templates, and reply; the action Build the extracted templates, and reply.
- **Where the code starts it:** `screen.bot-turn.artifact-card`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-1-chat/canvas/open-template.md](../part-1-chat/canvas/open-template.md))

## 2. Rules it follows

#### canvas.open-template.r.a-template-opens-beside-the-conversation · A template opens in the canvas beside the conversation, tied to that conversation's page
**When** a template card is pressed, or a template flow or Edit with Chat opens a template, **the system shall** put that template in the canvas beside the conversation, with the kind `Template` and the template's key, record the conversation's page as the page the canvas belongs to, and keep the conversation on screen; whatever the canvas held before is replaced (canvas.r.one-at-a-time).
- Status: decided.
- Example canvas.open-template.x.a-card-opens-the-template-beside: Given Grace, a Lawyer, owns the Consulting agreement template, a Draft at v1 that Clavia made in this conversation, and the canvas is closed. When Grace presses Open on its card, which reads Consulting agreement and Template · Draft. Then the template opens in the canvas beside the conversation, on its latest draft, and the address does not change; the frame shows its wording with Fields, Details and Activity, Name ▾ with Versions, Publish, Edit with Chat, Share and comments, because Grace owns it; read back: Grace types a new sentence into the template beside the chat, then opens the template from the Templates list, and the sentence is in its draft there.
- Example canvas.open-template.x.a-second-card-replaces-the-first: Given one Upload chat made Vendor MSA, Order Form and DPA (EU); Vendor MSA, the first, opened beside the chat. When Roger presses Open on the Order Form card. Then Order Form takes the canvas in place of Vendor MSA; only one template is beside the chat at a time; read back: pressing the Vendor MSA card again puts Vendor MSA back beside the chat.

#### canvas.open-template.r.the-frame-draws-the-template-page · The frame draws the template page, with every control the person may use
**While** a template is in the canvas, **the system shall** draw in it the template page as the template's own address draws it — its wording, Fields, Details and Activity, Versions, Publish, Edit with Chat, Share and comments — each under its part-3 rule and each shown only to the people who may use it (legal-template.r.every-control-shows-only-to-who-may), so working on a template beside a conversation is the same work as on its own page.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example canvas.open-template.x.a-card-opens-the-template-beside: Given Grace, a Lawyer, owns the Consulting agreement template, a Draft at v1 that Clavia made in this conversation, and the canvas is closed. When Grace presses Open on its card, which reads Consulting agreement and Template · Draft. Then the template opens in the canvas beside the conversation, on its latest draft, and the address does not change; the frame shows its wording with Fields, Details and Activity, Name ▾ with Versions, Publish, Edit with Chat, Share and comments, because Grace owns it; read back: Grace types a new sentence into the template beside the chat, then opens the template from the Templates list, and the sentence is in its draft there.
- Example canvas.open-template.x.an-editor-sees-what-an-editor-may-use: Given Nora is shared on the Consulting agreement template as Editor, and its conversation is shared with her too. When Nora presses Open on the template's card in that conversation. Then the template opens beside the chat on its latest draft; she sees Edit with Chat and comments, and no Publish and no Share, which are for the owner or a Legal Admin; read back: what she types beside the chat is kept as her suggested change, as it is on the template's own page.

#### canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version · It opens on the latest draft for those who may see it, the published version for everyone else
**When** a template is opened in the canvas, **the system shall** start from the latest draft for a person who may see the draft (legal-template.c.may-see-the-draft), and from the last published version for anyone else who may see the template, leaving the frame's version empty, so an older version on show for one template is never carried to the next.
- Status: decided.
- Uses the test [legal-template.c.may-see-the-draft](../part-3-templates/legal-template/00-about.md) (may see the draft): the person owns the template, is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams), or is on its share list as Editor or Commenter (legal-template.f.shared-with). A Legal Senior or Junior who is none of these does not see another person's draft
- Uses the test [legal-template.c.may-see](../part-3-templates/legal-template/00-about.md) (may see this template): the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts)
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example canvas.open-template.x.a-card-opens-the-template-beside: Given Grace, a Lawyer, owns the Consulting agreement template, a Draft at v1 that Clavia made in this conversation, and the canvas is closed. When Grace presses Open on its card, which reads Consulting agreement and Template · Draft. Then the template opens in the canvas beside the conversation, on its latest draft, and the address does not change; the frame shows its wording with Fields, Details and Activity, Name ▾ with Versions, Publish, Edit with Chat, Share and comments, because Grace owns it; read back: Grace types a new sentence into the template beside the chat, then opens the template from the Templates list, and the sentence is in its draft there.
- Example canvas.open-template.x.someone-else-opens-on-the-published-version: Given the Mutual NDA template is published as v4, and its draft has changes not yet published; Ben, a Legal Junior, is neither its owner nor shared on it. When Ben presses a card for the Mutual NDA in his own conversation. Then the template opens beside his conversation on v4, the published version, read only; none of the draft's unpublished changes show.

#### canvas.open-template.r.never-from-the-list · The canvas takes a template beside a conversation only; from the list it is the template's own page
**The system shall** open a template in the canvas only beside a conversation, never full screen on opening and never from a list: opened from the Templates list it is the template page at its own address (legal-template.r.the-template-page-has-its-own-address), and this action leaves the frame's from-a-list and full-screen values off.
- Status: decided.
- Example canvas.open-template.x.from-the-list-it-is-the-page: Given Grace is on the Templates list, and no conversation is open. When Grace opens the Consulting agreement from its row. Then the template page opens full page over the list, at the template's own address; nothing is put in the canvas, and no conversation is opened; read back: Grace presses Back to Templates and then opens New Chat, and no template is beside the empty chat.

#### canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it · A person who may not see the template sees nothing of it in the canvas
**If** the person may not see the template (legal-template.c.may-see), **then the system shall** show in the canvas what its own address shows such a person, "You don't have access to this template. Ask its owner to share it." (legal-template.r.a-draft-you-may-not-see-says-ask-the-owner), and nothing of the template, its name included; the server gives the frame nothing to draw (legal-template.r.the-server-checks-every-action).
- Status: decided.
- Uses the test [legal-template.c.may-see](../part-3-templates/legal-template/00-about.md) (may see this template): the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts)
- Example canvas.open-template.x.a-card-for-a-draft-not-shared: Given Grace's conversation, in which Clavia made a draft template, is shared with Priya, a Requester, and the template's draft is not shared with her. When Priya presses Open on the template's card. Then the canvas says You don't have access to this template. Ask its owner to share it.; nothing of the template shows, its name included.
- Example canvas.open-template.x.an-editor-sees-what-an-editor-may-use: Given Nora is shared on the Consulting agreement template as Editor, and its conversation is shared with her too. When Nora presses Open on the template's card in that conversation. Then the template opens beside the chat on its latest draft; she sees Edit with Chat and comments, and no Publish and no Share, which are for the owner or a Legal Admin; read back: what she types beside the chat is kept as her suggested change, as it is on the template's own page.

#### canvas.open-template.r.a-gone-template-keeps-the-frame-open · A template deleted before or while it is beside the chat keeps the frame open and says so
**If** the template in the canvas has been deleted, **then the system shall** keep the canvas open with the template's key, show in it "This template has been deleted." (legal-template.r.a-deleted-templates-link-says-so), and close nothing; the conversation beside it stays as it was.
- Status: decided.
- Example canvas.open-template.x.a-card-for-a-deleted-template: Given Grace deleted the Old MSA template yesterday, and an older reply in her conversation still carries its card. When Grace presses Open on that card. Then the canvas opens beside the conversation and says This template has been deleted.; the conversation stays on screen, and Close shuts the canvas as for any kind.
- Example canvas.open-template.x.a-card-opens-the-template-beside: Given Grace, a Lawyer, owns the Consulting agreement template, a Draft at v1 that Clavia made in this conversation, and the canvas is closed. When Grace presses Open on its card, which reads Consulting agreement and Template · Draft. Then the template opens in the canvas beside the conversation, on its latest draft, and the address does not change; the frame shows its wording with Fields, Details and Activity, Name ▾ with Versions, Publish, Edit with Chat, Share and comments, because Grace owns it; read back: Grace types a new sentence into the template beside the chat, then opens the template from the Templates list, and the sentence is in its draft there.

#### canvas.open-template.r.the-template-chats-header-brings-it-back · A template chat's header opens its template beside the chat again
**When** somebody presses Open <the template's name> or picks the template in Outputs and files in a template chat's header, **the system shall** put that template beside the chat again on its latest version (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version), also after the panel was closed; an Edit with Chat chat names the template it edits, a Describe, Upload or Extract chat names the templates its replies made (the shortcut the one beside the chat, else the first, and Outputs and files every one, shown only while it lists two or more), and a chat with no template yet shows neither control.
- Status: decided.
- Example canvas.open-template.x.the-header-brings-the-template-back: Given Grace, a Lawyer, owns the Supplier NDA template, a Draft at v2, and opened its chat with Edit with Chat; the template is beside the chat. When Grace closes the template with Close, then presses Open Supplier NDA in the chat's header. Then Supplier NDA is beside the chat again, on its latest draft, and the address does not change; the header shows no Outputs and files: the chat is about one template, and Open Supplier NDA is its way back; read back: Grace reloads the chat, closes the template again and opens it with Open Supplier NDA, and it shows v2's wording.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.template** (canvas → legal-template): **keep**. Nothing happens to the template: opening it in the canvas writes a handle into the browser's memory and changes no record. The template page inside the frame then reads it, and what it writes there is part-3's.
  - Rule [canvas.open-template.r.a-template-opens-beside-the-conversation](../part-1-chat/canvas/open-template.md) · A template opens in the canvas beside the conversation, tied to that conversation's page (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Template (kind.canvas.template): the Template kind on Canvas kinds. Home: [kind.canvas.template](../part-1-chat/kinds-canvas.md).
- a template, opened beside the conversation (kind.chat-artifact.template): the a template, opened beside the conversation kind on What a card under a reply leads to. Home: [kind.chat-artifact.template](../part-1-chat/kinds-chat-artifact.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.template: Template (kind.canvas.template).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, the frame keeps a handle and never a record (canvas.r.the-frame-never-checks-what-it-points-at), so another writer's change to the template reaches none of the values this action writes; the template page beside the chat shows Clavia's and other people's changes as its own page does (legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change).
- **copy**: n/a, a canvas is never copied; opening a second thing replaces the first, and there is no second canvas to copy into.
- **deleted-link**: [canvas.open-template.r.a-gone-template-keeps-the-frame-open](../part-1-chat/canvas/open-template.md) · A template deleted before or while it is beside the chat keeps the frame open and says so (decided).
- **empty-input**: n/a, the action takes no typed input; a card or a flow names the one template to open.
- **input-while-busy**: n/a, the open writes one browser store and calls nothing of its own; pressing a second card while the template page is still reading replaces the frame at once (canvas.r.one-at-a-time).
- **numeric-range**: [canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version](../part-1-chat/canvas/open-template.md) · It opens on the latest draft for those who may see it, the published version for everyone else (decided).
- **outside**: n/a, opening writes the frame's values in the browser's memory and sends nothing; what the template page inside it reads and writes is part-3's actions'.
- **read-cap**: n/a, the template page reads one template by its key, never a list, so no cap is reached.
- **same-time**: [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the canvas opens at once, and nothing about it is timed.
- **who-may**: [canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it](../part-1-chat/canvas/open-template.md) · A person who may not see the template sees nothing of it in the canvas (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) · The frame keeps a handle, not a record (today).
- [legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change](../part-3-templates/legal-template/edit-with-chat-land-the-change.md) · The template beside the chat shows the change, saved as a new version (decided).
- [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

None.


See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
