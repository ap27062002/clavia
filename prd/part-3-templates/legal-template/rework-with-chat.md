---
id: legal-template.rework-with-chat
kind: action
thing: legal-template
verb: domain
title: Rework a template in its conversation when the change is one of scope
feature: feat.template-edit-with-chat.scope.change-of-scope
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.edit-with-chat]
touches: [legal-template-version.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, legal-repository-document, chat-thread]
ours: no-code-yet
status: draft
old_ids: []
---

# Rework a template in its conversation when the change is one of scope

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-rework-with-chat.md](../../answers/legal-template-rework-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When an ask in a template's conversation changes its scope (add a clause or a section, change the
jurisdiction or make a version for another country, find what is missing, translate or make it
bilingual, or any of the cases of changing a template the company keeps), legal-template.edit-with-chat
hands it here. Clavia then runs all six steps on the part the ask touches: it settles where to look and
reads, writes the plan message, asks the decisions with question cards, drafts in the company's style,
checks, and replies as after drafting (conv.template-drafting.r.the-reply-after-drafting). The change
goes into the draft directly, for the owner, a Legal Admin or an Editor alike, as on
legal-template.edit-with-chat (legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft,
legal-template.rework-with-chat.r.an-editors-rework-changes-the-draft); none of it is a suggested change
(dec.2026-11-27.editors-edit-the-draft-directly). A rework runs in either of the company's edit modes; in
Word mode it changes content that is read only in Clavia, and syncs live into an open Word file
(legal-template.edit-with-chat.r.works-in-both-edit-modes). Like any change Clavia makes, a rework
that changes the draft is kept as a new version too (legal-template-version.r.each-clavia-change-saves-a-version). Nothing of this is built (`ours: no-code-yet`).

Who may send is legal-template.edit-with-chat.r.who-may-send. The six steps, where to look, the plan
message, the sources and the check are on `conv.template-drafting`.

## 2. Rules

### How a change of scope runs

#### legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six · A change of scope runs all six steps, on the part it touches
**When** an ask in a template's conversation is a change of scope, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps on the part of the template the ask touches: ask **Where should I look?** when the sources are not clear (kind.template-card.where-to-look), read, post the plan message, ask the open decisions, draft (marking each waiting suggestion whose text it changes, legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text), and check; then reply as conv.template-drafting.r.the-reply-after-drafting says.

```rule
id: legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six
ears: event
uses: [legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.made-by, legal-template-version.f.number, legal-template-version.r.each-clavia-change-saves-a-version, legal-template.f.blocks, legal-template-suggestion.f.text-changed-since]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.an-msa-for-germany, legal-template.rework-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches"
  - pm:request-2026-11-26-templates.md "Describe, Extract, Edit with Chat (change of scope)"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.rework-with-chat.r.an-editors-rework-changes-the-draft · An Editor's rework changes the draft and saves a version, as anyone's does
**When** an Editor of the template asks for a change of scope (legal-template.c.may-change), **the system shall** make the rework's change in the draft directly and save it as a new version marked as made by Clavia, as for the owner or a Legal Admin (legal-template.edit-with-chat.r.an-editors-ask-changes-the-draft, legal-template-version.r.each-clavia-change-saves-a-version); no part of it waits as a suggested change (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), and the reply ends with B4.2's next step for someone who is not the owner, "…and the owner or a Legal Admin can publish it." (legal-template.edit-with-chat.r.the-ending-of-an-editors-reply).

```rule
id: legal-template.rework-with-chat.r.an-editors-rework-changes-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.rework-with-chat.x.matt-adds-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
  - pm:request-2026-11-26-templates.md "…and the owner or a Legal Admin can publish it."
