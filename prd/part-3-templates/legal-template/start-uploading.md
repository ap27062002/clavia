---
id: legal-template.start-uploading
kind: action
thing: legal-template
verb: domain
title: Start uploading existing templates, kept as they are
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.upload-templates-dialog.upload]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template-version, chat-thread]
ours: no-code-yet
status: draft
old_ids: [legal-template.upload.r.who-may -> legal-template.start-uploading.r.who-may, legal-template.upload.r.only-pdf-doc-docx -> legal-template.start-uploading.r.only-pdf-doc-docx, legal-template.upload.r.a-renamed-file-names-its-template -> legal-template.start-uploading.r.a-renamed-file-names-its-template, legal-template.upload.r.the-context-is-the-first-message -> legal-template.start-uploading.r.the-context-is-the-first-message, legal-template.upload.r.upload-opens-a-chat -> legal-template.start-uploading.r.upload-opens-a-chat, legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content -> legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content, legal-template.upload.r.the-file-is-kept-as-it-is -> legal-template.start-uploading.r.the-file-is-kept-as-it-is, legal-template.upload.r.case-existing-template-file -> legal-template.start-uploading.r.case-existing-template-file, legal-template.upload.r.the-working-steps-of-upload -> legal-template.start-uploading.r.the-working-steps-of-upload, legal-template.upload.x.a-non-legal-drop-opens-nothing -> legal-template.start-uploading.x.a-non-legal-drop-opens-nothing, legal-template.upload.x.three-files-one-match -> legal-template.start-uploading.x.three-files-one-match, legal-template.upload.x.a-zip-and-a-second-copy-are-refused -> legal-template.start-uploading.x.a-zip-and-a-second-copy-are-refused, legal-template.upload.x.a-renamed-file -> legal-template.start-uploading.x.a-renamed-file, legal-template.upload.x.cancel-keeps-nothing -> legal-template.start-uploading.x.cancel-keeps-nothing, legal-template.upload.k.copy -> legal-template.start-uploading.k.copy, legal-template.upload.k.who-may -> legal-template.start-uploading.k.who-may, legal-template.upload.k.server-check -> legal-template.start-uploading.k.server-check, legal-template.upload.k.time -> legal-template.start-uploading.k.time, legal-template.upload.k.part-done -> legal-template.start-uploading.k.part-done, legal-template.upload.k.input-while-busy -> legal-template.start-uploading.k.input-while-busy, legal-template.upload.k.empty-input -> legal-template.start-uploading.k.empty-input, legal-template.upload.k.deleted-link -> legal-template.start-uploading.k.deleted-link, legal-template.upload.k.read-cap -> legal-template.start-uploading.k.read-cap, legal-template.upload.k.outside-value -> legal-template.start-uploading.k.outside-value, legal-template.upload.k.outside-must-not-hold -> legal-template.start-uploading.k.outside-must-not-hold, legal-template.upload.k.file-sources -> legal-template.start-uploading.k.file-sources, legal-template.upload.t.wrong-file-type -> legal-template.start-uploading.t.wrong-file-type, legal-template.upload.t.already-here -> legal-template.start-uploading.t.already-here, legal-template.upload.t.taken-name -> legal-template.start-uploading.t.taken-name]
---

