---
id: book.answer-legal-template-upload
kind: generated
title: What happens when someone does this: Upload existing templates and keep them as they are
status: generated
---

# What happens when: Upload existing templates and keep them as they are

Action `legal-template.upload`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/upload.md](../part-3-templates/legal-template/upload.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.upload-templates-dialog.upload`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-3-templates/legal-template/upload.md](../part-3-templates/legal-template/upload.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- created the template (described, uploaded <file>, or built from N signed contracts) (kind.legal-template-activity.created). Triggers that listen: none.
- Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type created the template (described, uploaded <file>, or built from N signed contracts) (kind.legal-template-activity.created); see [kind.legal-template-activity.created](../part-3-templates/kinds-legal-template-activity.md).
- A person's history row of type Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version); see [kind.legal-template-activity.clavia-saved-a-version](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
