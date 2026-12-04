---
id: legal-template.start-reworking-with-chat
kind: action
thing: legal-template
verb: domain
title: Start a change of scope in a template's conversation
feature: feat.template-edit-with-chat.scope.change-of-scope
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.start-editing-with-chat]
touches: [legal-template-version.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, legal-repository-document, chat-thread]
ours: no-code-yet
status: draft
old_ids: [legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six -> legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.rework-with-chat.r.an-editors-rework-changes-the-draft -> legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft, legal-template.rework-with-chat.r.the-owner-and-share-list-do-not-move -> legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move, legal-template.rework-with-chat.r.a-new-template-from-the-conversation -> legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation, legal-template.rework-with-chat.r.while-someone-has-it-open-in-word -> legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word, legal-template.rework-with-chat.r.ask-add-a-clause -> legal-template.start-reworking-with-chat.r.ask-add-a-clause, legal-template.rework-with-chat.r.ask-another-jurisdiction -> legal-template.start-reworking-with-chat.r.ask-another-jurisdiction, legal-template.rework-with-chat.r.ask-whats-missing -> legal-template.start-reworking-with-chat.r.ask-whats-missing, legal-template.rework-with-chat.r.ask-translate-or-bilingual -> legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual, legal-template.rework-with-chat.x.ravi-sees-only-change-this-one -> legal-template.start-reworking-with-chat.x.ravi-sees-only-change-this-one, legal-template.rework-with-chat.x.an-msa-for-germany -> legal-template.start-reworking-with-chat.x.an-msa-for-germany, legal-template.rework-with-chat.x.matt-adds-a-non-solicitation-clause -> legal-template.start-reworking-with-chat.x.matt-adds-a-non-solicitation-clause, legal-template.rework-with-chat.x.add-a-non-solicitation-clause -> legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause, legal-template.rework-with-chat.x.what-else-should-an-nda-have -> legal-template.start-reworking-with-chat.x.what-else-should-an-nda-have, legal-template.rework-with-chat.x.french-beside-the-english -> legal-template.start-reworking-with-chat.x.french-beside-the-english, legal-template.rework-with-chat.x.ravi-is-in-word-during-a-health-check -> legal-template.start-reworking-with-chat.x.ravi-is-in-word-during-a-health-check, legal-template.rework-with-chat.k.same-time -> legal-template.start-reworking-with-chat.k.same-time, legal-template.rework-with-chat.k.copy -> legal-template.start-reworking-with-chat.k.copy, legal-template.rework-with-chat.k.outside -> legal-template.start-reworking-with-chat.k.outside, legal-template.rework-with-chat.k.who-may -> legal-template.start-reworking-with-chat.k.who-may, legal-template.rework-with-chat.k.server-check -> legal-template.start-reworking-with-chat.k.server-check, legal-template.rework-with-chat.k.part-done -> legal-template.start-reworking-with-chat.k.part-done, legal-template.rework-with-chat.k.call-fails -> legal-template.start-reworking-with-chat.k.call-fails, legal-template.rework-with-chat.k.empty-input -> legal-template.start-reworking-with-chat.k.empty-input, legal-template.rework-with-chat.k.deleted-link -> legal-template.start-reworking-with-chat.k.deleted-link, legal-template.rework-with-chat.k.read-cap -> legal-template.start-reworking-with-chat.k.read-cap, legal-template.rework-with-chat.k.outside-value -> legal-template.start-reworking-with-chat.k.outside-value, legal-template.rework-with-chat.k.outside-must-not-hold -> legal-template.start-reworking-with-chat.k.outside-must-not-hold, legal-template.rework-with-chat.k.numeric-range -> legal-template.start-reworking-with-chat.k.numeric-range, legal-template.rework-with-chat~legal-template-version.l.template -> legal-template.start-reworking-with-chat~legal-template-version.l.template, legal-template.rework-with-chat~legal-template.s.open-in-word -> legal-template.start-reworking-with-chat~legal-template.s.open-in-word, legal-template.rework-with-chat.t.added-a-clause -> legal-template.start-reworking-with-chat.t.added-a-clause, legal-template.rework-with-chat.t.new-or-change-for-a-country -> legal-template.start-reworking-with-chat.t.new-or-change-for-a-country, legal-template.rework-with-chat.t.new-or-change-for-a-language -> legal-template.start-reworking-with-chat.t.new-or-change-for-a-language, legal-template.rework-with-chat.t.which-language-wins -> legal-template.start-reworking-with-chat.t.which-language-wins, legal-template.rework-with-chat.t.translated -> legal-template.start-reworking-with-chat.t.translated]
---

