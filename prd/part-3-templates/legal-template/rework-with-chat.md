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
status: removed
old_ids: []
---

# Rework a template in its conversation when the change is one of scope

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-rework-with-chat.md](../../answers/legal-template-rework-with-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-29 (chg.2026-11-29.split-rework-with-chat). It held 19 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-reworking-with-chat (it starts the flow, and starts the others): How a change of scope runs, The asks that change scope.
- legal-template.rework-change-what-it-says: The cases of changing a template the company keeps.
- legal-template.rework-make-variants-and-versions: The cases of changing a template the company keeps.

What the page said before it was split:

When an ask in a template's conversation changes its scope (add a clause or a section, change the
jurisdiction or make a version for another country, find what is missing, translate or make it
bilingual, or any of the cases of changing a template the company keeps), legal-template.edit-with-chat
hands it here. Clavia then runs all six steps on the part the ask touches: it settles where to look and
reads, makes its plan without posting it, asks the decisions with question cards, drafts in the company's style,
checks, and replies as after drafting (conv.template-drafting.r.the-reply-after-drafting). The change
goes into the draft directly, for the owner, a Legal Admin or an Editor alike, as on
legal-template.edit-with-chat (legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft,
legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft); none of it is a suggested change
(dec.2026-11-27.editors-edit-the-draft-directly). A rework runs in either of the company's edit modes; in
Word mode it changes content that is read only in Clavia, and syncs live into an open Word file
(legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes). Like any change Clavia makes, a rework
that changes the draft is kept as a new version too (legal-template-version.r.each-clavia-change-saves-a-version). Nothing of this is built (`ours: no-code-yet`).

Who may send is legal-template.start-editing-with-chat.r.who-may-send. The six steps, where to look, the plan
(made but not posted), the sources and the check are on `conv.template-drafting`.

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-template.start-reworking-with-chat.

## 5. People part way through
None: the page is removed. What it said moved to legal-template.start-reworking-with-chat.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None of its own: each question moved to the page of the rule it blocks.
