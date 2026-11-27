---
id: book.answer-legal-template-make-a-draft
kind: generated
title: What happens when someone does this: Create a draft document from a template
status: generated
---

# What happens when: Create a draft document from a template

Action `legal-template.make-a-draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/make-a-draft.md](../part-3-templates/legal-template/make-a-draft.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the made a draft for <counterparty> kind on Template activity events.
- **Where the code starts it:** `screen.template-page.create-draft`.
- **Its own rules:** 8 (8 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record. Its `started_from`, screen.template-page.create-draft, is a live control that now starts chat-thread.seed only, not this action.

What follows is the page as it stood before.

On Use Template, **Create Draft** makes a document from the template's last published version with the
values in the boxes, empty fields left as their bracketed names. Started from an Intake request, the
draft becomes the request's next document version and the person goes back to the request, by Intake's
rules (legal-document.add). Started from the list, a new chat opens with the draft beside it as a
document, saved in History and downloadable, and Clavia says what was filled and what is still empty
(chat-thread.seed). Either way the template's Drafts made goes up by one and its Activity says who made
a draft for whom; its Last updated does not change. The values typed are cleared once the draft is
made. Nothing of it is built (`ours: no-code-yet`).

The chat job "Template + precedent" (kind.chat-job.draft-from-a-template) sends an ask in a chat, not a
press of Create Draft; what Clavia does with it is chat-thread.r.a-template-draft-ask-sent-in-a-chat
(q.chat-thread-a-template-draft-ask-in-a-chat). Its one start here stays Create Draft on Use Template.

(from [part-3-templates/legal-template/make-a-draft.md](../part-3-templates/legal-template/make-a-draft.md))

## 2. Rules it follows

#### legal-template.make-a-draft.r.who-may · Everyone who may use the template may make a draft
**The system shall** offer Create Draft on Use Template to everyone who may use the template, and refuse it for anyone else, or for a template that is no longer offered.
- Status: removed.
- Uses the test [legal-template.c.may-use](../part-3-templates/legal-template/00-about.md) (may use this template): the template is offered (legal-template.c.is-offered) and the person may see it. Then Use Template is offered on its row, and Intake offers it. Use is always from the last published version
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.make-a-draft.x.a-call-for-a-draft-template: Given "DPA (EU)" is a Draft, never published; Priya is its Commenter. When Priya sends Create Draft for it straight to the server. Then it is refused, no document is made, and its Drafts made stays 0.
- Example legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty. When on 3 Nov Priya presses Create Draft. Then a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty; read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes.

#### legal-template.make-a-draft.r.empty-fields-stay-bracketed · A draft may be made with fields still empty
**When** a person presses Create Draft with some boxes still empty, **the system shall** make the draft all the same, each empty field standing in it as its name in brackets (legal-template-field.r.an-empty-field-stays-as-its-bracketed-name).
- Status: removed.
- Example legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty. When on 3 Nov Priya presses Create Draft. Then a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty; read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes.

#### legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version · From a request, the draft is the request's next document version
**When** Create Draft is pressed on a Use Template page started from an Intake request ("Draft from <template>"), **the system shall** make the draft the request's next document version, by Intake's rules (legal-document.add), and take the person back to the request.
- Status: removed.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.make-a-draft.x.roger-drafts-for-lr-0412: Given request LR-0412 holds document v2; Roger Bennett opened "Draft from Mutual NDA (UK)" from its first pass, and the page reads "‹ LR-0412". When Roger presses Create Draft. Then the draft becomes LR-0412's document v3, by Intake's rules, and Roger is back on LR-0412; read back: Roger reloads LR-0412; its document shows v3, made from the template, and v2 is kept.

#### legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft · From the list, a new chat holds the draft
**When** Create Draft is pressed on a Use Template page started from the list, **the system shall** open a new chat with the draft beside it as a document, saved in History and downloadable, in which Clavia says what was filled and what is still empty and offers next steps (chat-thread.seed).
- Status: removed.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty. When on 3 Nov Priya presses Create Draft. Then a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty; read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes.

#### legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays · Drafts made goes up by one, and Last updated stays
**When** a draft is made, **the system shall** add one to the template's Drafts made, write the Activity line "<person> made a draft for <counterparty>", and leave its Last updated as it was.
- Status: removed.
- Example legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty. When on 3 Nov Priya presses Create Draft. Then a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty; read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes.
- Example legal-template.make-a-draft.x.two-drafts-at-once: Given "Vendor MSA" has Drafts made 4. When Priya and Nora each press Create Draft in the same second. Then two drafts are made; read back: the list reads Drafts made 6, and Activity has two "made a draft" lines.

#### legal-template.make-a-draft.r.the-typed-values-are-cleared · The values typed are cleared once the draft is made
**When** a draft is made, **the system shall** clear every value typed or filled on the Use Template page, so the next draft starts from empty boxes.
- Status: removed.
- Example legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty. When on 3 Nov Priya presses Create Draft. Then a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty; read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes.

#### legal-template.make-a-draft.r.no-longer-available · A template archived or deleted while Use Template is open
**If** the template is archived or deleted while its Use Template page is open, **then the system shall** refuse Create Draft with "This template is no longer available.", make no document and keep the values on the page (recommended; open).
- Status: removed; answered: q.legal-template-make-a-draft-after-it-is-archived.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.make-a-draft.x.roger-archives-while-priya-fills: Given Priya has Use Template open on "SaaS MSA" with 4 boxes filled. When Roger archives "SaaS MSA", the message goes, and Priya presses Create Draft. Then under the recommended answer, Create Draft is refused with "This template is no longer available.", no chat opens, and her 4 values stay on the page.

#### legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty · A new version while the page is open, a draft that fails, and no counterparty
**When** a new version is published while Use Template is open, a draft cannot be made, or the template has no Counterparty value, **the system shall** make the draft from the version the page shows, add nothing to Drafts made and keep the values when the draft fails, and write "made a draft" with no name when no counterparty was given (recommended; open).
- Status: removed; answered: q.legal-template-make-a-draft-open-points.
- Example legal-template.make-a-draft.x.v5-published-while-priya-fills: Given Priya opened Use Template on "SaaS MSA" at v4; Roger then publishes v5, which changes clause 6. When Priya presses Create Draft. Then under the recommended answer, the draft is v4's wording, as her page showed; read back: Priya opens the draft beside the new chat; clause 6 reads as v4's.
- Example legal-template.make-a-draft.x.the-chat-cannot-be-made: Given "Vendor MSA" has Drafts made 4; Priya fills 3 boxes. When she presses Create Draft and the new chat cannot be made. Then under the recommended answer, she is told the draft was not made and her 3 values stay; read back: the list still reads Drafts made 4, and Activity has no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- made a draft for <counterparty> (kind.legal-template-activity.draft-made): the made a draft for <counterparty> kind on Template activity events. Home: [kind.legal-template-activity.draft-made](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- made a draft for <counterparty> (kind.legal-template-activity.draft-made). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.draft-made](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.draft-made, its writer now Intake's drafting from a template (legal-document.add), since legal-template.make-a-draft was removed on 2026-11-27; whether Intake writes it is q.legal-template-drafts-made-and-its-line-from-intake: who, when, and the counterparty the draft was made for, as typed (legal-template.conflict.the-draft-made-line-keeps-a-counterparty). Copies: n/a: the counterparty is a value typed on Use Template, not a field of the template. Name readable after the target is deleted: no: the person's name is read live; the counterparty is kept as written. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type made a draft for <counterparty> (kind.legal-template-activity.draft-made); see [kind.legal-template-activity.draft-made](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: [legal-template.make-a-draft.x.the-chat-cannot-be-made](../part-3-templates/legal-template/make-a-draft.md). Given "Vendor MSA" has Drafts made 4; Priya fills 3 boxes. When she presses Create Draft and the new chat cannot be made. Then under the recommended answer, she is told the draft was not made and her 3 values stay; read back: the list still reads Drafts made 4, and Activity has no new line.
- **changed-while-open**: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty](../part-3-templates/legal-template/make-a-draft.md) · A new version while the page is open, a draft that fails, and no counterparty (removed; answered: q.legal-template-make-a-draft-open-points).
- **copy**: n/a, the document is drafted from the template, not a copy of the template record; it is a document of its own.
- **deleted-link**: [legal-template.make-a-draft.r.no-longer-available](../part-3-templates/legal-template/make-a-draft.md) · A template archived or deleted while Use Template is open (removed; answered: q.legal-template-make-a-draft-after-it-is-archived).
- **empty-input**: [legal-template.make-a-draft.r.empty-fields-stay-bracketed](../part-3-templates/legal-template/make-a-draft.md) · A draft may be made with fields still empty (removed).
- **numeric-range**: [legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays](../part-3-templates/legal-template/make-a-draft.md) · Drafts made goes up by one, and Last updated stays (removed).
- **outside**: n/a, the draft is made inside the app, in a request or a chat; nothing is sent out.
- **part-done**: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty](../part-3-templates/legal-template/make-a-draft.md) · A new version while the page is open, a draft that fails, and no counterparty (removed; answered: q.legal-template-make-a-draft-open-points).
- **read-cap**: n/a, it reads one template's last published version and, from a request, the one request.
- **same-time**: [legal-template.make-a-draft.x.two-drafts-at-once](../part-3-templates/legal-template/make-a-draft.md). Given "Vendor MSA" has Drafts made 4. When Priya and Nora each press Create Draft in the same second. Then two drafts are made; read back: the list reads Drafts made 6, and Activity has two "made a draft" lines.
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the draft is made at the press; a precedent's effective date is handled when filling (legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked).
- **who-may**: [legal-template.make-a-draft.r.who-may](../part-3-templates/legal-template/make-a-draft.md) · Everyone who may use the template may make a draft (removed).

## 8. Where the screen says something else

- screen.template-page.create-draft shows: Create Draft. What really happens: removed: this live control now starts chat-thread.seed only (the Intake part's, as it stands); as it stood before: from a request, the draft is the request's next document version; from the list, a new chat holds it; Drafts made goes up by one and the boxes are cleared (rule [legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays](../part-3-templates/legal-template/make-a-draft.md)).
- screen.template-page.create-draft shows: <person> made a draft for <counterparty>. What really happens: removed: the control now starts chat-thread.seed only, and this part writes no such line; as it stood before: the template's Activity line for each draft; its Last updated does not move (rule [legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays](../part-3-templates/legal-template/make-a-draft.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked](../part-3-templates/legal-template/fill-with-clavia.md) · A precedent's effective date is asked for, never copied (removed).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-drafts-made-and-its-line-from-intake](../part-3-templates/legal-template/00-about.md) (two-way door, open): For the Intake owners. Drafts made counts the documents drafted from a template, and Activity has a "made a draft for <counterparty>" line, but Use Template left the Templates part on 2026-11-27, so nothing writes them now. Should Intake's draft from a template (Legal Document Add, on a request's first draft) add one to the template's Drafts made and write that Activity line? If no answer: yes: Intake's draft-from-a-template action adds one to Drafts made and writes the line, naming the request's counterparty.
- [q.legal-template-make-a-draft-after-it-is-archived](../part-3-templates/legal-template/make-a-draft.md) (two-way door, answered): The template is archived or deleted while its Use Template page is open. What does Create Draft do? If no answer: Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page.
- [q.legal-template-make-a-draft-open-points](../part-3-templates/legal-template/make-a-draft.md) (two-way door, answered): Three things the request does not say about Create Draft. A new version is published while Use Template is open; the chat or the request's document cannot be made; the template has no Counterparty field, or it is empty. What happens? If no answer: the draft is made from the version the page shows; a draft that fails adds nothing to Drafts made and keeps the values; the line reads made a draft with no name.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
