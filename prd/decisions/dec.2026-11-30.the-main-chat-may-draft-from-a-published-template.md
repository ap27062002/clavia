---
id: dec.2026-11-30.the-main-chat-may-draft-from-a-published-template
kind: decision
title: Clavia's main chat may draft a document from a published template, the same way Intake does
status: agreed
---

# Clavia's main chat may draft a document from a published template, the same way Intake does

## 1. Question
Since 2026-11-27 Use Template is the Intake part's, and on 2026-11-29 the book read that a document is drafted from a template only through Intake, so the main chat's Draft from a template job ran no action. The PM team was asked whether the main chat may draft from a template itself (q.chat-job-draft-from-a-template-in-the-main-chat, LB-1582).

## 2. Choice

```decision
id: dec.2026-11-30.the-main-chat-may-draft-from-a-published-template
question: May Clavia's main chat draft a document from a template, or must it send people to Intake?
options: [Only through Intake: in chat, Clavia offers to start a request and drafts nothing itself | Chat may draft from a published template too, the same way Intake does | Chat may draft, but only for Legal roles]
chosen: Chat may draft from a published template too, the same way Intake does
reason: Hitansh Chandra, for the PM team, on LB-1582 on 2026-11-30, pm:answers.md "Chat may draft from a published template too, the same way Intake does"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
replaces: [dec.2026-11-29.legal-template-list-use-template-for-non-legal]
answers: [q.chat-job-draft-from-a-template-in-the-main-chat]
changes: [kind.chat-job.draft-from-a-template, feat.chat-flows.scope.job-draft-from-a-template, word.template, legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal]
may_change_if: the PM team wants drafting from a template kept to Intake again, or kept to some roles
```

## 3. Why
On LB-1582 Hitansh Chandra picked option B, not the recommended Intake-only option. It is one-way: it widens where a document may be drafted from a template, and who may do it there.

What it changes:
- **The main chat may draft from a template.** The Draft from a template job (kind.chat-job.draft-from-a-template), reached by the Draft from a template and Template + precedent pills or by typing the words, is in (feat.chat-flows.scope.job-draft-from-a-template). A document is no longer drafted from a template only through Intake.
- **The same way Intake does.** Like Intake, the chat uses published templates only, each on its published version, and Clavia offers the one that fits, asking with a card when more than one could fit and saying so when none does (feat.use-template.scope.intake, feat.use-template.scope.submit-with-ai-picks). The template's own Activity gets no line and Drafts made no count, as for Intake (dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out).
- **Not only Legal roles.** Option C (Legal roles only) lost, so Non-legal people may run the job too.

What the answer does not say, and the book does not guess: what the chat's draft becomes and where it is kept (q.chat-job-draft-from-a-template-what-it-writes), and how its blanks are filled when there is no request to fill them from (q.chat-job-draft-from-a-template-how-blanks-are-filled). Until both are answered no action is written for the job.

**What it replaces, and what it carries unchanged.** dec.2026-11-29.legal-template-list-use-template-for-non-legal chose "no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27: a document is drafted from a template only through Intake". Its reason no longer holds, so this page replaces it. Its choice for the list itself is not touched by this answer and is carried here unchanged: the Templates list's row ⋯ menu offers Use Template to no one, Non-legal or Legal (screen.templates-list.row-use-template), as Hitansh Chandra answered on 2026-11-29 (pm:answers.md "no Use Template in the list's row menu for anyone"). The Use Template page stays the Intake part's.
