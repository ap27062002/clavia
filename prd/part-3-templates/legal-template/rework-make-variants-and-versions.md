---
id: legal-template.rework-make-variants-and-versions
kind: action
thing: legal-template
verb: domain
title: Rework a kept template into variants, a companion, another country or another language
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
old_ids: [legal-template.rework-with-chat.r.case-split-into-variants -> legal-template.rework-make-variants-and-versions.r.case-split-into-variants, legal-template.rework-with-chat.r.case-companion-document -> legal-template.rework-make-variants-and-versions.r.case-companion-document, legal-template.rework-with-chat.r.case-another-jurisdiction -> legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction, legal-template.rework-with-chat.r.case-plain-english -> legal-template.rework-make-variants-and-versions.r.case-plain-english, legal-template.rework-with-chat.r.case-translation -> legal-template.rework-make-variants-and-versions.r.case-translation, legal-template.rework-with-chat.x.eu-and-us-services -> legal-template.rework-make-variants-and-versions.x.eu-and-us-services, legal-template.rework-with-chat.x.a-dpa-and-an-sow-under-the-msa -> legal-template.rework-make-variants-and-versions.x.a-dpa-and-an-sow-under-the-msa, legal-template.rework-with-chat.x.forty-pages-made-readable -> legal-template.rework-make-variants-and-versions.x.forty-pages-made-readable]
---

