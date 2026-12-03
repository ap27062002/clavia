---
id: book.answer-legal-template-describe
kind: generated
title: What happens when someone does this: Describe a template and let Clavia draft it
status: generated
---

# What happens when: Describe a template and let Clavia draft it

Action `legal-template.describe`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/describe.md](../part-3-templates/legal-template/describe.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.create-template-page.send`, `screen.composer.send`, `screen.bot-turn.follow-up`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-3-templates/legal-template/describe.md](../part-3-templates/legal-template/describe.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- created the template (described, uploaded <file>, or built from N signed contracts) (kind.legal-template-activity.created). Triggers that listen: none.
- Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type created the template (described, uploaded <file>, or built from N signed contracts) (kind.legal-template-activity.created); see [kind.legal-template-activity.created](../part-3-templates/kinds-legal-template-activity.md).
- A person's history row of type Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version); see [kind.legal-template-activity.clavia-saved-a-version](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
