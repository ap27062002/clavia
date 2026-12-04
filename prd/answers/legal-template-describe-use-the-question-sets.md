---
id: book.answer-legal-template-describe-use-the-question-sets
kind: generated
title: What happens when someone does this: Use Describe's question sets, and what their answers set
status: generated
---

# What happens when: Use Describe's question sets, and what their answers set

Action `legal-template.describe-use-the-question-sets`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe-use-the-question-sets.md](../part-3-templates/legal-template/describe-use-the-question-sets.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Ask the questions a described template needs.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-describe, the second half of Describe's step 3, the worked question sets and what a one-way NDA, a DPA role, a delivery answer or a bare agreement sets in the wording, is an action of its own, started in the same run by legal-template.describe-ask-the-questions.

(from [part-3-templates/legal-template/describe-use-the-question-sets.md](../part-3-templates/legal-template/describe-use-the-question-sets.md))

## 2. Rules it follows

#### legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked · A point the description already answers is not asked
**When** the description already answers a question (it says "mutual", names the law, gives the cap), **the system shall** not ask it, and take the description's answer.
- Status: decided.
- Example legal-template.start-describing.x.a-mutual-nda-from-the-create-page: Given Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open. When Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. Then a new chat opens with her words as its first message; the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"; Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"; Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"; the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."; "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set); read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)".

#### legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples · The question sets are worked examples given to Clavia, not a fixed list
**When** Describe chooses its questions for a type, **the system shall** be guided by the question sets of section 3 (Kind, a kind outside the contract types, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal, Other), given to Clavia as worked examples and never followed as a fixed list; a type with no example (one a Legal Admin added in Settings) gets questions Clavia chooses by the same rules.
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-kind: Given the kind is unclear from the ask. When Clavia asks Kind (needed; asked only when the kind is unclear). Then the card asks "What kind of document should it be?"; the options are the company's most used contract types, up to four, and Something else, whose typed words are used as the kind; read back: reopening the chat shows the Kind answer as the person's message, "Kind: <answer>".
- Example legal-template.describe-use-the-question-sets.x.questions-mutual-nda: Given a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides. When Clavia asks its questions. Then 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do; "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change; 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field; 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field; read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party.
- Example legal-template.describe-use-the-question-sets.x.questions-one-way-nda: Given a One-way NDA is asked for. When Clavia asks its questions. Then 1, Who discloses (needed, fixed choice), "Which side shares confidential information?": We do (Recommended) · They do; 2, Governing law, as for the Mutual NDA; 3, Confidentiality, as for the Mutual NDA, with Five years Recommended; read back: reopening the chat shows the three answers as the person's message, one line each.
- Example legal-template.describe-use-the-question-sets.x.questions-msa: Given an MSA is asked for, or an "agreement" with no clearer kind. When Clavia asks its questions. Then 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field; 2, Governing law; 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field; no question asks the customer's name or the fee; read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field.
- Example legal-template.describe-use-the-question-sets.x.questions-dpa: Given Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too. When Clavia asks its questions. Then the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours; 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States; 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay; read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause.
- Example legal-template.describe-use-the-question-sets.x.questions-sow: Given an SoW is asked for (an example not in the design; its options use the positions the design holds for services work). When Clavia asks its questions and drafts. Then 1, Sits under, "Which agreement does it sit under?": Our master services agreement (Recommended), so the SoW refers to it, with a field for its name and date, and leaves liability, IP and governing law to it · It stands alone, so the SoW carries its own liability, IP, warranty and governing law sections, governing law as a field; 2, Fees, "How are the fees charged?": Time and materials, invoiced monthly in arrears (Recommended) · A fixed fee, invoiced at each milestone · Leave it as a field; 3, Acceptance, "How are deliverables accepted?": Accepted unless rejected in writing within 10 business days (Recommended) · Only on written sign-off · Leave it as a field; always written in, changed in chat if needed: any change to scope needs a written change order signed by both sides; invoices are payable within 30 days; always fields: Customer, SoW start date, End date, Services and deliverables, Milestones, Fees or rates, Project contacts on each side, and, when it sits under the MSA, MSA name and MSA date; standalone only: the provider keeps its existing IP and the customer owns what is made for it once paid; non-conforming services reported within 30 days are re-performed; liability is capped at the fees paid under the SoW; read back: for "It stands alone", the template after a reload has its own liability, IP, warranty and governing law sections and a Governing law field.
- Example legal-template.describe-use-the-question-sets.x.questions-order-form: Given an Order Form is asked for. When Clavia asks its questions. Then 1, Billing, "How are fees billed?": Annually in advance (Recommended) · Quarterly in advance · Monthly in arrears · Leave it as a field; 2, Governing law; read back: with Billing answered "Quarterly in advance", the wording after a reload reads quarterly in advance.
- Example legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal: Given a Notice of Non-renewal is asked for. When Clavia asks Delivery, "How is the notice sent?": By email and by post (Recommended) · By post only · By email only, and Grace picks By post only. Then the notice's delivery line reads that it is sent by post only; read back: the template's wording after a reload has the delivery line by post only.
- Example legal-template.describe-use-the-question-sets.x.questions-other: Given a kind outside the company's contract types is asked for. When Clavia asks its questions. Then 1, Other side, "Who is it with?": Customers · Suppliers · Partners · Employees · Something else; the answer sets which side the wording protects; 2, Governing law; read back: with Suppliers picked, the wording after a reload protects us as the buyer.

#### legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda · "Only we do" or "Only they do" makes a One-way NDA, in type and wording
**When** the answer to **Who shares** on a Mutual NDA is "Only we do" or "Only they do", **the system shall** make the template a **One-way NDA** in its type and in its wording, with the right side as the discloser (we disclose, or they disclose), not only in its name.
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-mutual-nda: Given a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides. When Clavia asks its questions. Then 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do; "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change; 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field; 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field; read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party.

#### legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller · The DPA role answer sets Processor and Controller throughout
**When** the answer to **Our role** on a DPA is given, **the system shall** set who is the Processor and who is the Controller everywhere in the wording from it: we are the Processor for "The processor: we hold customers' data", the Controller for "The controller: a supplier holds ours".
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-dpa: Given Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too. When Clavia asks its questions. Then the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours; 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States; 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay; read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause.

#### legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states · "us" in "for us" is not the United States
**When** Describe reads the hosting region from the ask, **the system shall** take "The United States" only from words that name it, and never from the word "us" (as in "for us").
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-dpa: Given Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too. When Clavia asks its questions. Then the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours; 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States; 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay; read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause.

#### legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in · The Delivery answer of a Notice of Non-renewal is written in
**When** the answer to **Delivery** on a Notice of Non-renewal is given, **the system shall** write it into the notice's delivery line.
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal: Given a Notice of Non-renewal is asked for. When Clavia asks Delivery, "How is the notice sent?": By email and by post (Recommended) · By post only · By email only, and Grace picks By post only. Then the notice's delivery line reads that it is sent by post only; read back: the template's wording after a reload has the delivery line by post only.

#### legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa · An "agreement" with no clearer kind takes the MSA set
**When** the ask says only "agreement", with no clearer kind, **the system shall** take the MSA question set as its default.
- Status: decided.
- Example legal-template.describe-use-the-question-sets.x.questions-msa: Given an MSA is asked for, or an "agreement" with no clearer kind. When Clavia asks its questions. Then 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field; 2, Governing law; 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field; no question asks the customer's name or the fee; read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field.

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

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