```

The request had an Editor's rework land as suggested changes, each the Editor's, in the rule above it;
that sentence ended on 27 Nov under dec.2026-11-27.editors-edit-the-draft-directly, and this rule says
what an Editor's rework does now.

#### legal-template.rework-with-chat.r.the-owner-and-share-list-do-not-move · A rework moves neither the owner nor the share list
**When** a rework changes a template's draft, **the system shall** keep the template's owner, its share list and its status exactly as they were before the ask.

```rule
id: legal-template.rework-with-chat.r.the-owner-and-share-list-do-not-move
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.rework-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "and never changes its owner or its status."
```

#### legal-template.rework-with-chat.r.a-new-template-from-the-conversation · "A new template" picked in a template's conversation is described in a new chat
**When** the person picks "A new template" for another country or language, or the case makes another template (a variant, a companion document), **the system shall** run Describe in a new chat, opened from this one, with this template as its basis, the person who asked owning the new template; it shall offer "A new template" only to a Legal role, so an Editor who is not one sees only Change this one; the template beside the chat is not changed by it.

```rule
id: legal-template.rework-with-chat.r.a-new-template-from-the-conversation
ears: event
uses: [legal-template.c.may-create, legal-template.f.owner, legal-template.f.conversation]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat
questions: []
examples: [legal-template.rework-with-chat.x.an-msa-for-germany, legal-template.rework-with-chat.x.ravi-sees-only-change-this-one]
sources:
  - pm:request-2026-11-26-templates.md "Make a new template for Germany, or change this one?"
  - pm:request-2026-11-26-templates.md "A new template (Recommended) · Change this one."
  - pm:answers.md "Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it;"
  - pm:answers.md "is offered only to a Legal role, and an Editor who is not one sees only Change this one"
```

#### legal-template.rework-with-chat.r.while-someone-has-it-open-in-word · A rework while someone has the template open in Word
**When** a rework changes the draft of a template that a person has open in Word right now (legal-template.s.open-in-word), **the system shall** make the rework's change at once and sync it into the open Word file, as Clavia does in Edit with Chat (legal-template.edit-with-chat.r.while-someone-has-it-open-in-word), and keeps the Word user's own words where they are changing the same paragraph, as that rule says.

```rule
id: legal-template.rework-with-chat.r.while-someone-has-it-open-in-word
ears: complex
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-clavia-changes-the-draft-while-open-in-word, q.legal-template-what-the-chat-shows-while-clavia-waits-for-word]
examples: [legal-template.rework-with-chat.x.ravi-is-in-word-during-a-health-check]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the"
  - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
```

### The asks that change scope

#### legal-template.rework-with-chat.r.ask-add-a-clause · Add a clause or section
**When** the person asks to add a clause or a section ("add a non-solicitation clause"), **the system shall** research it for the template's type and jurisdiction (conv.template-drafting.r.sources-rank-in-this-order); ask the decisions it raises with question cards (for a non-solicitation clause, "How long?", with the options 12 months, Recommended as the market standard of 3 of 4 samples, 6 months, and Leave it as a field); write it in the company's style; place it where such clauses go, before governing law and the signatures; make its deal values fields; cite any rule of the jurisdiction it found and put under **Please check** anything it could not confirm; and reply "Added **<heading>**, with N new fields. Based on <sources>. Read it before it's published." (legal-template.rework-with-chat.t.added-a-clause).

```rule
id: legal-template.rework-with-chat.r.ask-add-a-clause
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.jurisdiction, legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.rework-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "Researches it for this template's type and jurisdiction (§B2.3); asks the decisions it raises with question cards"
  - pm:request-2026-11-26-templates.md "12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field"
  - pm:request-2026-11-26-templates.md "writes it in the company's style; places it where such clauses go (before governing law and signatures); deal values become fields. Any rule of the jurisdiction it found is cited; anything it couldn't confirm is under **Please check**"
  - pm:request-2026-11-26-templates.md "Read it before it's published."
```

#### legal-template.rework-with-chat.r.ask-another-jurisdiction · Change the jurisdiction, or make a version for another country
**When** the person asks to change the jurisdiction or to make a version for another country ("make this work for Germany"), **the system shall** first ask, on one needed question card (kind.template-card.new-or-change-for-a-country), "Make a new template for Germany, or change this one?" (legal-template.rework-with-chat.t.new-or-change-for-a-country) with A new template (Recommended) and Change this one; then run all six steps as case 16 (legal-template.rework-with-chat.r.case-another-jurisdiction), and reply as after drafting (conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany).

```rule
id: legal-template.rework-with-chat.r.ask-another-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.rework-with-chat.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "Asks first:"
  - pm:request-2026-11-26-templates.md "Then runs all six steps as case 16 (§B2.2)"
  - pm:request-2026-11-26-templates.md "As §B2.9"
