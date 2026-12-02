---
id: dec.2026-11-29.legal-template-list-seed-screens
kind: decision
title: The picker, the template page and Clavia's chat read the stored templates by key in this slice; the page's write controls stay hidden until their own slices
status: agreed
---

# The picker, the template page and Clavia's chat read the stored templates by key in this slice; the page's write controls stay hidden until their own slices

## 1. Question
Once the list reads the stored templates, what do the New Request picker, the template page and Clavia's chat read and write after this slice? (q.legal-template-list-seed-screens, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-seed-screens
question: Once the list reads the stored templates, what do the New Request picker, the template page and Clavia's chat read and write after this slice?
options: [the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page | move the three screens to the stored templates, the page's writes included, so its Publish writes live and the status together on the stored row | the list reads the stored templates, and the page, the picker and the chat keep the browser list until their own slices, the list's row opening the page by the key, which the browser list also uses as its id for the six stored templates]
chosen: the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page
reason: the person's answer on a card, pm:answers.md "the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page"
door: one-way
decided_by: person: Vinay Khatri, 2026-11-29
date: 2026-11-29
answers: [q.legal-template-list-seed-screens]
changes: [legal-template.make-a-draft.k.request-form-hands-on-the-key, canvas.open-template.k.page-and-chat-find-the-stored-row]
row_answer: keep
may_change_if: slice.legal-template-version-publish or the slices that build the edits bring the page's Publish, edit and use controls back
```

## 3. Why
Vinay Khatri answered on 2026-11-29, picking the recommended option. The picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never by a record id or a browser id. The picker offers the rows whose live is on. That holds because q.legal-template-list-old-columns-and-their-readers was answered with its first option, which keeps live in step with Published (dec.2026-11-29.legal-template-list-old-columns-and-their-readers). The template page only shows the stored row. Its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page. The hiding is only for this slice's release: the rules that say who may use those controls keep their words, and the later slices build the controls to them.