# Start a change of scope in a template's conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-start-reworking-with-chat.md](../../answers/legal-template-start-reworking-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A rework's own start, since chg.2026-11-29.split-rework-with-chat: legal-template.start-editing-with-chat hands it an ask that changes scope, and this page holds how such a change runs and the asks that change scope. In that same chat it runs legal-template.rework-change-what-it-says and legal-template.rework-make-variants-and-versions, where the numbered cases of changing a kept template sit, split between what it says and what other forms it takes.

The rework page said, before it was split:

When an ask in a template's conversation changes its scope (add a clause or a section, change the
jurisdiction or make a version for another country, find what is missing, translate or make it
bilingual, or any of the cases of changing a template the company keeps), legal-template.start-editing-with-chat
hands it here. Clavia then runs all six steps on the part the ask touches: it settles where to look and
reads, makes its plan without posting it, asks the decisions with question cards, drafts in the company's style,
checks, and replies as after drafting (conv.template-drafting.r.the-reply-after-drafting). The change
goes into the draft directly, for the owner, a Legal Admin or an Editor alike, as on
legal-template.start-editing-with-chat (legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft,
legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft); none of it is a suggested change
(dec.2026-11-27.editors-edit-the-draft-directly). A rework's "A new template" is made in this same
chat, which can make several templates (legal-template.start-reworking-with-chat.r.a-new-template-is-made-here). Like any change Clavia makes, a rework
that changes the draft is kept as a new version too (legal-template-version.r.each-clavia-change-saves-a-version). Nothing of this is built (`ours: no-code-yet`).

Who may send is legal-template.start-editing-with-chat.r.who-may-send. The six steps, where to look, the plan
(made but not posted), the sources and the check are on `conv.template-drafting`.

## 2. Rules

### How a change of scope runs

#### legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six · A change of scope runs all six steps, on the part it touches
**When** an ask in a template's conversation is a change of scope, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps on the part of the template the ask touches: ask **Where should I look?** when the sources are not clear (kind.template-card.where-to-look), read, make the plan without posting it (conv.template-drafting.r.the-plan-is-made-but-not-shown), ask the open decisions, draft (marking each waiting suggestion whose text it changes, legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text), and check; then reply as conv.template-drafting.r.the-reply-after-drafting says.

```rule
id: legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six
ears: event
uses: [legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.made-by, legal-template-version.f.number, legal-template-version.r.each-clavia-change-saves-a-version, legal-template.f.blocks, legal-template-suggestion.f.text-changed-since]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.start-reworking-with-chat.x.an-msa-for-germany, legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-11-26-templates.md "A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches"
  - pm:request-2026-11-26-templates.md "Describe, Extract, Edit with Chat (change of scope)"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft · An Editor's rework changes the draft and saves a version, as anyone's does
**When** an Editor of the template asks for a change of scope (legal-template.c.may-change), **the system shall** make the rework's change in the draft directly and save it as a new version marked as made by Clavia, as for the owner or a Legal Admin (legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft, legal-template-version.r.each-clavia-change-saves-a-version); no part of it waits as a suggested change (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), and the reply ends with B4.2's next step for someone who is not the owner, "…and the owner or a Legal Admin can publish it." (legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply).

```rule
id: legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.start-reworking-with-chat.x.matt-adds-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
  - pm:request-2026-11-26-templates.md "…and the owner or a Legal Admin can publish it."
