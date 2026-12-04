---
id: book.answer-legal-template-describe-name-and-use-files
kind: generated
title: What happens when someone does this: Name a described template, and use the files attached to it
status: generated
---

# What happens when: Name a described template, and use the files attached to it

Action `legal-template.describe-name-and-use-files`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-name-and-use-files.md](../part-3-templates/legal-template/describe-name-and-use-files.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Use Describe's question sets, and what their answers set.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, how Describe names a template and what it does with PDF, DOC and DOCX files attached to the ask are one action, started in the same run by legal-template.describe-use-the-question-sets.

(from [part-3-templates/legal-template/describe-name-and-use-files.md](../part-3-templates/legal-template/describe-name-and-use-files.md))

## 2. Rules it follows

#### legal-template.describe-name-and-use-files.r.the-name-from-the-description · The name is the type and "Template"; only an Other template's name is cut from the description
**When** Describe names the template, **the system shall** name it by its type, the type's short name followed by "Template", as every flow does (conv.template-drafting.r.how-the-name-is-set): "A mutual NDA for early partnership talks" → **Mutual NDA Template**; "An MSA for Germany" → **MSA Template**, with no country or language added. Only a template filed under Other takes its name from the description: drop "I need", "we need", "create", "draft", "make", "build", the words "a", "an", "the", "our", and a trailing "template", then cut at the first "for", "to", "about", "with", "between" or punctuation; if five words or fewer are left, they are the name, with a capital first letter ("A consulting agreement for independent contractors" → **Consulting agreement**). A name already taken gets a number (conv.template-drafting.r.a-taken-name-gets-a-number): a second mutual NDA described while the first exists is **Mutual NDA Template (2)**.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other: Given the company's contract types are the seven plus Other; none is a consulting agreement. When Grace sends "A consulting agreement for independent contractors". Then Clavia confirms what it is with Is this what you mean?, researches, plans and asks; no question about the type; the template is named "Consulting agreement", type Other, never an MSA; the reply says "Consulting agreements aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings."; read back: the Templates list filtered by Type Other shows "Consulting agreement".
- Example legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once: Given no template is named "Mutual NDA Template". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template; the one saved second is "Mutual NDA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, neither sees the other and both may be "Mutual NDA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both, each owned by its maker.
- Example legal-template.describe-read-the-ask.x.an-msa-for-germany: Given the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three. When Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send. Then no Existing card is asked: Clavia judges the ask clearly for Germany, which none of the three MSAs is for, so this is a new template, and no Is that what you mean? card is asked either; step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs; step 2, the plan, which no message shows: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Left out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide: Base template · Courts or arbitration · Language · Our German entity. Every section Clavia looked at has one of the three statuses; Clavia says one line on what it read, then the cards; step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion; Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany; one new template is made, named "MSA Template", with no country in the name, a Draft at v1 owned by Grace, and opens beside the chat; read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes.

#### legal-template.describe-name-and-use-files.r.one-way-nda-names · The names of the two One-way NDAs
**When** the answer to **Who shares** is "Only we do" or "Only they do", **the system shall** name the template **One-way NDA Template**, by its type as every template is (conv.template-drafting.r.how-the-name-is-set); nothing in the name tells the two apart, and a taken name gets a number (conv.template-drafting.r.a-taken-name-gets-a-number).
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-mutual-nda: Given a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides. When Clavia asks its questions. Then 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do; "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change; 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field; 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field; read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party.

#### legal-template.describe-name-and-use-files.r.only-pdf-doc-docx · Only PDF, DOC and DOCX files can be added
**If** a file that is not a PDF, DOC or DOCX is added to the ask box (by the + menu, a picker or a drop), **then the system shall** refuse it when it is added, keep the files already there, and say "Only PDF, DOC or DOCX files can be added" (B11.2's exact words, with no full stop), or "N files weren't PDF, DOC or DOCX" for several (legal-template.describe-name-and-use-files.t.wrong-file-type), as the Repository does.
- Status: decided; answered: q.legal-template-card-words-differ.
- Example legal-template.describe-name-and-use-files.x.a-spreadsheet-is-refused: Given Grace's ask box holds "NDA Draft.docx". When she drops "Fees.xlsx" and "Logo.png" on the box. Then both are refused with "2 files weren't PDF, DOC or DOCX"; NDA Draft.docx stays.
- Example legal-template.describe-name-and-use-files.x.files-only: Given Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked. When he drops the file on the Create New Template page with no words and presses Send. Then the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip; Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields; with no file and no words, Send stays off; read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory].

#### legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from · Attached files are the wording to start from
**When** files are attached in Describe, **the system shall** use them, together with the description, as the wording to start from, by what each file is (the next three rules).
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.files-only: Given Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked. When he drops the file on the Create New Template page with no words and presses Send. Then the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip; Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields; with no file and no words, Send stays off; read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory].
- Example legal-template.describe-name-and-use-files.x.like-the-northwind-nda: Given Grace attaches "Northwind NDA – signed.pdf", signed by one party only. When she sends "Make a mutual NDA template like this one". Then no signature check runs; the file is used as it is; before drafting, the blanks card shows Northwind Ltd → [Counterparty] and 1 November 2026 → [Effective date], ticked; Grace presses Apply 7 Placeholders; the draft uses the NDA's wording with those words as fields; read back: the template's Fields tab after a reload lists Counterparty and Effective date, and its wording holds no "Northwind".

#### legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection · Each file source is the company's one connection, and only a connected one is offered
**When** a person opens the + menu of Create New Template, or Add From in Upload or Extract, **the system shall** offer each file source (SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box, and DocuSign in Extract) through the company's one connection to it, as dec.2026-11-12.one-company-connection says, leave out a source that is not connected, and offer the Repository only to a Legal role.
- Status: decided.
- Uses the test [legal-template.c.may-create](../part-3-templates/legal-template/00-about.md) (may create a template): the person is on the Legal side, at any level: a Legal Admin, a Legal Senior or a Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-legal person is not offered New Template, in any of its three ways, nor files dropped on the list. A share role on some template or chat never counts
- Example legal-template.describe-name-and-use-files.x.dropbox-not-connected: Given the company has connected SharePoint and Google Drive, and not Dropbox or Box; Grace is a Legal Senior. When Grace opens the + menu of Create New Template. Then it lists Upload files, Repository, SharePoint and Google Drive; Dropbox and Box are not there; SharePoint opens its picker on the company's one connection, with no connect dialog for Grace.

#### legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed · While a source's connection is read, or its state could not be read, its row is greyed and says so
**While** the company's connection to a file source of the three template Add menus is being read, or its state could not be read, **the system shall** draw that source's row greyed, reading "SharePoint isn’t available", with the same words as its tooltip, in the same place the connected row would take, as the Repository's Upload › Add from and the playbook Build with AI + menu already draw it; it is not pickable, and no connect or sign-in step is offered.
- Status: decided.
- Uses the test [legal-template.c.may-create](../part-3-templates/legal-template/00-about.md) (may create a template): the person is on the Legal side, at any level: a Legal Admin, a Legal Senior or a Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-legal person is not offered New Template, in any of its three ways, nor files dropped on the list. A share role on some template or chat never counts
- Example legal-template.describe-name-and-use-files.x.sharepoint-still-being-read: Given Grace is a Legal Senior; the company's SharePoint connection status is still being read when she opens the menu. When Grace opens the + menu of Create New Template. Then it lists Upload files, Repository and a greyed SharePoint row, which is not pickable and whose tooltip reads the same words; once the read answers that the connection is there, the row is the pickable SharePoint row; had the read failed, the row would stay greyed, reading "SharePoint isn’t available"; with the company answering that it has no SharePoint connection, no row is drawn at all; read back: reopening the menu shows the row the connection's state calls for.

#### legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks · A template file keeps its wording and blanks; the answers are written in
**When** an attached file is a template with blanks, **the system shall** keep its wording and its blanks, and write the description's answers into it.
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.files-only: Given Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked. When he drops the file on the Create New Template page with no words and presses Send. Then the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip; Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields; with no file and no words, Send stays off; read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory].

#### legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card · A filled or signed contract goes through the blanks card before drafting
**When** an attached file is a filled-in or signed contract ("Make a mutual NDA template like this one" with "Northwind NDA – signed.pdf"), **the system shall** use its wording and, before drafting, show the blanks card (kind.template-card.blanks; the same card as Upload and Extract, conv.template-drafting.r.a-blanks-card-row) so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date] and so on).
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.like-the-northwind-nda: Given Grace attaches "Northwind NDA – signed.pdf", signed by one party only. When she sends "Make a mutual NDA template like this one". Then no signature check runs; the file is used as it is; before drafting, the blanks card shows Northwind Ltd → [Counterparty] and 1 November 2026 → [Effective date], ticked; Grace presses Apply 7 Placeholders; the draft uses the NDA's wording with those words as fields; read back: the template's Fields tab after a reload lists Counterparty and Effective date, and its wording holds no "Northwind".

#### legal-template.describe-name-and-use-files.r.several-files-follow-the-newest · Several files: the newest is followed, or Clavia asks which
**When** several files are attached, **the system shall** follow the newest and say in the reply which one it followed; when the files are of different kinds, it shall instead ask **Which file to follow** (kind.template-card.which-file): "These files differ. Which should I follow?", needed, one row per file, the newest Recommended.
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.two-ndas-of-different-kinds: Given Grace attaches "NDA 2024 blank.docx" and "Northwind NDA – signed.pdf" (a blank template and a signed contract). When she sends "make our NDA template from these". Then the card asks "These files differ. Which should I follow?", one row per file, the newer Recommended; had both been blank templates, the newest would be followed and the reply would name it; read back: the reply in the reopened chat names the file it followed.

#### legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words · A file that cannot be read: Clavia goes on from the description
**If** an attached file cannot be read, **then the system shall** say "<file> could not be read." (legal-template.describe-name-and-use-files.t.file-could-not-be-read), go on from the description alone, and say so in the reply.
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.a-broken-file: Given Grace attaches "Old NDA.doc", which is damaged. When she sends "A mutual NDA like this file". Then Clavia says "Old NDA.doc could not be read." and goes on from her words alone, and the reply says so; read back: the template after a reload is drafted to market standard, with no wording from the file.
- Example legal-template.describe-name-and-use-files.x.files-only: Given Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked. When he drops the file on the Create New Template page with no words and presses Send. Then the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip; Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields; with no file and no words, Send stays off; read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory].

#### legal-template.describe-name-and-use-files.r.no-signature-check-in-describe · No signature check in Describe
**When** files are attached in Describe, **the system shall** run no signature check on them: here they are only a starting point.
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.like-the-northwind-nda: Given Grace attaches "Northwind NDA – signed.pdf", signed by one party only. When she sends "Make a mutual NDA template like this one". Then no signature check runs; the file is used as it is; before drafting, the blanks card shows Northwind Ltd → [Counterparty] and 1 November 2026 → [Effective date], ticked; Grace presses Apply 7 Placeholders; the draft uses the NDA's wording with those words as fields; read back: the template's Fields tab after a reload lists Counterparty and Effective date, and its wording holds no "Northwind".

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording).
- **deleted-link**: [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting](../part-3-templates/legal-template/describe-base-and-draft.md) · The basis template is archived or deleted before the draft is made (decided; answered: q.legal-template-describe-basis-gone).
- **empty-input**: [legal-template.start-describing.r.send-opens-a-new-chat](../part-3-templates/legal-template/start-describing.md) · Send on the Create New Template page opens a new chat (decided).
- **file-sources**: [legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection](../part-3-templates/legal-template/describe-name-and-use-files.md) · Each file source is the company's one connection, and only a connected one is offered (decided).
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once](../part-3-templates/legal-template/describe-name-and-use-files.md). Given no template is named "Mutual NDA Template". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template; the one saved second is "Mutual NDA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, neither sees the other and both may be "Mutual NDA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both, each owned by its maker.
- **server-check**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- **time**: n/a, the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source).
- **who-may**: [legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection](../part-3-templates/legal-template/describe-name-and-use-files.md) · Each file source is the company's one connection, and only a connected one is offered (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording](../part-3-templates/legal-template/describe-base-and-draft.md) · A basis copies the published wording and fields; the original is untouched (decided).
- [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting](../part-3-templates/legal-template/describe-base-and-draft.md) · The basis template is archived or deleted before the draft is made (decided; answered: q.legal-template-describe-basis-gone).
- [legal-template.start-describing.r.send-opens-a-new-chat](../part-3-templates/legal-template/start-describing.md) · Send on the Create New Template page opens a new chat (decided).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- [conv.template-drafting.r.every-reason-has-a-source](../conventions/template-drafting.md) · Every reason has a source (decided).

## 10. Open questions on the way

- [q.legal-template-which-file-sources-are-connected](../part-3-templates/legal-template/describe-name-and-use-files.md) (one-way door, answered): The + menu of the Create New Template page lists Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox and Box, and Extract's Add From adds DocuSign. Whose connection does each picker use, which of them exist, and who may pick from the Repository? If no answer: wait.
- [q.legal-template-card-words-differ](../part-3-templates/kinds-template-card.md) (two-way door, answered): The request gives some cards' words twice, and the two differ. Kind: "What kind of document is it?" (B3.4, B7.4) or "What kind of document should it be?" (B11.1, "exact words"). Understanding: "Is that what you mean?" with Yes (Recommended) · Something else (describe it) (B2.6), "Is that what you mean?" with Yes · Something else (B3.4), or "Is this what you mean?" (B2.1, B7.2). Replace a field: Its name as text · A value you type · Remove the sentence (B3.4) or Its name as plain text · A value you type (Something else) · Remove the sentence it's in (B10.4). Undo clash: As it was before my change (B3.4) or The version before my change (B10.4), and B10.4 alone marks "Their words (Recommended)". The wrong-file message: "Only PDF, DOC or DOCX files can be added." ends with a full stop in B7.7, and with none in B8.1 and B11.2 ("exact words"). Which words does each card and message show? If no answer: B11's exact words where it gives them (Kind: "What kind of document should it be?" from B11.1; the wrong-file message with no full stop, from B11.2); else the fuller words of the flow sections (B2.6 for Is that what you mean?, B10.4 for Replace a field and the Undo clash, with "Their words (Recommended)").
- [q.legal-template-describe-basis-gone](../part-3-templates/legal-template/describe-base-and-draft.md) (two-way door, answered): The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do? If no answer: it says the template is no longer available and asks Basis again.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
