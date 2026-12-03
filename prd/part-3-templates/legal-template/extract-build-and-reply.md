---
id: legal-template.extract-build-and-reply
kind: action
thing: legal-template
verb: domain
title: Build the extracted templates, and reply
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.extract-group-and-ask]
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.extract.r.the-building-step -> legal-template.extract-build-and-reply.r.the-building-step, legal-template.extract.r.how-extract-names-a-template -> legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.extract.r.wording-per-clause-and-what-is-removed -> legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed, legal-template.extract.r.makes-one-draft-per-group -> legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract.r.the-reply-of-extract -> legal-template.extract-build-and-reply.r.the-reply-of-extract, legal-template.extract.r.one-contract-has-no-differed-part -> legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part, legal-template.extract.x.two-msas-two-laws -> legal-template.extract-build-and-reply.x.two-msas-two-laws, legal-template.extract.k.same-time -> legal-template.extract-build-and-reply.k.same-time, legal-template.extract.k.call-fails -> legal-template.extract-build-and-reply.k.call-fails, legal-template.extract.k.numeric-range -> legal-template.extract-build-and-reply.k.numeric-range, legal-template.extract.k.lands-where -> legal-template.extract-build-and-reply.k.lands-where, legal-template.extract.k.lost-answer -> legal-template.extract-build-and-reply.k.lost-answer, legal-template.extract.t.built -> legal-template.extract-build-and-reply.t.built, legal-template.extract.t.built-several -> legal-template.extract-build-and-reply.t.built-several, legal-template.extract~legal-template.l.owner -> legal-template.extract-build-and-reply~legal-template.l.owner, legal-template.extract~legal-template.l.conversation -> legal-template.extract-build-and-reply~legal-template.l.conversation, legal-template.extract.r.the-person-owns-what-extract-builds -> legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds]
---

