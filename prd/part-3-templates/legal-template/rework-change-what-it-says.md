---
id: legal-template.rework-change-what-it-says
kind: action
thing: legal-template
verb: domain
title: Rework what a kept template says: its clauses, its law, its side or its form
feature: feat.template-edit-with-chat.scope.change-of-scope
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.start-reworking-with-chat]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.rework-with-chat.r.case-precedent-plus-changes -> legal-template.rework-change-what-it-says.r.case-precedent-plus-changes, legal-template.rework-with-chat.r.case-change-clauses -> legal-template.rework-change-what-it-says.r.case-change-clauses, legal-template.rework-with-chat.r.case-health-check -> legal-template.rework-change-what-it-says.r.case-health-check, legal-template.rework-with-chat.r.case-change-in-the-law -> legal-template.rework-change-what-it-says.r.case-change-in-the-law, legal-template.rework-with-chat.r.case-side-flipped -> legal-template.rework-change-what-it-says.r.case-side-flipped, legal-template.rework-with-chat.r.case-short-or-long-form -> legal-template.rework-change-what-it-says.r.case-short-or-long-form, legal-template.rework-with-chat.x.a-consultancy-version-in-the-services-agreements-conversation -> legal-template.rework-change-what-it-says.x.a-consultancy-version-in-the-services-agreements-conversation, legal-template.rework-with-chat.x.raise-the-cap-and-add-ai-use -> legal-template.rework-change-what-it-says.x.raise-the-cap-and-add-ai-use, legal-template.rework-with-chat.x.a-2019-consulting-agreement -> legal-template.rework-change-what-it-says.x.a-2019-consulting-agreement, legal-template.rework-with-chat.x.new-eu-transfer-clauses -> legal-template.rework-change-what-it-says.x.new-eu-transfer-clauses, legal-template.rework-with-chat.x.a-customer-side-saas-agreement -> legal-template.rework-change-what-it-says.x.a-customer-side-saas-agreement, legal-template.rework-with-chat.x.a-3-page-msa -> legal-template.rework-change-what-it-says.x.a-3-page-msa, legal-template.rework-with-chat.k.time -> legal-template.rework-change-what-it-says.k.time]
---

