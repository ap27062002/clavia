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
status: draft
old_ids: [legal-template.upload.r.each-file-is-its-own-template-unless-copies -> legal-template.upload.r.files-are-grouped-as-extract-groups]
---

# Upload existing templates and keep them as they are

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload.md](../../answers/legal-template-upload.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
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
(legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on). Each template made is a Draft at v1 owned by the person; a file that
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

#### legal-template.upload.r.who-may · Only a Legal role may upload templates
**If** a person who is not a Legal Admin, Senior or Junior tries to upload templates, **then the system shall** refuse: neither New Template nor a drop on the list opens the Upload Templates dialog for them, and a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.upload.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-non-legal-drop-opens-nothing, legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.upload.r.only-pdf-doc-docx · The dialog takes only PDF, DOC and DOCX, each name once
**If** a file added to the Upload Templates dialog is not a PDF, DOC or DOCX, or has the same name as a file already in the list, **then the system shall** refuse that file as it is added and keep the others, saying "Only PDF, DOC or DOCX files can be added" or "N files weren't PDF, DOC or DOCX" for the type (legal-template.upload.t.wrong-file-type), and "That file is already here" or "N files were already here" for the name (legal-template.upload.t.already-here), as the Repository does.

```rule
id: legal-template.upload.r.only-pdf-doc-docx
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-zip-and-a-second-copy-are-refused, legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "(as the Repository). Refused when added:"
  - pm:request-2026-11-26-templates.md "N files weren't PDF, DOC or DOCX"
  - pm:request-2026-11-26-templates.md "That file is already here"
  - pm:request-2026-11-26-templates.md "N files were already here"
```

#### legal-template.upload.r.a-renamed-file-names-its-template · Renaming a file in the dialog names the template made from it
**When** the person renames a file in the Upload Templates dialog and that file makes a template on its own, **the system shall** take the new name as the template's name, cleaned as legal-template.upload.r.how-upload-names-a-template says; a file grouped with others into one template does not name it alone.

```rule
id: legal-template.upload.r.a-renamed-file-names-its-template
ears: event
uses: [legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-renamed-file]
sources:
  - pm:request-2026-11-26-templates.md "sets the name of the template made from it"
  - pm:request-2026-11-26-templates.md "(when it makes one on its own)."
```

#### legal-template.upload.r.the-context-is-the-first-message · The Context note becomes the first chat message
**When** the person typed a Context note in the dialog ("e.g. Keep governing law as a field"), **the system shall** post it as the person's first message in the chat, with the files as chips under it.

```rule
id: legal-template.upload.r.the-context-is-the-first-message
ears: event
uses: [legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "What is typed becomes the person's first chat message."
```

#### legal-template.upload.r.upload-opens-a-chat · Upload closes the dialog and opens a chat
**When** the person presses **Upload** (it reads "Upload N Files" for more than one, and is off while the list holds no file), **the system shall** close the dialog and open a new chat whose first message is "Turn this into a template." for one file, "Turn these N documents into templates." for more, or the Context note when one was typed, with the files as chips; Cancel or × closes the dialog and keeps nothing.

```rule
id: legal-template.upload.r.upload-opens-a-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match, legal-template.upload.x.cancel-keeps-nothing]
sources:
  - pm:request-2026-11-26-templates.md "On Upload, the dialog closes and a chat opens"
  - pm:request-2026-11-26-templates.md "Turn these N documents into templates."
  - pm:request-2026-11-26-templates.md "(off with no files). Cancel or × keeps nothing."
```

#### legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added · The uploader owns every template made, and nobody is shared on it
**When** Upload makes one or more templates, **the system shall** set the person who pressed Upload as the owner of each one, never to change, and leave each one's share list empty; the chat was opened by the Upload, so nobody else is in it.

```rule
id: legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

### How Upload thinks

#### legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content · Upload runs four of the six steps, and asks nothing about the content unless the note needs it
**When** Upload runs, **the system shall** run only Understand, Research (for the check, and for what the note or the ask needs), Draft (the file kept as it is, except as legal-template.upload.r.the-file-is-kept-as-it-is says) and Check, of the steps of conv.template-drafting.r.every-flow-runs-its-steps; it writes no plan message, and asks no question about the content unless the note or the ask needs research (legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on): the findings of the check go into the reply as **Things to look at** (legal-template.upload.r.things-to-look-at), and its cards are the grouping card, the wording question when grouped files differ (legal-template.upload.r.files-are-grouped-as-extract-groups), new template or new version with the permission check, the blanks card, and the how-to-go-on card after research (conv.template-drafting.r.upload-asks-nothing-about-content).

```rule
id: legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Understand, Research (for the check only), Draft (the file kept as it is), Check — findings go in the reply as **Things to look at**; Upload still asks nothing about the content"
  - pm:request-2026-11-26-templates.md "The only cards are the grouping card (several files), new template or new version (with the permission check), and the blanks card."
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload.r.the-file-is-kept-as-it-is · Each file is kept as it is
**When** Upload makes a template from a file, **the system shall** keep the file as it is: its wording, its language, its jurisdiction, its numbering and its schedules; only the words ticked on the blanks card become placeholders; **unless** the files are grouped into one template and their wording differs, when the wording the person picks on the wording question is kept (legal-template.upload.r.files-are-grouped-as-extract-groups), or the person picks Apply Clavia's suggested changes on the how-to-go-on card, when those changes are made to the file's wording (legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on).

```rule
id: legal-template.upload.r.the-file-is-kept-as-it-is
ears: event
uses: [legal-template.f.blocks, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "The file is kept as it is: its wording, language, jurisdiction, numbering and schedules."
  - pm:request-2026-11-26-templates.md "where their wording differs, Clavia asks which to keep, as Extract does."
```

#### legal-template.upload.r.case-existing-template-file · Case 4: an existing template in Word or PDF
**When** the case is an existing template in Word or PDF ("Here is our standard MSA"), **the system shall** find out nothing about the content unless the note or the ask needs research (legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on), settle which words become blanks on the blanks card only, read the file only, and show every blank it detected for confirmation.

```rule
id: legal-template.upload.r.case-existing-template-file
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Nothing about the content (Upload asks nothing): which words become blanks is settled on the blanks card"
  - pm:request-2026-11-26-templates.md "The file only; every detected blank shown for confirmation"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload.r.the-working-steps-of-upload · The working steps Upload shows while it reads
**While** Upload reads the files, **the system shall** show these working steps: "Read your note" when there is a note; "Read <file> · <type>" for one file, or "Read N documents" with one row per file and its type; "Grouped them into K templates" when there is more than one file or one file holds several agreements; "Found N blanks already marked · M more suggested"; and "Matched <template>, which you keep" when a file matches a template the company keeps (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists).

```rule
id: legal-template.upload.r.the-working-steps-of-upload
ears: state
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Read your note"
  - pm:request-2026-11-26-templates.md "(one row per file and its type)"
  - pm:request-2026-11-26-templates.md "(more than one file, or one file holding several agreements)"
  - pm:request-2026-11-26-templates.md "Found N blanks already marked · M more suggested"
  - pm:request-2026-11-26-templates.md "Matched <template>, which you keep"
```

### Grouping and names

#### legal-template.upload.r.files-are-grouped-as-extract-groups · Upload groups files as Extract does, and asks which wording to keep
**When** Upload proposes the grouping (conv.template-drafting.x.the-grouping-card), **the system shall** group files as Extract groups contracts (legal-template.extract.r.same-four-make-one-template): files of the same contract type, language, jurisdiction and side we are on are offered as one template on the grouping card, where the person can split them; and where the grouped files' wording differs, Clavia asks which to keep, as Extract does (legal-template.extract.r.the-wording-question), with the options of legal-template.upload.r.the-wording-question-in-upload. This replaces the request's B8.3, where each file normally became its own template.

```rule
id: legal-template.upload.r.files-are-grouped-as-extract-groups
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.extract.r.same-four-make-one-template, legal-template.extract.r.the-wording-question, kind.template-card.which-wording]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match, legal-template.upload.x.two-versions-of-one-msa]
sources:
  - pm:request-2026-11-26-templates.md "files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there); where their wording differs, Clavia asks which to keep, as Extract does."
  - pm:request-2026-11-26-templates.md "Group as Extract does (Recommended)"
