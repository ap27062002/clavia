---
id: book.answer-legal-template-describe-run-the-steps
kind: generated
title: What happens when someone does this: Run Describe's six steps, and work out its case
status: generated
---

# What happens when: Run Describe's six steps, and work out its case

Action `legal-template.describe-run-the-steps`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-run-the-steps.md](../part-3-templates/legal-template/describe-run-the-steps.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Start describing a template, and get one Draft back.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, how Describe thinks (its six steps, the working steps it shows, and the cases it works out first) is an action of its own, run by legal-template.start-describing.

(from [part-3-templates/legal-template/describe-run-the-steps.md](../part-3-templates/legal-template/describe-run-the-steps.md))

## 2. Rules it follows

#### legal-template.describe-run-the-steps.r.runs-all-six-steps · Describe runs all six steps
**When** Describe runs, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps in order: understand, research, plan, decide, draft and check, each shown as it happens in the working steps.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-run-the-steps.r.the-working-steps-of-describe · The working steps Describe shows
**While** Describe runs, **the system shall** show these working steps, in this order, each with its result after a middle dot (conv.template-drafting.r.working-steps-name-what-and-the-result): "Read what you asked for"; with files, "Read <file>" for one or "Read N files" for more; "Looked through your templates · <name> vN", or "Looked through your templates · none of this kind"; the research of conv.template-drafting.r.sources-rank-in-this-order, one step per thing read ("Read N signed <type>s in the Repository", "Read N market samples", "Read <law>"); "Planned N sections"; then "Based on <name> vN" when a company template is the basis, or "Drafted N sections" when not; and last "Marked N fields to fill in".
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-run-the-steps.r.case-known-type-we-dont-have · Case 1: a known type the company does not have
**When** the ask is for a known type of document the company has no template of ("A mutual NDA for our sales team"), **the system shall** find out first who will use it (only legal, or the business filling it in on its own), which side we are, the law and the language, and the company's positions on the main points of that type (conv.template-drafting.r.type-knowledge-is-worked-examples); and it shall read similar company templates (for style and boilerplate), signed contracts of the type, market samples and the law, in the rank of conv.template-drafting.r.sources-rank-in-this-order (the company's templates, then its signed contracts, then the law, then market samples); the case names what is read, not an order of its own. Of the signed contracts it reads the 20 newest of that type that the person can open, and when there are more the step says how many of how many it read ("Read 20 of 312 signed NDAs").
- Status: decided; answered: q.legal-template-how-many-signed-contracts-clavia-reads.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-run-the-steps.r.case-unfamiliar-type · Case 2: an unfamiliar or new type
**When** the ask is for an unfamiliar or new type ("A PoC agreement", "licensing our training data to AI developers"), **the system shall** find out first what the document is, confirmed with the person on the **Is this what you mean?** card (kind.template-card.is-that-what-you-mean), what moves under it, who pays and the main risks, any example the person has, the closest template the company keeps, and which rules the person thinks apply; and it shall read the closest company template and the person's examples, search the web only if the person agrees, and flag every point that has no source.
- Status: decided.
- Example legal-template.describe-run-the-steps.x.a-poc-agreement: Given Grace asks for "A PoC agreement"; the company keeps no such template. When Describe runs. Then step 1, the card reads "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" with Yes and Something else; step 2, research reads 3 signed pilot agreements in the Repository, 4 market PoC agreements and the company's MSA v6; step 3, the plan, which no message shows, holds Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data; Clavia says in one line what it read, and after drafting the reply names each of these sections under Built from your answers or Added beyond your answers; step 4, the questions are Free or paid? · How long? (30, 60 or 90 days, Recommended from what most of the signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?; step 5, had nothing reliable been found, Clavia would say so and ask how to go on (kind.template-card.nothing-reliable-found); read back: the template beside the chat after a reload is "PoC agreement", type Other, Draft v1, with the sections of the plan.

