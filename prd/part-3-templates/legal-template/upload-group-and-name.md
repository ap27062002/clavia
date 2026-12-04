---
id: legal-template.upload-group-and-name
kind: action
thing: legal-template
verb: domain
title: Group uploaded files, name their templates, and follow the context note
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.upload-sort-out-other-files]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.upload.r.each-file-is-its-own-template-unless-copies -> legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload.r.files-are-grouped-as-extract-groups -> legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload.r.the-wording-question-in-upload -> legal-template.upload-group-and-name.r.the-wording-question-in-upload, legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on -> legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on, legal-template.upload.r.the-how-to-go-on-card-words -> legal-template.upload-group-and-name.r.the-how-to-go-on-card-words, legal-template.upload.r.how-upload-names-a-template -> legal-template.upload-group-and-name.r.how-upload-names-a-template, legal-template.upload.r.the-order-after-build-these -> legal-template.upload-group-and-name.r.the-order-after-build-these, legal-template.upload.r.the-note-is-followed-where-it-can-be -> legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be, legal-template.upload.r.the-reply-says-what-the-note-did -> legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did, legal-template.upload.x.keep-governing-law-as-a-field -> legal-template.upload-group-and-name.x.keep-governing-law-as-a-field, legal-template.upload.x.a-gdpr-note-asks-how-to-go-on -> legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on, legal-template.upload.x.two-versions-of-one-msa -> legal-template.upload-group-and-name.x.two-versions-of-one-msa, legal-template.upload.x.reseller-agreement-standard-terms-v3 -> legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3, legal-template.upload.x.two-people-upload-the-same-msa -> legal-template.upload-group-and-name.x.two-people-upload-the-same-msa, legal-template.upload.k.same-time -> legal-template.upload-group-and-name.k.same-time, legal-template.upload.t.before-the-blanks-card -> legal-template.upload-group-and-name.t.before-the-blanks-card, legal-template.upload.t.note-applied -> legal-template.upload-group-and-name.t.note-applied]
---

