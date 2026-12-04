---
id: legal-template.describe-run-the-steps
kind: action
thing: legal-template
verb: domain
title: Run Describe's six steps, and work out its case
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.start-describing]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.runs-all-six-steps -> legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe.r.the-working-steps-of-describe -> legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe.r.case-known-type-we-dont-have -> legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe.r.case-unfamiliar-type -> legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe.r.case-new-business-line -> legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe.r.case-precedent-plus-changes -> legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe.r.case-other-sides-form -> legal-template.describe-run-the-steps.r.case-other-sides-form, legal-template.describe.x.a-poc-agreement -> legal-template.describe-run-the-steps.x.a-poc-agreement, legal-template.describe.x.managed-services-customer-agreement -> legal-template.describe-run-the-steps.x.managed-services-customer-agreement, legal-template.describe.x.a-consultancy-version-of-the-uk-services-agreement -> legal-template.describe-run-the-steps.x.a-consultancy-version-of-the-uk-services-agreement, legal-template.describe.x.a-procurement-form-made-ours -> legal-template.describe-run-the-steps.x.a-procurement-form-made-ours, legal-template.describe.k.read-cap -> legal-template.describe-run-the-steps.k.read-cap]
---

# Run Describe's six steps, and work out its case

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-run-the-steps.md](../../answers/legal-template-describe-run-the-steps.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, how Describe thinks (its six steps, the working steps it shows, and the cases it works out first) is an action of its own, run by legal-template.start-describing.

## 2. Rules

### How Describe thinks: the six steps and the cases

#### legal-template.describe-run-the-steps.r.runs-all-six-steps · Describe runs all six steps
**When** Describe runs, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps in order: understand, research, plan, decide, draft and check, each shown as it happens in the working steps.

```rule
id: legal-template.describe-run-the-steps.r.runs-all-six-steps
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Describe runs all six steps of §B2: understand, research, plan, decide, draft, check."
  - pm:request-2026-11-26-templates.md "B2.1 Six steps: Describe · All six"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.describe-run-the-steps.r.the-working-steps-of-describe · The working steps Describe shows
**While** Describe runs, **the system shall** show these working steps, in this order, each with its result after a middle dot (conv.template-drafting.r.working-steps-name-what-and-the-result): "Read what you asked for"; with files, "Read <file>" for one or "Read N files" for more; "Looked through your templates · <name> vN", or "Looked through your templates · none of this kind"; the research of conv.template-drafting.r.sources-rank-in-this-order, one step per thing read ("Read N signed <type>s in the Repository", "Read N market samples", "Read <law>"); "Planned N sections"; then "Based on <name> vN" when a company template is the basis, or "Drafted N sections" when not; and last "Marked N fields to fill in".

```rule
id: legal-template.describe-run-the-steps.r.the-working-steps-of-describe
ears: state
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Read what you asked for"
  - pm:request-2026-11-26-templates.md "Looked through your templates · <name> vN"
  - pm:request-2026-11-26-templates.md "then the research of §B2.3 ("
  - pm:request-2026-11-26-templates.md "Planned N sections"
  - pm:request-2026-11-26-templates.md "Marked N fields to fill in"
```

#### legal-template.describe-run-the-steps.r.case-known-type-we-dont-have · Case 1: a known type the company does not have
**When** the ask is for a known type of document the company has no template of ("A mutual NDA for our sales team"), **the system shall** find out first who will use it (only legal, or the business filling it in on its own), which side we are, the law and the language, and the company's positions on the main points of that type (conv.template-drafting.r.type-knowledge-is-worked-examples); and it shall read similar company templates (for style and boilerplate), signed contracts of the type, market samples and the law, in the rank of conv.template-drafting.r.sources-rank-in-this-order (the company's templates, then its signed contracts, then the law, then market samples); the case names what is read, not an order of its own. Of the signed contracts it reads the 20 newest of that type that the person can open, and when there are more the step says how many of how many it read ("Read 20 of 312 signed NDAs").

```rule
id: legal-template.describe-run-the-steps.r.case-known-type-we-dont-have
ears: event
uses: [legal-template.f.type, legal-template.f.jurisdiction, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: [q.legal-template-how-many-signed-contracts-clavia-reads]
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:answers.md "the 20 newest signed contracts of that type the person can open; the step reads Read 20 of 312 signed NDAs"
  - pm:request-2026-11-26-templates.md "Who will use it (legal only, or the business fills it in) · which side we are · law and language · our positions on the main points (§B2.10)"
  - pm:request-2026-11-26-templates.md "Similar company templates (style, boilerplate), signed contracts of the type, market samples, the law"
  - pm:request-2026-11-26-templates.md "then reads the evidence, in the order of §B2.3"
```

#### legal-template.describe-run-the-steps.r.case-unfamiliar-type · Case 2: an unfamiliar or new type
**When** the ask is for an unfamiliar or new type ("A PoC agreement", "licensing our training data to AI developers"), **the system shall** find out first what the document is, confirmed with the person on the **Is this what you mean?** card (kind.template-card.is-that-what-you-mean), what moves under it, who pays and the main risks, any example the person has, the closest template the company keeps, and which rules the person thinks apply; and it shall read the closest company template and the person's examples, search the web only if the person agrees, and flag every point that has no source.

```rule
id: legal-template.describe-run-the-steps.r.case-unfamiliar-type
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe-run-the-steps.x.a-poc-agreement]
sources:
  - pm:request-2026-11-26-templates.md "What the document is (confirmed with the person) · what moves, who pays, the main risks · any example they have · the closest template we keep · which rules they think apply"
  - pm:request-2026-11-26-templates.md "The closest company template, the person's examples, web research only if the person agrees; every point without a source flagged"
```

#### legal-template.describe-run-the-steps.r.case-new-business-line · Case 3: a new business line, product or market
**When** the ask is a template for a new business line, product or market ("Customer agreement for our new managed services"), **the system shall** find out first how it differs from what the company sells today, whether it is a new template or an addition to one the company keeps, whether the customers are businesses or consumers, where it is sold, the pricing model, and any regulated activity; and it shall read the company's existing main agreement and its schedules, the person's description, and the law.

```rule
id: legal-template.describe-run-the-steps.r.case-new-business-line
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe-run-the-steps.x.managed-services-customer-agreement]
sources:
  - pm:request-2026-11-26-templates.md "How it differs from what we sell today · a new template, or an addition to an existing one · business or consumer customers · where it's sold · pricing model · any regulated activity"
  - pm:request-2026-11-26-templates.md "Our existing main agreement and its schedules, the person's description, the law"
