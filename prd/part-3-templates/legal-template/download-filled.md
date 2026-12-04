---
id: legal-template.download-filled
kind: action
thing: legal-template
verb: domain
title: Download the filled document from Use Template
feature: feat.use-template.scope.download
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.use-template.open-in-word]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template-version]
ours: no-code-yet
status: removed
old_ids: []
---

# Download the filled document from Use Template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-download-filled.md](../../answers/legal-template-download-filled.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Since 2026-12-03** the button this page calls Open in Word is named **Download** (dec.2026-12-03.templates-have-no-open-in-word); what it does is unchanged. The page stays removed from Templates, as below.

**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record.

What follows is the page as it stood before.

On the Use Template page, **Open in Word** beside Create Draft downloads the filled document as a
.docx: the template's last published version with the values in the boxes, the empty fields left as
their bracketed names. Nothing is recorded: no document is made in Clavia, Drafts made does not move,
no Activity line is written, and the values stay on the page. It is not the template page's Open in
Word, which opens the template itself in SharePoint (legal-template.open-in-editor). Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-template.download-filled.r.who-may · Everyone who may use the template may download it filled
**The system shall** offer Open in Word on Use Template to everyone who may use the template, and refuse it for anyone else, or for a template no longer offered.

```rule
id: legal-template.download-filled.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-use, legal-template.c.is-offered]
cases: [who-may]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download-filled.x.a-call-for-an-archived-template, legal-template.download-filled.x.priya-downloads-her-nda]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Use Template · Everyone who can see a published template"
```

#### legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing · Open in Word on Use Template downloads the filled .docx and records nothing
**When** a person presses Open in Word on Use Template, **the system shall** give their browser a .docx of the last published version with the values in the boxes and every empty field as its name in brackets, and record nothing: no document, no Drafts made, no Activity line, and the values stay on the page.

```rule
id: legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing
ears: event
uses: [legal-template-version.f.wording, legal-template.f.drafts-made, legal-template-field.r.an-empty-field-stays-as-its-bracketed-name]
cases: [empty-input]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download-filled.x.priya-downloads-her-nda]
sources:
  - pm:request-2026-11-26-templates.md "Downloads the filled document as a .docx; nothing is recorded."
  - pm:request-2026-11-26-templates.md "An empty field stays in a drafted document as its name in brackets, for someone to fill by hand."
```

#### legal-template.download-filled.r.its-name-and-message · The file's name and the message
**When** the filled file is given, **the system shall** name it "<template name>.docx" and show "Downloading <name>.docx", as Download does (recommended; open).

```rule
id: legal-template.download-filled.r.its-name-and-message
ears: event
uses: [legal-template.f.title, legal-template.download.r.a-docx-with-placeholders-in-the-style]
cases: []
states: []
level: edge
status: removed
decision: none
questions: [q.legal-template-download-filled-name-and-message]
examples: [legal-template.download-filled.x.priya-downloads-her-nda]
sources:
  - pm:request-2026-11-26-templates.md "Downloads the filled document as a .docx; nothing is recorded."
```

## 3. Examples

```example
id: legal-template.download-filled.x.a-call-for-an-archived-template
rules: [legal-template.download-filled.r.who-may]
case: who-may
states: [legal-template.s.archived]
given:
  - "SaaS MSA" is Archived
when: Priya sends its Use Template download straight to the server
then:
  - it is refused, and no file is given
proof: none
```

```example
id: legal-template.download-filled.x.priya-downloads-her-nda
rules: [legal-template.download-filled.r.who-may, legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing, legal-template.download-filled.r.its-name-and-message]
case: empty-input
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, Drafts made 12; Priya filled 5 of its 7 boxes on Use Template
when: Priya presses Open in Word beside Create Draft
then:
  - a .docx downloads with the 5 values and "[Counterparty address]" and "[Our signatory]" where nothing was typed; under the recommended answer it is named "Mutual NDA (UK).docx"
  - her 5 values are still in the boxes
  - read back: Priya goes back to Templates; the row still reads Drafts made 12, Activity has no new line, and History has no new chat
proof: none
```

## 4. Ripple
None: the download writes nothing and changes no link.

## 5. People part way through
None: it reads the last published version and leaves the template as it was.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.download-filled.k.same-time | same-time | n/a: it writes nothing; two people each get their own file |
| legal-template.download-filled.k.copy | copy | n/a: the file goes to the person's own computer and is kept nowhere in the app |
| legal-template.download-filled.k.outside | outside | n/a: the file goes only to the browser of the person who asked; nothing is sent to another system |
| legal-template.download-filled.k.who-may | who-may | legal-template.download-filled.r.who-may |
| legal-template.download-filled.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.download-filled.k.time | time | n/a: the file is made at the press from the boxes as they are |
| legal-template.download-filled.k.changed-while-open | changed-while-open | legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty |
| legal-template.download-filled.k.empty-input | empty-input | legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing |
| legal-template.download-filled.k.deleted-link | deleted-link | legal-template.make-a-draft.r.no-longer-available |
| legal-template.download-filled.k.read-cap | read-cap | n/a: it reads one template's last published version |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.download-filled.t.open-in-word | screen.use-template.open-in-word | Open in Word | it does not open Word from Clavia: it downloads the filled document as a .docx, and records nothing | legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing | no: the label says Open in Word and the button downloads a file, as the request has it |

## 8. Open questions

```question
id: q.legal-template-download-filled-name-and-message
blocks: [legal-template.download-filled.r.its-name-and-message]
ask: Open in Word on Use Template downloads the filled document. What is the file called, and what does the message say?
options: [<template name>.docx, with Downloading <name>.docx, as Download does (recommended) | <template name> – <counterparty>.docx, with the same message | no message]
recommended: <template name>.docx, with Downloading <name>.docx, as Download does
default_if_no_answer: <template name>.docx, with Downloading <name>.docx, as Download does
door: two-way
level: edge
who: [product]
status: answered
answer: closed, not this feature's, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Use Template is the Intake part's as it stands; this page is removed with its rules
```

The button reads Open in Word, and it downloads: the request names it so on purpose
(pm:request-2026-11-26-templates.md "Downloads the filled document as a .docx; nothing is recorded."),
and the screen text row above says it.