```

#### legal-template.rework-with-chat.r.ask-whats-missing · Ask what is missing: a list with sources, nothing changed
**When** the person asks what the template is missing ("what else should an NDA have?"), **the system shall** research, answer with a list, each item with its basis, change nothing, and offer the items as suggestions under the reply.

```rule
id: legal-template.rework-with-chat.r.ask-whats-missing
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.rework-with-chat.x.what-else-should-an-nda-have]
sources:
  - pm:request-2026-11-26-templates.md "Researches; answers with a list, each item with its basis; changes nothing; offers the items as suggestions"
  - pm:request-2026-11-26-templates.md "A list with sources"
```

#### legal-template.rework-with-chat.r.ask-translate-or-bilingual · Translate, or make it bilingual
**When** the person asks to translate the template or make it bilingual ("make a German version", "add French beside the English"), **the system shall** first ask, on a needed question card (kind.template-card.new-or-change-for-a-language), "A new template in German, or change this one?" (legal-template.rework-with-chat.t.new-or-change-for-a-language) with A new template (Recommended) and Change this one, and for a bilingual one also "Which language wins if the two differ?" (kind.template-card.which-language-wins); then translate it clause by clause, side by side when bilingual, each defined term translated once and used the same way throughout, write the "which language wins" clause in, list the translation under **Please check**, and reply "Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it." (legal-template.rework-with-chat.t.translated).

```rule
id: legal-template.rework-with-chat.r.ask-translate-or-bilingual
ears: event
uses: [legal-template.f.blocks, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.rework-with-chat.x.french-beside-the-english]
sources:
  - pm:request-2026-11-26-templates.md "A new template in German, or change this one?"
  - pm:request-2026-11-26-templates.md "Then translates clause by clause, side by side when bilingual, defined terms translated once and used the same way throughout, and writes the"
  - pm:request-2026-11-26-templates.md "This is my translation, not a certified one; have a lawyer fluent in German check it."
  - pm:request-2026-11-26-templates.md "— also listed under **Please check**"
```

### The cases of changing a template the company keeps

#### legal-template.rework-with-chat.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes, asked in a template's conversation
**When** an ask in a template's conversation takes the template beside the chat, or a precedent attached to the message, and asks for a changed version of it ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** settle before drafting which parts stay and which change, what each change is exactly, whether the result is a new template or replaces this one, and whatever in the ask conflicts with the precedent; and it shall read only the precedent and the ask. A new template picked here is legal-template.rework-with-chat.r.a-new-template-from-the-conversation; the same case in Describe, with a file, is legal-template.describe.r.case-precedent-plus-changes.

```rule
id: legal-template.rework-with-chat.r.case-precedent-plus-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.a-consultancy-version-in-the-services-agreements-conversation]
sources:
  - pm:request-2026-11-26-templates.md "**A template or precedent plus changes** (Describe with a file, or Edit with Chat)"
  - pm:request-2026-11-26-templates.md "Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent"
  - pm:request-2026-11-26-templates.md "The precedent; the request"
```

#### legal-template.rework-with-chat.r.case-change-clauses · Case 9: change clauses or positions
**When** the case is a change to clauses or positions ("Raise the liability cap to 2× annual fees and add an AI-use clause"), **the system shall** find out first the exact change, whether it holds for every deal or only some (then it is a variant), and its knock-on changes (defined terms, cross-references, schedules); and it shall read the template and the company's related templates that share the clause.

```rule
id: legal-template.rework-with-chat.r.case-change-clauses
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.raise-the-cap-and-add-ai-use]
sources:
  - pm:request-2026-11-26-templates.md "The exact change · for every deal or only some (then a variant) · knock-on changes (defined terms, cross-references, schedules)"
  - pm:request-2026-11-26-templates.md "The template; related templates that share the clause"
```

#### legal-template.rework-with-chat.r.case-health-check · Case 10: a health check of an old template
**When** the case is a health check of an old template ("Our consulting agreement is from 2019. What needs updating?"), **the system shall** find out first what to check (the law, market practice, the company's positions, style), for which jurisdiction, and whether to change the template or only report; and it shall read the template, market samples and the law, and never say "the law changed" without a source.

```rule
id: legal-template.rework-with-chat.r.case-health-check
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.a-2019-consulting-agreement]
sources:
  - pm:request-2026-11-26-templates.md "What to check (law, market practice, our positions, style) · which jurisdiction · change it, or only report"
  - pm:request-2026-11-26-templates.md "The template, market samples, the law; no"
