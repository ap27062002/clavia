---
id: dec.2026-11-04.typed-text-stays-on-its-version
kind: decision
title: Words typed in place stay on the version they were typed into when an upload replaces the text
status: agreed
---

# Words typed in place stay on the version they were typed into when an upload replaces the text

## 1. Question
Typing makes no version (legal-document.edit-in-place.r.typing-makes-no-version). When a new version is
uploaded, the live doc takes the new file's words. What becomes of the words typed into the version
before it?

## 2. Choice

```decision
id: dec.2026-11-04.typed-text-stays-on-its-version
question: What becomes of words typed in place when an upload replaces the live doc's text?
options: [keep it on that version: before an upload replaces the text, the typed text is stored on the version it was typed into, with no new version (recommended) | make a version of its own from the typed text first | lose it]
chosen: keep it on that version: before an upload replaces the text, the typed text is stored on the version it was typed into, with no new version (recommended)
reason: the PM's answer relayed by Vinay Khatri on 2026-11-04, pm:answers.md "no new version for the edit but it should save it for that edit", and his choice pm:answers.md "keep it on that version"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-typed-text-before-upload]
changes: [legal-document.edit-in-place.r.typed-text-stays-on-its-version, legal-document.edit-in-place.t.edited-in-place]
may_change_if: the PM team wants an in-place edit to become a version of its own
```

## 3. Why
**One-way door.** It adds stored data to a version: the words typed into it, who typed them and
when. Nothing is deleted, and the version list keeps its numbers: the version shows that it was
edited in place, and can be opened and compared with its edits. Where on the version the words are
kept is the developers' call. Not built yet.