```

#### legal-template.upload.r.the-wording-question-in-upload · The options of the wording question in Upload
**When** Upload asks which wording to keep where grouped files differ, **the system shall** offer What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis, as Extract's card shows them, and last Something else, where the person writes their own, followed where Clavia can and otherwise asked once more, as in Extract (legal-template.extract.r.something-else-is-followed-or-asked-once); skipped means what most of them say, a tie the newest file.

```rule
id: legal-template.upload.r.the-wording-question-in-upload
ears: event
uses: [kind.template-card.which-wording, legal-template.extract.r.the-wording-options-show-wording-and-basis, legal-template.extract.r.something-else-is-followed-or-asked-once]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-upload-which-wording-options]
examples: [legal-template.upload.x.two-versions-of-one-msa]
sources:
  - pm:answers.md "and a last option where the person writes their own"
  - pm:request-2026-11-26-templates.md "files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there); where their wording differs, Clavia asks which to keep, as Extract does."
```

Extract's options name signed contracts ("The most recently signed"); uploaded files are often
unsigned, so Upload has its own words, which Hitansh Chandra picked on 28 Nov with Something else last.

#### legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on · A note or ask that needs research: Clavia researches, then asks how to go on
**When** the Context note or the ask needs research to be followed (for example "make sure the data clauses meet GDPR"), **the system shall** research what was asked, in the order of kind.template-source, then, before building, ask with one needed question card how to go on (kind.template-card.how-to-go-on-after-research), offering: keep the original template's structure and wording as uploaded, with Clavia's suggestions only listed; apply Clavia's suggested changes; the person makes the changes themselves, from the list Clavia gives; or only replace the placeholders; and every suggested change it lists shall be exhaustive, crisp and easy to understand, one change per line, saying what changes, where, and why. A note that needs no research asks nothing about the content.

```rule
id: legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on
ears: event
uses: [kind.template-card.how-to-go-on-after-research, kind.template-step.research, legal-template.f.blocks, legal-template.upload.r.the-note-is-followed-where-it-can-be]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-gdpr-note-asks-how-to-go-on]
sources:
  - pm:request-2026-11-26-templates.md "In case of upload they should ask if they want to upload the structure of original template because new suggestions look different or whther they would do themselves or they just need to replae placeholders."
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
  - pm:request-2026-11-26-templates.md "and its suggestions are exhaustive, crisp and easy to understand."