# Group uploaded files, name their templates, and follow the context note

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload-group-and-name.md](../../answers/legal-template-upload-group-and-name.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-upload, how Upload groups files and asks which wording to keep, how it names each template, and how it follows the context note are one action, started in the same run by legal-template.upload-sort-out-other-files.

## 2. Rules

### Grouping and names

#### legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups · Upload groups files as Extract does, and asks which wording to keep
**When** Upload proposes the grouping (conv.template-drafting.x.the-grouping-card), **the system shall** group files as Extract groups contracts (legal-template.extract-group-and-ask.r.same-four-make-one-template): files of the same contract type, language, jurisdiction and side we are on are offered as one template on the grouping card, where the person can split them; and where the grouped files' wording differs, Clavia asks which to keep, as Extract does (legal-template.extract-group-and-ask.r.the-wording-question), with the options of legal-template.upload-group-and-name.r.the-wording-question-in-upload. This replaces the request's B8.3, where each file normally became its own template.

```rule
id: legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.extract-group-and-ask.r.same-four-make-one-template, legal-template.extract-group-and-ask.r.the-wording-question, kind.template-card.which-wording]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match, legal-template.upload-group-and-name.x.two-versions-of-one-msa]
sources:
  - pm:request-2026-11-26-templates.md "files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there); where their wording differs, Clavia asks which to keep, as Extract does."
  - pm:request-2026-11-26-templates.md "Group as Extract does (Recommended)"
```

#### legal-template.upload-group-and-name.r.the-wording-question-in-upload · The options of the wording question in Upload
**When** Upload asks which wording to keep where grouped files differ, **the system shall** offer What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis, as Extract's card shows them, and last Something else, where the person writes their own, followed where Clavia can and otherwise asked once more, as in Extract (legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once); skipped means what most of them say, a tie the newest file.

```rule
id: legal-template.upload-group-and-name.r.the-wording-question-in-upload
ears: event
uses: [kind.template-card.which-wording, legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis, legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-upload-which-wording-options]
examples: [legal-template.upload-group-and-name.x.two-versions-of-one-msa]
sources:
  - pm:answers.md "and a last option where the person writes their own"
  - pm:request-2026-11-26-templates.md "files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there); where their wording differs, Clavia asks which to keep, as Extract does."
```

Extract's options name signed contracts ("The most recently signed"); uploaded files are often
unsigned, so Upload has its own words, which Hitansh Chandra picked on 28 Nov with Something else last.

#### legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on · A note or ask that needs research: Clavia researches, then asks how to go on
**When** the Context note or the ask needs research to be followed (for example "make sure the data clauses meet GDPR"), **the system shall** research what was asked, in the order of kind.template-source, then, before building, ask with one needed question card how to go on (kind.template-card.how-to-go-on-after-research), offering: keep the original template's structure and wording as uploaded, with Clavia's suggestions only listed; apply Clavia's suggested changes; the person makes the changes themselves, from the list Clavia gives; or only replace the placeholders; and every suggested change it lists shall be exhaustive, crisp and easy to understand, one change per line, saying what changes, where, and why. A note that needs no research asks nothing about the content.

```rule
id: legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on
ears: event
uses: [kind.template-card.how-to-go-on-after-research, kind.template-step.research, legal-template.f.blocks, legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on]
sources:
  - pm:request-2026-11-26-templates.md "In case of upload they should ask if they want to upload the structure of original template because new suggestions look different or whther they would do themselves or they just need to replae placeholders."
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
  - pm:request-2026-11-26-templates.md "and its suggestions are exhaustive, crisp and easy to understand."
```

The card's exact words are legal-template.upload-group-and-name.r.the-how-to-go-on-card-words. That each suggestion
says what changes, where and why is how this book reads "crisp and easy to understand".

#### legal-template.upload-group-and-name.r.the-how-to-go-on-card-words · The words of the how-to-go-on card
**When** Upload asks how to go on after research, **the system shall** show the card "I checked <what was asked> and found N changes to suggest. How should I go on?" with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and Clavia also proposes next steps of its own, from what it found, as more choices the person can pick; which ones and how many Clavia decides.

```rule
id: legal-template.upload-group-and-name.r.the-how-to-go-on-card-words
ears: event
uses: [kind.template-card.how-to-go-on-after-research]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-upload-how-to-go-on-card-words]
examples: [legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on]
sources:
  - pm:answers.md "and Clavia also proposes the next steps itself as choices the person can pick"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload-group-and-name.r.how-upload-names-a-template · How Upload names a template: its type and "Template"
**When** Upload names a template, **the system shall** name it by its type, the type's short name followed by "Template", as every flow does (conv.template-drafting.r.how-the-name-is-set): "Acme MSA v3.docx", read as an MSA, makes **MSA Template**, whatever the file is called. When one Upload makes several templates, each is named by its own type, and two of one type are **MSA Template** and **MSA Template (2)**, since the first is made before the second. Only a template filed under Other takes its name from the file: the file's name, or the name it was given in the dialog, without its extension, its version marks, and words such as "template", "our paper", "standard terms", "final" and "v3" ("Reseller Agreement – Standard Terms v3.docx" → **Reseller Agreement**). A name already taken gets a number (conv.template-drafting.r.a-taken-name-gets-a-number). The grouping card shows each template under its name, without the number a taken name gets when it is made.

```rule
id: legal-template.upload-group-and-name.r.how-upload-names-a-template
ears: event
uses: [legal-template.f.title, legal-template.f.type, conv.template-drafting.r.how-the-name-is-set]
cases: [same-time]
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3, legal-template.upload-group-and-name.x.two-people-upload-the-same-msa, legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates]
sources:
  - pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template."
  - pm:request-2026-12-03-templates-named-by-type.md "Upload and Extract name it the same way."
  - pm:request-2026-11-26-templates.md "Upload: the file name (or the name it was renamed to in the dialog) without extension, version marks and words like"
  - pm:request-2026-11-26-templates.md "Each template in the card is named as it will be made."
```

#### legal-template.upload-group-and-name.r.the-order-after-build-these · After Build these: the new-or-version question, then the blanks card, per template
**When** the person confirms the grouping, **the system shall** go template by template: first the new-template-or-new-version question when it applies (legal-template.take-a-new-version-from-a-file; not for a file Clavia judges clearly for a new jurisdiction, and after an Is that what you mean? card when it cannot tell, legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context), then the message of legal-template.upload-group-and-name.t.before-the-blanks-card and the blanks card (kind.template-card.blanks); with several templates, the blanks card holds one group per template (conv.template-drafting.r.the-blanks-card-groups-by-template).

```rule
id: legal-template.upload-group-and-name.r.the-order-after-build-these
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "and the blanks card (§B8.6) follow, per template."
  - pm:request-2026-11-26-templates.md "Here is what I'd turn into placeholders, as each reads in the document:"
