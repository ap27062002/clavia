---
id: legal-template.describe-base-and-draft
kind: action
thing: legal-template
verb: domain
title: Choose what a described template is based on, and draft it
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.describe-read-the-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.only-published-templates-are-a-basis -> legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe.r.basis-options -> legal-template.describe-base-and-draft.r.basis-options, legal-template.describe.r.a-basis-copies-the-published-wording -> legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe.r.no-basis-means-market-standard-and-stance -> legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe.r.a-basis-gone-before-drafting -> legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting, legal-template.describe.r.sections-follow-the-type-or-the-basis -> legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe.r.answers-are-written-in-and-skips-are-fields -> legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe.r.group-a-values-are-fields -> legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe.r.group-b-is-written-in-or-a-field -> legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe.r.a-named-counterparty-stays-a-field -> legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field, legal-template.describe.x.an-nda-with-northwind -> legal-template.describe-base-and-draft.x.an-nda-with-northwind, legal-template.describe.x.basis-from-two-published-ndas -> legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.describe.x.a-dpa-with-no-company-dpa -> legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa, legal-template.describe.x.the-basis-is-archived-mid-way -> legal-template.describe-base-and-draft.x.the-basis-is-archived-mid-way, legal-template.describe.k.copy -> legal-template.describe-base-and-draft.k.copy, legal-template.describe.k.deleted-link -> legal-template.describe-base-and-draft.k.deleted-link, legal-template.describe.t.deal-name-left-as-a-field -> legal-template.describe-base-and-draft.t.deal-name-left-as-a-field, legal-template.describe.t.basis-title -> legal-template.describe-base-and-draft.t.basis-title]
---

# Choose what a described template is based on, and draft it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-base-and-draft.md](../../answers/legal-template-describe-base-and-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, Describe's step 2, which published template or market standard the draft is based on, and its step 4, writing the sections, answers and fields, are one action, started in the same run by legal-template.describe-read-the-ask. Since dec.2026-12-01.describe-asks-new-or-version-like-upload, a close kept template is first asked about with Existing, the same card Upload and Extract ask (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists): Basis comes only when the person makes a new template, and a new version is drafted from the kept template into its draft.

## 2. Rules

### Step 2: what to base it on

#### legal-template.describe-base-and-draft.r.basis-comes-after-existing · Existing comes first; Basis only for a new template
**When** Describe meets a published template of the same type with a close name, **the system shall** ask Existing first (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists), and ask the Basis or Stance card only when the person picks "A new template, alongside it", or "Make a new template" on the permission card (legal-template.take-a-new-version-from-a-file.r.the-permission-check); the kept template is then one of Basis's options, so basing the new one on it stays possible. When no kept template is close, or the ask is for a new jurisdiction (legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing), Basis or Stance comes with no Existing card.

```rule
id: legal-template.describe-base-and-draft.r.basis-comes-after-existing
ears: event
uses: [legal-template.f.type, legal-template.f.title, kind.template-card.new-or-version, kind.template-card.basis]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-12-01.describe-asks-new-or-version-like-upload
questions: []
examples: [legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit]
sources:
  - pm:request-2026-12-01-templates-describe-new-or-version.md "as at all places the agent is same, so the behaviour cannot be different"
  - pm:request-2026-11-26-templates.md "If there are any, it asks **Basis** (needed, fixed choice):"
```

#### legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template · A new version picked on Existing is drafted from the kept template
**When** the person picks "A new version of <name>" on Existing and may change <name> (legal-template.c.may-change), **the system shall** ask no Basis and no Stance card, start from <name>'s last **published** wording, sections and fields, make the plan without posting it, each item resting on <name> vN, changed from vN or added (conv.template-drafting.r.the-plan-labels, conv.template-drafting.r.the-plan-is-made-but-not-shown), ask the question cards for what the ask leaves open as for any Describe, then put the drafted wording into <name>'s draft as legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft says, the step reading legal-template.describe-base-and-draft.t.saved-a-new-version; it makes no new template.

```rule
id: legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.f.field-list, legal-template-version.f.wording, legal-template-version.f.fields]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.grace-describes-a-mutual-nda-she-keeps]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-12-01-templates-describe-new-or-version.md "please make it consistent in PRD"
  - pm:request-2026-11-26-templates.md "Basing it on a template copies its **published** wording and fields into the new draft; the original is untouched."
  - pm:request-2026-11-26-templates.md "Saved a new version of <template> in its draft · N fields"
```

#### legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis · Only published templates of the same type are a basis
**When** Describe looks for a basis, **the system shall** look only at the company's **published** templates of the same type, reading each one's last published version; drafts are never offered as a basis.

```rule
id: legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis
ears: event
uses: [legal-template.f.status, legal-template.f.type, legal-template.c.is-offered]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.basis-from-two-published-ndas]
sources:
  - pm:request-2026-11-26-templates.md "Clavia looks for **published** templates of the same type. Drafts are not offered."
```