```

The card's exact words are legal-template.upload.r.the-how-to-go-on-card-words. That each suggestion
says what changes, where and why is how this book reads "crisp and easy to understand".

#### legal-template.upload.r.the-how-to-go-on-card-words · The words of the how-to-go-on card
**When** Upload asks how to go on after research, **the system shall** show the card "I checked <what was asked> and found N changes to suggest. How should I go on?" with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and Clavia also proposes next steps of its own, from what it found, as more choices the person can pick; which ones and how many Clavia decides.

```rule
id: legal-template.upload.r.the-how-to-go-on-card-words
ears: event
uses: [kind.template-card.how-to-go-on-after-research]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-upload-how-to-go-on-card-words]
examples: [legal-template.upload.x.a-gdpr-note-asks-how-to-go-on]
sources:
  - pm:answers.md "and Clavia also proposes the next steps itself as choices the person can pick"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload.r.how-upload-names-a-template · How Upload names a template
**When** Upload names a template, **the system shall** take the file's name, or the name it was given in the dialog, and drop its extension, its version marks, and words such as "template", "our paper", "standard terms", "final" and "v3" ("Reseller Agreement – Standard Terms v3.docx" → **Reseller Agreement**); a name another Published template already has gets a number (conv.template-drafting.r.a-taken-name-gets-a-number). The grouping card shows each template under the name it will be made with.

```rule
id: legal-template.upload.r.how-upload-names-a-template
ears: event
uses: [legal-template.f.title]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.reseller-agreement-standard-terms-v3, legal-template.upload.x.two-people-upload-the-same-msa]
sources:
  - pm:request-2026-11-26-templates.md "Upload: the file name (or the name it was renamed to in the dialog) without extension, version marks and words like"
  - pm:request-2026-11-26-templates.md "Each template in the card is named as it will be made."
```

#### legal-template.upload.r.the-order-after-build-these · After Build these: the new-or-version question, then the blanks card, per template
**When** the person confirms the grouping, **the system shall** go template by template: first the new-template-or-new-version question when it applies (legal-template.take-a-new-version-from-a-file), then the message of legal-template.upload.t.before-the-blanks-card and the blanks card (kind.template-card.blanks); with several templates, the blanks card holds one group per template (conv.template-drafting.r.the-blanks-card-groups-by-template).

```rule
id: legal-template.upload.r.the-order-after-build-these
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "and the blanks card (§B8.6) follow, per template."
  - pm:request-2026-11-26-templates.md "Here is what I'd turn into placeholders, as each reads in the document:"
```

### What happens with each kind of file

#### legal-template.upload.r.file-blank-template-with-blanks · A blank template with its blanks marked
**When** a file is a blank template with blanks marked (`[ ]`, `{{ }}`, `____`, `[•]` and the like), **the system shall** keep its wording and formatting, make each marked blank a placeholder (conv.template-drafting.r.already-marked-blanks-are-placeholders), suggest the values of group B unticked on the blanks card, and say "<Title> is a <type>. N blanks are already marked." (legal-template.upload.t.blanks-already-marked).

```rule
id: legal-template.upload.r.file-blank-template-with-blanks
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Keeps the wording and formatting; each marked blank becomes a placeholder (§B5.1); suggests group-B values unticked"
  - pm:request-2026-11-26-templates.md "N blanks are already marked."
```

#### legal-template.upload.r.file-template-with-no-blanks · A template with no blanks marked
**When** a file is a template with no blanks marked (generic wording, "the Customer"), **the system shall** suggest the values of group A and group B as placeholders on the blanks card, and say "Nothing is marked as a blank yet, and I'd turn M details into fields." (legal-template.upload.t.nothing-marked-yet).

