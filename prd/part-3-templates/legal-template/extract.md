---
id: legal-template.extract
kind: action
thing: legal-template
verb: create
title: Extract a template from signed contracts
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.extract-contracts-dialog.continue-in-chat]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-repository-document, legal-template-version, chat-thread]
ours: no-code-yet
status: removed
old_ids: []
---

# Extract a template from signed contracts

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-extract.md](../../answers/legal-template-extract.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-29 (chg.2026-11-29.split-extract). It held 31 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-extracting (it starts the flow; each part after it is started by the one before): Who starts it, and the dialog, How Extract thinks.
- legal-template.extract-check-the-contracts: Checks before anything is built.
- legal-template.extract-group-and-ask: The grouping card, The plan and the questions, The blanks card.
- legal-template.extract-build-and-reply: Building, and the reply, and from Who starts it, and the dialog the rule on who owns what is built.

What the page said before it was split:

A Legal user opens New Template → Extract from signed contracts, adds one or more signed contracts
(from the computer, the Repository, DocuSign or another connected source), may add a note, and
presses Continue in Chat. Clavia reads the contracts, checks each is signed by every party and on the
company's own paper, places amendments with their contracts, and always shows the grouping card
first, even for one template. For each template it researches, makes its plan (not posted) with how many
contracts have each section, and asks what is open: above all, where the signed versions differ,
which wording to keep ("What most of them agreed" is recommended), and whether to make a new
template or a new version of one the company keeps. After the blanks card it builds each template as
a Draft at v1, wording clause by clause by the chosen rule, with signatures, certificate pages and
envelope ids removed, and replies with what it kept where the contracts differed. Nothing of this is
built (`ours: no-code-yet`).

Shared rules live on `conv.template-drafting`: the steps, the grouping card, the plan (made but not posted), the
question card's template words, the blanks card and its field groups, the details, the check and the
reply's ending. Under plan §A Q4(b), "What most of them agreed" here wins over the older chat rule
that a template from precedents follows the newest one; that rule's page changes in part-1.

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-template.start-extracting.

## 5. People part way through
None: the page is removed. What it said moved to legal-template.start-extracting.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None of its own: each question moved to the page of the rule it blocks.