```

### The context note

#### legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be · The note is followed where it can be
**When** the person's note asks something Upload can do, **the system shall** do it: "Keep governing law as a field" ticks governing law on the blanks card; "Name them for EMEA" changes the names only of templates filed under Other, since any other is named by its type (conv.template-drafting.r.how-the-name-is-set), and the reply says so; "These are our supplier templates" sets which side the wording protects.

```rule
id: legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be
ears: event
uses: [legal-template.f.field-list, legal-template.f.title, conv.template-drafting.r.how-the-name-is-set]
cases: []
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.upload-group-and-name.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "Clavia follows what the note asks where it can:"
  - pm:request-2026-12-03-templates-named-by-type.md "The same in Describe, Upload and Extract."
```

#### legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did · The reply says what the note made it do, and what it could not
**When** Upload replies after a note, **the system shall** say what it applied of the note and anything it could not apply, in the words of legal-template.upload-group-and-name.t.note-applied ("I kept governing law as a field. I couldn't <…>."), and never only that it worked to the note.

```rule
id: legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-group-and-name.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "The reply says what it applied and anything it could not:"
  - pm:request-2026-11-26-templates.md "(Fixes the design, which said"
```

## 3. Examples

```example
id: legal-template.upload-group-and-name.x.keep-governing-law-as-a-field
rules: [legal-template.start-uploading.r.the-context-is-the-first-message, legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be, legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did]
case: happy
states: [legal-template.s.draft]
given:
  - Grace types the Context note "Keep governing law as a field, and add our EMEA logo"
when: she uploads "Distribution Agreement.docx"
then:
  - her note is the chat's first message, with the file's chip
  - the step reads "Read your note"; on the blanks card, Governing law is ticked
  - the reply says "I kept governing law as a field. I couldn't add a logo: templates hold wording only."
  - read back: the template after a reload has a Governing law field
proof: none
```

```example
id: legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on
rules: [legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on, legal-template.upload-group-and-name.r.the-how-to-go-on-card-words]
case: n/a: a plain behaviour, a note that needs research
states: [legal-template.s.draft]
given:
  - Grace uploads "Vendor DPA.docx" with the note "make sure the data clauses meet GDPR"
when: Clavia reads it
then:
  - the steps show what it read for GDPR, and a needed card asks "I checked the data clauses against GDPR and found 3 changes to suggest. How should I go on?", with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and after them the next steps Clavia proposes itself, such as Add a transfer clause
  - each suggested change is one line saying what changes, where and why, for example "Clause 9: name the 2021 transfer clauses in place of the 2010 ones, since the 2010 ones were replaced"
  - Grace picks keep it as uploaded; the template keeps the file's wording, and the suggestions are listed in the reply
  - read back: after a reload, the template's wording is the file's, clause 9 unchanged
proof: none
```

```example
id: legal-template.upload-group-and-name.x.two-versions-of-one-msa
rules: [legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload-sort-out-other-files.r.file-the-same-document-twice, legal-template.upload-group-and-name.r.the-wording-question-in-upload]
case: happy
states: [legal-template.s.draft]
given:
  - "MSA v2.docx" and "MSA v3.docx" are versions of one English-law customer MSA; "MSA copy.docx" is the same document as "MSA v3.docx"
when: Grace uploads the three
then:
  - the grouping card proposes one template from the three, and says "MSA copy.docx is the same as MSA v3.docx"
  - where v2 and v3 word the liability cap differently, Clavia asks which wording to keep: What most of them say (Recommended) · The newest file · Market standard · Something else
  - read back: after Build these, the wording answer and Apply, the Templates list after a reload shows one new template
proof: none
```

```example
id: legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3
rules: [legal-template.upload-group-and-name.r.how-upload-names-a-template]
case: happy
states: [legal-template.s.draft]
given:
  - no template is named "Reseller Agreement"; no contract type fits a reseller agreement at 50% or more, so it is filed under Other
when: Grace uploads "Reseller Agreement – Standard Terms v3.docx"
then:
  - the template is made as "Reseller Agreement", from the file's name, since it is filed under Other
  - read back: the Templates list after a reload shows "Reseller Agreement"
proof: none
```

```example
id: legal-template.upload-group-and-name.x.two-people-upload-the-same-msa
rules: [legal-template.upload-group-and-name.r.how-upload-names-a-template]
case: same-time
states: [legal-template.s.draft]
given:
  - no template is named "MSA Template"
