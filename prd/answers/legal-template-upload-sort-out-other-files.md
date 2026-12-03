---
id: book.answer-legal-template-upload-sort-out-other-files
kind: generated
title: What happens when someone does this: Leave out, join or keep apart the uploaded files that are not one plain template
status: generated
---

# What happens when: Leave out, join or keep apart the uploaded files that are not one plain template

Action `legal-template.upload-sort-out-other-files`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/upload-sort-out-other-files.md](../part-3-templates/legal-template/upload-sort-out-other-files.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Read each uploaded template file as the kind of file it is.
- **Its own rules:** 6 (5 decided, 1 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-upload, what Upload does with a file that is not a contract, is password-protected, cannot be opened, is the same document twice, or is in another language is an action of its own, started in the same run by legal-template.upload-read-template-files. Since chg.2026-12-01.templates-ask-about-files-that-dont-fit, a file that doesn't read like a contract template, or whose content doesn't match its name, is asked about before anything is built, never left out or used silently (dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about); a file that cannot be opened is still left out with its message, since nothing says what it is. Since 2026-12-02 a password-protected file is no longer left out at all: dec.2026-12-02.a-locked-file-is-asked-for-its-password puts the unlock card of chat-thread.unlock-a-locked-file in front of it on this upload too, and the ruling that left it out, legal-template.upload-sort-out-other-files.r.file-password-protected, is removed.

(from [part-3-templates/legal-template/upload-sort-out-other-files.md](../part-3-templates/legal-template/upload-sort-out-other-files.md))

## 2. Rules it follows

#### legal-template.upload-sort-out-other-files.r.file-not-a-contract · A file that doesn't read like a contract template is asked about, then left out or used
**If** a file doesn't read like a contract template (a memo, a policy, a guide), **then the system shall** ask about it before the grouping card, as conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about says ("Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?", legal-template.upload-sort-out-other-files.t.does-not-fit); on Leave it out, list it under Left out on the grouping card with "it doesn't read like a contract", with no button, and say "<file> was not used: it doesn't read like a contract template." (legal-template.upload-sort-out-other-files.t.not-a-contract); on Use it anyway, make it as Upload makes every file, kept as it is. It is never left out, or used, without being asked.
- Status: decided.
- Example legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file: Given Grace uploads "Pricing memo.docx" (a memo), "Board NDA.docx" (password protected) and "Old MSA.doc" (damaged). When Clavia reads them. Then one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?", Leave it out (Recommended) · Use it anyway; Old MSA is not asked about, since it cannot be read; Board NDA is not left out: it gets the unlock card of chat-thread.unlock-a-locked-file, with its masked field and its three answers, because that card serves this upload too; Grace picks Leave it out for Pricing memo, and leaves Board NDA's card unanswered until it hands the file back; Pricing memo and Old MSA are left out with no button to bring either back, Board NDA is named and handed back by its own card, and nothing is made; Clavia says "None of the files could be used:" with "Pricing memo was not used: it doesn't read like a contract template." and "Old MSA could not be read.".
- Example legal-template.start-uploading.x.three-files-one-match: Given Grace, a Legal Senior; the company keeps a published "Vendor MSA" v3; her files are "Vendor MSA 2026.docx" (blank, 6 blanks marked, close to Vendor MSA), "Order Form.pdf" (a scan), "Northwind DPA – signed.pdf" (a signed PDF with text) and "Pricing memo.docx". When she drops them on the Templates list and presses Upload 4 Files. Then the chat's first message reads "Turn these 4 documents into templates." with four chips; the steps read "Read 4 documents", one row per file and its type, "Grouped them into 3 templates", "Found 6 blanks already marked · 9 more suggested", "Matched Vendor MSA, which you keep"; before the grouping card, one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?"; Grace picks Leave it out (Recommended); the grouping card proposes 3 templates and lists "Pricing memo: it doesn't read like a contract" under Left out, with no button; nothing is built; Grace presses Build these; Vendor MSA's new-or-version question comes, then the blanks card with one group per template; she picks "A new version of Vendor MSA" and applies; the steps read "Saved a new version of Vendor MSA in its draft · 6 fields", "Made Order Form · 5 fields", "Made Northwind DPA · 9 fields"; the reply reads "Made 3 templates; Vendor MSA is a new version in its draft.", then "Order Form: a scan, read with text recognition. Check the wording.", "Northwind DPA: a PDF. Check the formatting came across.", "Northwind DPA: filled in. Its names, dates and amounts are suggested as fields.", "Pricing memo was not used: it doesn't read like a contract template.", Things to look at, and "Tell me what to change, and publish it when it reads right."; no question about the content is asked (the memo's card asks what it is, not what it says); each file's wording, numbering and schedules are kept; read back: after a reload, the Templates list shows Order Form and Northwind DPA at the top, each Draft v1 owned by Grace and shared with no one, and Vendor MSA "v4 · v3 published"; the chat reopened from History shows the same cards.

#### legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says · A file whose content doesn't match its name is asked about, then left out or used
**If** a file reads like a contract, but its content doesn't match the type its name, or the note, gives it (a tenancy agreement named "Mutual NDA - standard.docx"), **then the system shall** ask about it before the grouping card, or with one file before anything else is asked or built, as conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about says: "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?" (legal-template.upload-sort-out-other-files.t.does-not-fit); on Leave it out, list it under Left out with "it reads like a <what it is>, not a <type>", with no button, and say "<file> was not used: it reads like a <what it is>, not a <type>." (legal-template.upload-sort-out-other-files.t.not-what-its-name-says); on Use it anyway, make it as Upload makes every file: named from its file name (legal-template.upload-group-and-name.r.how-upload-names-a-template) and kept as it is. It is never made under its name's type without being asked.
- Status: decided.
- Example legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda: Given Grace uploads one file, "Mutual NDA - standard.docx", which holds a residential tenancy agreement (Atlas LB-1612). When Clavia reads it. Then before anything else is asked or built, one card asks "Mutual NDA - standard.docx reads like a tenancy agreement, not a Mutual NDA. Leave it out, or use it anyway?", with Leave it out (Recommended), Use it anyway and Something else; no Mutual NDA template is made while the card waits; Grace picks Leave it out; nothing is made, and Clavia says "None of the files could be used:" with "Mutual NDA - standard was not used: it reads like a tenancy agreement, not a Mutual NDA."; read back: after a reload, the Templates list shows no new Mutual NDA.

#### legal-template.upload-sort-out-other-files.r.file-password-protected · A password-protected file is left out
**If** a file is password protected, **then the system shall** leave it out, list it under Left out with "it is password protected. Remove the password and add it again.", say "<file> was not used: it is password protected. Remove the password and add it again." (legal-template.upload-sort-out-other-files.t.password-protected), and offer no way to bring it back in this chat.
- Status: removed.

#### legal-template.upload-sort-out-other-files.r.file-cannot-be-opened · A file that cannot be opened is left out
**If** a file cannot be opened, **then the system shall** leave it out, list it under Left out with "it could not be read", say "<file> could not be read." (legal-template.upload-sort-out-other-files.t.could-not-be-read), and offer no way to bring it back.
- Status: decided.
- Example legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file: Given Grace uploads "Pricing memo.docx" (a memo), "Board NDA.docx" (password protected) and "Old MSA.doc" (damaged). When Clavia reads them. Then one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?", Leave it out (Recommended) · Use it anyway; Old MSA is not asked about, since it cannot be read; Board NDA is not left out: it gets the unlock card of chat-thread.unlock-a-locked-file, with its masked field and its three answers, because that card serves this upload too; Grace picks Leave it out for Pricing memo, and leaves Board NDA's card unanswered until it hands the file back; Pricing memo and Old MSA are left out with no button to bring either back, Board NDA is named and handed back by its own card, and nothing is made; Clavia says "None of the files could be used:" with "Pricing memo was not used: it doesn't read like a contract template." and "Old MSA could not be read.".

#### legal-template.upload-sort-out-other-files.r.file-the-same-document-twice · The same document twice, under two names, makes one template
**When** two files hold the same document under different names, **the system shall** make one template from them, and say on the grouping card "<file B> is the same as <file A>" (legal-template.upload-sort-out-other-files.t.same-document-twice).
- Status: decided.
- Example legal-template.upload-group-and-name.x.two-versions-of-one-msa: Given "MSA v2.docx" and "MSA v3.docx" are versions of one English-law customer MSA; "MSA copy.docx" is the same document as "MSA v3.docx". When Grace uploads the three. Then the grouping card proposes one template from the three, and says "MSA copy.docx is the same as MSA v3.docx"; where v2 and v3 word the liability cap differently, Clavia asks which wording to keep: What most of them say (Recommended) · The newest file · Market standard · Something else; read back: after Build these, the wording answer and Apply, the Templates list after a reload shows one new template.

#### legal-template.upload-sort-out-other-files.r.file-in-another-language · A file in another language keeps its wording and makes its own template
**When** a file is in another language than the rest, **the system shall** keep its wording, set the template's Language to that language (conv.template-drafting.r.how-the-language-is-set), and make it its own template.
- Status: decided.
- Example legal-template.upload-sort-out-other-files.x.a-german-dpa-among-english-files: Given Grace uploads an English MSA and "Auftragsverarbeitung.docx", a DPA in German. When Clavia groups them. Then the DPA is its own template, its German wording kept; read back: its Details after a reload show Language German.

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
- **the-rest-of-the-run-while-a-locked-file-waits**: [q.templates-upload-the-rest-of-the-run-while-a-locked-file-waits](../part-3-templates/legal-template/upload-sort-out-other-files.md). Open question: Apoorva Ankit answered on 2026-12-02 that the unlock card serves every surface that takes a file, this upload included, so a locked file in an upload of five now waits at a card instead of being left out. Her answer does not say what the other four do meanwhile: by the time a file is known to be locked the run has already read the rest and is grouping them, and the grouping card, the blanks card and the templates themselves all come after. Does the rest of the run go on while one file waits on its password?
- **time**: n/a, each template is made when its blanks card is applied; nothing waits on a clock.
- **who-may**: [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: <file> was not used: it is password protected. Remove the password and add it again.. What really happens: no longer what happens: since dec.2026-12-02.a-locked-file-is-asked-for-its-password a locked file on this upload is asked for its password on the card of chat-thread.unlock-a-locked-file, so nobody is told to remove a password and add the file again, and the row is kept to record the words that were said until then (rule [chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves](../part-1-chat/chat-thread/unlock-a-locked-file.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The kept template is archived or deleted before the new version is saved (decided; answered: q.legal-template-new-version-target-gone).
- [legal-template.start-uploading.r.upload-opens-a-chat](../part-3-templates/legal-template/start-uploading.md) · Upload closes the dialog and opens a chat (decided).
- [legal-template.upload-read-template-files.r.file-scan](../part-3-templates/legal-template/upload-read-template-files.md) · A scan is read with text recognition (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-uploading.r.who-may](../part-3-templates/legal-template/start-uploading.md) · Only a Legal role may upload templates (decided).
- [chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves](../part-1-chat/chat-thread/unlock-a-locked-file.md) · The card serves every surface a person hands a file to, the Templates upload included (decided).

## 10. Open questions on the way

- [q.legal-template-new-version-target-gone](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, answered): The kept template is archived or deleted after "A new version" was picked and before it is saved. What does Clavia do? If no answer: it says <name> is no longer available and asks again with Make a new template · Stop here.
- [q.templates-upload-the-rest-of-the-run-while-a-locked-file-waits](../part-3-templates/legal-template/upload-sort-out-other-files.md) (two-way door, open): Apoorva Ankit answered on 2026-12-02 that the unlock card serves every surface that takes a file, this upload included, so a locked file in an upload of five now waits at a card instead of being left out. Her answer does not say what the other four do meanwhile: by the time a file is known to be locked the run has already read the rest and is grouping them, and the grouping card, the blanks card and the templates themselves all come after. Does the rest of the run go on while one file waits on its password? If no answer: the rest of the run goes on — the files that opened are read, grouped and built as they would be if the locked one had never been added — and the unlocked file joins the run when it opens, or is named and handed back when it does not.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
