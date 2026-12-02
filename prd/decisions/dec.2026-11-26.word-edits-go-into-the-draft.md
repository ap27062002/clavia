---
id: dec.2026-11-26.word-edits-go-into-the-draft
kind: decision
title: Word changes go into a template's draft, people's changes make no version, and the one library folder stays
status: agreed
---

# Word changes go into a template's draft, people's changes make no version, and the one library folder stays

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: What it says of Clavia's changes and Publish still holds; nothing comes back from Word. This decision is left standing so that a reader knows what the book said before.

## 1. Question
dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder made a Word save a new version of a template. The request puts Word changes into the draft, with versions made only by Publish, as Intake has put Word changes on the same version since 5 Nov. Which holds?

## 2. Choice

```decision
id: dec.2026-11-26.word-edits-go-into-the-draft
question: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder made a Word save a new version of a template. The request puts Word changes into the draft, with versions made only by Publish, as Intake has put Word changes on the same version since 5 Nov. Which holds?
options: [into the draft; Publish makes versions; the one shared library folder for the Word files stays | a Word save makes a new version, as decided on 31 Oct]
chosen: into the draft; Publish makes versions; the one shared library folder for the Word files stays
reason: Hitansh Chandra answered at the plan check in chat on 2026-11-27, pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)", with pm:request-2026-11-26-templates.md "the shared library folder for the Word files stays."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
replaces: [dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder]
answers: [q.legal-template-storage-versions, q.legal-template-storage-folder]
changes: [feat.template-word-and-download.scope.back-into-the-draft, legal-intake-settings.f.template-library-folder, legal-template.f.editor-file, legal-template.f.version, legal-template.f.versions, legal-template.open-in-editor.r.a-templates-file-is-made-once, legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection, legal-template.open-in-editor.r.the-library-folder-is-made-once, legal-template.open-in-editor~kind.legal-template-editor.sharepoint, legal-template.open-in-editor~legal-template.l.editor-session-users, legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version, legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft, legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs, legal-template.reclaim-into-the-draft~legal-template.l.editor-session-users, legal-template.reclaim-into-the-draft~legal-template.s.open-in-word, legal-template.update.r.the-owner-and-legal-admins-type-straight-in]
may_change_if: a Word session must be kept as a version of its own, for example for a record of who changed what in Word
```

## 3. Why
Since later on 2026-11-27 an Editor's Word session is no longer opened in Reviewing: everyone's Word
changes go into the draft, and only a change Word tracked waits as a suggestion
(dec.2026-11-27.editors-edit-the-draft-directly).

Since 2026-11-27 its "Publish makes versions" half holds only for people's changes: each change Clavia
makes saves a version too (dec.2026-11-27.an-agent-change-saves-a-version). Word changes still go
into the draft with no version, and the library folder stays.

One-way: history. What stands of the 31 Oct page is its folder half: one shared library folder, one file per template, now through the company's one SharePoint connection. Its version half ends: a closed Word session's changes go into the draft, and a version is made only by Publish (legal-template-version.publish).
