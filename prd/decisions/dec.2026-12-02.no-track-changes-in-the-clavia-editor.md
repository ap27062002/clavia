---
id: dec.2026-12-02.no-track-changes-in-the-clavia-editor
kind: decision
title: Clavia's own .docx editor has no Track changes; a suggested change comes only from Word's own tracked changes
status: agreed
---

# Clavia's own .docx editor has no Track changes; a suggested change comes only from Word's own tracked changes

## 1. Question
On 2026-11-27 the PM answered that Clavia's own .docx editor has Word's Track changes, so that in Clavia mode
a change typed with it on waits as a suggestion (q.legal-template-tracked-changes-in-the-clavia-editor). The
design (clavia-ten.vercel.app/#templates) shows no Track changes control on the template page. Which does the
book follow?

## 2. Choice

```decision
id: dec.2026-12-02.no-track-changes-in-the-clavia-editor
question: Does Clavia's own .docx editor on the template page have a Track changes button or toggle, so that a change typed in Clavia mode can wait as a suggestion?
options: [No Track changes in Clavia's editor, as the design shows: no button or toggle for anyone; in Clavia mode every typed change goes straight into the draft; a suggested change comes only from Word's own tracked changes in the template's Word file, in Word mode | Keep Track changes in Clavia's editor, as answered on 2026-11-27]
chosen: No Track changes in Clavia's editor, as the design shows: no button or toggle for anyone; in Clavia mode every typed change goes straight into the draft; a suggested change comes only from Word's own tracked changes in the template's Word file, in Word mode
reason: Hitansh Chandra in chat on 2026-12-02, pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Follow the design" and pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [legal-template-suggestion.create~legal-template-suggestion.l.author, legal-template.update.r.tracked-changes-in-the-clavia-editor, legal-template.update.r.no-track-changes-in-the-clavia-editor, legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.x.matt-types-thirty-days, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template.c.may-suggest, q.legal-template-tracked-changes-in-the-clavia-editor]
may_change_if: the design gains a Track changes control on the template page
```

## 3. Why
Two-way, as the question it reverses was. No stored data changes shape. Nobody is part way through, because
the editor's Track changes was never released. It reverses the answer of 2026-11-27 to
q.legal-template-tracked-changes-in-the-clavia-editor; legal-template.update.r.tracked-changes-in-the-clavia-editor
is kept as removed, and legal-template.update.r.no-track-changes-in-the-clavia-editor says what holds now.

What stays as it was: a tracked change made in the template's Word file, in Word mode, is a waiting suggestion
(legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion), and Accept and Reject of a suggestion
are unchanged (legal-template-suggestion.accept, legal-template-suggestion.reject). A suggestion that came
from Word and still waits when the company switches to Clavia mode still shows in Clavia's editor, as Word
shows a tracked change, and is settled there by the owner or a Legal Admin
(dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change); Clavia's editor only makes no new one.

The PM's "raise a ticket" is LB-1777, raised outside the book. The app today has the toggle
(app/src/clavia/templates/page/editor/WordingEditor.tsx); taking it out is that ticket's work.