```

#### legal-template.rework-with-chat.r.case-change-in-the-law · Case 11: a change in the law
**When** the case is a change in the law ("Update our DPA for the new EU transfer clauses"), **the system shall** find out first which law, and from when, the source the person relies on, and which of the company's other templates are affected; and it shall read the official text or the person's note, and the affected templates.

```rule
id: legal-template.rework-with-chat.r.case-change-in-the-law
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: [time]
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.new-eu-transfer-clauses]
sources:
  - pm:request-2026-11-26-templates.md "Which law, from when · the source the person relies on · which other templates are affected"
  - pm:request-2026-11-26-templates.md "The official text or the person's note; the affected templates"
```

#### legal-template.rework-with-chat.r.case-side-flipped · Case 12: our side flipped
**When** the case is a template for the other side ("We have a supplier-side SaaS agreement; build a customer-side one for when we buy"), **the system shall** find out first every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment), how far to push, and the company's buying policies; it shall read the source template and market customer-side samples; and it shall never flip the template by a find-and-replace of the party names.

```rule
id: legal-template.rework-with-chat.r.case-side-flipped
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.a-customer-side-saas-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) · how far to push · our buying policies"
  - pm:request-2026-11-26-templates.md "The source template; market customer-side samples. Never a find-and-replace of party names"
```

#### legal-template.rework-with-chat.r.case-short-or-long-form · Case 13: a short form from a long form, or the reverse
**When** the case is a short form from a long one, or a long form from a short one ("A 3-page MSA for deals under $25k"), **the system shall** find out first when the short form is used, which clauses must stay (liability, IP, data, law), and what can go; and it shall read the long (or short) template.

```rule
id: legal-template.rework-with-chat.r.case-short-or-long-form
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.a-3-page-msa]
sources:
  - pm:request-2026-11-26-templates.md "When the short form is used · which clauses must stay (liability, IP, data, law) · what can go"
  - pm:request-2026-11-26-templates.md "The long (or short) template"
```

#### legal-template.rework-with-chat.r.case-split-into-variants · Case 14: split into variants
**When** the case is splitting a template into variants ("One services template for EU customers and one for US"), **the system shall** find out first what drives the split, how the variants stay aligned later, and their names; and it shall read the template.

```rule
id: legal-template.rework-with-chat.r.case-split-into-variants
ears: event
uses: [legal-template.f.blocks, legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.eu-and-us-services]
sources:
  - pm:request-2026-11-26-templates.md "What drives the split · how the variants stay aligned later · names"
```

#### legal-template.rework-with-chat.r.case-companion-document · Case 15: add a companion document
**When** the case is adding a companion document ("Add a DPA to our MSA and an SoW template under it"), **the system shall** find out first how they connect (which wins if they conflict, the defined terms they share), their shared fields, and any official form that cannot be edited; and it shall read the parent template, and official forms word for word.

```rule
id: legal-template.rework-with-chat.r.case-companion-document
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.a-dpa-and-an-sow-under-the-msa]
sources:
  - pm:request-2026-11-26-templates.md "How they connect (which wins if they conflict, shared defined terms) · shared fields · official forms that can't be edited"
  - pm:request-2026-11-26-templates.md "The parent template; official forms word for word"
```

#### legal-template.rework-with-chat.r.case-another-jurisdiction · Case 16: another jurisdiction
**When** the case is a template for another jurisdiction ("An MSA for Germany", with India, US and UK MSAs kept), **the system shall** find out first which template to base it on, the law and the courts, the language, the company's local entity, and the local law that overrides clauses (liability, termination, consumer rules); and it shall read all the company's templates of the type side by side, the new jurisdiction's law and its local market samples, and flag every clause that needs local review. The request's worked example, a new German MSA made from the India, US and UK ones, is legal-template.describe.x.an-msa-for-germany; the same case in a template's conversation, with Change this one picked, is legal-template.rework-with-chat.x.an-msa-for-germany.

```rule
id: legal-template.rework-with-chat.r.case-another-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.language, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.an-msa-for-germany, legal-template.rework-with-chat.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "Which template to base it on · law and courts · language · our local entity · local law that overrides clauses (liability, termination, consumer rules)"
  - pm:request-2026-11-26-templates.md "All our templates of the type side by side, the new jurisdiction's law, local market samples; every clause needing local review flagged (example below)"