# Rework what a kept template says: its clauses, its law, its side or its form

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-rework-change-what-it-says.md](../../answers/legal-template-rework-change-what-it-says.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-rework-with-chat, the cases that change what a kept template says (a precedent plus changes, clauses or positions, a health check, a change in the law, our side flipped, a short or long form) are an action of their own, run by legal-template.start-reworking-with-chat.

## 2. Rules

### The cases of changing a template the company keeps

#### legal-template.rework-change-what-it-says.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes, asked in a template's conversation
**When** an ask in a template's conversation takes the template beside the chat, or a precedent attached to the message, and asks for a changed version of it ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** settle before drafting which parts stay and which change, what each change is exactly, whether the result is a new template or replaces this one, and whatever in the ask conflicts with the precedent; and it shall read only the precedent and the ask. A new template picked here is legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation; the same case in Describe, with a file, is legal-template.describe-run-the-steps.r.case-precedent-plus-changes.

```rule
id: legal-template.rework-change-what-it-says.r.case-precedent-plus-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.a-consultancy-version-in-the-services-agreements-conversation]
sources:
  - pm:request-2026-11-26-templates.md "**A template or precedent plus changes** (Describe with a file, or Edit with Chat)"
  - pm:request-2026-11-26-templates.md "Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent"
  - pm:request-2026-11-26-templates.md "The precedent; the request"
```

#### legal-template.rework-change-what-it-says.r.case-change-clauses · Case 9: change clauses or positions
**When** the case is a change to clauses or positions ("Raise the liability cap to 2× annual fees and add an AI-use clause"), **the system shall** find out first the exact change, whether it holds for every deal or only some (then it is a variant), and its knock-on changes (defined terms, cross-references, schedules); and it shall read the template and the company's related templates that share the clause.

```rule
id: legal-template.rework-change-what-it-says.r.case-change-clauses
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.raise-the-cap-and-add-ai-use]
sources:
  - pm:request-2026-11-26-templates.md "The exact change · for every deal or only some (then a variant) · knock-on changes (defined terms, cross-references, schedules)"
  - pm:request-2026-11-26-templates.md "The template; related templates that share the clause"
```

#### legal-template.rework-change-what-it-says.r.case-health-check · Case 10: a health check of an old template
**When** the case is a health check of an old template ("Our consulting agreement is from 2019. What needs updating?"), **the system shall** find out first what to check (the law, market practice, the company's positions, style), for which jurisdiction, and whether to change the template or only report; and it shall read the template, market samples and the law, and never say "the law changed" without a source.

```rule
id: legal-template.rework-change-what-it-says.r.case-health-check
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.a-2019-consulting-agreement]
sources:
  - pm:request-2026-11-26-templates.md "What to check (law, market practice, our positions, style) · which jurisdiction · change it, or only report"
  - pm:request-2026-11-26-templates.md "The template, market samples, the law; no"
```

#### legal-template.rework-change-what-it-says.r.case-change-in-the-law · Case 11: a change in the law
**When** the case is a change in the law ("Update our DPA for the new EU transfer clauses"), **the system shall** find out first which law, and from when, the source the person relies on, and which of the company's other templates are affected; and it shall read the official text or the person's note, and the affected templates.

```rule
id: legal-template.rework-change-what-it-says.r.case-change-in-the-law
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: [time]
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.new-eu-transfer-clauses]
sources:
  - pm:request-2026-11-26-templates.md "Which law, from when · the source the person relies on · which other templates are affected"
  - pm:request-2026-11-26-templates.md "The official text or the person's note; the affected templates"
```

#### legal-template.rework-change-what-it-says.r.case-side-flipped · Case 12: our side flipped
**When** the case is a template for the other side ("We have a supplier-side SaaS agreement; build a customer-side one for when we buy"), **the system shall** find out first every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment), how far to push, and the company's buying policies; it shall read the source template and market customer-side samples; and it shall never flip the template by a find-and-replace of the party names.

```rule
id: legal-template.rework-change-what-it-says.r.case-side-flipped
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.a-customer-side-saas-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) · how far to push · our buying policies"
  - pm:request-2026-11-26-templates.md "The source template; market customer-side samples. Never a find-and-replace of party names"
```

#### legal-template.rework-change-what-it-says.r.case-short-or-long-form · Case 13: a short form from a long form, or the reverse
**When** the case is a short form from a long one, or a long form from a short one ("A 3-page MSA for deals under $25k"), **the system shall** find out first when the short form is used, which clauses must stay (liability, IP, data, law), and what can go; and it shall read the long (or short) template.

```rule
id: legal-template.rework-change-what-it-says.r.case-short-or-long-form
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-change-what-it-says.x.a-3-page-msa]
sources:
  - pm:request-2026-11-26-templates.md "When the short form is used · which clauses must stay (liability, IP, data, law) · what can go"
  - pm:request-2026-11-26-templates.md "The long (or short) template"
```

## 3. Examples

```example
id: legal-template.rework-change-what-it-says.x.a-consultancy-version-in-the-services-agreements-conversation
rules: [legal-template.rework-change-what-it-says.r.case-precedent-plus-changes]
case: happy
states: [legal-template.s.published]
given:
  - Roger owns the published "UK Services Agreement" v3, with a Service levels section and monthly fees; he is in its conversation
when: Roger types "make a consultancy version with milestone payments and no service levels"
then:
  - before drafting, Clavia asks whether this is a new template or replaces this one, and names what it reads as staying (every section but Fees and Service levels) and changing (fees paid at milestones; Service levels taken out)
  - Roger answers that it replaces this one; Clavia names one point of the ask that conflicts with the precedent (the termination clause refers to the service levels) and asks how it should read
  - the working steps name only the UK Services Agreement and Roger's ask as read
  - read back: the UK Services Agreement's draft after a reload has milestone payments and no Service levels section, and its Details show "v4 · v3 published"
proof: none
```

```example
id: legal-template.rework-change-what-it-says.x.raise-the-cap-and-add-ai-use
rules: [legal-template.rework-change-what-it-says.r.case-change-clauses]
case: happy
states: [legal-template.s.published]
given:
  - "Customer MSA" caps liability at 12 months of fees; "Customer MSA (US)" shares that clause
when: Grace types "Raise the liability cap to 2× annual fees and add an AI-use clause"
then:
  - Clavia asks whether this is for every deal or only some, and names the knock-on change to the defined term "Annual Fees" and to Schedule 2
  - it reads Customer MSA (US) and says it holds the same clause
  - read back: the template after a reload caps liability at twice the annual fees and has an AI-use clause
proof: none
```

```example
id: legal-template.rework-change-what-it-says.x.a-2019-consulting-agreement
rules: [legal-template.rework-change-what-it-says.r.case-health-check]
case: happy
states: [legal-template.s.published]
given:
  - "Consulting Agreement" was written in 2019, under English law
when: Grace types "Our consulting agreement is from 2019. What needs updating?"
then:
  - Clavia asks what to check and whether to change it or only report; Grace picks only report
  - the reply lists each point with a source read in this run, and says nothing changed in the law without one
  - read back: the template's Last updated after a reload has not moved
proof: none
```

```example
id: legal-template.rework-change-what-it-says.x.new-eu-transfer-clauses
rules: [legal-template.rework-change-what-it-says.r.case-change-in-the-law]
case: time
states: [legal-template.s.published]
given:
  - "DPA (EU)" cites the 2010 transfer clauses; "Customer MSA" refers to it
when: Grace types "Update our DPA for the new EU transfer clauses"
then:
  - Clavia asks which law and from when, reads the official text, and names Customer MSA as affected
  - read back: DPA (EU) after a reload cites the 2021 clauses, under its draft
proof: none
```

```example
id: legal-template.rework-change-what-it-says.x.a-customer-side-saas-agreement
rules: [legal-template.rework-change-what-it-says.r.case-side-flipped]
case: happy
states: [legal-template.s.draft]
given:
  - "SaaS Agreement" is written for the company as supplier
when: Grace types "We have a supplier-side SaaS agreement; build a customer-side one for when we buy"
then:
  - Clavia lists every clause to flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) and asks how far to push
  - each clause is rewritten for the buyer, never by swapping the party names
  - read back: the resulting draft after a reload gives the service levels to the supplier to meet
proof: none
```

```example
id: legal-template.rework-change-what-it-says.x.a-3-page-msa
rules: [legal-template.rework-change-what-it-says.r.case-short-or-long-form]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" runs to 22 pages
when: Grace types "A 3-page MSA for deals under $25k"
then:
  - Clavia asks when the short form is used, keeps liability, IP, data and law, and asks what else may go
  - read back: the short form after a reload still holds the liability, IP, data and governing law clauses
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-reworking-with-chat.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-reworking-with-chat, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.rework-change-what-it-says.k.time | time | legal-template.rework-change-what-it-says.r.case-change-in-the-law |
| legal-template.rework-change-what-it-says.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.rework-change-what-it-says.k.copy | copy | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation |
| legal-template.rework-change-what-it-says.k.outside | outside | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-change-what-it-says.k.who-may | who-may | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.rework-change-what-it-says.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.rework-change-what-it-says.k.empty-input | empty-input | n/a: a rework starts only from an ask that legal-template.start-editing-with-chat read as a change of scope |
| legal-template.rework-change-what-it-says.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.rework-change-what-it-says.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-change-what-it-says.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions
None of its own.
