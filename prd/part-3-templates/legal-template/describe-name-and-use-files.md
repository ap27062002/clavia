---
id: legal-template.describe-name-and-use-files
kind: action
thing: legal-template
verb: domain
title: Name a described template, and use the files attached to it
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.describe-use-the-question-sets]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.the-name-from-the-description -> legal-template.describe-name-and-use-files.r.the-name-from-the-description, legal-template.describe.r.one-way-nda-names -> legal-template.describe-name-and-use-files.r.one-way-nda-names, legal-template.describe.r.only-pdf-doc-docx -> legal-template.describe-name-and-use-files.r.only-pdf-doc-docx, legal-template.describe.r.files-are-the-wording-to-start-from -> legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from, legal-template.describe.r.each-file-source-is-one-company-connection -> legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection, legal-template.describe.r.a-template-file-keeps-its-blanks -> legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks, legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card -> legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card, legal-template.describe.r.several-files-follow-the-newest -> legal-template.describe-name-and-use-files.r.several-files-follow-the-newest, legal-template.describe.r.an-unreadable-file-goes-on-from-the-words -> legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words, legal-template.describe.r.no-signature-check-in-describe -> legal-template.describe-name-and-use-files.r.no-signature-check-in-describe, legal-template.describe.x.dropbox-not-connected -> legal-template.describe-name-and-use-files.x.dropbox-not-connected, legal-template.describe.x.files-only -> legal-template.describe-name-and-use-files.x.files-only, legal-template.describe.x.two-people-describe-a-mutual-nda-at-once -> legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once, legal-template.describe.x.a-spreadsheet-is-refused -> legal-template.describe-name-and-use-files.x.a-spreadsheet-is-refused, legal-template.describe.x.like-the-northwind-nda -> legal-template.describe-name-and-use-files.x.like-the-northwind-nda, legal-template.describe.x.two-ndas-of-different-kinds -> legal-template.describe-name-and-use-files.x.two-ndas-of-different-kinds, legal-template.describe.x.a-broken-file -> legal-template.describe-name-and-use-files.x.a-broken-file, legal-template.describe.k.same-time -> legal-template.describe-name-and-use-files.k.same-time, legal-template.describe.k.file-sources -> legal-template.describe-name-and-use-files.k.file-sources, legal-template.describe.t.wrong-file-type -> legal-template.describe-name-and-use-files.t.wrong-file-type, legal-template.describe.t.file-could-not-be-read -> legal-template.describe-name-and-use-files.t.file-could-not-be-read]
---

# Name a described template, and use the files attached to it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-name-and-use-files.md](../../answers/legal-template-describe-name-and-use-files.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, how Describe names a template and what it does with PDF, DOC and DOCX files attached to the ask are one action, started in the same run by legal-template.describe-use-the-question-sets.

## 2. Rules

### Name

#### legal-template.describe-name-and-use-files.r.the-name-from-the-description · The name is the type and "Template"; only an Other template's name is cut from the description
**When** Describe names the template, **the system shall** name it by its type, the type's short name followed by "Template", as every flow does (conv.template-drafting.r.how-the-name-is-set): "A mutual NDA for early partnership talks" → **Mutual NDA Template**; "An MSA for Germany" → **MSA Template**, with no country or language added. Only a template filed under Other takes its name from the description: drop "I need", "we need", "create", "draft", "make", "build", the words "a", "an", "the", "our", and a trailing "template", then cut at the first "for", "to", "about", "with", "between" or punctuation; if five words or fewer are left, they are the name, with a capital first letter ("A consulting agreement for independent contractors" → **Consulting agreement**). A name already taken gets a number (conv.template-drafting.r.a-taken-name-gets-a-number): a second mutual NDA described while the first exists is **Mutual NDA Template (2)**.

```rule
id: legal-template.describe-name-and-use-files.r.the-name-from-the-description
ears: event
uses: [legal-template.f.title, legal-template.f.type, conv.template-drafting.r.how-the-name-is-set]
cases: [same-time]
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other, legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once, legal-template.describe-read-the-ask.x.an-msa-for-germany]
sources:
  - pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template."
  - pm:request-2026-12-03-templates-named-by-type.md "Describe a mutual NDA: the template is named Mutual NDA Template."
  - pm:request-2026-11-26-templates.md "and a trailing"
  - pm:request-2026-11-26-templates.md "or punctuation. If what is left is five words or fewer, it is the name (first letter capital):"
  - pm:request-2026-11-26-templates.md "the same rule in every flow."
```