```

#### legal-template.describe-run-the-steps.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes
**When** the ask gives a template or precedent and asks for changes to it, in Describe with a file attached ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** find out first which parts stay and which change, the exact changes, whether the result is a new template or a replacement, and anything in the ask that conflicts with the precedent; and it shall read the precedent and the ask. The same case asked in a template's own conversation is legal-template.rework-change-what-it-says.r.case-precedent-plus-changes.

```rule
id: legal-template.describe-run-the-steps.r.case-precedent-plus-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe-run-the-steps.x.a-consultancy-version-of-the-uk-services-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent"
  - pm:request-2026-11-26-templates.md "B2.2 The cases Clavia handles: 7 · **A template or precedent plus changes** (Describe with a file, or Edit with Chat)"
```

#### legal-template.describe-run-the-steps.r.case-other-sides-form · Case 8: the other side's form, turned into ours
**When** the ask attaches the other side's form and asks for the company's own version of it ("Customers keep sending this procurement form; make our own version"), **the system shall** find out first which side we are, which of their positions we accept and which become ours, and whether we may reuse their wording (conv.template-drafting.r.edge-someone-elses-wording); and it shall read the form for its structure and the company's templates for its positions, and flag every clause that still favours them.

```rule
id: legal-template.describe-run-the-steps.r.case-other-sides-form
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe-run-the-steps.x.a-procurement-form-made-ours]
sources:
  - pm:request-2026-11-26-templates.md "Which side we are · which of their positions we accept and which become ours · whether we may reuse their wording"
  - pm:request-2026-11-26-templates.md "The form for structure; our templates for positions; every clause that still favours them flagged"