# Start uploading existing templates, kept as they are

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-start-uploading.md](../../answers/legal-template-start-uploading.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Upload's own start, since chg.2026-11-29.split-upload: Upload on the Upload dialog, and this page holds who may, the files and names the dialog takes, the context note as the first message, and how Upload thinks. In that same chat the run goes on, each part started by the one before it, through legal-template.upload-read-template-files, legal-template.upload-sort-out-other-files, legal-template.upload-group-and-name and legal-template.upload-build-and-reply, where the rest of Upload sits: grouping, naming, the note, each kind of file, and building.

Upload's page said, before it was split:

A Legal user opens New Template → Upload templates, or drops files on the Templates list, adds one or
more PDF, DOC or DOCX files (from the computer or a connected source), may rename them and add a
note, and presses Upload. The dialog closes and a chat opens. Clavia reads each file, proposes how
the files group into templates, as Extract does: files of the same contract type, language,
jurisdiction and side are offered as one template, which the person can split, and where their
wording differs Clavia asks which to keep. It builds nothing until the person confirms. **Upload asks
nothing about the content unless the note or the ask needs it**: each file is kept as it is, its
wording, language, jurisdiction, numbering and schedules. Its cards are a question on each file that
doesn't read like a contract template or doesn't match its name (since 2026-12-01,
conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about), the grouping card, the wording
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

### Who starts it, and the dialog

#### legal-template.start-uploading.r.who-may · Only a Legal role may upload templates
**If** a person who is not a Legal Admin, Senior or Junior tries to upload templates, **then the system shall** refuse: neither New Template nor a drop on the list opens the Upload Templates dialog for them, and a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.start-uploading.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.a-non-legal-drop-opens-nothing, legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.start-uploading.r.only-pdf-doc-docx · The dialog takes only PDF, DOC and DOCX, each name once
**If** a file added to the Upload Templates dialog is not a PDF, DOC or DOCX, or has the same name as a file already in the list, **then the system shall** refuse that file as it is added and keep the others, saying "Only PDF, DOC or DOCX files can be added" or "N files weren't PDF, DOC or DOCX" for the type (legal-template.start-uploading.t.wrong-file-type), and "That file is already here" or "N files were already here" for the name (legal-template.start-uploading.t.already-here), as the Repository does.

```rule
id: legal-template.start-uploading.r.only-pdf-doc-docx
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.a-zip-and-a-second-copy-are-refused, legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "(as the Repository). Refused when added:"
  - pm:request-2026-11-26-templates.md "N files weren't PDF, DOC or DOCX"
  - pm:request-2026-11-26-templates.md "That file is already here"
  - pm:request-2026-11-26-templates.md "N files were already here"
```

#### legal-template.start-uploading.r.a-renamed-file-names-its-template · Renaming a file in the dialog names the template made from it only when it is filed under Other
**When** the person renames a file in the Upload Templates dialog and that file makes a template on its own that is filed under Other, **the system shall** take the new name as the template's name, cleaned as legal-template.upload-group-and-name.r.how-upload-names-a-template says; a template of any other type is named by its type whatever the file is called (conv.template-drafting.r.how-the-name-is-set), and a file grouped with others into one template does not name it alone.

```rule
id: legal-template.start-uploading.r.a-renamed-file-names-its-template
ears: event
uses: [legal-template.f.title, conv.template-drafting.r.how-the-name-is-set]
cases: []
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.start-uploading.x.a-renamed-file]
sources:
  - pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template."
  - pm:request-2026-11-26-templates.md "sets the name of the template made from it"
  - pm:request-2026-11-26-templates.md "(when it makes one on its own)."
```

#### legal-template.start-uploading.r.the-context-is-the-first-message · The Context note becomes the first chat message
**When** the person typed a Context note in the dialog ("e.g. Keep governing law as a field"), **the system shall** post it as the person's first message in the chat, with the files as chips under it.

```rule
id: legal-template.start-uploading.r.the-context-is-the-first-message
ears: event
uses: [legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-group-and-name.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "What is typed becomes the person's first chat message."
```

#### legal-template.start-uploading.r.upload-opens-a-chat · Upload closes the dialog and opens a chat
**When** the person presses **Upload** (it reads "Upload N Files" for more than one, and is off while the list holds no file), **the system shall** close the dialog and open a new chat whose first message is "Turn this into a template." for one file, "Turn these N documents into templates." for more, or the Context note when one was typed, with the files as chips; Cancel or × closes the dialog and keeps nothing.

```rule
id: legal-template.start-uploading.r.upload-opens-a-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match, legal-template.start-uploading.x.cancel-keeps-nothing]
sources:
  - pm:request-2026-11-26-templates.md "On Upload, the dialog closes and a chat opens"
  - pm:request-2026-11-26-templates.md "Turn these N documents into templates."
  - pm:request-2026-11-26-templates.md "(off with no files). Cancel or × keeps nothing."
```

### How Upload thinks

#### legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content · Upload runs four of the six steps, and asks nothing about the content unless the note needs it
**When** Upload runs, **the system shall** run only Understand, Research (for the check, and for what the note or the ask needs), Draft (the file kept as it is, except as legal-template.start-uploading.r.the-file-is-kept-as-it-is says) and Check, of the steps of conv.template-drafting.r.every-flow-runs-its-steps; it writes no plan message, and asks no question about the content unless the note or the ask needs research (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on): the findings of the check go into the reply as **Things to look at** (legal-template.upload-build-and-reply.r.things-to-look-at), and its cards are the question on each file that doesn't read like a contract template or doesn't match its name, asked before the grouping card (conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about), the grouping card, the wording question when grouped files differ (legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups), new template or new version with the permission check (preceded by Is that what you mean? for a file whose jurisdiction Clavia cannot place, legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context), the blanks card, and the how-to-go-on card after research (conv.template-drafting.r.upload-asks-nothing-about-content).

```rule
id: legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content
ears: event
uses: [legal-template.f.blocks, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about]
cases: []
states: []
status: decided
decision: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Understand, Research (for the check only), Draft (the file kept as it is), Check — findings go in the reply as **Things to look at**; Upload still asks nothing about the content"
  - pm:request-2026-11-26-templates.md "The only cards are the grouping card (several files), new template or new version (with the permission check), and the blanks card."
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD"
```

#### legal-template.start-uploading.r.the-file-is-kept-as-it-is · Each file is kept as it is
**When** Upload makes a template from a file, **the system shall** keep the file as it is: its wording, its language, its jurisdiction, its numbering and its schedules; only the words ticked on the blanks card become placeholders; **unless** the files are grouped into one template and their wording differs, when the wording the person picks on the wording question is kept (legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups), or the person picks Apply Clavia's suggested changes on the how-to-go-on card, when those changes are made to the file's wording (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on).

```rule
id: legal-template.start-uploading.r.the-file-is-kept-as-it-is
ears: event
uses: [legal-template.f.blocks, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "The file is kept as it is: its wording, language, jurisdiction, numbering and schedules."
  - pm:request-2026-11-26-templates.md "where their wording differs, Clavia asks which to keep, as Extract does."
```

#### legal-template.start-uploading.r.case-existing-template-file · Case 4: an existing template in Word or PDF
**When** the case is an existing template in Word or PDF ("Here is our standard MSA"), **the system shall** find out nothing about the content unless the note or the ask needs research (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on), settle which words become blanks on the blanks card only, read the file only, and show every blank it detected for confirmation.

```rule
id: legal-template.start-uploading.r.case-existing-template-file
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Nothing about the content (Upload asks nothing): which words become blanks is settled on the blanks card"
  - pm:request-2026-11-26-templates.md "The file only; every detected blank shown for confirmation"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.start-uploading.r.the-working-steps-of-upload · The working steps Upload shows while it reads
**While** Upload reads the files, **the system shall** show these working steps: "Read your note" when there is a note; "Read <file> · <type>" for one file, or "Read N documents" with one row per file and its type; "Grouped them into K templates" when there is more than one file or one file holds several agreements; "Found N blanks already marked · M more suggested"; and "Matched <template>, which you keep" when a file matches a template the company keeps (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists).

```rule
id: legal-template.start-uploading.r.the-working-steps-of-upload
ears: state
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Read your note"
  - pm:request-2026-11-26-templates.md "(one row per file and its type)"
  - pm:request-2026-11-26-templates.md "(more than one file, or one file holding several agreements)"
  - pm:request-2026-11-26-templates.md "Found N blanks already marked · M more suggested"
  - pm:request-2026-11-26-templates.md "Matched <template>, which you keep"
```

## 3. Examples

```example
id: legal-template.start-uploading.x.a-non-legal-drop-opens-nothing
rules: [legal-template.start-uploading.r.who-may]
case: who-may
states: []
given:
  - Nora, Non-legal, has the Templates list open
when: she drops "Our NDA.docx" on the list, and her browser sends an Upload call by hand
then:
  - no Upload Templates dialog opens
  - the call is refused, and no chat and no template are made
proof: none
```

```example
id: legal-template.start-uploading.x.three-files-one-match
rules: [legal-template.start-uploading.r.who-may, legal-template.start-uploading.r.only-pdf-doc-docx, legal-template.start-uploading.r.upload-opens-a-chat, legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added, legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content, legal-template.start-uploading.r.the-file-is-kept-as-it-is, legal-template.start-uploading.r.case-existing-template-file, legal-template.start-uploading.r.the-working-steps-of-upload, legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload-group-and-name.r.the-order-after-build-these, legal-template.upload-read-template-files.r.file-blank-template-with-blanks, legal-template.upload-read-template-files.r.file-filled-in-or-signed, legal-template.upload-read-template-files.r.file-pdf, legal-template.upload-read-template-files.r.file-scan, legal-template.upload-sort-out-other-files.r.file-not-a-contract, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, legal-template.upload-build-and-reply.r.the-building-steps, legal-template.upload-build-and-reply.r.makes-one-draft-per-template, legal-template.upload-build-and-reply.r.the-reply-of-upload, legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3
  - her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx"
when: she drops them on the Templates list and presses Upload 4 Files
then:
  - the chat's first message reads "Turn these 4 documents into templates." with four chips
  - the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"
  - before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended)
  - the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built
  - Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template
  - she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"
  - the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."
  - no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept
  - read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards
proof: none
```

```example
id: legal-template.start-uploading.x.a-zip-and-a-second-copy-are-refused
rules: [legal-template.start-uploading.r.only-pdf-doc-docx]
case: bad-input
states: []
given:
  - the dialog's list holds "Reseller Agreement.docx"
when: Grace adds "Templates.zip" and "Reseller Agreement.docx" again
then:
  - "Only PDF, DOC or DOCX files can be added" and "That file is already here" show; the list keeps its one file
proof: none
```

```example
id: legal-template.start-uploading.x.a-renamed-file
rules: [legal-template.start-uploading.r.a-renamed-file-names-its-template]
case: happy
states: [legal-template.s.draft]
given:
  - the dialog lists "MSA_final_FINAL.docx", an MSA, and "Reseller_v2.docx", a reseller agreement no contract type fits
when: Grace renames them "EMEA Customer MSA" and "EMEA Reseller Terms" and uploads each alone
then:
  - the grouping card is skipped (one file, one agreement); the MSA is made as "MSA Template", named by its type, and the reseller agreement, filed under Other, as "EMEA Reseller Terms"
  - read back: the Templates list after a reload shows "MSA Template" and "EMEA Reseller Terms"
proof: none
```

```example
id: legal-template.start-uploading.x.cancel-keeps-nothing
rules: [legal-template.start-uploading.r.upload-opens-a-chat]
case: empty-input
states: []
given:
  - Grace has added two files to the dialog; with none, Upload was off
when: she presses Cancel
then:
  - the dialog closes; no chat and no template are made
  - read back: the Templates list and History after a reload show nothing new
proof: none
```

## 4. Ripple
None: it writes no record itself. What the run writes, and its ripple rows, are on legal-template.upload-build-and-reply.

## 5. People part way through
None: it writes nothing a person part way through could meet. What the run writes, and what happens to people part way through it, is on legal-template.upload-build-and-reply.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.start-uploading.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.start-uploading.k.who-may | who-may | legal-template.start-uploading.r.who-may |
| legal-template.start-uploading.k.server-check | server-check | legal-template.start-uploading.r.who-may |
| legal-template.start-uploading.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.start-uploading.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.start-uploading.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.start-uploading.k.empty-input | empty-input | legal-template.start-uploading.r.upload-opens-a-chat |
| legal-template.start-uploading.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.start-uploading.k.read-cap | read-cap | n/a: Upload reads exactly the files the person added, each in full, and the published versions of the templates of the same type it compares them with; nothing is read in pages |
| legal-template.start-uploading.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.start-uploading.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.start-uploading.k.file-sources | file-sources | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| legal-template.start-uploading.k.same-time | same-time | legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.start-uploading.k.outside | outside | legal-template.upload-read-template-files.r.file-scan |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-uploading.t.wrong-file-type | screen.upload-templates-dialog.choose-files | Only PDF, DOC or DOCX files can be added / N files weren't PDF, DOC or DOCX | the other files are refused as they are added; the files already listed stay | legal-template.start-uploading.r.only-pdf-doc-docx | yes |
| legal-template.start-uploading.t.already-here | screen.upload-templates-dialog.choose-files | That file is already here / N files were already here | a file whose name is already in the dialog's list is not added a second time | legal-template.start-uploading.r.only-pdf-doc-docx | yes |
| legal-template.start-uploading.t.taken-name | screen.template-grouping-card | <name> (2) | an uploaded template whose name is already another template's name, of any status (conv.template-drafting.r.what-counts-as-a-taken-name), is shown on the grouping card, and made, with the next free number | conv.template-drafting.r.a-taken-name-gets-a-number | yes |

## 8. Open questions
None of its own. What the chat shows when it comes back after a lost connection while building
(q.legal-template-flow-what-a-lost-connection-shows, on legal-template.start-describing) was answered on 2026-11-27. Add From's sources are settled:
legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection.