```rule
id: legal-template.upload.r.file-template-with-no-blanks
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-generic-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Suggests group-A and group-B values as placeholders"
  - pm:request-2026-11-26-templates.md "Nothing is marked as a blank yet, and I'd turn M details into fields."
```

#### legal-template.upload.r.file-filled-in-or-signed · A filled-in or signed copy
**When** a file is a filled-in or signed copy (party names, dates, signatures), **the system shall** use it, offer every deal value as a ticked row on the blanks card, remove the signatures and certificate pages (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders), and warn in the reply "<Title>: filled in. Its names, dates and amounts are suggested as fields." (legal-template.upload.t.warning-filled-in).

```rule
id: legal-template.upload.r.file-filled-in-or-signed
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Uses it; every deal value is a ticked suggestion; signatures and certificate pages are removed"
  - pm:request-2026-11-26-templates.md "Its names, dates and amounts are suggested as fields."
```

#### legal-template.upload.r.file-pdf · A PDF with text is turned into Word
**When** a file is a PDF with text, **the system shall** convert it to Word for the template, and warn in the reply "<Title>: a PDF. Check the formatting came across." (legal-template.upload.t.warning-pdf).

```rule
id: legal-template.upload.r.file-pdf
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Converted to Word for the template"
  - pm:request-2026-11-26-templates.md "a PDF. Check the formatting came across."
```

#### legal-template.upload.r.file-scan · A scan is read with text recognition
**When** a file is a scan (a PDF of images), **the system shall** read it with text recognition, as the Repository does (actor.ocr), and warn in the reply "<Title>: a scan, read with text recognition. Check the wording." (legal-template.upload.t.warning-scan).

```rule
id: legal-template.upload.r.file-scan
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Text recognition, as the Repository does"
  - pm:request-2026-11-26-templates.md "a scan, read with text recognition. Check the wording."
```

#### legal-template.upload.r.file-with-tracked-changes · A file with tracked changes or comments
**When** a file has tracked changes or Word comments, **the system shall** use its text with every change accepted, keep none of its Word comments, and warn in the reply "<Title>: it had tracked changes. I used the text with every change accepted." (legal-template.upload.t.warning-tracked-changes).

```rule
id: legal-template.upload.r.file-with-tracked-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.an-msa-with-tracked-changes]
sources:
  - pm:request-2026-11-26-templates.md "Uses the text with every change accepted; Word comments are not kept"
  - pm:request-2026-11-26-templates.md "it had tracked changes. I used the text with every change accepted."
```

#### legal-template.upload.r.file-not-a-contract · A file that is not a contract is left out
**If** a file is not a contract (a memo, a policy, a guide), **then the system shall** leave it out, list it under Left out on the grouping card with "it doesn't read like a contract", say "<file> was not used: it doesn't read like a contract template." (legal-template.upload.t.not-a-contract), and offer no way to bring it back.

```rule
id: legal-template.upload.r.file-not-a-contract
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-memo-and-a-locked-file, legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "it doesn't read like a contract"
  - pm:request-2026-11-26-templates.md "was not used: it doesn't read like a contract template."
```

#### legal-template.upload.r.file-password-protected · A password-protected file is left out
**If** a file is password protected, **then the system shall** leave it out, list it under Left out with "it is password protected. Remove the password and add it again.", say "<file> was not used: it is password protected. Remove the password and add it again." (legal-template.upload.t.password-protected), and offer no way to bring it back in this chat.

```rule
id: legal-template.upload.r.file-password-protected
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-memo-and-a-locked-file]
sources:
  - pm:request-2026-11-26-templates.md "it is password protected. Remove the password and add it again."
  - pm:request-2026-11-26-templates.md "Files that cannot be read, are password protected or are not contracts cannot be brought back."
```

#### legal-template.upload.r.file-cannot-be-opened · A file that cannot be opened is left out
**If** a file cannot be opened, **then the system shall** leave it out, list it under Left out with "it could not be read", say "<file> could not be read." (legal-template.upload.t.could-not-be-read), and offer no way to bring it back.

```rule
id: legal-template.upload.r.file-cannot-be-opened
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-memo-and-a-locked-file]
sources:
  - pm:request-2026-11-26-templates.md "it could not be read"
  - pm:request-2026-11-26-templates.md "Files that cannot be read, are password protected or are not contracts cannot be brought back."
```

#### legal-template.upload.r.file-the-same-document-twice · The same document twice, under two names, makes one template
**When** two files hold the same document under different names, **the system shall** make one template from them, and say on the grouping card "<file B> is the same as <file A>" (legal-template.upload.t.same-document-twice).