# Rework a kept template into variants, a companion, another country or another language

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-rework-make-variants-and-versions.md](../../answers/legal-template-rework-make-variants-and-versions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-rework-with-chat, the cases that make a kept template into variants, a companion document, a version for another jurisdiction, a plain-English rewrite or a translation are an action of their own, run by legal-template.start-reworking-with-chat.

## 2. Rules

### The cases of changing a template the company keeps

#### legal-template.rework-make-variants-and-versions.r.case-split-into-variants · Case 14: split into variants
**When** the case is splitting a template into variants ("One services template for EU customers and one for US"), **the system shall** find out first what drives the split, how the variants stay aligned later, and their names; and it shall read the template.

```rule
id: legal-template.rework-make-variants-and-versions.r.case-split-into-variants
ears: event
uses: [legal-template.f.blocks, legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-make-variants-and-versions.x.eu-and-us-services]
sources:
  - pm:request-2026-11-26-templates.md "What drives the split · how the variants stay aligned later · names"
```

#### legal-template.rework-make-variants-and-versions.r.case-companion-document · Case 15: add a companion document
**When** the case is adding a companion document ("Add a DPA to our MSA and an SoW template under it"), **the system shall** find out first how they connect (which wins if they conflict, the defined terms they share), their shared fields, and any official form that cannot be edited; and it shall read the parent template, and official forms word for word.

```rule
id: legal-template.rework-make-variants-and-versions.r.case-companion-document
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-make-variants-and-versions.x.a-dpa-and-an-sow-under-the-msa]
sources:
  - pm:request-2026-11-26-templates.md "How they connect (which wins if they conflict, shared defined terms) · shared fields · official forms that can't be edited"
  - pm:request-2026-11-26-templates.md "The parent template; official forms word for word"
```

#### legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction · Case 16: another jurisdiction
**When** the case is a template for another jurisdiction ("An MSA for Germany", with India, US and UK MSAs kept), **the system shall** find out first which template to base it on, the law and the courts, the language, the company's local entity, and the local law that overrides clauses (liability, termination, consumer rules); and it shall read all the company's templates of the type side by side, the new jurisdiction's law and its local market samples, and flag every clause that needs local review. The request's worked example, a new German MSA made from the India, US and UK ones, is legal-template.describe-read-the-ask.x.an-msa-for-germany; the same case in a template's conversation, with Change this one picked, is legal-template.start-reworking-with-chat.x.an-msa-for-germany.

```rule
id: legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.language, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.start-reworking-with-chat.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "Which template to base it on · law and courts · language · our local entity · local law that overrides clauses (liability, termination, consumer rules)"
  - pm:request-2026-11-26-templates.md "All our templates of the type side by side, the new jurisdiction's law, local market samples; every clause needing local review flagged (example below)"
```

#### legal-template.rework-make-variants-and-versions.r.case-plain-english · Case 17: a plain-English rewrite
**When** the case is a plain-English rewrite ("Our terms are 40 pages; make them readable without changing our positions"), **the system shall** find out first which positions must stay exactly the same, and how much of each change the person wants to see; and it shall read the template and keep a map of every old clause to its new place, so nothing is dropped silently.

```rule
id: legal-template.rework-make-variants-and-versions.r.case-plain-english
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-make-variants-and-versions.x.forty-pages-made-readable]
sources:
  - pm:request-2026-11-26-templates.md "Which positions must stay exactly the same · how much of each change the person wants to see"
  - pm:request-2026-11-26-templates.md "The template; a map of every old clause to its new place, so nothing is dropped silently"
```

#### legal-template.rework-make-variants-and-versions.r.case-translation · Case 18: a translation or a bilingual version
**When** the case is a translation or a bilingual version ("A German version of our English MSA", "our distribution agreement in English and Chinese side by side"), **the system shall** find out first whether it is a new template or this one changed, which language wins if they differ, that it is side by side, clause by clause (never a separate translated appendix), and who will check the translation; it shall read the template and the company's existing translations of defined terms in its other templates; and it shall always mark the result as Clavia's translation, never as certified.

```rule
id: legal-template.rework-make-variants-and-versions.r.case-translation
ears: event
uses: [legal-template.f.blocks, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.start-reworking-with-chat.x.french-beside-the-english]
sources:
  - pm:request-2026-11-26-templates.md "A new template or this one changed · which language wins if they differ · side by side, clause by clause (never a separate translated appendix) · who will check the translation"
  - pm:request-2026-11-26-templates.md "The template; the company's existing translations of defined terms in its other templates. Always marked as Clavia's translation, never certified"
```

## 3. Examples

```example
id: legal-template.rework-make-variants-and-versions.x.eu-and-us-services
rules: [legal-template.rework-make-variants-and-versions.r.case-split-into-variants]
case: happy
states: [legal-template.s.draft]
given:
  - "Services Agreement" serves EU and US customers alike
when: Grace types "One services template for EU customers and one for US"
then:
  - Clavia asks what drives the split, how the two stay aligned later, and their names
  - read back: the reply in the reopened chat names both variants
proof: none
```

```example
id: legal-template.rework-make-variants-and-versions.x.a-dpa-and-an-sow-under-the-msa
rules: [legal-template.rework-make-variants-and-versions.r.case-companion-document]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" defines "Services" and "Customer Data"
when: Grace types "Add a DPA to our MSA and an SoW template under it"
then:
  - Clavia asks which document wins if they conflict, uses the MSA's defined terms in both, and keeps the EU transfer clauses word for word
  - read back: the reply in the reopened chat names the shared fields and which document wins
proof: none
```

```example
id: legal-template.rework-make-variants-and-versions.x.forty-pages-made-readable
rules: [legal-template.rework-make-variants-and-versions.r.case-plain-english]
case: happy
states: [legal-template.s.draft]
given:
  - "Terms of Business" runs to 40 pages
when: Grace types "Our terms are 40 pages; make them readable without changing our positions"
then:
  - Clavia asks which positions must stay exactly the same and how much of each change she wants to see
  - the reply holds a map of every old clause to its new place
  - read back: every clause of the map is found in the draft after a reload
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-reworking-with-chat.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-reworking-with-chat, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.rework-make-variants-and-versions.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.rework-make-variants-and-versions.k.copy | copy | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation |
| legal-template.rework-make-variants-and-versions.k.outside | outside | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-make-variants-and-versions.k.who-may | who-may | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.rework-make-variants-and-versions.k.time | time | legal-template.rework-change-what-it-says.r.case-change-in-the-law |
| legal-template.rework-make-variants-and-versions.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.rework-make-variants-and-versions.k.empty-input | empty-input | n/a: a rework starts only from an ask that legal-template.start-editing-with-chat read as a change of scope |
| legal-template.rework-make-variants-and-versions.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.rework-make-variants-and-versions.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-make-variants-and-versions.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
None: no screen text row of the old page names one of its rules.

## 8. Open questions
None of its own.