```

The request had an Editor's rework land as suggested changes, each the Editor's, in the rule above it;
that sentence ended on 27 Nov under dec.2026-11-27.editors-edit-the-draft-directly, and this rule says
what an Editor's rework does now.

#### legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move · A rework moves neither the owner nor the share list
**When** a rework changes a template's draft, **the system shall** keep the template's owner, its share list and its status exactly as they were before the ask.

```rule
id: legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-11-26-templates.md "and never changes its owner or its status."
```

#### legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation · (removed) "A new template" picked in a template's conversation is described in a new chat
Removed on 2026-12-03 by dec.2026-12-03.several-templates-in-any-template-chat: "A new template" is made in the same chat, not in a new one (legal-template.start-reworking-with-chat.r.a-new-template-is-made-here). As it was: **When** the person picks "A new template" for another country or language, or the case makes another template (a variant, a companion document), **the system shall** run Describe in a new chat, opened from this one, with this template as its basis, the person who asked owning the new template; it shall offer "A new template" only to a Legal role, so an Editor who is not one sees only Change this one; the template beside the chat is not changed by it.

```rule
id: legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation
ears: event
uses: [legal-template.c.may-create, legal-template.f.owner, legal-template.f.conversation]
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-03.several-templates-in-any-template-chat
questions: []
examples: []
sources:
  - pm:request-2026-11-26-templates.md "Make a new template for Germany, or change this one?"
  - pm:request-2026-11-26-templates.md "A new template (Recommended) · Change this one."
  - pm:answers.md "Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it;"
  - pm:answers.md "is offered only to a Legal role, and an Editor who is not one sees only Change this one"
```

#### legal-template.start-reworking-with-chat.r.a-new-template-is-made-here · Rework's new template is made in the same chat
**When** the person picks A new template in a Rework (another jurisdiction, a translation, a variant), **the system shall** make it in the same chat, by Describe with the template beside the chat as its basis, owned by the person who asked, open it beside the chat once it is made, and leave the template it was based on unchanged; it shall still offer A new template only to a Legal role, so an Editor who is not one sees only Change this one.

```rule
id: legal-template.start-reworking-with-chat.r.a-new-template-is-made-here
ears: event
uses: [legal-template.c.may-create, legal-template.f.owner, legal-template.f.conversation]
cases: [who-may, copy]
states: []
status: decided
decision: dec.2026-12-03.several-templates-in-any-template-chat
questions: []
examples: [legal-template.start-reworking-with-chat.x.an-msa-for-germany, legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat, legal-template.start-reworking-with-chat.x.ravi-sees-only-change-this-one]
sources:
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Multiple templates possible in any chat, even in describe and rework"
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Yes need to change"
  - pm:answers.md "is offered only to a Legal role, and an Editor who is not one sees only Change this one"
```

It replaces legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation, under which Describe ran in a new chat opened from this one
(dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat). The chat is then the
conversation of both templates, and a later change goes to the one open beside it
(legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat).

#### legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word · (removed) A rework while someone has the template open in Word
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: nobody opens a template in Word, so a rework never meets a Word session. As it was: **When** a rework changes the draft of a template that a person has open in Word right now (legal-template.s.open-in-word), **the system shall** make the rework's change at once and sync it into the open Word file, as Clavia does in Edit with Chat (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word), and keeps the Word user's own words where they are changing the same paragraph, as that rule says.

```rule
id: legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word
ears: complex
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-template-clavia-changes-the-draft-while-open-in-word, q.legal-template-what-the-chat-shows-while-clavia-waits-for-word]
examples: [legal-template.start-reworking-with-chat.x.ravi-is-in-word-during-a-health-check]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the"
  - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
