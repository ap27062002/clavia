---
id: book.answer-legal-template-describe-base-and-draft
kind: generated
title: What happens when someone does this: Choose what a described template is based on, and draft it
status: generated
---

# What happens when: Choose what a described template is based on, and draft it

Action `legal-template.describe-base-and-draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-base-and-draft.md](../part-3-templates/legal-template/describe-base-and-draft.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Read a Describe ask: its kind, its language and its files.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, Describe's step 2, which published template or market standard the draft is based on, and its step 4, writing the sections, answers and fields, are one action, started in the same run by legal-template.describe-read-the-ask.

(from [part-3-templates/legal-template/describe-base-and-draft.md](../part-3-templates/legal-template/describe-base-and-draft.md))

## 2. Rules it follows

#### legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis · Only published templates of the same type are a basis
**When** Describe looks for a basis, **the system shall** look only at the company's **published** templates of the same type, reading each one's last published version; drafts are never offered as a basis.
- Status: decided.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.describe-base-and-draft.x.basis-from-two-published-ndas: Given published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published. When Grace asks for "a mutual NDA for our reseller partners". Then the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered; she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"; the reply says "Based on Mutual NDA (UK) v4."; read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses.

#### legal-template.describe-base-and-draft.r.basis-options · The Basis card and its options
**When** the company has one or more published templates of that type, **the system shall** ask **Basis**, a needed, fixed-choice question card (kind.template-card.basis), titled as legal-template.describe-base-and-draft.t.basis-title says, with the options "<name> vN" (one row for each published template of that type, newest first, at most two, the first marked Recommended), "Market standard", and "Both: ours where we have it, market standard for the rest"; when Clavia could not read market samples and the person chose Draft from standard drafting (conv.template-drafting.r.market-samples-are-required-retry-then-ask), which is asked before this card, the two read "Standard drafting" and "Both: ours where we have it, standard drafting for the rest" (conv.template-drafting.r.market-wording-only-when-samples-were-read).
- Status: decided.
- Example legal-template.describe-base-and-draft.x.basis-from-two-published-ndas: Given published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published. When Grace asks for "a mutual NDA for our reseller partners". Then the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered; she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"; the reply says "Based on Mutual NDA (UK) v4."; read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses.
- Example conv.template-drafting.x.the-basis-card-after-going-on-without-samples: Given the company keeps a published "Mutual NDA" v4; web search is turned off by a Legal Admin. When Grace describes "a mutual NDA for our reseller partners", picks "A new template, alongside it", and Clavia cannot read market samples after one more try. Then the card "I couldn't read market samples (web search is off). Draft from standard drafting anyway, or wait?" comes before the Basis card; Grace picks Draft from standard drafting; the Basis card then offers "Mutual NDA v4" (Recommended), "Standard drafting" and "Both: ours where we have it, standard drafting for the rest", and no option says "market"; had she picked Wait, no Basis card would come until market samples were read or she chose to go on.

#### legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording · A basis copies the published wording and fields; the original is untouched
**When** the person picks a company template as the basis, **the system shall** copy that template's last **published** wording and fields into the new draft, and leave the original template, its draft and its versions untouched.
- Status: decided.
- Example legal-template.describe-base-and-draft.x.basis-from-two-published-ndas: Given published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published. When Grace asks for "a mutual NDA for our reseller partners". Then the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered; she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"; the reply says "Based on Mutual NDA (UK) v4."; read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses.

#### legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance · No published template of the type: market standard, and Stance is asked
**When** the company has no published template of that type, **the system shall** show no Basis card, draft to market standard, say so in the reply ("Based on market standard."; when no market sample could be read and the person chose Draft from standard drafting, "Based on standard drafting, no market sample read.", as conv.template-drafting.r.market-wording-only-when-samples-were-read holds), and ask **Stance** (kind.template-card.stance): "How balanced should it be?", with the options "Balanced, so the other side signs quickly" (Recommended) and "Protective of us". Stance may be skipped: skipping it uses the recommended Balanced, and the reply says so.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".
- Example legal-template.describe-run-the-steps.x.a-poc-agreement: Given Grace asks for "A PoC agreement"; the company keeps no such template. When Describe runs. Then step 1, the card reads "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" with Yes and Something else; step 2, research reads 3 signed pilot agreements in the Repository, 4 market PoC agreements and the company's MSA v6; step 3, the plan message lists Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data; step 4, the questions are Free or paid? · How long? (30, 60 or 90 days, Recommended from what most of the signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?; step 5, had nothing reliable been found, Clavia would say so and ask how to go on (kind.template-card.nothing-reliable-found); read back: the template beside the chat after a reload is "PoC agreement", type Other, Draft v1, with the sections of the plan.
- Example legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa: Given the company has no published DPA; Clavia read 3 market DPAs in this run. When Grace asks for "a DPA for our SaaS customers". Then no Basis card shows; Stance asks "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; read back: the reply in the reopened chat says "Based on market standard."; had no market sample been read and Grace chosen Draft from standard drafting on the card asked first, it would say "Based on standard drafting, no market sample read.".

#### legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting · The basis template is archived or deleted before the draft is made
**If** the template picked as the basis is archived or deleted between the Basis answer and the draft, **then the system shall** say that the template is no longer available and ask Basis again (kind.template-card.basis).
- Status: decided; answered: q.legal-template-describe-basis-gone.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.describe-base-and-draft.x.the-basis-is-archived-mid-way: Given Grace picked "Mutual NDA (UK) v4" as the basis and is answering the next question. When Lena, a Legal Admin, archives Mutual NDA (UK). Then Clavia says that Mutual NDA (UK) is no longer available and asks Basis again; nothing is drafted from it; read back: Mutual NDA (UK) shows Archived and keeps v4; reopening Grace's chat shows the message and the Basis card asked again.

#### legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis · Sections follow the type, or the basis template
**When** Describe drafts, **the system shall** write the standard sections for the type, in their usual order, ending with governing law and signatures; when a company template is the basis, it shall use that template's sections instead.
- Status: decided.
- Example legal-template.describe-base-and-draft.x.basis-from-two-published-ndas: Given published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published. When Grace asks for "a mutual NDA for our reseller partners". Then the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered; she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"; the reply says "Based on Mutual NDA (UK) v4."; read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields · Every answer is written in; every skip or Leave it as a field is a field
**When** Describe drafts, **the system shall** write every answer into the wording, and make every skipped question and every "Leave it as a field" a field; which other values are fields follows conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, and the details follow conv.template-drafting.r.how-the-type-is-set and the rules beside it.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-base-and-draft.r.group-a-values-are-fields · From a description, every group A value is a field
**When** Describe drafts from a description, **the system shall** make every value of group A (kind.template-value-group.deal-values: the parties and their entity types, addresses, numbers, contacts and signatories, dates, prices and amounts, quantities, deal-specific products and services, reference numbers) a field, since no values exist yet.
- Status: decided.
- Example legal-template.describe-base-and-draft.x.an-nda-with-northwind: Given Grace is on the Create New Template page. When she sends "NDA with Northwind for 3 years from 1 Dec". Then Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period; the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button; read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years.

#### legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field · Group B is written in when given, and a field when skipped
**When** Describe drafts from a description, **the system shall** write a value of group B (kind.template-value-group.positions) into the wording when the description or the answers give it ("governed by English law", "12-month cap"), and make it a field when the person skips it or picks "Leave it as a field".
- Status: decided.
- Example legal-template.describe-base-and-draft.x.an-nda-with-northwind: Given Grace is on the Create New Template page. When she sends "NDA with Northwind for 3 years from 1 Dec". Then Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period; the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button; read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years.
- Example legal-template.describe-use-the-question-sets.x.questions-msa: Given an MSA is asked for, or an "agreement" with no clearer kind. When Clavia asks its questions. Then 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field; 2, Governing law; 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field; no question asks the customer's name or the fee; read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field.

#### legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field · A counterparty named in the description stays a field
**When** the description names a counterparty ("an NDA with Northwind"), **the system shall** not write the name in: Counterparty stays a field, and the reply says "<Name> is left as a field, since it changes from deal to deal." (legal-template.describe-base-and-draft.t.deal-name-left-as-a-field).
- Status: decided.
- Example legal-template.describe-base-and-draft.x.an-nda-with-northwind: Given Grace is on the Create New Template page. When she sends "NDA with Northwind for 3 years from 1 Dec". Then Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period; the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button; read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years.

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
- **empty-input**: [legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance](../part-3-templates/legal-template/describe-base-and-draft.md) · No published template of the type: market standard, and Stance is asked (decided).
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once](../part-3-templates/legal-template/describe-name-and-use-files.md). Given no Published template is named "Mutual NDA". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template, both named "Mutual NDA", since only a Published template's name is taken (conv.template-drafting.r.what-counts-as-a-taken-name); whichever is published second is refused at Publish until it is renamed; read back: the Templates list after a reload shows both, each owned by its maker.
- **server-check**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- **time**: n/a, the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source).
- **who-may**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- [conv.template-drafting.r.every-reason-has-a-source](../conventions/template-drafting.md) · Every reason has a source (decided).

## 10. Open questions on the way

- [q.legal-template-describe-basis-gone](../part-3-templates/legal-template/describe-base-and-draft.md) (two-way door, answered): The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do? If no answer: it says the template is no longer available and asks Basis again.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
