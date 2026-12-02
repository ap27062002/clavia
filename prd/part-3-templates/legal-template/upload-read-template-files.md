---
id: legal-template.upload-read-template-files
kind: action
thing: legal-template
verb: domain
title: Read each uploaded template file as the kind of file it is
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.start-uploading]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.upload.r.file-blank-template-with-blanks -> legal-template.upload-read-template-files.r.file-blank-template-with-blanks, legal-template.upload.r.file-template-with-no-blanks -> legal-template.upload-read-template-files.r.file-template-with-no-blanks, legal-template.upload.r.file-filled-in-or-signed -> legal-template.upload-read-template-files.r.file-filled-in-or-signed, legal-template.upload.r.file-pdf -> legal-template.upload-read-template-files.r.file-pdf, legal-template.upload.r.file-scan -> legal-template.upload-read-template-files.r.file-scan, legal-template.upload.r.file-with-tracked-changes -> legal-template.upload-read-template-files.r.file-with-tracked-changes, legal-template.upload.x.a-generic-supply-agreement -> legal-template.upload-read-template-files.x.a-generic-supply-agreement, legal-template.upload.x.an-msa-with-tracked-changes -> legal-template.upload-read-template-files.x.an-msa-with-tracked-changes, legal-template.upload.k.outside -> legal-template.upload-read-template-files.k.outside, legal-template.upload.t.blanks-already-marked -> legal-template.upload-read-template-files.t.blanks-already-marked, legal-template.upload.t.nothing-marked-yet -> legal-template.upload-read-template-files.t.nothing-marked-yet, legal-template.upload.t.warning-pdf -> legal-template.upload-read-template-files.t.warning-pdf, legal-template.upload.t.warning-scan -> legal-template.upload-read-template-files.t.warning-scan, legal-template.upload.t.warning-filled-in -> legal-template.upload-read-template-files.t.warning-filled-in, legal-template.upload.t.warning-tracked-changes -> legal-template.upload-read-template-files.t.warning-tracked-changes]
---

