---
id: legal-template.describe-use-the-question-sets
kind: action
thing: legal-template
verb: domain
title: Use Describe's question sets, and what their answers set
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.describe-ask-the-questions]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.an-answered-point-is-not-asked -> legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe.r.question-sets-are-worked-examples -> legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda -> legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe.r.our-dpa-role-sets-processor-and-controller -> legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe.r.us-is-not-the-united-states -> legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states, legal-template.describe.r.the-delivery-answer-is-written-in -> legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in, legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa -> legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa, legal-template.describe.x.questions-kind -> legal-template.describe-use-the-question-sets.x.questions-kind, legal-template.describe.x.questions-mutual-nda -> legal-template.describe-use-the-question-sets.x.questions-mutual-nda, legal-template.describe.x.questions-one-way-nda -> legal-template.describe-use-the-question-sets.x.questions-one-way-nda, legal-template.describe.x.questions-msa -> legal-template.describe-use-the-question-sets.x.questions-msa, legal-template.describe.x.questions-dpa -> legal-template.describe-use-the-question-sets.x.questions-dpa, legal-template.describe.x.questions-sow -> legal-template.describe-use-the-question-sets.x.questions-sow, legal-template.describe.x.questions-order-form -> legal-template.describe-use-the-question-sets.x.questions-order-form, legal-template.describe.x.questions-notice-of-non-renewal -> legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal, legal-template.describe.x.questions-other -> legal-template.describe-use-the-question-sets.x.questions-other]
---