```rule
id: legal-template.upload.r.file-the-same-document-twice
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.two-versions-of-one-msa]
sources:
  - pm:request-2026-11-26-templates.md "under different names · One template · On the card:"
  - pm:request-2026-11-26-templates.md "is the same as <file A>"
```

#### legal-template.upload.r.file-in-another-language · A file in another language keeps its wording and makes its own template
**When** a file is in another language than the rest, **the system shall** keep its wording, set the template's Language to that language (conv.template-drafting.r.how-the-language-is-set), and make it its own template.

```rule
id: legal-template.upload.r.file-in-another-language
ears: event
uses: [legal-template.f.language, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-german-dpa-among-english-files]
sources:
  - pm:request-2026-11-26-templates.md "Wording kept; Language set; its own template"
```

### The context note

#### legal-template.upload.r.the-note-is-followed-where-it-can-be · The note is followed where it can be
**When** the person's note asks something Upload can do, **the system shall** do it: "Keep governing law as a field" ticks governing law on the blanks card; "Name them for EMEA" changes the names; "These are our supplier templates" sets which side the wording protects.

```rule
id: legal-template.upload.r.the-note-is-followed-where-it-can-be
ears: event
uses: [legal-template.f.field-list, legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "Clavia follows what the note asks where it can:"
```

#### legal-template.upload.r.the-reply-says-what-the-note-did · The reply says what the note made it do, and what it could not
**When** Upload replies after a note, **the system shall** say what it applied of the note and anything it could not apply, in the words of legal-template.upload.t.note-applied ("I kept governing law as a field. I couldn't <…>."), and never only that it worked to the note.

```rule
id: legal-template.upload.r.the-reply-says-what-the-note-did
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.keep-governing-law-as-a-field]
sources:
  - pm:request-2026-11-26-templates.md "The reply says what it applied and anything it could not:"
  - pm:request-2026-11-26-templates.md "(Fixes the design, which said"
```

### Building, and the reply

#### legal-template.upload.r.the-building-steps · One building step per template
**When** Upload builds, **the system shall** show one working step per template: "Made <name> · N fields" for a new template, or "Saved a new version of <template> in its draft · N fields" for a file that went into a kept template's draft; a lost answer while it builds is met as in Describe (legal-template.describe.r.makes-one-draft-template), with no second template or version.

```rule
id: legal-template.upload.r.the-building-steps
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:request-2026-11-26-templates.md "Steps: one per template —"
  - pm:request-2026-11-26-templates.md "Saved a new version of <template> in its draft · N fields"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
```

#### legal-template.upload.r.makes-one-draft-per-template · Upload stores one Draft per new template
**When** the person applies a template's group of the blanks card, **the system shall** save that new template, a Draft at v1 by legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1, with its name, its type, language, jurisdiction and placeholder style set from the file (conv.template-drafting.r.how-the-placeholder-style-is-set: the style the file already uses for its blanks), its wording and fields, a one-line description, and this chat as its conversation (legal-template.r.the-chat-a-template-was-made-in-is-its-conversation, shared by every template of the chat); it shall write one Activity line "created the template (uploaded <file>)" (legal-template.history.created), post one card per template, open the first beside the chat, and highlight each in the Templates list.

```rule
id: legal-template.upload.r.makes-one-draft-per-template
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "One card per template; the first opens beside the chat (§B4.3). Every template made is highlighted in the list."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
```

#### legal-template.upload.r.things-to-look-at · Things to look at: what the check found, nothing changed
**When** Upload replies, **the system shall** list under **Things to look at** what the check (conv.template-drafting.r.checks-the-draft-and-lists-please-check) found against market samples and the law of the template's jurisdiction ("No clause on sub-processors, which DPAs usually have (3 of 4 samples)." · "Clause 14 refers to the 2010 data transfer clauses, replaced in 2021 (European Commission)."), change nothing in the template, and offer each one also as a suggestion under the reply, so one click asks Clavia to fix it; the research of Upload is used for this list, and Upload asks nothing more, unless the note or the ask needed research, when it also asks how to go on (legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on). When the person picked Apply Clavia's suggested changes there, Things to look at lists only what the applied changes left open, never a finding they already fixed.

```rule
id: legal-template.upload.r.things-to-look-at
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.upload.x.a-dpa-with-old-transfer-clauses]
sources:
  - pm:request-2026-11-26-templates.md "against market samples and the law of its jurisdiction — nothing is changed): e.g."
  - pm:request-2026-11-26-templates.md "Each one is also offered as a suggestion, so one click asks Clavia to fix it."
  - pm:request-2026-11-26-templates.md "Upload still asks nothing: the research is used only for **Things to look at**."
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
  - pm:request-2026-11-26-templates.md "Clavia researches what was asked, then asks with a card how to go on"
```

