---
id: book.answer-legal-template-describe-read-the-ask
kind: generated
title: What happens when someone does this: Read a Describe ask: its kind, its language and its files
status: generated
---

# What happens when: Read a Describe ask: its kind, its language and its files

Action `legal-template.describe-read-the-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-read-the-ask.md](../part-3-templates/legal-template/describe-read-the-ask.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Run Describe's six steps, and work out its case.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, Describe's step 1, reading the ask for its kind, its language and whether it is a template ask at all, is an action of its own, started in the same run by legal-template.describe-run-the-steps.

(from [part-3-templates/legal-template/describe-read-the-ask.md](../part-3-templates/legal-template/describe-read-the-ask.md))

## 2. Rules it follows

#### legal-template.describe-read-the-ask.r.a-clear-kind · A clear kind goes straight to the basis
**When** the ask names a clear kind ("A mutual NDA for early partnership talks"), **the system shall** take that kind, set the template's type to the closest of the company's contract types from the words it read (conv.template-drafting.r.how-the-type-is-set; no fixed list maps words to a type), and go on to the basis (legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis).
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types · A kind outside the contract types is filed under Other, never turned into another type
**When** the ask names a kind that fits none of the company's contract types ("A consulting agreement for contractors", "a PoC agreement"), **the system shall** handle it as case 2 (legal-template.describe-run-the-steps.r.case-unfamiliar-type): confirm what it is with **Is this what you mean?**, research, then plan and ask; it shall ask no question about the type, file the template under **Other**, and say so in the reply (legal-template.describe-read-the-ask.t.filed-under-other); it shall never turn it, silently or otherwise, into an MSA or any other type.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other: Given the company's contract types are the seven plus Other; none is a consulting agreement. When Grace sends "A consulting agreement for independent contractors". Then Clavia confirms what it is with Is this what you mean?, researches, plans and asks; no question about the type; the template is named "Consulting agreement", type Other, never an MSA; the reply says "Consulting agreements aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings."; read back: the Templates list filtered by Type Other shows "Consulting agreement".
- Example legal-template.describe-use-the-question-sets.x.questions-other: Given a kind outside the company's contract types is asked for. When Clavia asks its questions. Then 1, Other side, "Who is it with?": Customers · Suppliers · Partners · Employees · Something else; the answer sets which side the wording protects; 2, Governing law; read back: with Suppliers picked, the wording after a reload protects us as the buyer.

#### legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction · A type the company keeps, for a new jurisdiction or variant
**When** the ask is a type the company already keeps, for a new jurisdiction or a variant ("an MSA for Germany"), **the system shall** handle it as case 16 (legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction): compare every company template of that type side by side, read the new jurisdiction's law and its market samples, then write the plan message with the labels Kept, Changed, Added and Leaving out (conv.template-drafting.r.the-plan-labels); it makes a new template, and the templates it compared are left as they are. Which card asks the template to base it on is legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.an-msa-for-germany: Given the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three. When Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send. Then step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs; step 2, the plan message: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Leaving out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide (asked next): Base template · Courts or arbitration · Language · Our German entity. Every section Clavia looked at is under one of the three; step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion; Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany; one new template is made, named "MSA (Germany)", a Draft at v1 owned by Grace, and opens beside the chat; read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes.

#### legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction · Which card asks the base, for a type the company keeps in other jurisdictions
**While** Describe makes a template of a type the company keeps, for a new jurisdiction (legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction), **when** it asks which of the company's templates to base it on, **the system shall** ask with case 16's Base it on, which lists every published template of the type with the closest one Recommended and its reason (the UK MSA: "closest in style and in how liability is written"); and Clavia shall also go through the law of the new jurisdiction and, from what it reads there, suggest positions and ask the person clarifying questions (on the cards of conv.template-drafting.r.never-drafts-until-the-ask-is-clear). The Basis card of legal-template.describe-base-and-draft.r.basis-options, at most two, newest first, with Market standard and Both, stays for every other Describe.
- Status: decided; answered: q.legal-template-basis-card-for-another-jurisdiction.
- Example legal-template.describe-read-the-ask.x.an-msa-for-germany: Given the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three. When Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send. Then step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs; step 2, the plan message: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Leaving out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide (asked next): Base template · Courts or arbitration · Language · Our German entity. Every section Clavia looked at is under one of the three; step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion; Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany; one new template is made, named "MSA (Germany)", a Draft at v1 owned by Grace, and opens beside the chat; read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes.

#### legal-template.describe-read-the-ask.r.too-little-to-know-the-kind · Too little to know the kind: Kind is asked first
**When** the ask says too little to know the kind ("contract", "template"), **the system shall** ask **Kind** first (legal-template.describe-use-the-question-sets.x.questions-kind), before any other question, and draft nothing until it is answered.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.just-contract: Given Grace is on the Create New Template page. When she sends "contract". Then the first card is Kind, "What kind of document should it be?", with the company's four most used contract types and Something else; nothing is drafted until she answers it; read back: reopening the chat from History shows the Kind card still waiting.
- Example legal-template.describe-use-the-question-sets.x.questions-kind: Given the kind is unclear from the ask. When Clavia asks Kind (needed; asked only when the kind is unclear). Then the card asks "What kind of document should it be?"; the options are the company's most used contract types, up to four, and Something else, whose typed words are used as the kind; read back: reopening the chat shows the Kind answer as the person's message, "Kind: <answer>".

#### legal-template.describe-read-the-ask.r.not-a-template-ask · Not a template ask: nothing is drafted
**If** the ask is not for a template ("review this contract", "what's our NDA position?"), **then the system shall** draft nothing and make nothing, reply "This makes templates. For that, start a new chat.", and offer the suggestion "Open New Chat" under the reply.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.review-this-contract: Given Grace attaches a supplier contract. When she sends "review this contract" from the Create New Template page. Then Clavia replies "This makes templates. For that, start a new chat." with the suggestion "Open New Chat"; no template is made.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template · A specific deal still drafts the template
**When** the ask names a specific deal ("NDA with Northwind for 3 years from 1 Dec"), **the system shall** draft the template, not the deal: Northwind, the date and the other values of group A stay fields; a stated position of group B (3 years, the confidentiality period) is written in; the reply says which were left as fields and adds, as a note and not a button, "Use this template for Northwind" once it is published.
- Status: decided.
- Example legal-template.describe-base-and-draft.x.an-nda-with-northwind: Given Grace is on the Create New Template page. When she sends "NDA with Northwind for 3 years from 1 Dec". Then Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period; the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button; read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years.

#### legal-template.describe-read-the-ask.r.a-language-asked-for · A language asked for
**When** the ask names a language ("…in German"), **the system shall** draft the template in that language and set its Language to it.
- Status: decided.
- Example legal-template.describe-read-the-ask.x.an-nda-in-german: Given Grace is on the Create New Template page. When she sends "A mutual NDA in German". Then the wording is drafted in German; read back: the Details tab of the template after a reload shows Language German.

#### legal-template.describe-read-the-ask.r.files-only · Files with no words are the description
**When** the person gives files and no words, **the system shall** treat the files as the description: read them for the kind and the wording, as legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from says.
- Status: decided.
- Example legal-template.describe-name-and-use-files.x.files-only: Given Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked. When he drops the file on the Create New Template page with no words and presses Send. Then the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip; Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields; with no file and no words, Send stays off; read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory].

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
- **empty-input**: [legal-template.describe-read-the-ask.r.too-little-to-know-the-kind](../part-3-templates/legal-template/describe-read-the-ask.md) · Too little to know the kind: Kind is asked first (decided).
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once](../part-3-templates/legal-template/describe-name-and-use-files.md). Given no Published template is named "Mutual NDA". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template, both named "Mutual NDA", since only a Published template's name is taken (conv.template-drafting.r.what-counts-as-a-taken-name); whichever is published second is refused at Publish until it is renamed; read back: the Templates list after a reload shows both, each owned by its maker.
- **server-check**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- **time**: n/a, the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source).
- **who-may**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: <Kind>s aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings.. What really happens: the type is set to Other with no question (legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types); contract types cannot be added in Settings yet (feat.templates-library.scope.contract-types-in-settings is planned for later), so a Legal Admin has no way to add it today; whether the words stay until Settings is built is q.legal-template-settings-words-before-settings (rule [conv.template-drafting.r.how-the-type-is-set](../conventions/template-drafting.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording](../part-3-templates/legal-template/describe-base-and-draft.md) · A basis copies the published wording and fields; the original is untouched (decided).
- [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting](../part-3-templates/legal-template/describe-base-and-draft.md) · The basis template is archived or deleted before the draft is made (decided; answered: q.legal-template-describe-basis-gone).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- [conv.template-drafting.r.every-reason-has-a-source](../conventions/template-drafting.md) · Every reason has a source (decided).
- [conv.template-drafting.r.how-the-type-is-set](../conventions/template-drafting.md) · How Clavia sets the type (decided).

## 10. Open questions on the way

- [q.legal-template-basis-card-for-another-jurisdiction](../part-3-templates/legal-template/describe-read-the-ask.md) (two-way door, answered): Describe is asked for a type the company keeps in other jurisdictions ("An MSA for Germany", with published India, US and UK MSAs). The worked example of case 16 (B2.2) asks Base it on, listing all three MSAs with the UK one Recommended as "closest in style and in how liability is written". B7.3's Basis card lists at most two published templates of the type, newest first, the first Recommended, then Market standard and Both. Which card asks the base here? If no answer: case 16's Base it on for a type kept in other jurisdictions: every published template of the type, the closest Recommended with its reason; B7.3's Basis card for every other Describe.
- [q.legal-template-describe-basis-gone](../part-3-templates/legal-template/describe-base-and-draft.md) (two-way door, answered): The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do? If no answer: it says the template is no longer available and asks Basis again.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