```

#### legal-template.rework-with-chat.r.case-plain-english · Case 17: a plain-English rewrite
**When** the case is a plain-English rewrite ("Our terms are 40 pages; make them readable without changing our positions"), **the system shall** find out first which positions must stay exactly the same, and how much of each change the person wants to see; and it shall read the template and keep a map of every old clause to its new place, so nothing is dropped silently.

```rule
id: legal-template.rework-with-chat.r.case-plain-english
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.forty-pages-made-readable]
sources:
  - pm:request-2026-11-26-templates.md "Which positions must stay exactly the same · how much of each change the person wants to see"
  - pm:request-2026-11-26-templates.md "The template; a map of every old clause to its new place, so nothing is dropped silently"
```

#### legal-template.rework-with-chat.r.case-translation · Case 18: a translation or a bilingual version
**When** the case is a translation or a bilingual version ("A German version of our English MSA", "our distribution agreement in English and Chinese side by side"), **the system shall** find out first whether it is a new template or this one changed, which language wins if they differ, that it is side by side, clause by clause (never a separate translated appendix), and who will check the translation; it shall read the template and the company's existing translations of defined terms in its other templates; and it shall always mark the result as Clavia's translation, never as certified.

```rule
id: legal-template.rework-with-chat.r.case-translation
ears: event
uses: [legal-template.f.blocks, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.rework-with-chat.x.french-beside-the-english]
sources:
  - pm:request-2026-11-26-templates.md "A new template or this one changed · which language wins if they differ · side by side, clause by clause (never a separate translated appendix) · who will check the translation"
  - pm:request-2026-11-26-templates.md "The template; the company's existing translations of defined terms in its other templates. Always marked as Clavia's translation, never certified"
```

## 3. Examples

```example
id: legal-template.rework-with-chat.x.ravi-sees-only-change-this-one
rules: [legal-template.rework-with-chat.r.a-new-template-from-the-conversation]
case: who-may
states: [legal-template.s.published]
given:
  - Ravi, Non-legal, is an Editor of the UK MSA and is in its conversation
when: he types "make this work for Germany"
then:
  - the card offers only Change this one; A new template is not on it
  - read back: Ravi's Templates list after a reload holds no new German MSA
proof: none
```

```example
id: legal-template.rework-with-chat.x.an-msa-for-germany
rules: [legal-template.rework-with-chat.r.case-another-jurisdiction, legal-template.rework-with-chat.r.ask-another-jurisdiction, legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six, legal-template.rework-with-chat.r.a-new-template-from-the-conversation]
case: happy
states: [legal-template.s.published]
given:
  - the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace is in the UK MSA's conversation
when: she types "make this work for Germany" and, on "Make a new template for Germany, or change this one?", passes over A new template (Recommended) and picks Change this one
then:
  - step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs
  - step 2, the plan message: Kept from your templates: Services · Fees · Payment · Term, the same in all three. Changed for Germany: Liability cap kept at 12 months of fees, carve-outs adapted to German law (with its source); Indemnity rewritten in German practice (with its source). Leaving out: Stamp duty, Indian law only; Third-party rights exclusion, a UK statute. To decide (asked next): Courts or arbitration · Language · Our German entity
  - no card asks which template to base it on: the UK MSA beside the chat is the one changed
  - step 3, the question cards: Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give)
  - the reply is in the shape of conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany, its What I used naming the UK MSA v6 as the base; had she kept A new template, Describe would have run in a new chat opened from this one, with the UK MSA as its basis, and Grace would own the German MSA
  - read back: the UK MSA's Details after a reload show Jurisdiction Germany and "v7 · v6 published"; Intake still offers v6
proof: none
```

```example
id: legal-template.rework-with-chat.x.matt-adds-a-non-solicitation-clause
rules: [legal-template.rework-with-chat.r.an-editors-rework-changes-the-draft]
case: happy
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is published at v4, owned by Grace; Matt Rivera, Non-legal, is its Editor
when: Matt types "add a non-solicitation clause" and, on "How long?", picks 12 months
then:
  - Clavia writes the clause into the draft just before Governing law and saves v5, marked as made by Clavia; nothing waits as a suggestion
  - the reply ends with the next step "…and the owner or a Legal Admin can publish it."
  - read back: Grace reopens the template; the clause is in the draft with no suggestion on it, and Details read "v5 · v4 published"
