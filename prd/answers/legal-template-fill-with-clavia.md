---
id: book.answer-legal-template-fill-with-clavia
kind: generated
title: What happens when someone does this: Fill a template's fields with Clavia on Use Template
status: generated
---

# What happens when: Fill a template's fields with Clavia on Use Template

Action `legal-template.fill-with-clavia`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/fill-with-clavia.md](../part-3-templates/legal-template/fill-with-clavia.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.use-template.send`.
- **Its own rules:** 10 (10 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record.

What follows is the page as it stood before.

On the Use Template page (legal-template.r.use-template-shows-the-published-wording), the left side
holds a box "Describe the deal, or attach a document", with a paperclip and a send arrow, and under it
FILL IN with one box per field. A person writes a sentence about the deal or attaches a document and
sends it; Clavia fills the boxes with **only what is stated**, never a guess, never over a value typed
by hand without asking, and says what it filled and what is still empty. Nothing is stored: the boxes
are the page's own until Create Draft (legal-template.make-a-draft), and the values typed are cleared
once the draft is made. Nothing of it is built (`ours: no-code-yet`).

Clavia acts with the asker's rights and reads only what the person could open
(conv.template-drafting.r.never-reads-what-the-person-cannot-open). It is not a template flow: it changes
no template, and none of the six drafting steps runs.

(from [part-3-templates/legal-template/fill-with-clavia.md](../part-3-templates/legal-template/fill-with-clavia.md))

## 2. Rules it follows

#### legal-template.fill-with-clavia.r.who-may · Everyone who may use the template may fill it with Clavia
**The system shall** offer the describe box on Use Template to everyone who may use the template, that is everyone who can see a Published template, and refuse a fill for anyone else.
- Status: removed.
- Uses the test [legal-template.c.may-use](../part-3-templates/legal-template/00-about.md) (may use this template): the template is offered (legal-template.c.is-offered) and the person may see it. Then Use Template is offered on its row, and Intake offers it. Use is always from the last published version
- Example legal-template.fill-with-clavia.x.a-draft-has-no-use-template: Given "DPA (EU)" is a Draft; Priya is Non-legal and its Commenter. When Priya opens its row ⋯, then sends a fill for it straight to the server. Then there is no Use Template on the row, and the fill is refused.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.

#### legal-template.fill-with-clavia.r.the-describe-box · The box takes a sentence or a document
**When** a person writes in the box "Describe the deal, or attach a document" or attaches a file with its paperclip, from the computer or the Repository, **the system shall** turn the send arrow on, send on the arrow or on Enter, and make a new line on Shift+Enter; with no text and no file the arrow stays off.
- Status: removed.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.
- Example legal-template.fill-with-clavia.x.an-empty-box-sends-nothing: Given the describe box is empty and nothing is attached. When Priya presses Enter. Then the arrow is off and nothing is sent.

#### legal-template.fill-with-clavia.r.fills-only-what-is-stated · Clavia fills only what is stated
**When** a sentence or a document is sent, **the system shall** have Clavia fill each field's box only with a value the sentence or the document states for it, never a guess, and leave every field it finds no value for empty.
- Status: removed.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.

#### legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking · Clavia never overwrites a value typed by hand without asking
**If** a box already holds a value typed by hand and what was sent states another, **then the system shall** have Clavia ask before it changes that box, keeping the typed value unless the person picks the new one.
- Status: removed.
- Example legal-template.fill-with-clavia.x.priya-typed-the-counterparty: Given Priya typed "Northwind Group plc" in the Counterparty box. When she sends "NDA with Northwind Ltd for 3 years". Then Clavia asks before changing Counterparty, offering Northwind Group plc and Northwind Ltd; the box keeps "Northwind Group plc" until she picks; Confidentiality period, empty before, is filled with 3 years at once.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.

#### legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked · A precedent's effective date is asked for, never copied
**When** what was sent is a precedent with its own effective date, **the system shall** leave the Effective date box empty and have Clavia ask for the date, by the chat's rule (canvas.r.a-precedents-effective-date-is-never-copied).
- Status: removed.
- Example legal-template.fill-with-clavia.x.priya-attaches-last-years-nda: Given Priya attaches last year's signed NDA with Northwind Ltd, effective 1 Jan 2025. When she sends it. Then Counterparty reads Northwind Ltd; Effective date stays empty, and Clavia asks for the effective date.

#### legal-template.fill-with-clavia.r.two-values-ask-with-a-card · Two values for one field are asked with a card
**If** the sentence or the document gives two values for one field, **then the system shall** fill neither and have Clavia ask which with a card, one option per value, and fill the one the person picks.
- Status: removed.
- Example legal-template.fill-with-clavia.x.two-governing-laws: Given Priya's attached term sheet names English law on page 1 and the law of Ireland on page 3. When she sends it. Then Governing law stays empty, and a card asks which, with English law and the law of Ireland as options; she picks English law, and the box reads English law.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.

#### legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty · Clavia says what it filled and what is still empty
**When** Clavia has filled what it found, **the system shall** say "Filled N of M:" followed by the fields it filled, then "Still empty:" followed by the rest, update FILL IN's "n of N filled", and, when it found none, say "I couldn't find any of these fields in what you gave me."
- Status: removed.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.
- Example legal-template.fill-with-clavia.x.nothing-in-the-email: Given FILL IN reads "0 of 7 filled". When Priya sends "Please can we get this done soon". Then Clavia says "I couldn't find any of these fields in what you gave me." and FILL IN still reads "0 of 7 filled".

#### legal-template.fill-with-clavia.r.the-repository-is-offered-to-legal-roles · The Repository in the paperclip is offered to Legal roles only
**When** a person opens the paperclip on Use Template, **the system shall** offer a file from the computer to everyone, and the Repository to Legal roles only, each Repository document only when the person may open it (recommended; open).
- Status: removed; answered: q.legal-template-use-template-repository-for-non-legal.
- Uses the test [legal-template.c.may-create](../part-3-templates/legal-template/00-about.md) (may create a template): the person is on the Legal side, at any level: a Legal Admin, a Legal Senior or a Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-legal person is not offered New Template, in any of its three ways, nor files dropped on the list. A share role on some template or chat never counts
- Example legal-template.fill-with-clavia.x.priyas-paperclip: Given Priya is Non-legal; Nora is a Legal Junior. When each opens the paperclip on Use Template. Then under the recommended answer, Priya is offered her computer only; Nora is offered her computer and the Repository, listing only documents she may open.

#### legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files · One fill at a time, and a file Clavia cannot read
**While** Clavia is filling, **the system shall** keep the send arrow off and anything typed in the box, and, for an attached file that is not a PDF, DOC or DOCX or cannot be read, say "<file> could not be read." and fill nothing from it (recommended; open).
- Status: removed; answered: q.legal-template-fill-with-clavia-open-points.
- Example legal-template.fill-with-clavia.x.priya-sends-twice: Given Clavia is filling from Priya's first sentence. When Priya types a second sentence and presses Enter, and then attaches a .png. Then under the recommended answer, the second sentence stays in the box with the arrow off until the fill ends; the .png is said to be unreadable with "<file> could not be read." and nothing is filled from it.

#### legal-template.fill-with-clavia.r.what-goes-to-clavia · What goes to the model, and what comes back
**When** a fill runs, **the system shall** send the model only the sentence, the attached file and the names and examples of the template's fields, keep nothing with the model after the fill, and put back into the boxes only values found in what was sent (recommended; open).
- Status: removed; open: q.legal-template-the-model-sees-what.
- Example legal-template.fill-with-clavia.x.priya-fills-the-nda: Given "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled". When Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter. Then Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law; Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."; FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking](../part-3-templates/legal-template/fill-with-clavia.md) · Clavia never overwrites a value typed by hand without asking (removed).
- **copy**: n/a, a fill copies nothing into a template; it fills the page's boxes.
- **deleted-link**: [q.legal-template-make-a-draft-after-it-is-archived](../part-3-templates/legal-template/make-a-draft.md). Answered question: The template is archived or deleted while its Use Template page is open. What does Create Draft do?
- **empty-input**: [legal-template.fill-with-clavia.r.the-describe-box](../part-3-templates/legal-template/fill-with-clavia.md) · The box takes a sentence or a document (removed).
- **input-while-busy**: [legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files](../part-3-templates/legal-template/fill-with-clavia.md) · One fill at a time, and a file Clavia cannot read (removed; answered: q.legal-template-fill-with-clavia-open-points).
- **outside**: [legal-template.fill-with-clavia.r.what-goes-to-clavia](../part-3-templates/legal-template/fill-with-clavia.md) · What goes to the model, and what comes back (removed; open: q.legal-template-the-model-sees-what).
- **outside-must-not-hold**: [legal-template.fill-with-clavia.r.what-goes-to-clavia](../part-3-templates/legal-template/fill-with-clavia.md) · What goes to the model, and what comes back (removed; open: q.legal-template-the-model-sees-what).
- **outside-value**: [legal-template.fill-with-clavia.r.what-goes-to-clavia](../part-3-templates/legal-template/fill-with-clavia.md) · What goes to the model, and what comes back (removed; open: q.legal-template-the-model-sees-what).
- **read-cap**: n/a, a fill reads the one template's last published version and the one file attached; it lists no rows.
- **same-time**: [legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files](../part-3-templates/legal-template/fill-with-clavia.md) · One fill at a time, and a file Clavia cannot read (removed; answered: q.legal-template-fill-with-clavia-open-points).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: [legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked](../part-3-templates/legal-template/fill-with-clavia.md) · A precedent's effective date is asked for, never copied (removed).
- **who-may**: [legal-template.fill-with-clavia.r.who-may](../part-3-templates/legal-template/fill-with-clavia.md) · Everyone who may use the template may fill it with Clavia (removed).

## 8. Where the screen says something else

- screen.use-template.send shows: Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory.. What really happens: the boxes Clavia filled hold only values stated in what was sent; the ones named after Still empty stay empty and become bracketed names in a draft made now (rule [legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty](../part-3-templates/legal-template/fill-with-clavia.md)).
- screen.use-template.send shows: I couldn't find any of these fields in what you gave me.. What really happens: no box changes; the person may type the values, or send another sentence or file (rule [legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty](../part-3-templates/legal-template/fill-with-clavia.md)).
- screen.use-template.describe-box shows: Describe the deal, or attach a document. What really happens: a sentence or one file is read by Clavia to fill the boxes; nothing is saved to the template (rule [legal-template.fill-with-clavia.r.the-describe-box](../part-3-templates/legal-template/fill-with-clavia.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-the-model-sees-what](../conventions/template-drafting.md) (one-way door, open): What goes to the model in a template flow: the whole template, the files given, the signed contracts read? Is anything kept by the model after the run? If no answer: wait.
- [q.legal-template-fill-with-clavia-open-points](../part-3-templates/legal-template/fill-with-clavia.md) (two-way door, answered): While Clavia fills the boxes, the person types again or presses send; or attaches a file Clavia cannot read. What happens? If no answer: one fill at a time: typing stays in the box with the arrow off until the fill ends, as in every Clavia chat; a file that is not a PDF, DOC or DOCX or cannot be read is said to be unreadable and fills nothing.
- [q.legal-template-make-a-draft-after-it-is-archived](../part-3-templates/legal-template/make-a-draft.md) (two-way door, answered): The template is archived or deleted while its Use Template page is open. What does Create Draft do? If no answer: Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page.
- [q.legal-template-use-template-repository-for-non-legal](../part-3-templates/legal-template/fill-with-clavia.md) (two-way door, answered): The paperclip on Use Template takes a file from the computer or the Repository. A Non-legal person may use a template but has no Repository of their own. Is the Repository offered to them? If no answer: the Repository is offered to Legal roles only; a Non-legal person attaches from the computer.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