```

### The asks that change scope

#### legal-template.start-reworking-with-chat.r.ask-add-a-clause · Add a clause or section
**When** the person asks to add a clause or a section ("add a non-solicitation clause"), **the system shall** research it for the template's type and jurisdiction (conv.template-drafting.r.sources-rank-in-this-order); ask the decisions it raises with question cards (for a non-solicitation clause, "How long?", with the options 12 months, Recommended as the market standard of 3 of 4 samples, 6 months, and Leave it as a field); write it in the company's style; place it where such clauses go, before governing law and the signatures; make its deal values fields; cite any rule of the jurisdiction it found and put under **Please check** anything it could not confirm; and reply as conv.template-drafting.r.the-reply-after-drafting says (legal-template.start-reworking-with-chat.t.added-a-clause): one sentence saying what was added, its new fields and what it does ("Added **Non-solicitation of staff**, with 1 new field: neither side may hire the other's staff for 12 months after the agreement ends."); **Built from your answers:** each answer to its cards ("How long: 12 months"); **Added beyond your answers:** each part of the clause not from an answer, with its source ("Who it covers: staff who worked on the deal — 3 of 4 market NDAs read"); **Left out:** what it considered and did not write, with the reason; **Please check:** what it could not confirm; each list only when it has items; then "Read it before it's published." and "Saved in the draft, not yet published."

```rule
id: legal-template.start-reworking-with-chat.r.ask-add-a-clause
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.jurisdiction, legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-reply-has-four-lists
questions: []
examples: [legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "Built from your answers · Added beyond your answers · Left out · Please check, and opens with one sentence saying what the template is."
  - pm:request-2026-11-26-templates.md "Researches it for this template's type and jurisdiction (§B2.3); asks the decisions it raises with question cards"
  - pm:request-2026-11-26-templates.md "12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field"
  - pm:request-2026-11-26-templates.md "writes it in the company's style; places it where such clauses go (before governing law and signatures); deal values become fields. Any rule of the jurisdiction it found is cited; anything it couldn't confirm is under **Please check**"
  - pm:request-2026-11-26-templates.md "Read it before it's published."
```

#### legal-template.start-reworking-with-chat.r.ask-another-jurisdiction · Change the jurisdiction, or make a version for another country
**When** the person asks to change the jurisdiction or to make a version for another country ("make this work for Germany"), **the system shall** first ask, on one needed question card (kind.template-card.new-or-change-for-a-country), "Make a new template for Germany, or change this one?" (legal-template.start-reworking-with-chat.t.new-or-change-for-a-country) with A new template (Recommended) and Change this one; then run all six steps as case 16 (legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction), and reply as after drafting (conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany).

```rule
id: legal-template.start-reworking-with-chat.r.ask-another-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-reworking-with-chat.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "Asks first:"
  - pm:request-2026-11-26-templates.md "Then runs all six steps as case 16 (§B2.2)"
  - pm:request-2026-11-26-templates.md "As §B2.9"
```

#### legal-template.start-reworking-with-chat.r.ask-whats-missing · Ask what is missing: a list with sources, nothing changed
**When** the person asks what the template is missing ("what else should an NDA have?"), **the system shall** research, answer with a list, each item with its basis, change nothing, and offer the items as suggestions under the reply.

```rule
id: legal-template.start-reworking-with-chat.r.ask-whats-missing
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-reworking-with-chat.x.what-else-should-an-nda-have]
sources:
  - pm:request-2026-11-26-templates.md "Researches; answers with a list, each item with its basis; changes nothing; offers the items as suggestions"
  - pm:request-2026-11-26-templates.md "A list with sources"
```

#### legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual · Translate, or make it bilingual
**When** the person asks to translate the template or make it bilingual ("make a German version", "add French beside the English"), **the system shall** first ask, on a needed question card (kind.template-card.new-or-change-for-a-language), "A new template in German, or change this one?" (legal-template.start-reworking-with-chat.t.new-or-change-for-a-language) with A new template (Recommended) and Change this one, and for a bilingual one also "Which language wins if the two differ?" (kind.template-card.which-language-wins); then translate it clause by clause, side by side when bilingual, each defined term translated once and used the same way throughout, write the "which language wins" clause in, list the translation under **Please check**, and reply as conv.template-drafting.r.the-reply-after-drafting says (legal-template.start-reworking-with-chat.t.translated): "Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it."; **Built from your answers:** the choice to change this template and, for a bilingual one, which language wins; **Added beyond your answers:** each defined term's translation and where it came from ("Territory — Territoire, as your Belgian template has it"); **Left out:** anything not translated, with the reason; **Please check:** the translation; each list only when it has items; then "Saved in the draft, not yet published."

```rule
id: legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual
ears: event
uses: [legal-template.f.blocks, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-reply-has-four-lists
questions: []
examples: [legal-template.start-reworking-with-chat.x.french-beside-the-english]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-11-26-templates.md "A new template in German, or change this one?"
  - pm:request-2026-11-26-templates.md "Then translates clause by clause, side by side when bilingual, defined terms translated once and used the same way throughout, and writes the"
  - pm:request-2026-11-26-templates.md "This is my translation, not a certified one; have a lawyer fluent in German check it."
  - pm:request-2026-11-26-templates.md "— also listed under **Please check**"
```

## 3. Examples

```example
id: legal-template.start-reworking-with-chat.x.ravi-sees-only-change-this-one
rules: [legal-template.start-reworking-with-chat.r.a-new-template-is-made-here]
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
id: legal-template.start-reworking-with-chat.x.an-msa-for-germany
rules: [legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction, legal-template.start-reworking-with-chat.r.ask-another-jurisdiction, legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.a-new-template-is-made-here]
case: happy
states: [legal-template.s.published]
given:
  - the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace is in the UK MSA's conversation
when: she types "make this work for Germany" and, on "Make a new template for Germany, or change this one?", passes over A new template (Recommended) and picks Change this one
then:
  - step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs
  - step 2, the plan, which no message shows: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Left out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide: Courts or arbitration · Language · Our German entity. Every section Clavia looked at has one of the three statuses; Clavia says only one line on what it read before the cards
  - no card asks which template to base it on: the UK MSA beside the chat is the one changed
  - step 3, the question cards: Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give)
  - the reply is in the shape of conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany, its opening sentence naming the UK MSA v6 as the base; had she kept A new template, the German MSA would have been made in this same chat, with the UK MSA as its basis, and Grace would own it (legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat)
  - read back: the UK MSA's Details after a reload show Jurisdiction Germany and "v7 · v6 published"; Intake still offers v6
