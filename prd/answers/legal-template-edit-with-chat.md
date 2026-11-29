---
id: book.answer-legal-template-edit-with-chat
kind: generated
title: What happens when someone does this: Change a template by asking Clavia in its conversation
status: generated
---

# What happens when: Change a template by asking Clavia in its conversation

Action `legal-template.edit-with-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/edit-with-chat.md](../part-3-templates/legal-template/edit-with-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-29 (chg.2026-11-29.split-edit-with-chat). It held 31 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-editing-with-chat (it starts the flow, and starts the others): Who may ask, and when nothing can change, but for its archived-template and owner rules.
- legal-template.edit-with-chat-land-the-change: Where Clavia's change lands, People changing the template while Clavia works, and from Who may ask, and when nothing can change the rules on an archived template and on the owner and share list.
- legal-template.edit-with-chat-change-wording-and-fields: What Clavia does with each kind of ask.
- legal-template.edit-with-chat-answer-other-asks: What Clavia does with each kind of ask.

What the page said before it was split:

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
jurisdiction, a translation) runs all six, as legal-template.rework-with-chat. Commenters read the
conversation and cannot send. Nothing of this is built (`ours: no-code-yet`).

Field changes are made by legal-template-field.add, .rename and .delete, and detail changes by
legal-template.set-detail and legal-template.set-placeholder-style, each started from here, for an
Editor as for the owner. What every flow shares (never
publishing or managing a template, acting with the asker's rights, a person's words winning in the
paragraph both touched, the question card's template words, suggestions after a reply) is on
`conv.template-drafting`.

(from [part-3-templates/legal-template/edit-with-chat.md](../part-3-templates/legal-template/edit-with-chat.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version); see [kind.legal-template-activity.clavia-saved-a-version](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
