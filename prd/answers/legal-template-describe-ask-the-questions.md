---
id: book.answer-legal-template-describe-ask-the-questions
kind: generated
title: What happens when someone does this: Ask the questions a described template needs
status: generated
---

# What happens when: Ask the questions a described template needs

Action `legal-template.describe-ask-the-questions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-ask-the-questions.md](../part-3-templates/legal-template/describe-ask-the-questions.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Choose what a described template is based on, and draft it.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, the first half of Describe's step 3, which points become question cards, how many come at once, which must be answered and what comes before the first card, is an action of its own, started in the same run by legal-template.describe-base-and-draft.

(from [part-3-templates/legal-template/describe-ask-the-questions.md](../part-3-templates/legal-template/describe-ask-the-questions.md))

## 2. Rules it follows

#### legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items · The questions are the plan's To decide items, plus Kind, Our side, Basis and Stance
**When** Describe asks, **the system shall** ask the **To decide** items of its plan (conv.template-drafting.r.the-plan-is-made-but-not-shown), plus Kind, Our side, Basis and Stance when they are needed, at most four on a card at once and the rest in the next round; every point of the type that the evidence settles goes into the plan with no question, and only what the evidence does not settle is asked; Clavia chooses the questions itself, from its legal knowledge of the contract type and its research, within legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked and the rules after it.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".
- Example legal-template.describe-use-the-question-sets.x.questions-mutual-nda: Given a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides. When Clavia asks its questions. Then 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do; "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change; 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field; 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field; read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party.

#### legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked · Only positions set once for every deal are asked; never deal values
**When** Describe chooses its questions, **the system shall** ask only about positions the company sets once for every deal (governing law, liability cap, renewal, confidentiality period and the like), and never about a deal's own values (the other party, the fee, dates): those are fields.
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-msa: Given an MSA is asked for, or an "agreement" with no clearer kind. When Clavia asks its questions. Then 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field; 2, Governing law; 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field; no question asks the customer's name or the fee; read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field.

#### legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most · At most four at a time, the ones that change the wording most
**When** Describe asks, **the system shall** ask at most four questions at a time, Kind, Our side, Basis and Stance counted among the four, choosing the positions that change the wording most for that type; if more are needed it asks another round, with no cap on how many there are in all, and it never drafts until the ask is clear (chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear).
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-dpa: Given Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too. When Clavia asks its questions. Then the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours; 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States; 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay; read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause.

#### legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered · Direction and role questions must be answered; the rest may be skipped
**When** Describe asks a question about direction or role (who shares, which side we are), **the system shall** mark it needed, so it cannot be skipped by Skip or by typed words; every other question may be skipped, and a skipped value stays a field (conv.template-drafting.r.a-skipped-value-stays-a-field).
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-mutual-nda: Given a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides. When Clavia asks its questions. Then 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do; "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change; 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field; 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field; read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party.
- Example legal-template.describe-ask-the-questions.x.skip-typed-on-who-shares: Given the card shows Who shares, then Governing law and Confidentiality. When Grace types "just draft it". Then Governing law and Confidentiality are skipped and stay fields; Who shares stays, and Clavia says "I need this one before I can draft it."; read back: reopening the chat shows the Who shares card still waiting.

#### legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field · A value question: Recommended with its basis, two or three alternatives, and Leave it as a field
**When** Describe asks a value question, **the system shall** offer a **Recommended** answer with its basis written in the message above the card (company templates, signed contracts, market samples or the law: conv.template-drafting.r.the-basis-is-written-above-the-card), two or three alternatives, and **Leave it as a field**; with no basis, the card shows no Recommended and says why (conv.template-drafting.r.weak-evidence-means-a-question).
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-msa: Given an MSA is asked for, or an "agreement" with no clearer kind. When Clavia asks its questions. Then 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field; 2, Governing law; 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field; no question asks the customer's name or the fee; read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field.
- Example legal-template.describe-run-the-steps.x.a-poc-agreement: Given Grace asks for "A PoC agreement"; the company keeps no such template. When Describe runs. Then step 1, the card reads "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" with Yes and Something else; step 2, research reads 3 signed pilot agreements in the Repository, 4 market PoC agreements and the company's MSA v6; step 3, the plan, which no message shows, holds Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data; Clavia says in one line what it read, and after drafting the reply names each of these sections under Built from your answers or Added beyond your answers; step 4, the questions are Free or paid? · How long? (30, 60 or 90 days, Recommended from what most of the signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?; step 5, had nothing reliable been found, Clavia would say so and ask how to go on (kind.template-card.nothing-reliable-found); read back: the template beside the chat after a reload is "PoC agreement", type Other, Draft v1, with the sections of the plan.

#### legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question · One line on what research found comes just before the first question; the plan is not posted
**When** Describe is about to ask its first question, **the system shall** have Clavia say in one line what its research found and what the draft will start from, then the count line, the basis lines and the card; it never posts the plan (conv.template-drafting.r.the-plan-is-made-but-not-shown), whose lists the person sees once, in the reply after drafting.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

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
- **empty-input**: [legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered](../part-3-templates/legal-template/describe-ask-the-questions.md) · Direction and role questions must be answered; the rest may be skipped (decided).
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once](../part-3-templates/legal-template/describe-name-and-use-files.md). Given no template is named "Mutual NDA Template". When Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second. Then each gets its own template; the one saved second is "Mutual NDA Template (2)" when the first was already saved under its name (conv.template-drafting.r.what-counts-as-a-taken-name); if both are saved at the very same moment, neither sees the other and both may be "Mutual NDA Template"; whichever is published second is then refused at Publish until it is renamed (legal-template.c.name-is-free); read back: the Templates list after a reload shows both, each owned by its maker.
- **server-check**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- **time**: n/a, the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source).
- **who-may**: [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording](../part-3-templates/legal-template/describe-base-and-draft.md) · A basis copies the published wording and fields; the original is untouched (decided).
- [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting](../part-3-templates/legal-template/describe-base-and-draft.md) · The basis template is archived or deleted before the draft is made (decided; answered: q.legal-template-describe-basis-gone).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [legal-template.start-describing.r.who-may](../part-3-templates/legal-template/start-describing.md) · Only a Legal role may describe a template (decided).
- [conv.template-drafting.r.every-reason-has-a-source](../conventions/template-drafting.md) · Every reason has a source (decided).

## 10. Open questions on the way

- [q.legal-template-describe-basis-gone](../part-3-templates/legal-template/describe-base-and-draft.md) (two-way door, answered): The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do? If no answer: it says the template is no longer available and asks Basis again.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