proof: none
```

```example
id: legal-template.rework-with-chat.x.add-a-non-solicitation-clause
rules: [legal-template.rework-with-chat.r.ask-add-a-clause, legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six, legal-template.rework-with-chat.r.the-owner-and-share-list-do-not-move, legal-template.edit-with-chat.r.a-small-change-runs-three-steps]
case: happy
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is published at v4, owned by Grace, shared with Matt Rivera as Editor
when: Grace types "add a non-solicitation clause"
then:
  - Clavia researches non-solicitation for a UK NDA, posts the plan, then asks "How long?": 12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field
  - she picks 12 months; the clause is written in the company's style just before Governing law, the hiring party's name as a field
  - the reply reads "Added Non-solicitation of staff, with 1 new field. Based on 3 of 4 market NDAs. Read it before it's published.", then "Saved in the draft, not yet published."
  - read back: the template after a reload has the clause before Governing law and reads "v5 · v4 published"; its owner is still Grace and Matt is still its Editor
proof: none
```

```example
id: legal-template.rework-with-chat.x.what-else-should-an-nda-have
rules: [legal-template.rework-with-chat.r.ask-whats-missing]
case: happy
states: [legal-template.s.draft]
given:
  - "Mutual NDA" has no Return or destruction clause and no Residuals clause
when: Grace types "what else should an NDA have?"
then:
  - the reply lists Return or destruction (3 of 3 market NDAs) and other items, each with its basis; nothing in the template changes
  - "Add a return or destruction clause" shows as a suggestion under the reply
  - read back: the template's Last updated after a reload has not moved
proof: none
```

```example
id: legal-template.rework-with-chat.x.french-beside-the-english
rules: [legal-template.rework-with-chat.r.ask-translate-or-bilingual, legal-template.rework-with-chat.r.case-translation]
case: happy
states: [legal-template.s.draft]
given:
  - "Distribution Agreement" is worded in English; the company's Belgian template already translates "Territory" as "Territoire"
when: Grace types "add French beside the English", picks Change this one, and answers "Which language wins if the two differ?" with English
then:
  - each clause is set out in English and French side by side, "Territory" always "Territoire", and a clause says English wins
  - the reply reads "Translated into French: 14 sections. This is my translation, not a certified one; have a lawyer fluent in French check it.", and the translation is under Please check
  - read back: the template after a reload reads side by side in both languages, with the which-language-wins clause
proof: none
```

```example
id: legal-template.rework-with-chat.x.a-consultancy-version-in-the-services-agreements-conversation
rules: [legal-template.rework-with-chat.r.case-precedent-plus-changes]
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
id: legal-template.rework-with-chat.x.raise-the-cap-and-add-ai-use
rules: [legal-template.rework-with-chat.r.case-change-clauses]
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
id: legal-template.rework-with-chat.x.a-2019-consulting-agreement
rules: [legal-template.rework-with-chat.r.case-health-check]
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
id: legal-template.rework-with-chat.x.new-eu-transfer-clauses
rules: [legal-template.rework-with-chat.r.case-change-in-the-law]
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
id: legal-template.rework-with-chat.x.a-customer-side-saas-agreement
rules: [legal-template.rework-with-chat.r.case-side-flipped]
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
id: legal-template.rework-with-chat.x.a-3-page-msa
rules: [legal-template.rework-with-chat.r.case-short-or-long-form]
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

```example
id: legal-template.rework-with-chat.x.eu-and-us-services
rules: [legal-template.rework-with-chat.r.case-split-into-variants]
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
id: legal-template.rework-with-chat.x.a-dpa-and-an-sow-under-the-msa
rules: [legal-template.rework-with-chat.r.case-companion-document]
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
id: legal-template.rework-with-chat.x.forty-pages-made-readable
rules: [legal-template.rework-with-chat.r.case-plain-english]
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

```example
id: legal-template.rework-with-chat.x.ravi-is-in-word-during-a-health-check
rules: [legal-template.rework-with-chat.r.while-someone-has-it-open-in-word]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - Ravi, an Editor, has "Consulting Agreement" open in Word, with Word's Track changes turned on
when: Grace's health check changes its draft
then:
  - the health check's changes go into the draft at once and show in Ravi's open Word file; a paragraph Ravi is changing at that moment keeps his words
  - when Ravi closes Word his tracked changes come back as suggestions, since Word tracked them (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion)
  - read back: after a reload, the draft holds the health check's changes and Ravi's tracked changes wait beside them as suggestions
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.rework-with-chat~legal-template-version.l.template | legal-template-version.l.template | keep | a rework that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | decided | see legal-template-version.r.each-clavia-change-saves-a-version |

