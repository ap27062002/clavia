---
id: legal-template.upload-build-and-reply
kind: action
thing: legal-template
verb: domain
title: Build the uploaded templates, and reply
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.upload-group-and-name]
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.upload.r.the-building-steps -> legal-template.upload-build-and-reply.r.the-building-steps, legal-template.upload.r.makes-one-draft-per-template -> legal-template.upload-build-and-reply.r.makes-one-draft-per-template, legal-template.upload.r.things-to-look-at -> legal-template.upload-build-and-reply.r.things-to-look-at, legal-template.upload.r.the-reply-of-upload -> legal-template.upload-build-and-reply.r.the-reply-of-upload, legal-template.upload.r.nothing-usable-makes-nothing -> legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing, legal-template.upload.x.a-dpa-with-old-transfer-clauses -> legal-template.upload-build-and-reply.x.a-dpa-with-old-transfer-clauses, legal-template.upload.k.call-fails -> legal-template.upload-build-and-reply.k.call-fails, legal-template.upload.k.numeric-range -> legal-template.upload-build-and-reply.k.numeric-range, legal-template.upload.k.lands-where -> legal-template.upload-build-and-reply.k.lands-where, legal-template.upload.k.lost-answer -> legal-template.upload-build-and-reply.k.lost-answer, legal-template.upload.t.made-one -> legal-template.upload-build-and-reply.t.made-one, legal-template.upload.t.made-several -> legal-template.upload-build-and-reply.t.made-several, legal-template.upload.t.things-to-look-at -> legal-template.upload-build-and-reply.t.things-to-look-at, legal-template.upload.t.none-could-be-used -> legal-template.upload-build-and-reply.t.none-could-be-used, legal-template.upload~legal-template.l.owner -> legal-template.upload-build-and-reply~legal-template.l.owner, legal-template.upload~legal-template.l.conversation -> legal-template.upload-build-and-reply~legal-template.l.conversation, legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added -> legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added]
---