```

## 3. Examples

```example
id: legal-template.describe-run-the-steps.x.a-poc-agreement
rules: [legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - Grace asks for "A PoC agreement"; the company keeps no such template
when: Describe runs
then:
  - step 1, the card reads "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" with Yes and Something else
  - step 2, research reads 3 signed pilot agreements in the Repository, 4 market PoC agreements and the company's MSA v6
  - step 3, the plan, which no message shows, holds Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data; Clavia says in one line what it read, and after drafting the reply names each of these sections under Built from your answers or Added beyond your answers
  - step 4, the questions are Free or paid? · How long? (30, 60 or 90 days, Recommended from what most of the signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?
  - step 5, had nothing reliable been found, Clavia would say so and ask how to go on (kind.template-card.nothing-reliable-found)
  - read back: the template beside the chat after a reload is "PoC agreement", type Other, Draft v1, with the sections of the plan
proof: none
```

```example
id: legal-template.describe-run-the-steps.x.managed-services-customer-agreement
rules: [legal-template.describe-run-the-steps.r.case-new-business-line]
case: happy
states: [legal-template.s.draft]
given:
  - the company keeps "Customer MSA" v6 with a Pricing schedule
when: Grace asks for "Customer agreement for our new managed services"
then:
  - Clavia reads Customer MSA v6 and its schedules, her description and the law
  - it asks how managed services differ from what is sold today, whether this is a new template or an addition to Customer MSA, business or consumer customers, where it is sold, the pricing model, and any regulated activity, at most four at a time
  - read back: reopening the chat shows the questions and Grace's answers as her messages
proof: none
```

```example
id: legal-template.describe-run-the-steps.x.a-consultancy-version-of-the-uk-services-agreement
rules: [legal-template.describe-run-the-steps.r.case-precedent-plus-changes]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "UK Services Agreement.docx"
when: she sends "Take our UK services agreement and make a consultancy version with milestone payments and no service levels"
then:
  - Clavia reads the precedent and the ask, and asks which parts stay, the exact changes, and whether this is a new template or a replacement
  - it says that "no service levels" conflicts with clause 7 of the precedent, which ties fees to service credits, and asks how to handle it
  - read back: after the reply, the new draft beside the chat has milestone payments and no service levels section
proof: none
```

```example
id: legal-template.describe-run-the-steps.x.a-procurement-form-made-ours
rules: [legal-template.describe-run-the-steps.r.case-other-sides-form]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches a customer's "Procurement Terms.pdf"
when: she sends "Customers keep sending this procurement form; make our own version"
then:
  - Clavia asks which side we are, which of their positions to accept, and whether it may reuse their wording word for word
  - the reply lists every clause that still favours the customer under Please check
  - read back: reopening the chat shows the Please check list with each clause named
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-run-the-steps.k.read-cap | read-cap | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have |
| legal-template.describe-run-the-steps.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-run-the-steps.k.copy | copy | n/a: Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-run-the-steps.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-run-the-steps.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.describe-run-the-steps.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-run-the-steps.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-run-the-steps.k.empty-input | empty-input | legal-template.start-describing.r.send-opens-a-new-chat |
| legal-template.describe-run-the-steps.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-run-the-steps.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-run-the-steps.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions

```question
id: q.legal-template-how-many-signed-contracts-clavia-reads
blocks: [legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, conv.template-drafting.r.signed-contracts-when-and-how]
ask: Research reads the company's signed contracts of the type ("Read 12 signed NDAs in the Repository"). A company may hold thousands. How many does one run read, and what does the step say past that?
options: [the 50 most recently signed of the type that the person may open, and the step reads "Read 50 of 312 signed NDAs" (recommended); all of them, however many; the 20 most recent]
default_if_no_answer: the 50 most recently signed of the type that the person may open, and the step reads "Read 50 of 312 signed NDAs"
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the 20 most recent the person may open, and the step reads "Read 20 of 312 signed NDAs" — pm:answers.md "the 20 newest signed contracts of that type the person can open; the step reads Read 20 of 312 signed NDAs". Decided by Hitansh Chandra, 2026-11-27
```