#### legal-template.upload.r.the-reply-of-upload · The reply of Upload
**When** Upload has built, **the system shall** reply "Made <name> as a draft." for one template, "Made N templates as drafts." for several, or "Made N templates; <name> is a new version in its draft." when one went into a kept template's draft; then, one line each, the note line, each file's warning, and each file left out; then **Things to look at**; and end as Upload's reply ends (conv.template-drafting.r.the-reply-ends-with-the-next-step).

```rule
id: legal-template.upload.r.the-reply-of-upload
ears: event
uses: [legal-template.f.title]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "Made **<name>** as a draft."
  - pm:request-2026-11-26-templates.md "is a new version in its draft."
  - pm:request-2026-11-26-templates.md "warnings, one line each · files left out, one line each"
```

#### legal-template.upload.r.nothing-usable-makes-nothing · Every file left out: nothing is made
**If** every file is left out, **then the system shall** make nothing, and say "None of the files could be used:" followed by each file and its reason (legal-template.upload.t.none-could-be-used).

```rule
id: legal-template.upload.r.nothing-usable-makes-nothing
ears: unwanted
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload.x.a-memo-and-a-locked-file, legal-template.upload.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "file left out:"
  - pm:request-2026-11-26-templates.md "with the list; nothing is made."
```

## 3. Examples

```example
id: legal-template.upload.x.a-non-legal-drop-opens-nothing
rules: [legal-template.upload.r.who-may]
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
id: legal-template.upload.x.three-files-one-match
rules: [legal-template.upload.r.who-may, legal-template.upload.r.only-pdf-doc-docx, legal-template.upload.r.upload-opens-a-chat, legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added, legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content, legal-template.upload.r.the-file-is-kept-as-it-is, legal-template.upload.r.case-existing-template-file, legal-template.upload.r.the-working-steps-of-upload, legal-template.upload.r.files-are-grouped-as-extract-groups, legal-template.upload.r.the-order-after-build-these, legal-template.upload.r.file-blank-template-with-blanks, legal-template.upload.r.file-filled-in-or-signed, legal-template.upload.r.file-pdf, legal-template.upload.r.file-scan, legal-template.upload.r.file-not-a-contract, legal-template.upload.r.the-building-steps, legal-template.upload.r.makes-one-draft-per-template, legal-template.upload.r.the-reply-of-upload, legal-template.upload.r.nothing-usable-makes-nothing]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3
  - her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx"
when: she drops them on the Templates list and presses Upload 4 Files
then:
  - the chat's first message reads "Turn these 4 documents into templates." with four chips
  - the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"
  - the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built
  - Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template
  - she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"
  - the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."
  - no question about the content is asked; each file's wording, numbering and schedules are kept
  - read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards
proof: none
```

```example
id: legal-template.upload.x.a-zip-and-a-second-copy-are-refused
rules: [legal-template.upload.r.only-pdf-doc-docx]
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
id: legal-template.upload.x.a-renamed-file
rules: [legal-template.upload.r.a-renamed-file-names-its-template]
case: happy
states: [legal-template.s.draft]
given:
  - the dialog lists "MSA_final_FINAL.docx"
when: Grace renames it "EMEA Customer MSA" and uploads it alone
then:
  - the grouping card is skipped (one file, one agreement), and the template is made as "EMEA Customer MSA"
  - read back: the Templates list after a reload shows "EMEA Customer MSA"
proof: none
```

```example
id: legal-template.upload.x.cancel-keeps-nothing
rules: [legal-template.upload.r.upload-opens-a-chat]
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

```example
id: legal-template.upload.x.keep-governing-law-as-a-field
rules: [legal-template.upload.r.the-context-is-the-first-message, legal-template.upload.r.the-note-is-followed-where-it-can-be, legal-template.upload.r.the-reply-says-what-the-note-did]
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
id: legal-template.upload.x.a-gdpr-note-asks-how-to-go-on
rules: [legal-template.upload.r.a-note-that-needs-research-asks-how-to-go-on, legal-template.upload.r.the-how-to-go-on-card-words]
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
id: legal-template.upload.x.two-versions-of-one-msa
rules: [legal-template.upload.r.files-are-grouped-as-extract-groups, legal-template.upload.r.file-the-same-document-twice, legal-template.upload.r.the-wording-question-in-upload]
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
id: legal-template.upload.x.reseller-agreement-standard-terms-v3
rules: [legal-template.upload.r.how-upload-names-a-template]
case: happy
states: [legal-template.s.draft]
given:
  - no template is named "Reseller Agreement"
when: Grace uploads "Reseller Agreement – Standard Terms v3.docx"
then:
  - the template is made as "Reseller Agreement"
  - read back: the Templates list after a reload shows "Reseller Agreement"
proof: none
```

```example
id: legal-template.upload.x.two-people-upload-the-same-msa
rules: [legal-template.upload.r.how-upload-names-a-template]
case: same-time
states: [legal-template.s.draft]
given:
  - no Published template is named "Supply Agreement"
