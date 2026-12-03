---
id: book.answer-legal-template-rework-make-variants-and-versions
kind: generated
title: What happens when someone does this: Rework a kept template into variants, a companion, another country or another language
status: generated
---

# What happens when: Rework a kept template into variants, a companion, another country or another language

Action `legal-template.rework-make-variants-and-versions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/rework-make-variants-and-versions.md](../part-3-templates/legal-template/rework-make-variants-and-versions.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the action Start a change of scope in a template's conversation.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-rework-with-chat, the cases that make a kept template into variants, a companion document, a version for another jurisdiction, a plain-English rewrite or a translation are an action of their own, run by legal-template.start-reworking-with-chat.

(from [part-3-templates/legal-template/rework-make-variants-and-versions.md](../part-3-templates/legal-template/rework-make-variants-and-versions.md))

## 2. Rules it follows

#### legal-template.rework-make-variants-and-versions.r.case-split-into-variants · Case 14: split into variants
**When** the case is splitting a template into variants ("One services template for EU customers and one for US"), **the system shall** find out first what drives the split, how the variants stay aligned later, and their names; and it shall read the template.
- Status: decided.
- Example legal-template.rework-make-variants-and-versions.x.eu-and-us-services: Given "Services Agreement" serves EU and US customers alike. When Grace types "One services template for EU customers and one for US". Then Clavia asks what drives the split, how the two stay aligned later, and their names; read back: the reply in the reopened chat names both variants.

#### legal-template.rework-make-variants-and-versions.r.case-companion-document · Case 15: add a companion document
**When** the case is adding a companion document ("Add a DPA to our MSA and an SoW template under it"), **the system shall** find out first how they connect (which wins if they conflict, the defined terms they share), their shared fields, and any official form that cannot be edited; and it shall read the parent template, and official forms word for word.
- Status: decided.
- Example legal-template.rework-make-variants-and-versions.x.a-dpa-and-an-sow-under-the-msa: Given "Customer MSA" defines "Services" and "Customer Data". When Grace types "Add a DPA to our MSA and an SoW template under it". Then Clavia asks which document wins if they conflict, uses the MSA's defined terms in both, and keeps the EU transfer clauses word for word; read back: the reply in the reopened chat names the shared fields and which document wins.

#### legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction · Case 16: another jurisdiction
**When** the case is a template for another jurisdiction ("An MSA for Germany", with India, US and UK MSAs kept), **the system shall** find out first which template to base it on, the law and the courts, the language, the company's local entity, and the local law that overrides clauses (liability, termination, consumer rules); and it shall read all the company's templates of the type side by side, the new jurisdiction's law and its local market samples, and flag every clause that needs local review. The request's worked example, a new German MSA made from the India, US and UK ones, is legal-template.describe-read-the-ask.x.an-msa-for-germany; the same case in a template's conversation, with Change this one picked, is legal-template.start-reworking-with-chat.x.an-msa-for-germany.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.an-msa-for-germany: Given the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three. When Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send. Then no Existing card is asked: Clavia judges the ask clearly for Germany, which none of the three MSAs is for, so this is a new template, and no Is that what you mean? card is asked either; step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs; step 2, the plan, which no message shows: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Left out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide: Base template · Courts or arbitration · Language · Our German entity. Every section Clavia looked at has one of the three statuses; Clavia says one line on what it read, then the cards; step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion; Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany; one new template is made, named "MSA Template", with no country in the name, a Draft at v1 owned by Grace, and opens beside the chat; read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes.
- Example legal-template.start-reworking-with-chat.x.an-msa-for-germany: Given the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace is in the UK MSA's conversation. When she types "make this work for Germany" and, on "Make a new template for Germany, or change this one?", passes over A new template (Recommended) and picks Change this one. Then step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs; step 2, the plan, which no message shows: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Left out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide: Courts or arbitration · Language · Our German entity. Every section Clavia looked at has one of the three statuses; Clavia says only one line on what it read before the cards; no card asks which template to base it on: the UK MSA beside the chat is the one changed; step 3, the question cards: Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the reply is in the shape of conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany, its opening sentence naming the UK MSA v6 as the base; had she kept A new template, the German MSA would have been made in this same chat, with the UK MSA as its basis, and Grace would own it (legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat); read back: the UK MSA's Details after a reload show Jurisdiction Germany and "v7 · v6 published"; Intake still offers v6.

#### legal-template.rework-make-variants-and-versions.r.case-plain-english · Case 17: a plain-English rewrite
**When** the case is a plain-English rewrite ("Our terms are 40 pages; make them readable without changing our positions"), **the system shall** find out first which positions must stay exactly the same, and how much of each change the person wants to see; and it shall read the template and keep a map of every old clause to its new place, so nothing is dropped silently.
- Status: decided.
- Example legal-template.rework-make-variants-and-versions.x.forty-pages-made-readable: Given "Terms of Business" runs to 40 pages. When Grace types "Our terms are 40 pages; make them readable without changing our positions". Then Clavia asks which positions must stay exactly the same and how much of each change she wants to see; the reply holds a map of every old clause to its new place; read back: every clause of the map is found in the draft after a reload.

#### legal-template.rework-make-variants-and-versions.r.case-translation · Case 18: a translation or a bilingual version
**When** the case is a translation or a bilingual version ("A German version of our English MSA", "our distribution agreement in English and Chinese side by side"), **the system shall** find out first whether it is a new template or this one changed, which language wins if they differ, that it is side by side, clause by clause (never a separate translated appendix), and who will check the translation; it shall read the template and the company's existing translations of defined terms in its other templates; and it shall always mark the result as Clavia's translation, never as certified.
- Status: decided.
- Example legal-template.start-reworking-with-chat.x.french-beside-the-english: Given "Distribution Agreement" is worded in English; the company's Belgian template already translates "Territory" as "Territoire". When Grace types "add French beside the English", picks Change this one, and answers "Which language wins if the two differ?" with English. Then each clause is set out in English and French side by side, "Territory" always "Territoire", and a clause says English wins; the reply reads "Translated into French: 14 sections. This is my translation, not a certified one; have a lawyer fluent in French check it."; then "Built from your answers: Change this one · English wins if the two differ", "Added beyond your answers: Territory — Territoire, as your Belgian template has it", and the translation under Please check; then "Saved in the draft, not yet published."; read back: the template after a reload reads side by side in both languages, with the which-language-wins clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: [legal-template.start-reworking-with-chat.r.a-new-template-is-made-here](../part-3-templates/legal-template/start-reworking-with-chat.md) · Rework's new template is made in the same chat (decided).
- **deleted-link**: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- **empty-input**: n/a, a rework starts only from an ask that legal-template.start-editing-with-chat read as a change of scope.
- **outside**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- **server-check**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- **time**: [legal-template.rework-change-what-it-says.r.case-change-in-the-law](../part-3-templates/legal-template/rework-change-what-it-says.md) · Case 11: a change in the law (decided).
- **who-may**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.start-reworking-with-chat.r.a-new-template-is-made-here](../part-3-templates/legal-template/start-reworking-with-chat.md) · Rework's new template is made in the same chat (decided).
- [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- [legal-template.rework-change-what-it-says.r.case-change-in-the-law](../part-3-templates/legal-template/rework-change-what-it-says.md) · Case 11: a change in the law (decided).

## 10. Open questions on the way

- [q.legal-template-who-reads-a-deleted-templates-conversation](../part-3-templates/legal-template/start-editing-with-chat.md) (one-way door, answered): A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals. If no answer: wait.
- [q.legal-template-edit-with-chat-after-delete](../part-3-templates/legal-template/start-editing-with-chat.md) (two-way door, answered): A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there? If no answer: the conversation reads as before; the box says "This template was deleted." and has no send.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
