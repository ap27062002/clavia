---
id: legal-template.extract-group-and-ask
kind: action
thing: legal-template
verb: domain
title: Group the contracts, and ask which wording to keep
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.extract-check-the-contracts]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.extract.r.the-grouping-card-is-always-shown -> legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown, legal-template.extract.r.same-four-make-one-template -> legal-template.extract-group-and-ask.r.same-four-make-one-template, legal-template.extract.r.the-plan-counts-contracts-per-section -> legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.extract.r.the-wording-question -> legal-template.extract-group-and-ask.r.the-wording-question, legal-template.extract.r.the-wording-options-show-wording-and-basis -> legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis, legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest -> legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest, legal-template.extract.r.something-else-is-followed-or-asked-once -> legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once, legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value -> legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value, legal-template.extract.x.a-tie-on-the-notice-period -> legal-template.extract-group-and-ask.x.a-tie-on-the-notice-period, legal-template.extract.x.the-northwind-one -> legal-template.extract-group-and-ask.x.the-northwind-one, legal-template.extract.k.time -> legal-template.extract-group-and-ask.k.time]
---

# Group the contracts, and ask which wording to keep

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-extract-group-and-ask.md](../../answers/legal-template-extract-group-and-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-extract, the grouping card, the plan that counts contracts per section, the wording question and the blanks card are one action, started in the same run by legal-template.extract-check-the-contracts.

## 2. Rules

### The grouping card

#### legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown · Extract always shows the grouping card first, even for one template
**When** Extract has checked the contracts, **the system shall** always show the grouping card (conv.template-drafting.x.the-grouping-card) before anything is built, even when there is one contract and one template, so the person can check the left-out list and the grouping.

```rule
id: legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.the-acme-supply-agreement, legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "The same card as §B8.3, always shown before anything is built (even for one template, so the left-out list and the grouping can be checked)."
```

#### legal-template.extract-group-and-ask.r.same-four-make-one-template · Contracts that share type, language, jurisdiction and side make one template
**When** Extract groups the contracts, **the system shall** put contracts with the same contract type, language, jurisdiction and side into one template, since they are compared to make it; a difference in any of the four makes another template (conv.template-drafting.r.what-makes-separate-templates).

```rule
id: legal-template.extract-group-and-ask.r.same-four-make-one-template
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Contracts with the same contract type, language, jurisdiction and side make one template."
  - pm:request-2026-11-26-templates.md "contracts with the same four are grouped, since they are compared to make one template."
```

### The plan and the questions

#### legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section · The plan says how many contracts have each section
**When** the grouping is confirmed, **the system shall**, for each template, research market samples and the law of its jurisdiction besides the contracts, make the plan without posting it (conv.template-drafting.r.the-plan-is-made-but-not-shown), say in one line what it read, and give each item how many contracts have it, as its source, shown after the dash in the reply after drafting (conv.template-drafting.r.the-plan-sources): an In item "— in all 3 contracts" or "— in 2 of 3", and a section in none of them under To decide, offered as **+ Add**, a decision, with what it rests on: "— in none of them; 3 market MSAs read", or "— in none of them; standard drafting, no sample read" if Clavia read no market sample (conv.template-drafting.r.market-wording-only-when-samples-were-read); then ask, each only when it applies and at most four at a time, the wording question, the new-or-version question (legal-template.take-a-new-version-from-a-file) and the shape cards (conv.template-drafting.r.shape-is-asked-only-when-clavia-cannot-tell: language, jurisdiction, clause numbering, schedules).

```rule
id: legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-11-26-templates.md "Its items also say how many contracts have each section:"
  - pm:request-2026-11-26-templates.md "(offered as **+ Add**, a decision). Then, each only when it applies, at most four at a time (shape cards of §B3.4 group 6 included):"
  - pm:request-2026-12-01-templates-plan-status-and-source.md "**Every section has exactly one status:** In · To decide (asked next) · Leaving out (with the reason)."
  - pm:request-2026-12-01-templates-plan-status-and-source.md "market sample wording may be used only when samples were actually read in this run; otherwise the source says "
```

#### legal-template.extract-group-and-ask.r.the-wording-question · The wording question: which wording to keep where the signed versions differ
**When** a template has more than one contract, their wording differs, and the note did not settle it, **the system shall** ask "Where the signed versions differ, which wording should <template> keep?" (kind.template-card.which-wording), a question that may be skipped and that takes Something else.

```rule
id: legal-template.extract-group-and-ask.r.the-wording-question
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-check-the-contracts.x.most-recent-wording-by-note]
sources:
  - pm:request-2026-11-26-templates.md "when a template has more than one contract, their wording differs, and the note did not settle it. Can be skipped; Something else allowed."
  - pm:request-2026-11-26-templates.md "Where the signed versions differ, which wording should <template> keep?"
```

#### legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis · The wording options, each with its wording and basis
**When** Extract asks the wording question, **the system shall** offer What most of them agreed (Recommended), The most recently signed, and Market standard, each showing its wording and its basis ("12 months of fees — 2 of 3 contracts"; "Market standard — 3 of 4 samples"), Market standard being left out when Clavia could not read market samples and the person chose Draft from standard drafting (conv.template-drafting.r.market-wording-only-when-samples-were-read); with one difference it asks one card, and with several in one template it asks one card for all of them, each row with its own choice.

```rule
id: legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "What most of them agreed (Recommended) · The most recently signed · Market standard. Each option shows its wording and basis"
  - pm:request-2026-12-01-templates-plan-status-and-source.md "It never drafts silently without them."
  - pm:request-2026-11-26-templates.md "one card per difference, or one card for all differences in a template when there are several, each row with its own choice."
```

#### legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest · Skipped means what most agreed; a tie goes to the most recently signed
**When** the wording question is skipped, **the system shall** keep what most of the contracts agreed; **when** the contracts tie, it shall keep the most recently signed of the tied ones and say so in the reply. This holds for every template built from precedents, the chat job included, over the older rule that such a template follows the newest contract (plan §A Q4(b)).

```rule
id: legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest
ears: event
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-group-and-ask.x.a-tie-on-the-notice-period, legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Skipped → what most of them agreed. A tie → the most recently signed of the tied ones; the reply says so."
  - pm:request-2026-11-26-templates.md "part-1's canvas rule that a template from precedents follows the newest one:"
```

#### legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once · Something else is followed where Clavia can, or asked once more
**When** the person answers the wording question with Something else, **the system shall** follow their words where it can ("the Northwind one" → that contract's wording), and otherwise ask once more.

```rule
id: legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-group-and-ask.x.the-northwind-one]
sources:
  - pm:request-2026-11-26-templates.md "the person's words are followed where Clavia can"
  - pm:request-2026-11-26-templates.md "otherwise it asks once more."
```

### The blanks card

#### legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value · A blanks row shows the first contract's value, and +N for the others
**When** Extract shows the blanks card, **the system shall** show one group per template, each row with the value from the template's first contract and, when the other contracts differ, `+N` with "Also <other contracts' values>" on hover; values of group A ticked and of group B unticked (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group).

```rule
id: legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Each row shows the value from the first contract;"
  - pm:request-2026-11-26-templates.md "As §B8.6, one group per template."
```

## 3. Examples

```example
id: legal-template.extract-group-and-ask.x.a-tie-on-the-notice-period
rules: [legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest]
case: empty-input
states: [legal-template.s.draft]
given:
  - of four signed MSAs, two say 30 days' notice and two say 60 days; the newest of them, Brightwell, says 60
when: Grace skips the wording question
then:
  - the notice period is 60 days, and the reply says it was a tie and the most recently signed was kept
  - read back: the template's wording after a reload reads 60 days
proof: none
```

```example
id: legal-template.extract-group-and-ask.x.the-northwind-one
rules: [legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once]
case: bad-input
states: [legal-template.s.draft]
given:
  - the wording card shows the Liability cap row
when: Grace types "the Northwind one", and on the Indemnity row "whatever is fairest"
then:
  - Liability cap takes Northwind's wording; for Indemnity, Clavia asks once more, with the three options
  - read back: the template after a reload has Northwind's liability cap
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-extracting.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-extracting, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.extract-group-and-ask.k.time | time | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.extract-group-and-ask.k.same-time | same-time | legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-group-and-ask.k.copy | copy | n/a: Extract makes templates from contracts; copying a template is legal-template.clone |
| legal-template.extract-group-and-ask.k.outside | outside | legal-template.extract-check-the-contracts.r.file-signed-by-every-party |
| legal-template.extract-group-and-ask.k.who-may | who-may | legal-template.start-extracting.r.who-may |
| legal-template.extract-group-and-ask.k.deleted-link | deleted-link | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.extract-group-and-ask.k.empty-input | empty-input | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.extract-group-and-ask.k.server-check | server-check | legal-template.start-extracting.r.who-may |
| legal-template.extract-group-and-ask.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.extract-group-and-ask.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions
None of its own.