# Use Describe's question sets, and what their answers set

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-use-the-question-sets.md](../../answers/legal-template-describe-use-the-question-sets.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, the second half of Describe's step 3, the worked question sets and what a one-way NDA, a DPA role, a delivery answer or a bare agreement sets in the wording, is an action of its own, started in the same run by legal-template.describe-ask-the-questions.

## 2. Rules

### Step 3: the questions

#### legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked · A point the description already answers is not asked
**When** the description already answers a question (it says "mutual", names the law, gives the cap), **the system shall** not ask it, and take the description's answer.

```rule
id: legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "A question is **not asked** when the description already answers it."
```

#### legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples · The question sets are worked examples given to Clavia, not a fixed list
**When** Describe chooses its questions for a type, **the system shall** be guided by the question sets of section 3 (Kind, a kind outside the contract types, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal, Other), given to Clavia as worked examples and never followed as a fixed list; a type with no example (one a Legal Admin added in Settings) gets questions Clavia chooses by the same rules.

```rule
id: legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-kind, legal-template.describe-use-the-question-sets.x.questions-mutual-nda, legal-template.describe-use-the-question-sets.x.questions-one-way-nda, legal-template.describe-use-the-question-sets.x.questions-msa, legal-template.describe-use-the-question-sets.x.questions-dpa, legal-template.describe-use-the-question-sets.x.questions-sow, legal-template.describe-use-the-question-sets.x.questions-order-form, legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal, legal-template.describe-use-the-question-sets.x.questions-other]
sources:
  - pm:request-2026-11-26-templates.md "The sets below are **examples** that guide Clavia (given to it as worked examples), not a fixed list."
  - pm:request-2026-11-26-templates.md "A type with no example here (one added in Settings) gets questions Clavia chooses by the same rules."
```

#### legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda · "Only we do" or "Only they do" makes a One-way NDA, in type and wording
**When** the answer to **Who shares** on a Mutual NDA is "Only we do" or "Only they do", **the system shall** make the template a **One-way NDA** in its type and in its wording, with the right side as the discloser (we disclose, or they disclose), not only in its name.

```rule
id: legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda
ears: event
uses: [legal-template.f.type, legal-template.f.blocks, legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "(type and wording, with the right side as discloser — fixes the design, which changed only the name)."
```

#### legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller · The DPA role answer sets Processor and Controller throughout
**When** the answer to **Our role** on a DPA is given, **the system shall** set who is the Processor and who is the Controller everywhere in the wording from it: we are the Processor for "The processor: we hold customers' data", the Controller for "The controller: a supplier holds ours".

```rule
id: legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-dpa]
sources:
  - pm:request-2026-11-26-templates.md "Sets who is Processor and Controller throughout (fixes the design, which asked and ignored it)."
```

#### legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states · "us" in "for us" is not the United States
**When** Describe reads the hosting region from the ask, **the system shall** take "The United States" only from words that name it, and never from the word "us" (as in "for us").

```rule
id: legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-dpa]
sources:
  - pm:request-2026-11-26-templates.md "no longer counts as the United States.)"
```

#### legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in · The Delivery answer of a Notice of Non-renewal is written in
**When** the answer to **Delivery** on a Notice of Non-renewal is given, **the system shall** write it into the notice's delivery line.

```rule
id: legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal]
sources:
  - pm:request-2026-11-26-templates.md "Written into the notice's delivery line (fixes the design, which ignored it)."
```

#### legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa · An "agreement" with no clearer kind takes the MSA set
**When** the ask says only "agreement", with no clearer kind, **the system shall** take the MSA question set as its default.

```rule
id: legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "(also the default for an"
```

## 3. Examples

```example
id: legal-template.describe-use-the-question-sets.x.questions-kind
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-read-the-ask.r.too-little-to-know-the-kind]
case: worked-example
states: []
given:
  - the kind is unclear from the ask
when: Clavia asks Kind (needed; asked only when the kind is unclear)
then:
  - the card asks "What kind of document should it be?"
  - the options are the company's most used contract types, up to four, and Something else, whose typed words are used as the kind
  - read back: reopening the chat shows the Kind answer as the person's message, "Kind: <answer>"
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-mutual-nda
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe-name-and-use-files.r.one-way-nda-names, legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items]
case: worked-example
states: []
given:
  - a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides
when: Clavia asks its questions
then:
  - 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do
  - "Only we do" makes a One-way NDA with us as discloser; "Only they do" makes one with them as discloser; both are named "One-way NDA Template" (a second one, "One-way NDA Template (2)"); type and wording both change
  - 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field
  - 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field
  - read back: after Only we do, the template's Details show Type One-way Non-Disclosure Agreement and its wording names us as the disclosing party
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-one-way-nda
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - a One-way NDA is asked for
when: Clavia asks its questions
then:
  - 1, Who discloses (needed, fixed choice), "Which side shares confidential information?": We do (Recommended) · They do
  - 2, Governing law, as for the Mutual NDA
  - 3, Confidentiality, as for the Mutual NDA, with Five years Recommended
  - read back: reopening the chat shows the three answers as the person's message, one line each
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-msa
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field]
case: worked-example
states: []
given:
  - an MSA is asked for, or an "agreement" with no clearer kind
when: Clavia asks its questions
then:
  - 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field
  - 2, Governing law
  - 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field
  - no question asks the customer's name or the fee
  - read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-dpa
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most]
case: worked-example
states: []
given:
  - Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too
when: Clavia asks its questions
then:
  - the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours
  - 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States
  - 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay
  - read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-sow
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - an SoW is asked for (an example not in the design; its options use the positions the design holds for services work)
when: Clavia asks its questions and drafts
then:
  - 1, Sits under, "Which agreement does it sit under?": Our master services agreement (Recommended), so the SoW refers to it, with a field for its name and date, and leaves liability, IP and governing law to it · It stands alone, so the SoW carries its own liability, IP, warranty and governing law sections, governing law as a field
  - 2, Fees, "How are the fees charged?": Time and materials, invoiced monthly in arrears (Recommended) · A fixed fee, invoiced at each milestone · Leave it as a field
  - 3, Acceptance, "How are deliverables accepted?": Accepted unless rejected in writing within 10 business days (Recommended) · Only on written sign-off · Leave it as a field
  - always written in, changed in chat if needed: any change to scope needs a written change order signed by both sides; invoices are payable within 30 days
  - always fields: Customer, SoW start date, End date, Services and deliverables, Milestones, Fees or rates, Project contacts on each side, and, when it sits under the MSA, MSA name and MSA date
  - standalone only: the provider keeps its existing IP and the customer owns what is made for it once paid; non-conforming services reported within 30 days are re-performed; liability is capped at the fees paid under the SoW
  - read back: for "It stands alone", the template after a reload has its own liability, IP, warranty and governing law sections and a Governing law field
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-order-form
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - an Order Form is asked for
when: Clavia asks its questions
then:
  - 1, Billing, "How are fees billed?": Annually in advance (Recommended) · Quarterly in advance · Monthly in arrears · Leave it as a field
  - 2, Governing law
  - read back: with Billing answered "Quarterly in advance", the wording after a reload reads quarterly in advance
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-notice-of-non-renewal
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in]
case: worked-example
states: []
given:
  - a Notice of Non-renewal is asked for
when: Clavia asks Delivery, "How is the notice sent?": By email and by post (Recommended) · By post only · By email only, and Grace picks By post only
then:
  - the notice's delivery line reads that it is sent by post only
  - read back: the template's wording after a reload has the delivery line by post only
proof: none
```

```example
id: legal-template.describe-use-the-question-sets.x.questions-other
rules: [legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types]
case: worked-example
states: []
given:
  - a kind outside the company's contract types is asked for
when: Clavia asks its questions
then:
  - 1, Other side, "Who is it with?": Customers · Suppliers · Partners · Employees · Something else; the answer sets which side the wording protects
  - 2, Governing law
  - read back: with Suppliers picked, the wording after a reload protects us as the buyer
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-use-the-question-sets.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-use-the-question-sets.k.copy | copy | n/a: Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-use-the-question-sets.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-use-the-question-sets.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.describe-use-the-question-sets.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-use-the-question-sets.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-use-the-question-sets.k.empty-input | empty-input | legal-template.start-describing.r.send-opens-a-new-chat |
| legal-template.describe-use-the-question-sets.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-use-the-question-sets.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-use-the-question-sets.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions
None of its own.
