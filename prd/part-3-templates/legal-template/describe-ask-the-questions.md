---
id: legal-template.describe-ask-the-questions
kind: action
thing: legal-template
verb: domain
title: Ask the questions a described template needs
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.describe-base-and-draft]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.the-questions-are-the-to-decide-items -> legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe.r.only-positions-set-once-are-asked -> legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe.r.the-four-that-change-the-wording-most -> legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe.r.direction-questions-must-be-answered -> legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field -> legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe.r.the-plan-comes-before-the-first-question -> legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question, legal-template.describe.x.skip-typed-on-who-shares -> legal-template.describe-ask-the-questions.x.skip-typed-on-who-shares, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question -> legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question]
---

# Ask the questions a described template needs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-ask-the-questions.md](../../answers/legal-template-describe-ask-the-questions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, the first half of Describe's step 3, which points become question cards, how many come at once, which must be answered and what comes before the first card, is an action of its own, started in the same run by legal-template.describe-base-and-draft.

## 2. Rules

### Step 3: the questions

#### legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items · The questions are the plan's To decide items, plus Kind, Our side, Basis and Stance
**When** Describe asks, **the system shall** ask the **To decide** items of its plan (conv.template-drafting.r.the-plan-is-made-but-not-shown), plus Kind, Our side, Basis and Stance when they are needed, at most four on a card at once and the rest in the next round; every point of the type that the evidence settles goes into the plan with no question, and only what the evidence does not settle is asked; Clavia chooses the questions itself, from its legal knowledge of the contract type and its research, within legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked and the rules after it.

```rule
id: legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.describe-use-the-question-sets.x.questions-mutual-nda]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "If more than 4 our needed we can do that in the next round"
  - pm:request-2026-11-26-templates.md "plus Kind, Our side, Basis and Stance when needed."
  - pm:request-2026-11-26-templates.md "Every point of the type (§B2.10) that the evidence settles goes into the plan without a question; only what the evidence does not settle is asked."
  - pm:request-2026-11-26-templates.md "from its legal knowledge of the contract type and its research, within these rules:"
```

#### legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked · Only positions set once for every deal are asked; never deal values
**When** Describe chooses its questions, **the system shall** ask only about positions the company sets once for every deal (governing law, liability cap, renewal, confidentiality period and the like), and never about a deal's own values (the other party, the fee, dates): those are fields.

```rule
id: legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "(governing law, liability cap, renewal, confidentiality period…). Never about deal values (the other party, the fee, dates): those are fields."
```

#### legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most · At most four at a time, the ones that change the wording most
**When** Describe asks, **the system shall** ask at most four questions at a time, Kind, Our side, Basis and Stance counted among the four, choosing the positions that change the wording most for that type; if more are needed it asks another round, with no cap on how many there are in all, and it never drafts until the ask is clear (chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear).

```rule
id: legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most
ears: event
uses: [legal-template.f.type]
cases: [too-many]
states: []
status: decided
decision: dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-dpa]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "No total limit (Recommended)"
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "Up to 4 on a card at once. If more are needed, Clavia asks them in the next round, as many rounds as needed."
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "If more than 4 our needed we can do that in the next round"
  - pm:request-2026-11-26-templates.md "(Kind, Our side, Basis and Stance included), choosing the positions that change the wording most for that type. If more are needed, ask another round. Never draft until the ask is clear."
```

#### legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered · Direction and role questions must be answered; the rest may be skipped
**When** Describe asks a question about direction or role (who shares, which side we are), **the system shall** mark it needed, so it cannot be skipped by Skip or by typed words; every other question may be skipped, and a skipped value stays a field (conv.template-drafting.r.a-skipped-value-stays-a-field).

```rule
id: legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered
ears: event
uses: [legal-template.f.field-list]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-mutual-nda, legal-template.describe-ask-the-questions.x.skip-typed-on-who-shares]
sources:
  - pm:request-2026-11-26-templates.md "(who shares, which side we are) must be answered; all others can be skipped."
```

#### legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field · A value question: Recommended with its basis, two or three alternatives, and Leave it as a field
**When** Describe asks a value question, **the system shall** offer a **Recommended** answer with its basis written in the message above the card (company templates, signed contracts, market samples or the law: conv.template-drafting.r.the-basis-is-written-above-the-card), two or three alternatives, and **Leave it as a field**; with no basis, the card shows no Recommended and says why (conv.template-drafting.r.weak-evidence-means-a-question).

```rule
id: legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-use-the-question-sets.x.questions-msa, legal-template.describe-run-the-steps.x.a-poc-agreement]
sources:
  - pm:request-2026-11-26-templates.md "answer with its basis (company templates, signed contracts, market samples or the law — §B2.4), two or three alternatives, and"
  - pm:request-2026-11-26-templates.md "With no basis, there is no Recommended, and the card says why."
```

#### legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question · One line on what research found comes just before the first question; the plan is not posted
**When** Describe is about to ask its first question, **the system shall** have Clavia say in one line what its research found and what the draft will start from, then the count line, the basis lines and the card; it never posts the plan (conv.template-drafting.r.the-plan-is-made-but-not-shown), whose lists the person sees once, in the reply after drafting.

```rule
id: legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question
ears: event
uses: [legal-template.f.conversation, conv.template-drafting.r.the-plan-is-made-but-not-shown]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "After research it says in one line what it found, then asks on the card."
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "this way things dont seem repeated"
```

## 3. Examples

```example
id: legal-template.describe-ask-the-questions.x.skip-typed-on-who-shares
rules: [legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered]
case: empty-input
states: []
given:
  - the card shows Who shares, then Governing law and Confidentiality
when: Grace types "just draft it"
then:
  - Governing law and Confidentiality are skipped and stay fields; Who shares stays, and Clavia says "I need this one before I can draft it."
  - read back: reopening the chat shows the Who shares card still waiting
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-ask-the-questions.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-ask-the-questions.k.copy | copy | n/a: Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-ask-the-questions.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-ask-the-questions.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.describe-ask-the-questions.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-ask-the-questions.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-ask-the-questions.k.empty-input | empty-input | legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered |
| legal-template.describe-ask-the-questions.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-ask-the-questions.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-ask-the-questions.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions
None of its own.