# Read each uploaded template file as the kind of file it is

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload-read-template-files.md](../../answers/legal-template-upload-read-template-files.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-upload, what Upload does with a blank template (blanks marked or not), a filled-in or signed copy, a PDF, a scan, or a file with tracked changes is an action of its own, run by legal-template.start-uploading.

## 2. Rules

### What happens with each kind of file

#### legal-template.upload-read-template-files.r.file-blank-template-with-blanks · A blank template with its blanks marked
**When** a file is a blank template with blanks marked (`[ ]`, `{{ }}`, `____`, `[•]` and the like), **the system shall** keep its wording and formatting, make each marked blank a placeholder (conv.template-drafting.r.already-marked-blanks-are-placeholders), suggest the values of group B unticked on the blanks card, and say "<Title> is a <type>. N blanks are already marked." (legal-template.upload-read-template-files.t.blanks-already-marked).

```rule
id: legal-template.upload-read-template-files.r.file-blank-template-with-blanks
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Keeps the wording and formatting; each marked blank becomes a placeholder (§B5.1); suggests group-B values unticked"
  - pm:request-2026-11-26-templates.md "N blanks are already marked."
```

#### legal-template.upload-read-template-files.r.file-template-with-no-blanks · A template with no blanks marked
**When** a file is a template with no blanks marked (generic wording, "the Customer"), **the system shall** suggest the values of group A and group B as placeholders on the blanks card, and say "Nothing is marked as a blank yet, and I'd turn M details into fields." (legal-template.upload-read-template-files.t.nothing-marked-yet).

```rule
id: legal-template.upload-read-template-files.r.file-template-with-no-blanks
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-read-template-files.x.a-generic-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Suggests group-A and group-B values as placeholders"
  - pm:request-2026-11-26-templates.md "Nothing is marked as a blank yet, and I'd turn M details into fields."
```

#### legal-template.upload-read-template-files.r.file-filled-in-or-signed · A filled-in or signed copy
**When** a file is a filled-in or signed copy (party names, dates, signatures), **the system shall** use it, offer every deal value as a ticked row on the blanks card, remove the signatures and certificate pages (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders), and warn in the reply "<Title>: filled in. Its names, dates and amounts are suggested as fields." (legal-template.upload-read-template-files.t.warning-filled-in).

```rule
id: legal-template.upload-read-template-files.r.file-filled-in-or-signed
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Uses it; every deal value is a ticked suggestion; signatures and certificate pages are removed"
  - pm:request-2026-11-26-templates.md "Its names, dates and amounts are suggested as fields."
```

#### legal-template.upload-read-template-files.r.file-pdf · A PDF with text is turned into Word
**When** a file is a PDF with text, **the system shall** convert it to Word for the template, and warn in the reply "<Title>: a PDF. Check the formatting came across." (legal-template.upload-read-template-files.t.warning-pdf).

```rule
id: legal-template.upload-read-template-files.r.file-pdf
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Converted to Word for the template"
  - pm:request-2026-11-26-templates.md "a PDF. Check the formatting came across."
```

#### legal-template.upload-read-template-files.r.file-scan · A scan is read with text recognition
**When** a file is a scan (a PDF of images), **the system shall** read it with text recognition, as the Repository does (actor.ocr), and warn in the reply "<Title>: a scan, read with text recognition. Check the wording." (legal-template.upload-read-template-files.t.warning-scan).

```rule
id: legal-template.upload-read-template-files.r.file-scan
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Text recognition, as the Repository does"
  - pm:request-2026-11-26-templates.md "a scan, read with text recognition. Check the wording."
```

#### legal-template.upload-read-template-files.r.file-with-tracked-changes · A file with tracked changes or comments
**When** a file has tracked changes or Word comments, **the system shall** use its text with every change accepted, keep none of its Word comments, and warn in the reply "<Title>: it had tracked changes. I used the text with every change accepted." (legal-template.upload-read-template-files.t.warning-tracked-changes).

```rule
id: legal-template.upload-read-template-files.r.file-with-tracked-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-read-template-files.x.an-msa-with-tracked-changes]
sources:
  - pm:request-2026-11-26-templates.md "Uses the text with every change accepted; Word comments are not kept"
  - pm:request-2026-11-26-templates.md "it had tracked changes. I used the text with every change accepted."
```

## 3. Examples

```example
id: legal-template.upload-read-template-files.x.a-generic-supply-agreement
rules: [legal-template.upload-read-template-files.r.file-template-with-no-blanks]
case: happy
states: [legal-template.s.draft]
given:
  - "Supply Terms.docx" says "the Customer" and "the Supplier" and marks no blank
when: Grace uploads it
then:
  - Clavia says "Nothing is marked as a blank yet, and I'd turn 7 details into fields."; the blanks card ticks the group A values and lists group B unticked
  - read back: after Apply, the template's Fields tab after a reload lists the ticked values as fields
proof: none
```

```example
id: legal-template.upload-read-template-files.x.an-msa-with-tracked-changes
rules: [legal-template.upload-read-template-files.r.file-with-tracked-changes]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA.docx" holds 12 tracked changes and 3 Word comments
when: Grace uploads it
then:
  - the template uses the text with all 12 changes accepted and keeps none of the comments
  - the reply warns "Customer MSA: it had tracked changes. I used the text with every change accepted."
  - read back: the template's wording after a reload shows no tracked-change marks and its Comments pane no comment
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-uploading.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-uploading, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.upload-read-template-files.k.outside | outside | legal-template.upload-read-template-files.r.file-scan |
| legal-template.upload-read-template-files.k.same-time | same-time | legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.upload-read-template-files.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.upload-read-template-files.k.who-may | who-may | legal-template.start-uploading.r.who-may |
| legal-template.upload-read-template-files.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.upload-read-template-files.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload-read-template-files.k.empty-input | empty-input | legal-template.start-uploading.r.upload-opens-a-chat |
| legal-template.upload-read-template-files.k.server-check | server-check | legal-template.start-uploading.r.who-may |
| legal-template.upload-read-template-files.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.upload-read-template-files.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.upload-read-template-files.t.blanks-already-marked | screen.bot-turn | <Title> is a <type>. N blanks are already marked. | a blank template: its wording and formatting are kept and each marked blank becomes a placeholder | legal-template.upload-read-template-files.r.file-blank-template-with-blanks | yes |
| legal-template.upload-read-template-files.t.nothing-marked-yet | screen.bot-turn | Nothing is marked as a blank yet, and I'd turn M details into fields. | a template with no blanks marked: group A and B values are offered on the blanks card | legal-template.upload-read-template-files.r.file-template-with-no-blanks | yes |
| legal-template.upload-read-template-files.t.warning-pdf | screen.bot-turn | <Title>: a PDF. Check the formatting came across. | the PDF was turned into Word for the template; its layout may differ (legal-template.upload-read-template-files.r.file-pdf) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload-read-template-files.t.warning-scan | screen.bot-turn | <Title>: a scan, read with text recognition. Check the wording. | the words were read from images by text recognition and may hold misread words (legal-template.upload-read-template-files.r.file-scan) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload-read-template-files.t.warning-filled-in | screen.bot-turn | <Title>: filled in. Its names, dates and amounts are suggested as fields. | the deal values were ticked on the blanks card, and its signatures and certificate pages were removed (legal-template.upload-read-template-files.r.file-filled-in-or-signed) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload-read-template-files.t.warning-tracked-changes | screen.bot-turn | <Title>: it had tracked changes. I used the text with every change accepted. | every tracked change was accepted and no Word comment was kept (legal-template.upload-read-template-files.r.file-with-tracked-changes) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |

## 8. Open questions
None of its own.