#### legal-template.describe-name-and-use-files.r.one-way-nda-names · The names of the two One-way NDAs
**When** the answer to **Who shares** is "Only we do" or "Only they do", **the system shall** name the template **One-way NDA Template**, by its type as every template is (conv.template-drafting.r.how-the-name-is-set); nothing in the name tells the two apart, and a taken name gets a number (conv.template-drafting.r.a-taken-name-gets-a-number).

```rule
id: legal-template.describe-name-and-use-files.r.one-way-nda-names
ears: event
uses: [legal-template.f.title, conv.template-drafting.r.how-the-name-is-set]
cases: []
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-mutual-nda]
sources:
  - pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template."
  - pm:request-2026-11-26-templates.md "B7.6 Name"
```

### Files attached in Describe

#### legal-template.describe-name-and-use-files.r.only-pdf-doc-docx · Only PDF, DOC and DOCX files can be added
**If** a file that is not a PDF, DOC or DOCX is added to the ask box (by the + menu, a picker or a drop), **then the system shall** refuse it when it is added, keep the files already there, and say "Only PDF, DOC or DOCX files can be added" (B11.2's exact words, with no full stop), or "N files weren't PDF, DOC or DOCX" for several (legal-template.describe-name-and-use-files.t.wrong-file-type), as the Repository does.

```rule
id: legal-template.describe-name-and-use-files.r.only-pdf-doc-docx
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.describe-name-and-use-files.x.a-spreadsheet-is-refused, legal-template.describe-name-and-use-files.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Accepted: PDF, DOC, DOCX (as the Repository). Other files are refused when added:"
  - pm:request-2026-11-26-templates.md "Only PDF, DOC or DOCX files can be added"
  - pm:answers.md "the wrong-file message with no full stop, from B11.2"
```

#### legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from · Attached files are the wording to start from
**When** files are attached in Describe, **the system shall** use them, together with the description, as the wording to start from, by what each file is (the next three rules).

```rule
id: legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.files-only, legal-template.describe-name-and-use-files.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "Clavia uses them as **the wording to start from**, together with the description:"
```

#### legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection · Each file source is the company's one connection, and only a connected one is offered
**When** a person opens the + menu of Create New Template, or Add From in Upload or Extract, **the system shall** offer each file source (SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box, and DocuSign in Extract) through the company's one connection to it, as dec.2026-11-12.one-company-connection says, leave out a source that is not connected, and offer the Repository only to a Legal role.

```rule
id: legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection
ears: event
uses: [legal-template.c.may-create]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.each-file-source-is-one-company-connection
questions: []
examples: [legal-template.describe-name-and-use-files.x.dropbox-not-connected]
sources:
  - pm:answers.md "one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles"
  - pm:request-2026-11-26-templates.md "The box's **+** menu: **Upload files** (PDF, DOC, DOCX), then **Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box** (each opens its own picker), as in the design."
```

The three flows are offered to Legal roles only (legal-template.c.may-create), so the Repository is
never offered to anyone else here. No person connects a source of their own.

#### legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed · While a source's connection is read, or its state could not be read, its row is greyed and says so
**While** the company's connection to a file source of the three template Add menus is being read, or its state could not be read, **the system shall** draw that source's row greyed, reading "SharePoint isn’t available", with the same words as its tooltip, in the same place the connected row would take, as the Repository's Upload › Add from and the playbook Build with AI + menu already draw it; it is not pickable, and no connect or sign-in step is offered.

```rule
id: legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed
ears: state
uses: [legal-template.c.may-create]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-02.the-three-template-add-menus-grey-the-sharepoint-row-while-its-connection-is-read
questions: []
examples: [legal-template.describe-name-and-use-files.x.sharepoint-still-being-read]
sources:
  - pm:request-2026-12-02-lb-1776-sharepoint-row.md "2"
  - fe:clavia/repository/RepositoryListScreen.tsx "label: sp.row === 'add' || sp.row === 'connect' || sp.row === 'loading' ? 'SharePoint' : SHAREPOINT_ROW_TEXT[sp.row]"
```

The row's words are SHAREPOINT_ROW_TEXT's, one copy for every menu that draws it. A company with no
connection to a source is still offered no row (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection);
only a read in flight or a read that failed keeps the row, greyed, so the menu never jumps.

#### legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks · A template file keeps its wording and blanks; the answers are written in
**When** an attached file is a template with blanks, **the system shall** keep its wording and its blanks, and write the description's answers into it.

```rule
id: legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "A template with blanks → its wording and blanks are kept; the description's answers are written in."
```

#### legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card · A filled or signed contract goes through the blanks card before drafting
**When** an attached file is a filled-in or signed contract ("Make a mutual NDA template like this one" with "Northwind NDA – signed.pdf"), **the system shall** use its wording and, before drafting, show the blanks card (kind.template-card.blanks; the same card as Upload and Extract, conv.template-drafting.r.a-blanks-card-row) so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date] and so on).

