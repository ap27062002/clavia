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
status: removed
old_ids: []
---

# Change a template by asking Clavia in its conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-edit-with-chat.md](../../answers/legal-template-edit-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-template.start-editing-with-chat.

## 5. People part way through
None: the page is removed. What it said moved to legal-template.start-editing-with-chat.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None of its own: each question moved to the page of the rule it blocks.