proof: none
```

```example
id: legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat
rules: [legal-template.start-reworking-with-chat.r.a-new-template-is-made-here]
case: copy
states: [legal-template.s.published]
given:
  - Grace, a Legal Senior, is in the UK MSA's conversation; the UK MSA is published at v6
when: she types "make this work for Germany" and keeps A new template (Recommended)
then:
  - no new chat opens: in this chat Clavia runs Describe with the UK MSA as its basis: it makes its plan without posting it, asks, and drafts
  - "MSA Template", owned by Grace, opens beside the chat once it is made, named by its type with no country (conv.template-drafting.r.how-the-name-is-set); the UK MSA is not changed
  - she then types "make the liability cap 18 months": the change goes to MSA Template, the one beside the chat
  - read back: Grace's Templates list after a reload holds MSA Template, a Draft, and the UK MSA still reads v6 with no new version
proof: none
```

```example
id: legal-template.start-reworking-with-chat.x.matt-adds-a-non-solicitation-clause
rules: [legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft]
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
id: legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause
rules: [legal-template.start-reworking-with-chat.r.ask-add-a-clause, legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move, legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps]
case: happy
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is published at v4, owned by Grace, shared with Matt Rivera as Editor
when: Grace types "add a non-solicitation clause"
then:
  - Clavia researches non-solicitation for a UK NDA, says in one line what it read, posts no plan, then asks "How long?": 12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field
  - she picks 12 months; the clause is written in the company's style just before Governing law, the hiring party's name as a field
  - the reply opens "Added Non-solicitation of staff, with 1 new field: neither side may hire the other's staff for 12 months after the agreement ends."; then "Built from your answers: How long: 12 months", "Added beyond your answers: Who it covers: staff who worked on the deal — 3 of 4 market NDAs read · Where it sits: before Governing law — your Mutual NDA (UK) v4", and Please check when it has items; then "Read it before it's published." and "Saved in the draft, not yet published."
  - read back: the template after a reload has the clause before Governing law and reads "v5 · v4 published"; its owner is still Grace and Matt is still its Editor
proof: none
```

```example
id: legal-template.start-reworking-with-chat.x.what-else-should-an-nda-have
rules: [legal-template.start-reworking-with-chat.r.ask-whats-missing]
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
id: legal-template.start-reworking-with-chat.x.french-beside-the-english
rules: [legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual, legal-template.rework-make-variants-and-versions.r.case-translation]
case: happy
states: [legal-template.s.draft]
given:
  - "Distribution Agreement" is worded in English; the company's Belgian template already translates "Territory" as "Territoire"
when: Grace types "add French beside the English", picks Change this one, and answers "Which language wins if the two differ?" with English
then:
  - each clause is set out in English and French side by side, "Territory" always "Territoire", and a clause says English wins
  - the reply reads "Translated into French: 14 sections. This is my translation, not a certified one; have a lawyer fluent in French check it."; then "Built from your answers: Change this one · English wins if the two differ", "Added beyond your answers: Territory — Territoire, as your Belgian template has it", and the translation under Please check; then "Saved in the draft, not yet published."
  - read back: the template after a reload reads side by side in both languages, with the which-language-wins clause
proof: none
```

```example
id: legal-template.start-reworking-with-chat.x.ravi-is-in-word-during-a-health-check
rules: [legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word]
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
| legal-template.start-reworking-with-chat~legal-template-version.l.template | legal-template-version.l.template | keep | a rework that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | decided | see legal-template-version.r.each-clavia-change-saves-a-version |