when: Grace and Ravi each upload "Supply MSA.docx", read as an MSA, in their own chats, and both are saved in the same second
then:
  - two templates are made, each owned by its uploader; the one saved second is "MSA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name)
  - if both are saved at the very same moment, both may be "MSA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free)
  - read back: the Templates list after a reload shows both
proof: none
```

```example
id: legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates
rules: [legal-template.upload-group-and-name.r.how-upload-names-a-template]
case: happy
states: [legal-template.s.draft]
given:
  - no template is named "MSA Template" or "DPA Template"
  - Grace uploads "Acme MSA (US).docx" under New York law, "Acme MSA (UK).docx" under English law, and "Vendor DPA.docx"
when: she presses Build these on the grouping card, then Apply on the blanks card
then:
  - the grouping card lists three templates: "MSA Template", "MSA Template" and "DPA Template", with each one's files
  - the templates are made as "MSA Template", "MSA Template (2)" and "DPA Template"; no law or file name is in any of the names
  - read back: the Templates list after a reload shows the three, each with its own Jurisdiction
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-uploading.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-uploading, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.upload-group-and-name.k.same-time | same-time | legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.upload-group-and-name.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.upload-group-and-name.k.outside | outside | legal-template.upload-read-template-files.r.file-scan |
| legal-template.upload-group-and-name.k.who-may | who-may | legal-template.start-uploading.r.who-may |
| legal-template.upload-group-and-name.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.upload-group-and-name.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload-group-and-name.k.empty-input | empty-input | legal-template.start-uploading.r.upload-opens-a-chat |
| legal-template.upload-group-and-name.k.server-check | server-check | legal-template.start-uploading.r.who-may |
| legal-template.upload-group-and-name.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.upload-group-and-name.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.upload-group-and-name.t.before-the-blanks-card | screen.bot-turn | Here is what I'd turn into placeholders, as each reads in the document: N are already marked as blanks, the rest are written into the text. Untick any that should stay as written, rename a placeholder, or add one I missed. The periods at the end are written into the clauses; tick them if they change from deal to deal. | the line above the blanks card, after the new-or-version question; the card ticks group A values and the marked blanks, and lists group B values unticked after them; Describe and Extract show the same line | legal-template.upload-group-and-name.r.the-order-after-build-these | yes |
| legal-template.upload-group-and-name.t.note-applied | screen.bot-turn | I kept governing law as a field. I couldn't <…>. | one line for what the note made Clavia do and what it could not do, then the warnings and the files left out, one line each | legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did | yes |

## 8. Open questions

```question
id: q.legal-template-upload-which-wording-options
blocks: [legal-template.upload-group-and-name.r.the-wording-question-in-upload]
ask: Upload now groups files as Extract does, and asks which wording to keep where grouped files differ. Extract's options name signed contracts (What most of them agreed · The most recently signed · Market standard). What does Upload's card offer?
options: [What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis; skipped means what most say, a tie the newest file (recommended) | Extract's own words unchanged | one option per file, by file name, newest Recommended]
recommended: What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis; skipped means what most say, a tie the newest file
default_if_no_answer: What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis; skipped means what most say, a tie the newest file
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option plus a last option, Something else, where the person writes their own, Hitansh Chandra on 2026-11-28 - pm:answers.md "What most of them say (Recommended), The newest file, or Market standard, each with its wording and basis, and a last option where the person writes their own"
```

Recommended because it keeps Extract's card and rule, with words that fit files that are not signed.

```question
id: q.legal-template-upload-how-to-go-on-card-words
blocks: [legal-template.upload-group-and-name.r.the-how-to-go-on-card-words]
ask: When an Upload note needs research, Clavia researches it and then asks how to go on (keep the file as uploaded with the suggestions listed, apply the suggestions, make the changes yourself, or only replace placeholders). What does the card say?
options: [I checked <what was asked> and found N changes to suggest. How should I go on? · Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders (recommended) | the same options with Keep the file as it is Recommended | the same question with the four options and no Recommended]
recommended: I checked <what was asked> and found N changes to suggest. How should I go on? · Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders
default_if_no_answer: I checked <what was asked> and found N changes to suggest. How should I go on? · Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, and Clavia also proposes next steps itself as choices, Hitansh Chandra on 2026-11-28 - pm:answers.md "A and suggest the next steps yourself from which the user can select"
```

Recommended because the person asked for the research, so applying it is the likely wish, and the
other three ways stay one click away.