# Build the uploaded templates, and reply

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload-build-and-reply.md](../../answers/legal-template-upload-build-and-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-upload, building each uploaded template, its owner, the Draft stored, the things to look at and Upload's reply are an action of their own, started in the same run by legal-template.upload-group-and-name; it holds what the run writes.

## 2. Rules

### Building, and the reply

#### legal-template.upload-build-and-reply.r.the-building-steps · One building step per template
**When** Upload builds, **the system shall** show one working step per template: "Made <name> · N fields" for a new template, or "Saved a new version of <template> in its draft · N fields" for a file that went into a kept template's draft; a lost answer while it builds is met as in Describe (legal-template.start-describing.r.makes-one-draft-template), with no second template or version.

```rule
id: legal-template.upload-build-and-reply.r.the-building-steps
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:request-2026-11-26-templates.md "Steps: one per template —"
  - pm:request-2026-11-26-templates.md "Saved a new version of <template> in its draft · N fields"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
```

#### legal-template.upload-build-and-reply.r.makes-one-draft-per-template · Upload stores one Draft per new template
**When** the person applies a template's group of the blanks card, **the system shall** save that new template, a Draft at v1 by legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1, with its name, its type, language, jurisdiction and placeholder style set from the file (conv.template-drafting.r.how-the-placeholder-style-is-set: the style the file already uses for its blanks), its wording and fields, a one-line description, and this chat as its conversation (legal-template.r.the-chat-a-template-was-made-in-is-its-conversation, shared by every template of the chat); it shall write one Activity line "created the template (uploaded <file>)" (legal-template.history.created), post one card per template, open the first beside the chat, and highlight each in the Templates list.

```rule
id: legal-template.upload-build-and-reply.r.makes-one-draft-per-template
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "One card per template; the first opens beside the chat (§B4.3). Every template made is highlighted in the list."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
```

#### legal-template.upload-build-and-reply.r.things-to-look-at · Things to look at: what the check found, nothing changed
**When** Upload replies, **the system shall** list under **Things to look at** what the check (conv.template-drafting.r.checks-the-draft-and-lists-please-check) found against market samples and the law of the template's jurisdiction ("No clause on sub-processors, which DPAs usually have (3 of 4 samples)." · "Clause 14 refers to the 2010 data transfer clauses, replaced in 2021 (European Commission)."), change nothing in the template, and offer each one also as a suggestion under the reply, so one click asks Clavia to fix it; the research of Upload is used for this list, and Upload asks nothing more, unless the note or the ask needed research, when it also asks how to go on (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on). When the person picked Apply Clavia's suggested changes there, Things to look at lists only what the applied changes left open, never a finding they already fixed.

```rule
id: legal-template.upload-build-and-reply.r.things-to-look-at
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.upload-build-and-reply.x.a-dpa-with-old-transfer-clauses]
sources:
  - pm:request-2026-11-26-templates.md "against market samples and the law of its jurisdiction — nothing is changed): e.g."
  - pm:request-2026-11-26-templates.md "Each one is also offered as a suggestion, so one click asks Clavia to fix it."
  - pm:request-2026-11-26-templates.md "Upload still asks nothing: the research is used only for **Things to look at**."
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload-build-and-reply.r.the-reply-of-upload · The reply of Upload
**When** Upload has built, **the system shall** reply "Made <name> as a draft." for one template, "Made N templates as drafts." for several, or "Made N templates; <name> is a new version in its draft." when one went into a kept template's draft; then, one line each, the note line, each file's warning, and each file left out; then **Things to look at**; and end as Upload's reply ends (conv.template-drafting.r.the-reply-ends-with-the-next-step).

```rule
id: legal-template.upload-build-and-reply.r.the-reply-of-upload
ears: event
uses: [legal-template.f.title]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Made **<name>** as a draft."
  - pm:request-2026-11-26-templates.md "is a new version in its draft."
  - pm:request-2026-11-26-templates.md "warnings, one line each · files left out, one line each"
```

#### legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing · Every file left out: nothing is made
**If** every file is left out, **then the system shall** make nothing, and say "None of the files could be used:" followed by each file and its reason (legal-template.upload-build-and-reply.t.none-could-be-used).

```rule
id: legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing
ears: unwanted
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file, legal-template.start-uploading.x.three-files-one-match, legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "file left out:"
  - pm:request-2026-11-26-templates.md "with the list; nothing is made."
```

### Who owns what is built


#### legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added · The uploader owns every template made, and nobody is shared on it
**When** Upload makes one or more templates, **the system shall** set the person who pressed Upload as the owner of each one, never to change, and leave each one's share list empty; the chat was opened by the Upload, so nobody else is in it.

```rule
id: legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

## 3. Examples

```example
id: legal-template.upload-build-and-reply.x.a-dpa-with-old-transfer-clauses
rules: [legal-template.upload-build-and-reply.r.things-to-look-at]
case: happy
states: [legal-template.s.draft]
given:
  - Grace uploads "EU DPA.docx", whose clause 14 cites the 2010 data transfer clauses and which has no sub-processor clause
when: Upload replies
then:
  - Things to look at reads "No clause on sub-processors, which DPAs usually have (3 of 4 samples)." and "Clause 14 refers to the 2010 data transfer clauses, replaced in 2021 (European Commission)."
  - each is also a suggestion under the reply; the template's wording is unchanged
  - read back: the template's clause 14 after a reload still cites the 2010 clauses
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.upload-build-and-reply~legal-template.l.owner | legal-template.l.owner | keep | the uploader becomes the owner of every template the chat makes; the platform user is not changed | legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | decided | see legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added |
| legal-template.upload-build-and-reply~legal-template.l.conversation | legal-template.l.conversation | keep | the Upload chat is kept in History, titled after the template, and is the conversation of every template it made | legal-template.upload-build-and-reply.r.makes-one-draft-per-template | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a new template has no Word session yet.
A file that goes into a kept template's draft is legal-template.take-a-new-version-from-a-file, which
answers for people who have that template open in Word.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.upload-build-and-reply.k.call-fails | call-fails | legal-template.upload-build-and-reply.r.the-building-steps |
| legal-template.upload-build-and-reply.k.numeric-range | numeric-range | legal-template.upload-build-and-reply.r.makes-one-draft-per-template |
| legal-template.upload-build-and-reply.k.lands-where | lands-where | legal-template.upload-build-and-reply.r.makes-one-draft-per-template |
| legal-template.upload-build-and-reply.k.lost-answer | lost-answer | legal-template.upload-build-and-reply.r.the-building-steps |
| legal-template.upload-build-and-reply.k.same-time | same-time | legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.upload-build-and-reply.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.upload-build-and-reply.k.outside | outside | legal-template.upload-read-template-files.r.file-scan |
| legal-template.upload-build-and-reply.k.who-may | who-may | legal-template.start-uploading.r.who-may |
| legal-template.upload-build-and-reply.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.upload-build-and-reply.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.upload-build-and-reply.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload-build-and-reply.k.empty-input | empty-input | legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing |
| legal-template.upload-build-and-reply.k.server-check | server-check | legal-template.start-uploading.r.who-may |
| legal-template.upload-build-and-reply.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.upload-build-and-reply.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.upload-build-and-reply.t.made-one | screen.bot-turn | Made <name> as a draft. … Tell me what to change, and publish it when it reads right. | one Draft at v1 is stored, opens beside the chat and is highlighted in the list; nothing is published | legal-template.upload-build-and-reply.r.the-reply-of-upload | yes |
| legal-template.upload-build-and-reply.t.made-several | screen.bot-turn | Made N templates as drafts. / Made N templates; <name> is a new version in its draft. | each new template is a Draft at v1 with its own card; a file taken as a new version went into that template's draft, and its published version is still the one in use | legal-template.upload-build-and-reply.r.the-reply-of-upload | yes |
| legal-template.upload-build-and-reply.t.things-to-look-at | screen.bot-turn | Things to look at: No clause on sub-processors, which DPAs usually have (3 of 4 samples). | what the check found against market samples and the law of the jurisdiction, under dec.2026-11-26.clavias-template-drafting-is-decided; the template is not changed, and each item is also a suggestion under the reply | legal-template.upload-build-and-reply.r.things-to-look-at | yes |
| legal-template.upload-build-and-reply.t.none-could-be-used | screen.bot-turn | None of the files could be used: | every file was left out, each listed with its reason; no template is made | legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing | yes |

## 8. Open questions
None of its own.