A rework also changes the template's draft wording and its Last updated, and no other link it holds. A new
template made from the conversation is made by Describe in this same chat, with this template as its basis
(legal-template.start-reworking-with-chat.r.a-new-template-is-made-here), and changes nothing here.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.start-reworking-with-chat~legal-template.s.open-in-word | legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a rework never meets a Word session | nothing: since 2026-12-03 no template is opened in Word | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) | decided | see legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.start-reworking-with-chat.k.same-time | same-time | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| legal-template.start-reworking-with-chat.k.copy | copy | legal-template.start-reworking-with-chat.r.a-new-template-is-made-here |
| legal-template.start-reworking-with-chat.k.outside | outside | conv.template-drafting.r.which-research-service-is-used |
| legal-template.start-reworking-with-chat.k.who-may | who-may | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.start-reworking-with-chat.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.start-reworking-with-chat.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.start-reworking-with-chat.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.start-reworking-with-chat.k.empty-input | empty-input | n/a: a rework starts only from an ask that legal-template.start-editing-with-chat read as a change of scope |
| legal-template.start-reworking-with-chat.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.start-reworking-with-chat.k.read-cap | read-cap | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have |
| legal-template.start-reworking-with-chat.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.start-reworking-with-chat.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.start-reworking-with-chat.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |
| legal-template.start-reworking-with-chat.k.time | time | legal-template.rework-change-what-it-says.r.case-change-in-the-law |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-reworking-with-chat.t.added-a-clause | screen.bot-turn | Added <heading>, with N new fields: <what it does>. Built from your answers: … Added beyond your answers: … Left out: … Please check: … Read it before it's published. Saved in the draft, not yet published. | the clause is in the draft, before governing law and the signatures, with its deal values as fields; the opening says what it does; the lists say what came from the answers, what Clavia added and from where, what it left out, and what could not be confirmed, each only when it has items | legal-template.start-reworking-with-chat.r.ask-add-a-clause | yes |
| legal-template.start-reworking-with-chat.t.new-or-change-for-a-country | screen.question-card | Make a new template for Germany, or change this one? | Change this one reworks the template beside the chat; A new template, offered only to a Legal role, runs Describe in this same chat, with this template as its basis, owned by the person who asked, and opens the new template beside the chat (legal-template.start-reworking-with-chat.r.a-new-template-is-made-here) | legal-template.start-reworking-with-chat.r.ask-another-jurisdiction | yes |
| legal-template.start-reworking-with-chat.t.new-or-change-for-a-language | screen.question-card | A new template in German, or change this one? | Change this one translates the template beside the chat; A new template, offered only to a Legal role, runs Describe in this same chat, with this template as its basis, owned by the person who asked, and opens the new template beside the chat (legal-template.start-reworking-with-chat.r.a-new-template-is-made-here) | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | yes |
| legal-template.start-reworking-with-chat.t.which-language-wins | screen.question-card | Which language wins if the two differ? | asked for a bilingual template; the answer is written into the wording as its own clause | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | yes |
| legal-template.start-reworking-with-chat.t.translated | screen.bot-turn | Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it. Built from your answers: … Added beyond your answers: … Left out: … Please check: … Saved in the draft, not yet published. | the wording is Clavia's translation, never certified, and is listed under Please check; the lists say what came from the answers, where each translated term came from and what was not translated, each only when it has items | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | yes |

## 8. Open questions

```question
id: q.legal-template-rework-makes-a-new-template
blocks: [legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation]
ask: In a template's conversation, the person picks "A new template" for another country or language, or the case makes another template (a variant, a companion document). Where is the new template made, who owns it, and who may get it? Editors may be Non-legal people, who may not make templates.
options: [Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it; "A new template" is offered only to a Legal role, and an Editor who is not one sees only Change this one (recommended) | the new template is made in this same conversation, which becomes the conversation of both, owned by this template's owner | the new template is made in this conversation, owned by whoever asked, Legal or not]
recommended: Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it; "A new template" is offered only to a Legal role, and an Editor who is not one sees only Change this one
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 (where it is made was changed on 2026-12-03 by dec.2026-12-03.several-templates-in-any-template-chat: in the same chat) - pm:answers.md "Describe runs in a new chat, opened from this one, with this template as its basis; the person who asked owns it;" and pm:answers.md "is offered only to a Legal role, and an Editor who is not one sees only Change this one". Carried by dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat
```
