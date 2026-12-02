---
id: legal-template.upload
kind: action
thing: legal-template
verb: create
title: Upload existing templates and keep them as they are
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.upload-templates-dialog.upload]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, chat-thread]
ours: no-code-yet
status: removed
old_ids: []
---

# Upload existing templates and keep them as they are

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload.md](../../answers/legal-template-upload.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-29 (chg.2026-11-29.split-upload). It held 32 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-uploading (it starts the flow; each part after it is started by the one before): Who starts it, and the dialog, How Upload thinks.
- legal-template.upload-group-and-name: Grouping and names, The context note.
- legal-template.upload-read-template-files: What happens with each kind of file.
- legal-template.upload-sort-out-other-files: What happens with each kind of file.
- legal-template.upload-build-and-reply: Building, and the reply, and from Who starts it, and the dialog the rule on who owns each template.

What the page said before it was split:

A Legal user opens New Template → Upload templates, or drops files on the Templates list, adds one or
more PDF, DOC or DOCX files (from the computer or a connected source), may rename them and add a
note, and presses Upload. The dialog closes and a chat opens. Clavia reads each file, proposes how
the files group into templates, as Extract does: files of the same contract type, language,
jurisdiction and side are offered as one template, which the person can split, and where their
wording differs Clavia asks which to keep. It builds nothing until the person confirms. **Upload asks
nothing about the content unless the note or the ask needs it**: each file is kept as it is, its
wording, language, jurisdiction, numbering and schedules. Its cards are the grouping card, the wording
question when grouped files differ, new template or new version (with the permission check), and the
blanks card; and when the note or the ask needs research ("make sure the data clauses meet GDPR"),
Clavia researches what was asked and asks with one card how to go on
(legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on). Each template made is a Draft at v1 owned by the person; a file that
matches a template the company keeps may instead go into that template's draft
(legal-template.take-a-new-version-from-a-file). Clavia checks each one against market samples and the
law of its jurisdiction and lists what it found as **Things to look at**, changing nothing. Nothing of
this is built (`ours: no-code-yet`).

What every flow shares is on `conv.template-drafting`: the grouping card
(conv.template-drafting.x.the-grouping-card, conv.template-drafting.r.what-makes-separate-templates,
conv.template-drafting.r.left-out-files-say-why, conv.template-drafting.r.one-file-with-several-agreements,
conv.template-drafting.r.the-grouping-changes-by-chat, conv.template-drafting.r.build-these-or-yes-confirms),
the blanks card (conv.template-drafting.r.a-blanks-card-row and the rules beside it), the field
groups, how each detail is set (conv.template-drafting.r.how-the-type-is-set: a file that fits none of
the contract types is filed under Other), the check and the reply's ending. This page holds what is
Upload's own.

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-template.start-uploading.

## 5. People part way through
None: the page is removed. What it said moved to legal-template.start-uploading.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None of its own: each question moved to the page of the rule it blocks.