# Build the extracted templates, and reply

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-extract-build-and-reply.md](../../answers/legal-template-extract-build-and-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-extract, building each extracted template (its name, its owner, its wording clause by clause, the Draft stored) and Extract's reply are an action of their own, started in the same run by legal-template.extract-group-and-ask; it holds what the run writes.

## 2. Rules

### Building, and the reply

#### legal-template.extract-build-and-reply.r.the-building-step · One building step per template
**When** Extract builds, **the system shall** show one working step per template: "Built <name> from N contracts · M fields"; a lost answer while it builds is met as in Describe (legal-template.start-describing.r.makes-one-draft-template), so no second template is made.

```rule
id: legal-template.extract-build-and-reply.r.the-building-step
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Built <name> from N contracts · M fields"
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
```

#### legal-template.extract-build-and-reply.r.how-extract-names-a-template · How Extract names a template: its type and "Template"
**When** Extract names a template, **the system shall** name it by its type, the type's short name followed by "Template", as every flow does (conv.template-drafting.r.how-the-name-is-set): **MSA Template**, with no other party's role, jurisdiction or language added. Two templates of one type from one Extract are **MSA Template** and **MSA Template (2)**, since the first is made before the second. Only a template filed under Other is named by the kind of contract read ("Supply Agreement"), or by the other party's role when that is clearer ("Supplier Agreement"). A name already taken gets a number (conv.template-drafting.r.a-taken-name-gets-a-number).

```rule
id: legal-template.extract-build-and-reply.r.how-extract-names-a-template
ears: event
uses: [legal-template.f.title, legal-template.f.type, conv.template-drafting.r.how-the-name-is-set]
cases: [same-time]
states: []
status: decided
decision: dec.2026-12-03.new-templates-are-named-by-type
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-build-and-reply.x.two-msas-two-laws]
sources:
  - pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template."
  - pm:request-2026-12-03-templates-named-by-type.md "Upload and Extract name it the same way."
  - pm:request-2026-11-26-templates.md "with the other party's role when that is clearer"
```

#### legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed · Wording clause by clause, by the chosen rule; signatures and envelope ids removed
**When** Extract writes a template's wording, **the system shall** take each clause by the rule chosen for it (what most agreed, or the most recent), and remove certificate pages, signature images and envelope ids (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders).

```rule
id: legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "per clause, the chosen rule (majority or most recent); certificate pages, signature images and envelope ids removed."
```

#### legal-template.extract-build-and-reply.r.makes-one-draft-per-group · Extract stores one Draft for each template of the grouping
**When** the person applies the blanks card, **the system shall** save each template of the confirmed grouping as a new Draft at v1 (legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1), its type, language and jurisdiction from the contracts and the wording kept, its placeholder style square brackets (conv.template-drafting.r.how-the-placeholder-style-is-set), its wording and fields, a one-line description, and this chat as the conversation of all of them; write one Activity line each, "created the template (built from N signed contracts)" (legal-template.history.created); and post one card per template, the first opening beside the chat (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside).

```rule
id: legal-template.extract-build-and-reply.r.makes-one-draft-per-group
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "One card per template; the first opens beside the chat (§B4.3)."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
```

#### legal-template.extract-build-and-reply.r.the-reply-of-extract · The reply of Extract
**When** Extract has built, **the system shall** reply as legal-template.extract-build-and-reply.t.built shows, in the shape of conv.template-drafting.r.the-reply-after-drafting: one sentence saying what it made, its counts, how many signed contracts it was built from and what the template is ("Your **Master Services Agreement** is ready: 14 sections and 11 fields, built from 3 signed contracts. It is a customer MSA on your paper."); then the wording rule kept, with "Where the signed versions differed, I kept <the rule>:" and one line per difference giving the value kept, its count ("2 of 3 contracts") and who differed, and a line saying so when a tie went to the most recently signed: under **Built from your answers** when the person picked the rule on the wording card or the note set it, and under **Added beyond your answers** with the source "you skipped it: what most of them agreed" when the card was skipped; **Added beyond your answers:** also each other section with how many contracts hold it as its source ("Service levels — in 2 of 3"); **Left out:** every contract and every section left out, each line saying which it is and why ("Kestrel MSA (contract): on the other side's paper.", "Non-solicit (section): in none of the contracts."); **Please check:** what the check found and could not fix; each list only when it has items, the differences part only when the contracts differed (legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part); and end "Open it beside this chat to check it, or ask me to change it."; with several templates it opens "Your N templates are ready as drafts:" naming each with its counts (legal-template.extract-build-and-reply.t.built-several), then gives the lists template by template.

```rule
id: legal-template.extract-build-and-reply.r.the-reply-of-extract
ears: event
uses: [legal-template.f.title, legal-template.f.blocks]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "The reply after drafting is the one place the plan's lists appear"
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "Built from your answers · Added beyond your answers · Left out · Please check, and opens with one sentence saying what the template is."
  - pm:request-2026-11-26-templates.md "Where the signed versions differed, I kept what most of them agreed:"
  - pm:request-2026-11-26-templates.md "Open it beside this chat to check it, or ask me to change it."
  - pm:request-2026-11-26-templates.md "Several templates:"
```

#### legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part · One contract in a template: no "differed" part
**When** a template was built from one contract, **the system shall** leave the "Where the signed versions differed" part out of the reply for it.

```rule
id: legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.the-acme-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "With one contract in a template, there is no"
  - pm:request-2026-11-26-templates.md "(Fixes the design, which said it even for one contract.)"
```

### Who owns what is built


#### legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds · The person who extracts owns each template built, shared with nobody
**When** Extract builds templates, **the system shall** make the person who pressed Continue in Chat the owner of each one, an owner that never changes, and put nobody on any of their share lists, since Clavia shares nothing.

```rule
id: legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

## 3. Examples

```example
id: legal-template.extract-build-and-reply.x.two-msas-two-laws
rules: [legal-template.extract-build-and-reply.r.how-extract-names-a-template]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace's signed MSAs are under Delaware law and under English law
when: Extract builds the two templates
then:
  - they are named "MSA Template" and "MSA Template (2)", with no law in either name; if "MSA Template" were already taken they would be "MSA Template (2)" and "MSA Template (3)"
  - read back: the Templates list after a reload shows both names, each with its own Jurisdiction
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.extract-build-and-reply~legal-template.l.owner | legal-template.l.owner | keep | the person who extracts becomes the owner of each template built; the platform user is not changed | legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds | decided | see legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds |
| legal-template.extract-build-and-reply~legal-template.l.conversation | legal-template.l.conversation | keep | the Extract chat is kept in History and is the conversation of every template it built | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a new template has no Word session yet.
Contracts taken as a new version of a kept template are handled on legal-template.take-a-new-version-from-a-file.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.extract-build-and-reply.k.same-time | same-time | legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-build-and-reply.k.call-fails | call-fails | legal-template.extract-build-and-reply.r.the-building-step |
| legal-template.extract-build-and-reply.k.numeric-range | numeric-range | legal-template.extract-build-and-reply.r.makes-one-draft-per-group |
| legal-template.extract-build-and-reply.k.lands-where | lands-where | legal-template.extract-build-and-reply.r.makes-one-draft-per-group |
| legal-template.extract-build-and-reply.k.lost-answer | lost-answer | legal-template.extract-build-and-reply.r.the-building-step |
| legal-template.extract-build-and-reply.k.copy | copy | n/a: Extract makes templates from contracts; copying a template is legal-template.clone |
| legal-template.extract-build-and-reply.k.outside | outside | legal-template.extract-check-the-contracts.r.file-signed-by-every-party |
| legal-template.extract-build-and-reply.k.who-may | who-may | legal-template.start-extracting.r.who-may |
| legal-template.extract-build-and-reply.k.time | time | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.extract-build-and-reply.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.extract-build-and-reply.k.deleted-link | deleted-link | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.extract-build-and-reply.k.empty-input | empty-input | legal-template.start-extracting.r.continue-in-chat-opens-a-chat |
| legal-template.extract-build-and-reply.k.server-check | server-check | legal-template.start-extracting.r.who-may |
| legal-template.extract-build-and-reply.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.extract-build-and-reply.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.extract-build-and-reply.t.built | screen.bot-turn | Your <name> is ready: N sections and M fields, built from K signed contracts. It is <what it is>. Built from your answers: What most of them agreed — your answer. Where the signed versions differed, I kept what most of them agreed: - Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months. - Notice period: 30 days (2 of 3 contracts). Brightwell had 60 days. Added beyond your answers: - Services — in all 3 contracts · … Left out: - Kestrel MSA (contract): on the other side's paper. - Acme MSA (contract): not signed by every party. Please check: … Open it beside this chat to check it, or ask me to change it. | one Draft at v1 per template is stored and the first opens beside the chat; the opening says what was made and what it is; the wording rule and its difference lines are under Built from your answers when the person picked it, and under Added beyond your answers (you skipped it) when the card was skipped; each difference line names the value kept, how many contracts had it, and who differed; each other section names how many contracts hold it; Left out names each contract and section left out, saying which it is and why; each list shows only when it has items | legal-template.extract-build-and-reply.r.the-reply-of-extract | yes |
| legal-template.extract-build-and-reply.t.built-several | screen.bot-turn | Your N templates are ready as drafts: <name> (N sections, M fields) · <name> (N sections, M fields). | several templates were stored, each a Draft at v1 with its own card; the reply's lists follow, template by template, each with its differences | legal-template.extract-build-and-reply.r.the-reply-of-extract | yes |

## 8. Open questions
None of its own.