when: Grace and Ravi each upload "Supply Agreement.docx" in their own chats, and both are saved in the same second
then:
  - two templates are made, both named "Supply Agreement", since a Draft's name is not taken (conv.template-drafting.r.what-counts-as-a-taken-name), each owned by its uploader
  - read back: the Templates list after a reload shows both
proof: none
```

```example
id: legal-template.upload.x.a-generic-supply-agreement
rules: [legal-template.upload.r.file-template-with-no-blanks]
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
id: legal-template.upload.x.an-msa-with-tracked-changes
rules: [legal-template.upload.r.file-with-tracked-changes]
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

```example
id: legal-template.upload.x.a-memo-and-a-locked-file
rules: [legal-template.upload.r.file-not-a-contract, legal-template.upload.r.file-password-protected, legal-template.upload.r.file-cannot-be-opened, legal-template.upload.r.nothing-usable-makes-nothing]
case: bad-input
states: []
given:
  - Grace uploads "Pricing memo.docx" (a memo), "Board NDA.docx" (password protected) and "Old MSA.doc" (damaged)
when: Clavia reads them
then:
  - all three are left out, none with a button to bring it back, and nothing is made
  - Clavia says "None of the files could be used:" with "Pricing memo was not used: it doesn't read like a contract template.", "Board NDA was not used: it is password protected. Remove the password and add it again." and "Old MSA could not be read."
proof: none
```

```example
id: legal-template.upload.x.a-german-dpa-among-english-files
rules: [legal-template.upload.r.file-in-another-language]
case: happy
states: [legal-template.s.draft]
given:
  - Grace uploads an English MSA and "Auftragsverarbeitung.docx", a DPA in German
when: Clavia groups them
then:
  - the DPA is its own template, its German wording kept
  - read back: its Details after a reload show Language German
proof: none
```