#### legal-template.describe-base-and-draft.r.basis-options · The Basis card and its options
**When** the company has one or more published templates of that type, and the person did not pick a new version on Existing (legal-template.describe-base-and-draft.r.basis-comes-after-existing), **the system shall** ask **Basis**, a needed, fixed-choice question card (kind.template-card.basis), titled as legal-template.describe-base-and-draft.t.basis-title says, with the options "<name> vN" (one row for each published template of that type, newest first, at most two, the first marked Recommended), "Market standard", and "Both: ours where we have it, market standard for the rest"; when Clavia could not read market samples and the person chose Draft from standard drafting (conv.template-drafting.r.market-samples-are-required-retry-then-ask), which is asked before this card, the two read "Standard drafting" and "Both: ours where we have it, standard drafting for the rest" (conv.template-drafting.r.market-wording-only-when-samples-were-read).

```rule
id: legal-template.describe-base-and-draft.r.basis-options
ears: event
uses: [legal-template.f.title, legal-template.f.type]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-12-01.describe-asks-new-or-version-like-upload
questions: []
examples: [legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit, conv.template-drafting.x.the-basis-card-after-going-on-without-samples]
sources:
  - pm:request-2026-12-01-templates-plan-status-and-source.md "It never drafts silently without them."
  - pm:request-2026-12-01-templates-describe-new-or-version.md "so the behaviour cannot be different"
  - pm:request-2026-11-26-templates.md "If there are any, it asks **Basis** (needed, fixed choice):"
  - pm:request-2026-11-26-templates.md "(Recommended; one row per published template of that type, newest first, at most two)"
  - pm:request-2026-11-26-templates.md "Both: ours where we have it, market standard for the rest"
```

#### legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording · A basis copies the published wording and fields; the original is untouched
**When** the person picks a company template as the basis, **the system shall** copy that template's last **published** wording and fields into the new draft, and leave the original template, its draft and its versions untouched.

```rule
id: legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template-version.f.wording, legal-template-version.f.fields]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.basis-from-two-published-ndas]
sources:
  - pm:request-2026-11-26-templates.md "Basing it on a template copies its **published** wording and fields into the new draft; the original is untouched."
```

#### legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance · No published template of the type: market standard, and Stance is asked
**When** the company has no published template of that type, **the system shall** show no Basis card, draft to market standard, say so in the reply ("Based on market standard."; when no market sample could be read and the person chose Draft from standard drafting, "Based on standard drafting, no market sample read.", as conv.template-drafting.r.market-wording-only-when-samples-were-read holds), and ask **Stance** (kind.template-card.stance): "How balanced should it be?", with the options "Balanced, so the other side signs quickly" (Recommended) and "Protective of us". Stance may be skipped: skipping it uses the recommended Balanced, and the reply says so.

```rule
id: legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance
ears: event
uses: [legal-template.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.describe-run-the-steps.x.a-poc-agreement, legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa]
sources:
  - pm:request-2026-11-26-templates.md "With none, there is no card: Clavia drafts to market standard and the reply says so, and it asks"
  - pm:request-2026-11-26-templates.md "Balanced, so the other side signs quickly (Recommended) · Protective of us"
  - pm:request-2026-11-26-templates.md "skipping uses the recommended Balanced, and Clavia says so in its reply."
  - pm:request-2026-12-01-templates-plan-status-and-source.md "market sample wording may be used only when samples were actually read in this run; otherwise the source says "
```

#### legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting · The basis template is archived or deleted before the draft is made
**If** the template picked as the basis is archived or deleted between the Basis answer and the draft, **then the system shall** say that the template is no longer available and ask Basis again (kind.template-card.basis).

```rule
id: legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting
ears: unwanted
uses: [legal-template.f.status, legal-template.c.is-offered]
cases: [deleted-link]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-describe-basis-gone]
examples: [legal-template.describe-base-and-draft.x.the-basis-is-archived-mid-way]
sources:
  - pm:request-2026-11-26-templates.md "Clavia looks for **published** templates of the same type. Drafts are not offered."
  - pm:answers.md "it says the template is no longer available and asks Basis again"
```

### Step 4: drafting

#### legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis · Sections follow the type, or the basis template
**When** Describe drafts, **the system shall** write the standard sections for the type, in their usual order, ending with governing law and signatures; when a company template is the basis, it shall use that template's sections instead.

```rule
id: legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Sections: the standard sections for the type, in the usual order, ending with governing law and signatures. When based on a company template: that template's sections."
```

#### legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields · Every answer is written in; every skip or Leave it as a field is a field
**When** Describe drafts, **the system shall** write every answer into the wording, and make every skipped question and every "Leave it as a field" a field; which other values are fields follows conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, and the details follow conv.template-drafting.r.how-the-type-is-set and the rules beside it.

```rule
id: legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Every answer is **written into the wording**; every skip or"
  - pm:request-2026-11-26-templates.md "is a field."
```

#### legal-template.describe-base-and-draft.r.group-a-values-are-fields · From a description, every group A value is a field
**When** Describe drafts from a description, **the system shall** make every value of group A (kind.template-value-group.deal-values: the parties and their entity types, addresses, numbers, contacts and signatories, dates, prices and amounts, quantities, deal-specific products and services, reference numbers) a field, since no values exist yet.