A rework also changes the template's draft wording and its Last updated, and no other link it holds. A new
template made from the conversation is made by Describe in a new chat, with this template as its basis
(legal-template.rework-with-chat.r.a-new-template-from-the-conversation), and changes nothing here.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.rework-with-chat~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | someone has the template open in Word when a rework changes its draft: the change is made at once and syncs into their open Word file, a paragraph they are changing at that moment keeps their words, and their own changes come back into the draft when Word closes (a change Word tracked, as a suggestion, whoever made it) | legal-template.rework-with-chat.r.while-someone-has-it-open-in-word | decided | see legal-template.rework-with-chat.r.while-someone-has-it-open-in-word |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.rework-with-chat.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.rework-with-chat.k.copy | copy | legal-template.rework-with-chat.r.a-new-template-from-the-conversation |
| legal-template.rework-with-chat.k.outside | outside | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-with-chat.k.who-may | who-may | legal-template.edit-with-chat.r.who-may-send |
| legal-template.rework-with-chat.k.server-check | server-check | legal-template.edit-with-chat.r.who-may-send |
| legal-template.rework-with-chat.k.time | time | legal-template.rework-with-chat.r.case-change-in-the-law |
| legal-template.rework-with-chat.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.rework-with-chat.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.rework-with-chat.k.empty-input | empty-input | n/a: a rework starts only from an ask that legal-template.edit-with-chat read as a change of scope |
| legal-template.rework-with-chat.k.deleted-link | deleted-link | legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.rework-with-chat.k.read-cap | read-cap | legal-template.describe.r.case-known-type-we-dont-have |
| legal-template.rework-with-chat.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.rework-with-chat.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.rework-with-chat.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.rework-with-chat.t.added-a-clause | screen.bot-turn | Added <heading>, with N new fields. Based on <sources>. Read it before it's published. | the clause is in the draft, before governing law and the signatures, with its deal values as fields; what could not be confirmed is under Please check | legal-template.rework-with-chat.r.ask-add-a-clause | yes |
| legal-template.rework-with-chat.t.new-or-change-for-a-country | screen.question-card | Make a new template for Germany, or change this one? | Change this one reworks the template beside the chat; A new template, offered only to a Legal role, runs Describe in a new chat opened from this one, with this template as its basis, owned by the person who asked (legal-template.rework-with-chat.r.a-new-template-from-the-conversation) | legal-template.rework-with-chat.r.ask-another-jurisdiction | yes |
| legal-template.rework-with-chat.t.new-or-change-for-a-language | screen.question-card | A new template in German, or change this one? | Change this one translates the template beside the chat; A new template, offered only to a Legal role, runs Describe in a new chat opened from this one, with this template as its basis, owned by the person who asked (legal-template.rework-with-chat.r.a-new-template-from-the-conversation) | legal-template.rework-with-chat.r.ask-translate-or-bilingual | yes |
| legal-template.rework-with-chat.t.which-language-wins | screen.question-card | Which language wins if the two differ? | asked for a bilingual template; the answer is written into the wording as its own clause | legal-template.rework-with-chat.r.ask-translate-or-bilingual | yes |
| legal-template.rework-with-chat.t.translated | screen.bot-turn | Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it. | the wording is Clavia's translation, never certified, and is listed under Please check | legal-template.rework-with-chat.r.ask-translate-or-bilingual | yes |

## 8. Open questions

```question
id: q.legal-template-rework-makes-a-new-template
blocks: [legal-template.rework-with-chat.r.a-new-template-from-the-conversation]
ask: In a template's conversation, the person picks "A new template" for another country or language, or the case makes another template (a variant, a companion document). Where is the new template made, who owns it, and who may get it? Editors may be Non-legal people, who may not make templates.
options: [Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it; "A new template" is offered only to a Legal role, and an Editor who is not one sees only Change this one (recommended) | the new template is made in this same conversation, which becomes the conversation of both, owned by this template's owner | the new template is made in this conversation, owned by whoever asked, Legal or not]
recommended: Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it; "A new template" is offered only to a Legal role, and an Editor who is not one sees only Change this one
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it;" and pm:answers.md "is offered only to a Legal role, and an Editor who is not one sees only Change this one". Carried by dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat
```
