---
id: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
kind: decision
title: A template's editor file lives in one shared library folder, and a Word save becomes a real version
status: agreed
---

# A template's editor file lives in one shared library folder, and a Word save becomes a real version

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

> **Replaced in part on 2026-11-27 by [dec.2026-11-26.word-edits-go-into-the-draft](dec.2026-11-26.word-edits-go-into-the-draft.md).**
> Hitansh Chandra answered "Into the draft; Publish makes versions (Recommended)" at the Templates plan check.
> What still holds from this page: one shared library folder, one Word file per template, made once and reused,
> now through the company's one SharePoint connection. What ends: a Word save making a new version. A closed
> Word session's changes go into the template's draft, and only Publish makes a version. The page is kept as the record.

## 1. Question
[dec.2026-10-31.legal-template-is-the-library](dec.2026-10-31.legal-template-is-the-library.md)
made `legal_template` the real library a legal admin writes. Giving it the same Open in Word
feature documents have — the PM's own request
(`pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft"`)
— needs the same two questions documents already answered: where does the outside file live, and
what happens to version history when a save comes from Word instead of from the screen. A
template has no request to group a folder under, and today it has one version number on the row
with no history at all, unlike a document's own `versions` list.

## 2. Choice

```decision
id: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
question: Where does a template's editor file live, and does opening one in Word and saving create a real version?
options: [one shared workspace-level Templates folder holding every template's file, with a real appended versions list replacing the single version number (recommended); one folder per template, each holding that one template's file, with a real versions list; one shared folder, keeping the single-version overwrite model with no history]
chosen: one shared workspace-level Templates folder holding every template's file, with a real appended versions list replacing the single version number
reason: pm:answers.md "one shared library folder, one file per template" and pm:answers.md "real version history, like documents"
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: [q.legal-template-storage-folder, q.legal-template-storage-versions]
changes: [legal-intake-settings.f.template-library-folder, legal-template.f.editor-file, legal-template.f.versions]
may_change_if: templates are offered an editor other than the company's one SharePoint connection, so a file may live outside the one library folder (until 2026-11-27 this read: a workspace connects both SharePoint and Google at once). Its version half has already changed: dec.2026-11-26.word-edits-go-into-the-draft replaced it on 2026-11-27
```

## 3. Why

**The shape, mirroring documents at the library level instead of the request level.**
Documents group by request because a request is the natural folder; templates have no such
grouping, so the folder is the library itself — one per workspace, lazily created the first time
any template is opened in an editor, the same way a request's own folder is lazily created on its
first open:

- `legal-intake-settings.f.template-library-folder` (new, JSON): which provider (`sharepoint` or
  `google`), the site or drive id, the folder id, and when it was created. One per workspace, not
  per template — the settings record is where this book already keeps workspace-level Intake
  configuration, so it is where this lives too, even though the library itself is not an Intake
  concept. There is no dedicated Templates-settings page yet; this field is owed one if that page
  is ever written.
- `legal-template.f.editor-file` (new, JSON): which provider, the file id inside the shared
  folder, who has it open right now, when it was opened, when it was last synced, and whether the
  connector token is live or expired. One per template, created the first time that template is
  opened and reused after — exactly `legal-document.f.editor-file`'s own shape.
- `legal-template.f.versions` (new, list, replacing `legal-template.f.version`): every saved
  version of the template's wording, newest last, each with its number, who made it, the paragraph
  blocks that version held, and a moment. A version made by reclaiming a Word session re-derives
  `legal-template.f.field-list` from whatever `{{key}}` tokens the edited paragraphs still
  contain, the same rule the field already states for a key naming nothing this book knows: left
  as its own label in square brackets. `legal-template.f.live` stays a flag on the row, not on a
  version — it still means the template's current (newest) version may be offered, the same thing
  the single version number used to mean.

**What this does not settle.** The actions themselves —
[legal-template.open-in-editor](../part-3-templates/legal-template/open-in-editor.md) and
[legal-template.reclaim-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) —
are written alongside this decision and carry their own open questions, the same split the
document actions kept from their own decision. Re-deriving `field-list` from edited paragraph text
is new logic no automation has today; it is the one piece of this shape without a document-side
precedent to copy, and is flagged as such on that action's own page.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