```rule
id: legal-template.describe-base-and-draft.r.group-a-values-are-fields
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "Everything in group A is a field (no values exist yet)."
```

#### legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field · Group B is written in when given, and a field when skipped
**When** Describe drafts from a description, **the system shall** write a value of group B (kind.template-value-group.positions) into the wording when the description or the answers give it ("governed by English law", "12-month cap"), and make it a field when the person skips it or picks "Leave it as a field".

```rule
id: legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.an-nda-with-northwind, legal-template.describe-use-the-question-sets.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "is **written in** when the person's description or answers give it"
  - pm:request-2026-11-26-templates.md "and is a **field** when they skip or choose"
```

#### legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field · A counterparty named in the description stays a field
**When** the description names a counterparty ("an NDA with Northwind"), **the system shall** not write the name in: Counterparty stays a field, and the reply says "<Name> is left as a field, since it changes from deal to deal." (legal-template.describe-base-and-draft.t.deal-name-left-as-a-field).

```rule
id: legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "the name is **not** written in: Counterparty stays a field, and the reply says"
```

## 3. Examples

```example
id: legal-template.describe-base-and-draft.x.an-nda-with-northwind
rules: [legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - Grace is on the Create New Template page
when: she sends "NDA with Northwind for 3 years from 1 Dec"
then:
  - Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period
  - the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button
  - read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years
proof: none
```

```example
id: legal-template.describe-base-and-draft.x.basis-from-two-published-ndas
rules: [legal-template.describe-base-and-draft.r.basis-comes-after-existing, legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.start-describing.r.the-reply-says-what-it-was-based-on]
case: happy
states: [legal-template.s.published]
given:
  - published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published
when: Grace asks for "a mutual NDA for our reseller partners"
then:
  - first, Existing asks "You already keep Mutual NDA (UK). Make a new template, or a new version of Mutual NDA (UK)?"; Grace picks "A new template, alongside it"
  - the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered
  - she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"
  - the reply says "Based on Mutual NDA (UK) v4."
  - read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses
proof: none
```

```example
id: legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa
rules: [legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance]
case: empty-input
states: [legal-template.s.draft]
given:
  - the company has no published DPA; Clavia read 3 market DPAs in this run
when: Grace asks for "a DPA for our SaaS customers"
then:
  - no Basis card shows; Stance asks "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"
  - read back: the reply in the reopened chat says "Based on market standard."; had no market sample been read and Grace chosen Draft from standard drafting on the card asked first, it would say "Based on standard drafting, no market sample read."
proof: none
```

```example
id: legal-template.describe-base-and-draft.x.the-basis-is-archived-mid-way
rules: [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Grace picked "Mutual NDA (UK) v4" as the basis and is answering the next question
when: Lena, a Legal Admin, archives Mutual NDA (UK)
then:
  - Clavia says that Mutual NDA (UK) is no longer available and asks Basis again; nothing is drafted from it
  - read back: Mutual NDA (UK) shows Archived and keeps v4; reopening Grace's chat shows the message and the Basis card asked again
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-base-and-draft.k.copy | copy | n/a: Describe makes a new template, or a new version of a kept one (legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template); copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-base-and-draft.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-base-and-draft.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-base-and-draft.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.describe-base-and-draft.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-base-and-draft.k.empty-input | empty-input | legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance |
| legal-template.describe-base-and-draft.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-base-and-draft.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-base-and-draft.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.describe-base-and-draft.t.deal-name-left-as-a-field | screen.bot-turn | <Name> is left as a field, since it changes from deal to deal. | the counterparty named in the description is not written into the wording; Counterparty is a field | legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | yes |
| legal-template.describe-base-and-draft.t.saved-a-new-version | screen.bot-turn | Saved a new version of <name> in its draft · N fields | the working step when the person picked a new version on Existing: the drafted wording is in the kept template's draft and saved as a version made by Clavia; its published version stays in use; no new template is made; it follows the questions with no plan message before them (dec.2026-12-03.the-plan-is-made-but-not-shown) | legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template | yes |
| legal-template.describe-base-and-draft.t.basis-title | screen.question-card | You already have <name> vN. What should I base the new one on? / You already have <n> <type> templates. What should I base the new one on? | the Basis card, shown only when at least one published template of the type exists and the person did not pick a new version on Existing; its options are at most two published templates, Market standard, and Both | legal-template.describe-base-and-draft.r.basis-options | yes |

## 8. Open questions

```question
id: q.legal-template-describe-basis-gone
blocks: [legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting]
ask: The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do?
options: [it says the template is no longer available and asks Basis again (recommended); it drafts from the published wording it already read, and says the basis is no longer available]
default_if_no_answer: it says the template is no longer available and asks Basis again
door: two-way
level: edge
who: [product]
status: answered
answer: it says the template is no longer available and asks Basis again — pm:answers.md "it says the template is no longer available and asks Basis again". Decided by Hitansh Chandra, 2026-11-27
```
