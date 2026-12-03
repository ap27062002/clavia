---
id: book.answer-legal-template-upload-read-template-files
kind: generated
title: What happens when someone does this: Read each uploaded template file as the kind of file it is
status: generated
---

# What happens when: Read each uploaded template file as the kind of file it is

Action `legal-template.upload-read-template-files`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/upload-read-template-files.md](../part-3-templates/legal-template/upload-read-template-files.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Start uploading existing templates, kept as they are.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-upload, what Upload does with a blank template (blanks marked or not), a filled-in or signed copy, a PDF, a scan, or a file with tracked changes is an action of its own, run by legal-template.start-uploading.

(from [part-3-templates/legal-template/upload-read-template-files.md](../part-3-templates/legal-template/upload-read-template-files.md))

## 2. Rules it follows

#### legal-template.upload-read-template-files.r.file-blank-template-with-blanks · A blank template with its blanks marked
**When** a file is a blank template with blanks marked (`[ ]`, `{{ }}`, `____`, `[•]` and the like), **the system shall** keep its wording and formatting, make each marked blank a placeholder (conv.template-drafting.r.already-marked-blanks-are-placeholders), suggest the values of group B unticked on the blanks card, and say "<Title> is a <type>. N blanks are already marked." (legal-template.upload-read-template-files.t.blanks-already-marked).
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-read-template-files.r.file-template-with-no-blanks · A template with no blanks marked
**When** a file is a template with no blanks marked (generic wording, "the Customer"), **the system shall** suggest the values of group A and group B as placeholders on the blanks card, and say "Nothing is marked as a blank yet, and I'd turn M details into fields." (legal-template.upload-read-template-files.t.nothing-marked-yet).
- Status: decided.
- Example legal-template.upload-read-template-files.x.a-generic-supply-agreement: Given "Supply Terms.docx" says "the Customer" and "the Supplier" and marks no blank. When Grace uploads it. Then Clavia says "Nothing is marked as a blank yet, and I'd turn 7 details into fields."; the blanks card ticks the group A values and lists group B unticked; read back: after Apply, the template's Fields tab after a reload lists the ticked values as fields.

#### legal-template.upload-read-template-files.r.file-filled-in-or-signed · A filled-in or signed copy
**When** a file is a filled-in or signed copy (party names, dates, signatures), **the system shall** use it, offer every deal value as a ticked row on the blanks card, remove the signatures and certificate pages (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders), and warn in the reply "<Title>: filled in. Its names, dates and amounts are suggested as fields." (legal-template.upload-read-template-files.t.warning-filled-in).
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-read-template-files.r.file-pdf · A PDF with text is turned into Word
**When** a file is a PDF with text, **the system shall** convert it to Word for the template, and warn in the reply "<Title>: a PDF. Check the formatting came across." (legal-template.upload-read-template-files.t.warning-pdf).
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-read-template-files.r.file-scan · A scan is read with text recognition
**When** a file is a scan (a PDF of images), **the system shall** read it with text recognition, as the Repository does (actor.ocr), and warn in the reply "<Title>: a scan, read with text recognition. Check the wording." (legal-template.upload-read-template-files.t.warning-scan).
- Status: decided.
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-read-template-files.r.file-with-tracked-changes · A file with tracked changes or comments
**When** a file has tracked changes or Word comments, **the system shall** use its text with every change accepted, keep none of its Word comments, and warn in the reply "<Title>: it had tracked changes. I used the text with every change accepted." (legal-template.upload-read-template-files.t.warning-tracked-changes).
- Status: decided.
- Example legal-template.upload-read-template-files.x.an-msa-with-tracked-changes: Given "Customer MSA.docx" holds 12 tracked changes and 3 Word comments. When Grace uploads it. Then the template uses the text with all 12 changes accepted and keeps none of the comments; the reply warns "Customer MSA: it had tracked changes. I used the text with every change accepted."; read back: the template's wording after a reload shows no tracked-change marks and its Comments pane no comment.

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
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).

## 10. Open questions on the way

- [q.legal-template-new-version-target-gone](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, answered): The kept template is archived or deleted after "A new version" was picked and before it is saved. What does Clavia do? If no answer: it says <name> is no longer available and asks again with Make a new template · Stop here.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
