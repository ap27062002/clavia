---
id: book.answer-legal-template-extract
kind: generated
title: What happens when someone does this: Extract a template from signed contracts
status: generated
---

# What happens when: Extract a template from signed contracts

Action `legal-template.extract`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/extract.md](../part-3-templates/legal-template/extract.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.extract-contracts-dialog.continue-in-chat`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-3-templates/legal-template/extract.md](../part-3-templates/legal-template/extract.md))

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