```rule
id: legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date]…). Same card as Upload and Extract."
```

#### legal-template.describe-name-and-use-files.r.several-files-follow-the-newest · Several files: the newest is followed, or Clavia asks which
**When** several files are attached, **the system shall** follow the newest and say in the reply which one it followed; when the files are of different kinds, it shall instead ask **Which file to follow** (kind.template-card.which-file): "These files differ. Which should I follow?", needed, one row per file, the newest Recommended.

```rule
id: legal-template.describe-name-and-use-files.r.several-files-follow-the-newest
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.two-ndas-of-different-kinds]
sources:
  - pm:request-2026-11-26-templates.md "Several files → the newest is followed and the reply says which; when they are of different kinds, Clavia asks which to follow (§B3.4)."
  - pm:request-2026-11-26-templates.md "These files differ. Which should I follow?"
```

#### legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words · A file that cannot be read: Clavia goes on from the description
**If** an attached file cannot be read, **then the system shall** say "<file> could not be read." (legal-template.describe-name-and-use-files.t.file-could-not-be-read), go on from the description alone, and say so in the reply.

```rule
id: legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.a-broken-file, legal-template.describe-name-and-use-files.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Clavia goes on from the description alone and says so."
```

#### legal-template.describe-name-and-use-files.r.no-signature-check-in-describe · No signature check in Describe
**When** files are attached in Describe, **the system shall** run no signature check on them: here they are only a starting point.

```rule
id: legal-template.describe-name-and-use-files.r.no-signature-check-in-describe
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "No signature check in Describe: files here are only a starting point."
```

## 3. Examples

