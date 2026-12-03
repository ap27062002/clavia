---
id: legal-template.describe
kind: action
thing: legal-template
verb: create
title: Describe a template and let Clavia draft it
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.create-template-page.send, screen.composer.send, screen.bot-turn.follow-up]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, legal-repository-document, chat-thread]
ours: no-code-yet
status: removed
old_ids: []
---

# Describe a template and let Clavia draft it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe.md](../../answers/legal-template-describe.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-29 (chg.2026-11-29.split-describe). It held 53 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-describing (it starts the flow; each part after it is started by the one before): Who starts it, and from where, The reply, What it writes.
- legal-template.describe-run-the-steps: How Describe thinks: the six steps and the cases.
- legal-template.describe-read-the-ask: Step 1: reading the ask.
- legal-template.describe-base-and-draft: Step 2: what to base it on, Step 4: drafting.
- legal-template.describe-ask-the-questions: Step 3: the questions.
- legal-template.describe-use-the-question-sets: Step 3: the questions.
- legal-template.describe-name-and-use-files: Name, Files attached in Describe.

What the page said before it was split:

A Legal user (a Legal Admin, Senior or Junior) describes the document they want a template for, in
words, with files, or both. They start from New Template → Describe a template (the Create New
Template page), by asking for a template in New Chat, or by picking "Turn it into a template" after a
redline. Clavia runs every step of conv.template-drafting.r.every-flow-runs-its-steps in that chat:
it works out what is asked; it settles where to look, and reads; it makes its plan, which it does not post, and says in one line what it found;
it asks what the evidence does not settle, with question cards; it drafts; and it checks the draft. It then makes one template, a Draft at v1 owned by the person, opens it
beside the chat and replies with what it did. Nothing of this is built (`ours: no-code-yet`).

Every rule shared by Describe, Upload, Extract and Edit with Chat lives once on
`conv.template-drafting` (the six steps, the cases Clavia works out first, the 13 points, the order of
sources, never making things up, the plan it makes but does not post, the question card's template words, the check,
the reply, suggestions, field groups A, B and C, how details and names are set). This page holds what is
Describe's own: how it starts, how it reads the ask, what it bases the template on, which questions it
asks (with the question sets it is given as worked examples), how it names the template, what it does
with files, and its reply. The question card itself is part-1's (chat-turn.r.question-card-one-question-at-a-time
and the rules after it).

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-template.start-describing.

## 5. People part way through
None: the page is removed. What it said moved to legal-template.start-describing.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None of its own: each question moved to the page of the rule it blocks.
