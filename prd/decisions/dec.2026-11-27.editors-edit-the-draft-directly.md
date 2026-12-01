---
id: dec.2026-11-27.editors-edit-the-draft-directly
kind: decision
title: Editors edit a template's draft directly, in Word and in Clavia; suggested changes come only from Word's own tracked changes
status: agreed
---

# Editors edit a template's draft directly, in Word and in Clavia; suggested changes come only from Word's own tracked changes

## 1. Question
The request made every change an Editor makes, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, a suggested change that waits for the owner or a Legal Admin. Asked how an Editor suggests in Word mode without Word, the PM changed the Editor's permissions. Do Editors now edit the draft directly, and where do suggested changes come from?

## 2. Choice

```decision
id: dec.2026-11-27.editors-edit-the-draft-directly
question: Do Editors edit a template's draft directly, in Word and in Clavia, like the owner and Legal Admins, and where do suggested changes come from then?
options: [Direct edits, no suggestions: Editors edit the draft directly in both places, like the owner and Legal Admins; suggested changes then come only from Word's own tracked changes when someone turns them on; accept and reject stay with the owner and Legal Admins | Editors keep suggesting, as the request wrote: every Editor change is a suggested change]
chosen: Direct edits, no suggestions: Editors edit the draft directly in both places, like the owner and Legal Admins; suggested changes then come only from Word's own tracked changes when someone turns them on; accept and reject stay with the owner and Legal Admins
reason: Hitansh Chandra in chat on 2026-11-27, pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia." and, on the card, pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins; suggested changes then come only from Word's own tracked changes when someone turns them on; accept and reject stay with the owner and Legal Admins."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [chat-turn.press-a-suggestion.r.in-a-templates-conversation-whoever-may-send-may-press, conv.template-drafting.r.clavia-acts-with-the-askers-rights, legal-template-field.add.r.an-editors-field-goes-into-the-draft, legal-template-field.add.r.who-may, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft, legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete.r.an-editors-delete-goes-into-the-draft, legal-template-field.delete.r.who-may, legal-template-field.rename.r.an-editors-rename-goes-into-the-draft, legal-template-field.rename.r.who-may, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.only-who-may-change-makes-one, legal-template-suggestion.r.only-wording-is-suggested, legal-template-version.r.an-editors-ask-of-clavia-saves-a-version, legal-template.archive.r.an-open-word-session-goes-into-the-draft-first, legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft, legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply, legal-template.open-in-editor.r.who-may-and-in-which-mode, legal-template.r.wording-changes-in-clavia-and-in-word, legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions, legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft, legal-template.set-detail.r.an-editors-change-goes-into-the-draft, legal-template.set-detail.r.who-may, legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft, legal-template.set-placeholder-style.r.who-may, legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft, legal-template.update.r.an-editors-rename-goes-into-the-draft, legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.r.who-may, legal-template.c.may-change, legal-template.c.may-suggest, legal-template-suggestion.create~legal-template-suggestion.l.author, legal-template-suggestion.create~legal-template-suggestion.l.field, legal-template.archive~legal-template.s.open-in-word, legal-template.open-in-editor.t.menu-item, legal-template.reclaim-into-the-draft~legal-template.s.open-in-word, legal-template.share.t.roles, legal-template.share~legal-template.s.open-in-word]
may_change_if: owners need to see and approve each change an Editor makes before it reaches the draft
```

## 3. Why
Later the same day Hitansh Chandra answered that Clavia's own .docx editor has Track changes
(q.legal-template-tracked-changes-in-the-clavia-editor), so in Clavia mode a change typed there with
Track changes on waits as a suggestion too; "only from Word's own tracked changes" reads as "only from
tracked changes". On 2026-12-02 he reversed that answer (dec.2026-12-02.no-track-changes-in-the-clavia-editor):
Clavia's editor has no Track changes, and "only from Word's own tracked changes" reads as written again.

One-way: it changes who may change the company's paper, a permission. It replaces in part three
earlier rows. The request's "every change an Editor makes is a suggested change" (written under
dec.2026-10-27.pm-is-the-reference on legal-template-suggestion.create and the pages that started it)
ends: an Editor's typing, Word edits, field and detail changes and Clavia asks change the draft, and a
Clavia ask saves a version as anyone's does (legal-template-version.r.each-clavia-change-saves-a-version).
dec.2026-11-27.an-editors-ask-of-clavia-saves-a-version keeps its version half and loses its "holding
their suggestions" half. dec.2026-11-27.templates-are-edited-in-word-or-in-clavia keeps the one company
setting and loses "Editors in Reviewing". The suggestion record and Accept and Reject stay, for Word's
tracked changes. Who settles a tracked change in Word is dec.2026-11-27.word-is-trusted-as-it-is.