```example
id: legal-template.upload.x.a-dpa-with-old-transfer-clauses
rules: [legal-template.upload.r.things-to-look-at]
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
| legal-template.upload~legal-template.l.owner | legal-template.l.owner | keep | the uploader becomes the owner of every template the chat makes; the platform user is not changed | legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added | decided | see legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added |
| legal-template.upload~legal-template.l.conversation | legal-template.l.conversation | keep | the Upload chat is kept in History, titled after the template, and is the conversation of every template it made | legal-template.upload.r.makes-one-draft-per-template | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a new template has no Word session yet.
A file that goes into a kept template's draft is legal-template.take-a-new-version-from-a-file, which
answers for people who have that template open in Word.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.upload.k.same-time | same-time | legal-template.upload.x.two-people-upload-the-same-msa |
| legal-template.upload.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.upload.k.outside | outside | legal-template.upload.r.file-scan |
| legal-template.upload.k.who-may | who-may | legal-template.upload.r.who-may |
| legal-template.upload.k.server-check | server-check | legal-template.upload.r.who-may |
| legal-template.upload.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.upload.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.upload.k.call-fails | call-fails | legal-template.upload.r.the-building-steps |
| legal-template.upload.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.upload.k.empty-input | empty-input | legal-template.upload.r.upload-opens-a-chat |
| legal-template.upload.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload.k.read-cap | read-cap | n/a: Upload reads exactly the files the person added, each in full, and the published versions of the templates of the same type it compares them with; nothing is read in pages |
| legal-template.upload.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.upload.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.upload.k.numeric-range | numeric-range | legal-template.upload.r.makes-one-draft-per-template |
| legal-template.upload.k.lands-where | lands-where | legal-template.upload.r.makes-one-draft-per-template |
| legal-template.upload.k.lost-answer | lost-answer | legal-template.upload.r.the-building-steps |
| legal-template.upload.k.file-sources | file-sources | legal-template.describe.r.each-file-source-is-one-company-connection |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.upload.t.wrong-file-type | screen.upload-templates-dialog.choose-files | Only PDF, DOC or DOCX files can be added / N files weren't PDF, DOC or DOCX | the other files are refused as they are added; the files already listed stay | legal-template.upload.r.only-pdf-doc-docx | yes |
| legal-template.upload.t.already-here | screen.upload-templates-dialog.choose-files | That file is already here / N files were already here | a file whose name is already in the dialog's list is not added a second time | legal-template.upload.r.only-pdf-doc-docx | yes |
| legal-template.upload.t.before-the-blanks-card | screen.bot-turn | Here is what I'd turn into placeholders, as each reads in the document: N are already marked as blanks, the rest are written into the text. Untick any that should stay as written, rename a placeholder, or add one I missed. The periods at the end are written into the clauses; tick them if they change from deal to deal. | the line above the blanks card, after the new-or-version question; the card ticks group A values and the marked blanks, and lists group B values unticked after them; Describe and Extract show the same line | legal-template.upload.r.the-order-after-build-these | yes |
| legal-template.upload.t.blanks-already-marked | screen.bot-turn | <Title> is a <type>. N blanks are already marked. | a blank template: its wording and formatting are kept and each marked blank becomes a placeholder | legal-template.upload.r.file-blank-template-with-blanks | yes |
| legal-template.upload.t.nothing-marked-yet | screen.bot-turn | Nothing is marked as a blank yet, and I'd turn M details into fields. | a template with no blanks marked: group A and B values are offered on the blanks card | legal-template.upload.r.file-template-with-no-blanks | yes |
| legal-template.upload.t.same-document-twice | screen.template-grouping-card | <file B> is the same as <file A> | the two files make one template | legal-template.upload.r.file-the-same-document-twice | yes |
| legal-template.upload.t.warning-pdf | screen.bot-turn | <Title>: a PDF. Check the formatting came across. | the PDF was turned into Word for the template; its layout may differ (legal-template.upload.r.file-pdf) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload.t.warning-scan | screen.bot-turn | <Title>: a scan, read with text recognition. Check the wording. | the words were read from images by text recognition and may hold misread words (legal-template.upload.r.file-scan) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload.t.warning-filled-in | screen.bot-turn | <Title>: filled in. Its names, dates and amounts are suggested as fields. | the deal values were ticked on the blanks card, and its signatures and certificate pages were removed (legal-template.upload.r.file-filled-in-or-signed) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload.t.warning-tracked-changes | screen.bot-turn | <Title>: it had tracked changes. I used the text with every change accepted. | every tracked change was accepted and no Word comment was kept (legal-template.upload.r.file-with-tracked-changes) | conv.template-drafting.r.problems-with-no-decision-are-warnings | yes |
| legal-template.upload.t.not-a-contract | screen.bot-turn | <file> was not used: it doesn't read like a contract template. | the file is left out and cannot be brought back in this chat | legal-template.upload.r.file-not-a-contract | yes |
| legal-template.upload.t.password-protected | screen.bot-turn | <file> was not used: it is password protected. Remove the password and add it again. | the file is left out; adding it again means a new Upload with the password removed, from the dialog's Choose Files (screen.upload-templates-dialog.choose-files) | legal-template.upload.r.file-password-protected | yes |
| legal-template.upload.t.could-not-be-read | screen.bot-turn | <file> could not be read. | the file is left out and cannot be brought back | legal-template.upload.r.file-cannot-be-opened | yes |
| legal-template.upload.t.taken-name | screen.template-grouping-card | <name> (2) | an uploaded template whose cleaned file name is already a Published template's name is shown on the grouping card, and made, with the next free number | conv.template-drafting.r.a-taken-name-gets-a-number | yes |
| legal-template.upload.t.made-one | screen.bot-turn | Made <name> as a draft. … Tell me what to change, and publish it when it reads right. | one Draft at v1 is stored, opens beside the chat and is highlighted in the list; nothing is published | legal-template.upload.r.the-reply-of-upload | yes |
| legal-template.upload.t.made-several | screen.bot-turn | Made N templates as drafts. / Made N templates; <name> is a new version in its draft. | each new template is a Draft at v1 with its own card; a file taken as a new version went into that template's draft, and its published version is still the one in use | legal-template.upload.r.the-reply-of-upload | yes |
| legal-template.upload.t.note-applied | screen.bot-turn | I kept governing law as a field. I couldn't <…>. | one line for what the note made Clavia do and what it could not do, then the warnings and the files left out, one line each | legal-template.upload.r.the-reply-says-what-the-note-did | yes |
| legal-template.upload.t.things-to-look-at | screen.bot-turn | Things to look at: No clause on sub-processors, which DPAs usually have (3 of 4 samples). | what the check found against market samples and the law of the jurisdiction, under dec.2026-11-26.clavias-template-drafting-is-decided; the template is not changed, and each item is also a suggestion under the reply | legal-template.upload.r.things-to-look-at | yes |
| legal-template.upload.t.none-could-be-used | screen.bot-turn | None of the files could be used: | every file was left out, each listed with its reason; no template is made | legal-template.upload.r.nothing-usable-makes-nothing | yes |

## 8. Open questions
None of its own. What the chat shows when it comes back after a lost connection while building
(q.legal-template-flow-what-a-lost-connection-shows, on legal-template.describe) was answered on 2026-11-27. Add From's sources are settled:
legal-template.describe.r.each-file-source-is-one-company-connection.

```question
id: q.legal-template-upload-which-wording-options
blocks: [legal-template.upload.r.the-wording-question-in-upload]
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
blocks: [legal-template.upload.r.the-how-to-go-on-card-words]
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
