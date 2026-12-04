---
id: book.answer-legal-template-upload-group-and-name
kind: generated
title: What happens when someone does this: Group uploaded files, name their templates, and follow the context note
status: generated
---

# What happens when: Group uploaded files, name their templates, and follow the context note

Action `legal-template.upload-group-and-name`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/upload-group-and-name.md](../part-3-templates/legal-template/upload-group-and-name.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Leave out, join or keep apart the uploaded files that are not one plain template.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-upload, how Upload groups files and asks which wording to keep, how it names each template, and how it follows the context note are one action, started in the same run by legal-template.upload-sort-out-other-files.

(from [part-3-templates/legal-template/upload-group-and-name.md](../part-3-templates/legal-template/upload-group-and-name.md))

## 2. Rules it follows

#### legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups · Upload groups files as Extract does, and asks which wording to keep
**When** Upload proposes the grouping (conv.template-drafting.x.the-grouping-card), **the system shall** group files as Extract groups contracts (legal-template.extract-group-and-ask.r.same-four-make-one-template): files of the same contract type, language, jurisdiction and side we are on are offered as one template on the grouping card, where the person can split them; and where the grouped files' wording differs, Clavia asks which to keep, as Extract does (legal-template.extract-group-and-ask.r.the-wording-question), with the options of legal-template.upload-group-and-name.r.the-wording-question-in-upload. This replaces the request's B8.3, where each file normally became its own template.
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.
- Example legal-template.upload-group-and-name.x.two-versions-of-one-msa: Given "MSA v2.docx" and "MSA v3.docx" are versions of one English-law customer MSA; "MSA copy.docx" is the same document as "MSA v3.docx". When Grace uploads the three. Then the grouping card proposes one template from the three, and says "MSA copy.docx is the same as MSA v3.docx"; where v2 and v3 word the liability cap differently, Clavia asks which wording to keep: What most of them say (Recommended) · The newest file · Market standard · Something else; read back: after Build these, the wording answer and Apply, the Templates list after a reload shows one new template.

#### legal-template.upload-group-and-name.r.the-wording-question-in-upload · The options of the wording question in Upload
**When** Upload asks which wording to keep where grouped files differ, **the system shall** offer What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis, as Extract's card shows them, and last Something else, where the person writes their own, followed where Clavia can and otherwise asked once more, as in Extract (legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once); skipped means what most of them say, a tie the newest file.
- Status: decided; answered: q.legal-template-upload-which-wording-options.
- Example legal-template.upload-group-and-name.x.two-versions-of-one-msa: Given "MSA v2.docx" and "MSA v3.docx" are versions of one English-law customer MSA; "MSA copy.docx" is the same document as "MSA v3.docx". When Grace uploads the three. Then the grouping card proposes one template from the three, and says "MSA copy.docx is the same as MSA v3.docx"; where v2 and v3 word the liability cap differently, Clavia asks which wording to keep: What most of them say (Recommended) · The newest file · Market standard · Something else; read back: after Build these, the wording answer and Apply, the Templates list after a reload shows one new template.

#### legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on · A note or ask that needs research: Clavia researches, then asks how to go on
**When** the Context note or the ask needs research to be followed (for example "make sure the data clauses meet GDPR"), **the system shall** research what was asked, in the order of kind.template-source, then, before building, ask with one needed question card how to go on (kind.template-card.how-to-go-on-after-research), offering: keep the original template's structure and wording as uploaded, with Clavia's suggestions only listed; apply Clavia's suggested changes; the person makes the changes themselves, from the list Clavia gives; or only replace the placeholders; and every suggested change it lists shall be exhaustive, crisp and easy to understand, one change per line, saying what changes, where, and why. A note that needs no research asks nothing about the content.
- Status: decided.
- Example legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on: Given Grace uploads "Vendor DPA.docx" with the note "make sure the data clauses meet GDPR". When Clavia reads it. Then the steps show what it read for GDPR, and a needed card asks "I checked the data clauses against GDPR and found 3 changes to suggest. How should I go on?", with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and after them the next steps Clavia proposes itself, such as Add a transfer clause; each suggested change is one line saying what changes, where and why, for example "Clause 9: name the 2021 transfer clauses in place of the 2010 ones, since the 2010 ones were replaced"; Grace picks keep it as uploaded; the template keeps the file's wording, and the suggestions are listed in the reply; read back: after a reload, the template's wording is the file's, clause 9 unchanged.

#### legal-template.upload-group-and-name.r.the-how-to-go-on-card-words · The words of the how-to-go-on card
**When** Upload asks how to go on after research, **the system shall** show the card "I checked <what was asked> and found N changes to suggest. How should I go on?" with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and Clavia also proposes next steps of its own, from what it found, as more choices the person can pick; which ones and how many Clavia decides.
- Status: decided; answered: q.legal-template-upload-how-to-go-on-card-words.
- Example legal-template.upload-group-and-name.x.a-gdpr-note-asks-how-to-go-on: Given Grace uploads "Vendor DPA.docx" with the note "make sure the data clauses meet GDPR". When Clavia reads it. Then the steps show what it read for GDPR, and a needed card asks "I checked the data clauses against GDPR and found 3 changes to suggest. How should I go on?", with Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders, and after them the next steps Clavia proposes itself, such as Add a transfer clause; each suggested change is one line saying what changes, where and why, for example "Clause 9: name the 2021 transfer clauses in place of the 2010 ones, since the 2010 ones were replaced"; Grace picks keep it as uploaded; the template keeps the file's wording, and the suggestions are listed in the reply; read back: after a reload, the template's wording is the file's, clause 9 unchanged.

#### legal-template.upload-group-and-name.r.how-upload-names-a-template · How Upload names a template: its type and "Template"
**When** Upload names a template, **the system shall** name it by its type, the type's short name followed by "Template", as every flow does (conv.template-drafting.r.how-the-name-is-set): "Acme MSA v3.docx", read as an MSA, makes **MSA Template**, whatever the file is called. When one Upload makes several templates, each is named by its own type, and two of one type are **MSA Template** and **MSA Template (2)**, since the first is made before the second. Only a template filed under Other takes its name from the file: the file's name, or the name it was given in the dialog, without its extension, its version marks, and words such as "template", "our paper", "standard terms", "final" and "v3" ("Reseller Agreement – Standard Terms v3.docx" → **Reseller Agreement**). A name already taken gets a number (conv.template-drafting.r.a-taken-name-gets-a-number). The grouping card shows each template under its name, without the number a taken name gets when it is made.
- Status: decided.
- Example legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3: Given no template is named "Reseller Agreement"; no contract type fits a reseller agreement at 50% or more, so it is filed under Other. When Grace uploads "Reseller Agreement – Standard Terms v3.docx". Then the template is made as "Reseller Agreement", from the file's name, since it is filed under Other; read back: the Templates list after a reload shows "Reseller Agreement".
- Example legal-template.upload-group-and-name.x.two-people-upload-the-same-msa: Given no template is named "MSA Template". When Grace and Ravi each upload "Supply MSA.docx", read as an MSA, in their own chats, and both are saved in the same second. Then two templates are made, each owned by its uploader; the one saved second is "MSA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, both may be "MSA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both.
- Example legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates: Given no template is named "MSA Template" or "DPA Template"; Grace uploads "Acme MSA (US).docx" under New York law, "Acme MSA (UK).docx" under English law, and "Vendor DPA.docx". When she presses Build these on the grouping card, then Apply on the blanks card. Then the grouping card lists three templates: "MSA Template", "MSA Template" and "DPA Template", with each one's files; the templates are made as "MSA Template", "MSA Template (2)" and "DPA Template"; no law or file name is in any of the names; read back: the Templates list after a reload shows the three, each with its own Jurisdiction.

#### legal-template.upload-group-and-name.r.the-order-after-build-these · After Build these: the new-or-version question, then the blanks card, per template
**When** the person confirms the grouping, **the system shall** go template by template: first the new-template-or-new-version question when it applies (legal-template.take-a-new-version-from-a-file; not for a file Clavia judges clearly for a new jurisdiction, and after an Is that what you mean? card when it cannot tell, legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context), then the message of legal-template.upload-group-and-name.t.before-the-blanks-card and the blanks card (kind.template-card.blanks); with several templates, the blanks card holds one group per template (conv.template-drafting.r.the-blanks-card-groups-by-template).
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be · The note is followed where it can be
**When** the person's note asks something Upload can do, **the system shall** do it: "Keep governing law as a field" ticks governing law on the blanks card; "Name them for EMEA" changes the names only of templates filed under Other, since any other is named by its type (conv.template-drafting.r.how-the-name-is-set), and the reply says so; "These are our supplier templates" sets which side the wording protects.
- Status: decided.
- Example legal-template.upload-group-and-name.x.keep-governing-law-as-a-field: Given Grace types the Context note "Keep governing law as a field, and add our EMEA logo". When she uploads "Distribution Agreement.docx". Then her note is the chat's first message, with the file's chip; the step reads "Read your note"; on the blanks card, Governing law is ticked; the reply says "I kept governing law as a field. I couldn't add a logo: templates hold wording only."; read back: the template after a reload has a Governing law field.

#### legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did · The reply says what the note made it do, and what it could not
**When** Upload replies after a note, **the system shall** say what it applied of the note and anything it could not apply, in the words of legal-template.upload-group-and-name.t.note-applied ("I kept governing law as a field. I couldn't <…>."), and never only that it worked to the note.
- Status: decided.
- Example legal-template.upload-group-and-name.x.keep-governing-law-as-a-field: Given Grace types the Context note "Keep governing law as a field, and add our EMEA logo". When she uploads "Distribution Agreement.docx". Then her note is the chat's first message, with the file's chip; the step reads "Read your note"; on the blanks card, Governing law is ticked; the reply says "I kept governing law as a field. I couldn't add a logo: templates hold wording only."; read back: the template after a reload has a Governing law field.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, Upload makes templates from files; copying a template is legal-template.clone.
- **deleted-link**: [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The kept template is archived or deleted before the new version is saved (decided; answered: q.legal-template-new-version-target-gone).
- **empty-input**: [legal-template.start-uploading.r.upload-opens-a-chat](../part-3-templates/legal-template/start-uploading.md) · Upload closes the dialog and opens a chat (decided).
- **outside**: [legal-template.upload-read-template-files.r.file-scan](../part-3-templates/legal-template/upload-read-template-files.md) · A scan is read with text recognition (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [legal-template.upload-group-and-name.x.two-people-upload-the-same-msa](../part-3-templates/legal-template/upload-group-and-name.md). Given no template is named "MSA Template". When Grace and Ravi each upload "Supply MSA.docx", read as an MSA, in their own chats, and both are saved in the same second. Then two templates are made, each owned by its uploader; the one saved second is "MSA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, both may be "MSA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both.
- **server-check**: [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).
- **time**: n/a, each template is made when its blanks card is applied; nothing waits on a clock.
- **who-may**: [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The kept template is archived or deleted before the new version is saved (decided; answered: q.legal-template-new-version-target-gone).
- [legal-template.start-uploading.r.upload-opens-a-chat](../part-3-templates/legal-template/start-uploading.md) · Upload closes the dialog and opens a chat (decided).
- [legal-template.upload-read-template-files.r.file-scan](../part-3-templates/legal-template/upload-read-template-files.md) · A scan is read with text recognition (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).

## 10. Open questions on the way

- [q.legal-template-new-version-target-gone](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, answered): The kept template is archived or deleted after "A new version" was picked and before it is saved. What does Clavia do? If no answer: it says <name> is no longer available and asks again with Make a new template · Stop here.
- [q.legal-template-upload-how-to-go-on-card-words](../part-3-templates/legal-template/upload-group-and-name.md) (two-way door, answered): When an Upload note needs research, Clavia researches it and then asks how to go on (keep the file as uploaded with the suggestions listed, apply the suggestions, make the changes yourself, or only replace placeholders). What does the card say? If no answer: I checked <what was asked> and found N changes to suggest. How should I go on? · Keep the file as it is, list my suggestions · Apply my suggestions (Recommended) · I'll make the changes myself · Only replace the placeholders.
- [q.legal-template-upload-which-wording-options](../part-3-templates/legal-template/upload-group-and-name.md) (two-way door, answered): Upload now groups files as Extract does, and asks which wording to keep where grouped files differ. Extract's options name signed contracts (What most of them agreed · The most recently signed · Market standard). What does Upload's card offer? If no answer: What most of them say (Recommended) · The newest file · Market standard, each with its wording and basis; skipped means what most say, a tie the newest file.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