```example
id: legal-template.describe-name-and-use-files.x.dropbox-not-connected
rules: [legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection]
case: who-may
states: []
given:
  - the company has connected SharePoint and Google Drive, and not Dropbox or Box; Grace is a Legal Senior
when: Grace opens the + menu of Create New Template
then:
  - it lists Upload files, Repository, SharePoint and Google Drive; Dropbox and Box are not there
  - SharePoint opens its picker on the company's one connection, with no connect dialog for Grace
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.sharepoint-still-being-read
rules: [legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed]
case: empty-input
states: []
given:
  - Grace is a Legal Senior; the company's SharePoint connection status is still being read when she opens the menu
when: Grace opens the + menu of Create New Template
then:
  - it lists Upload files, Repository and a greyed SharePoint row, which is not pickable and whose tooltip reads the same words
  - once the read answers that the connection is there, the row is the pickable SharePoint row
  - had the read failed, the row would stay greyed, reading "SharePoint isn’t available"; with the company answering that it has no SharePoint connection, no row is drawn at all
  - read back: reopening the menu shows the row the connection's state calls for
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.files-only
rules: [legal-template.start-describing.r.send-opens-a-new-chat, legal-template.describe-read-the-ask.r.files-only, legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from, legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks, legal-template.describe-name-and-use-files.r.only-pdf-doc-docx, legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words]
case: empty-input
states: [legal-template.s.draft]
given:
  - Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked
when: he drops the file on the Create New Template page with no words and presses Send
then:
  - the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip
  - Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields
  - with no file and no words, Send stays off
  - read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory]
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once
rules: [legal-template.describe-name-and-use-files.r.the-name-from-the-description]
case: same-time
states: [legal-template.s.draft]
given:
  - no template is named "Mutual NDA Template"
when: Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second
then:
  - each gets its own template; the one saved second is "Mutual NDA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name)
  - if both are saved at the very same moment, neither sees the other and both may be "Mutual NDA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free)
  - read back: the Templates list after a reload shows both, each owned by its maker
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.a-spreadsheet-is-refused
rules: [legal-template.describe-name-and-use-files.r.only-pdf-doc-docx]
case: bad-input
states: []
given:
  - Grace's ask box holds "NDA Draft.docx"
when: she drops "Fees.xlsx" and "Logo.png" on the box
then:
  - both are refused with "2 files weren't PDF, DOC or DOCX"; NDA Draft.docx stays
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.like-the-northwind-nda
rules: [legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from, legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card, legal-template.describe-name-and-use-files.r.no-signature-check-in-describe]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "Northwind NDA – signed.pdf", signed by one party only
when: she sends "Make a mutual NDA template like this one"
then:
  - no signature check runs; the file is used as it is
  - before drafting, the blanks card shows Northwind Ltd → [Counterparty] and 1 November 2026 → [Effective date], ticked
  - Grace presses Apply 7 Placeholders; the draft uses the NDA's wording with those words as fields
  - read back: the template's Fields tab after a reload lists Counterparty and Effective date, and its wording holds no "Northwind"
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.two-ndas-of-different-kinds
rules: [legal-template.describe-name-and-use-files.r.several-files-follow-the-newest]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "NDA 2024 blank.docx" and "Northwind NDA – signed.pdf" (a blank template and a signed contract)
when: she sends "make our NDA template from these"
then:
  - the card asks "These files differ. Which should I follow?", one row per file, the newer Recommended
  - had both been blank templates, the newest would be followed and the reply would name it
  - read back: the reply in the reopened chat names the file it followed
proof: none
```

```example
id: legal-template.describe-name-and-use-files.x.a-broken-file
rules: [legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace attaches "Old NDA.doc", which is damaged
when: she sends "A mutual NDA like this file"
then:
  - Clavia says "Old NDA.doc could not be read." and goes on from her words alone, and the reply says so
  - read back: the template after a reload is drafted to market standard, with no wording from the file
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-name-and-use-files.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-name-and-use-files.k.file-sources | file-sources | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| legal-template.describe-name-and-use-files.k.copy | copy | n/a: Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-name-and-use-files.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-name-and-use-files.k.who-may | who-may | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| legal-template.describe-name-and-use-files.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-name-and-use-files.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-name-and-use-files.k.empty-input | empty-input | legal-template.start-describing.r.send-opens-a-new-chat |
| legal-template.describe-name-and-use-files.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-name-and-use-files.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-name-and-use-files.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.describe-name-and-use-files.t.wrong-file-type | screen.create-template-page.upload-files | Only PDF, DOC or DOCX files can be added / N files weren't PDF, DOC or DOCX | the other files are refused as they are added and the PDF, DOC and DOCX files already in the box stay; the first message has no full stop, as Upload's (legal-template.start-uploading.t.wrong-file-type) and B11.2's exact words, not B7.7's | legal-template.describe-name-and-use-files.r.only-pdf-doc-docx | yes |
| legal-template.describe-name-and-use-files.t.file-could-not-be-read | screen.bot-turn | <file> could not be read. | Clavia goes on from the description alone and says so in the reply | legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words | yes |

## 8. Open questions

```question
id: q.legal-template-which-file-sources-are-connected
blocks: [legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from, legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection]
ask: The + menu of the Create New Template page lists Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox and Box, and Extract's Add From adds DocuSign. Whose connection does each picker use, which of them exist, and who may pick from the Repository?
options: [one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles | each person's own connection, with a connect dialog the first time | only the Repository, SharePoint and Google Drive for now; the rest later]
recommended: one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles". Carried by dec.2026-11-27.each-file-source-is-one-company-connection and legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection
```
