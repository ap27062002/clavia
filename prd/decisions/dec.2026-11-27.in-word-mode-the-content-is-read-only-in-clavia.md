---
id: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
kind: decision
title: In Word mode a template's content is read only in Clavia; content changes are made in Word or by asking Clavia in the chat
status: agreed
---

# In Word mode a template's content is read only in Clavia; content changes are made in Word or by asking Clavia in the chat

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
While templates are edited in Word, what still works in Clavia? The earlier answer kept every control but typing (accept or reject a suggestion, Restore this version, field and placeholder controls, the placeholder style) working in Clavia, synced live into Word.

## 2. Choice

```decision
id: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
question: While templates are edited in Word, what still works in Clavia, and how is a field made?
options: [only content is read only: the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work; content changes are made in Word or by asking Clavia in the chat; a name typed in brackets in Word makes a field when it syncs, and in Clavia a field comes through the chat | none: the whole template is read only in Clavia | the earlier answer: every control but typing still works in Clavia and syncs into Word live]
chosen: only content is read only: the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work; content changes are made in Word or by asking Clavia in the chat; a name typed in brackets in Word makes a field when it syncs, and in Clavia a field comes through the chat
reason: Hitansh Chandra in chat on 2026-11-27, first pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine", then on the cards pm:request-2026-11-26-templates.md "Yes, only content is read only (Recommended)", pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work; content changes are made in Word or by asking Clavia in the chat." and pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat, legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia, legal-template-field.delete.r.in-word-mode-no-delete-in-clavia, legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.set-detail.r.details-work-in-word-mode, legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat, legal-template.update.r.the-wording-follows-the-edit-mode, legal-template.set-placeholder-style~legal-template.s.open-in-word, legal-template.c.wording-is-edited-in-word, kind.template-edit-mode.word]
may_change_if: people in Word mode need to settle suggestions or fix fields without opening Word
```

## 3. Why
One-way: it says who may change the template from where, a permission. It replaces in part
dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live: accepting or rejecting a
suggestion, the field and placeholder controls and the placeholder style no longer work in Clavia in
Word mode; Restore this version still does, from Versions, and syncs into an open Word file live, as
that decision had it. Clavia's changes on an ask still land in both modes, with live sync to Word
(dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). The name of the template is neither in the
content list nor in the list of what still works: whether Name ▾ → Rename stays in Word mode is a
two-way question (q.legal-template-word-mode-rename).