#### legal-template.describe-run-the-steps.r.case-new-business-line · Case 3: a new business line, product or market
**When** the ask is a template for a new business line, product or market ("Customer agreement for our new managed services"), **the system shall** find out first how it differs from what the company sells today, whether it is a new template or an addition to one the company keeps, whether the customers are businesses or consumers, where it is sold, the pricing model, and any regulated activity; and it shall read the company's existing main agreement and its schedules, the person's description, and the law.
- Status: decided.
- Example legal-template.describe-run-the-steps.x.managed-services-customer-agreement: Given the company keeps "Customer MSA" v6 with a Pricing schedule. When Grace asks for "Customer agreement for our new managed services". Then Clavia reads Customer MSA v6 and its schedules, her description and the law; it asks how managed services differ from what is sold today, whether this is a new template or an addition to Customer MSA, business or consumer customers, where it is sold, the pricing model, and any regulated activity, at most four at a time; read back: reopening the chat shows the questions and Grace's answers as her messages.

#### legal-template.describe-run-the-steps.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes
**When** the ask gives a template or precedent and asks for changes to it, in Describe with a file attached ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** find out first which parts stay and which change, the exact changes, whether the result is a new template or a replacement, and anything in the ask that conflicts with the precedent; and it shall read the precedent and the ask. The same case asked in a template's own conversation is legal-template.rework-change-what-it-says.r.case-precedent-plus-changes.
- Status: decided.
- Example legal-template.describe-run-the-steps.x.a-consultancy-version-of-the-uk-services-agreement: Given Grace attaches "UK Services Agreement.docx". When she sends "Take our UK services agreement and make a consultancy version with milestone payments and no service levels". Then Clavia reads the precedent and the ask, and asks which parts stay, the exact changes, and whether this is a new template or a replacement; it says that "no service levels" conflicts with clause 7 of the precedent, which ties fees to service credits, and asks how to handle it; read back: after the reply, the new draft beside the chat has milestone payments and no service levels section.

#### legal-template.describe-run-the-steps.r.case-other-sides-form · Case 8: the other side's form, turned into ours
**When** the ask attaches the other side's form and asks for the company's own version of it ("Customers keep sending this procurement form; make our own version"), **the system shall** find out first which side we are, which of their positions we accept and which become ours, and whether we may reuse their wording (conv.template-drafting.r.edge-someone-elses-wording); and it shall read the form for its structure and the company's templates for its positions, and flag every clause that still favours them.
- Status: decided.
- Example legal-template.describe-run-the-steps.x.a-procurement-form-made-ours: Given Grace attaches a customer's "Procurement Terms.pdf". When she sends "Customers keep sending this procurement form; make our own version". Then Clavia asks which side we are, which of their positions to accept, and whether it may reuse their wording word for word; the reply lists every clause that still favours the customer under Please check; read back: reopening the chat shows the Please check list with each clause named.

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
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **read-cap**: [legal-template.describe-run-the-steps.r.case-known-type-we-dont-have](../part-3-templates/legal-template/describe-run-the-steps.md) · Case 1: a known type the company does not have (decided; answered: q.legal-template-how-many-signed-contracts-clavia-reads).
- **same-time**: [legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once](../part-3-templates/legal-template/describe-name-and-use-files.md). Given no template is named "Mutual NDA Template". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template; the one saved second is "Mutual NDA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, neither sees the other and both may be "Mutual NDA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both, each owned by its maker.
- **server-check**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- **time**: n/a, the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source).
- **who-may**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).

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

- [q.legal-template-describe-basis-gone](../part-3-templates/legal-template/describe-base-and-draft.md) (two-way door, answered): The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do? If no answer: it says the template is no longer available and asks Basis again.
- [q.legal-template-how-many-signed-contracts-clavia-reads](../part-3-templates/legal-template/describe-run-the-steps.md) (two-way door, answered): Research reads the company's signed contracts of the type ("Read 12 signed NDAs in the Repository"). A company may hold thousands. How many does one run read, and what does the step say past that? If no answer: the 50 most recently signed of the type that the person may open, and the step reads "Read 50 of 312 signed NDAs".

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
