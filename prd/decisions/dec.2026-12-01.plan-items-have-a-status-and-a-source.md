---
id: dec.2026-12-01.plan-items-have-a-status-and-a-source
kind: decision
title: Every plan item has one status and names its source, and the draft matches the plan
status: agreed
---

# Every plan item has one status and names its source, and the draft matches the plan

## 1. Question
In QA (Atlas LB-1608) Clavia's Describe plan listed six sections under "Standard for Mutual NDA", each
"as in Mutual NDA", and the draft then added Obligations and Return of Information that the plan never
named. The labels mixed what happens to a section (kept, standard, to decide) with where it came from,
and nothing held the draft to the plan. Hitansh Chandra was asked whether to write a full model into the
book: a status and a source on every item, twelve sources, the From your ask and Not checked lines, and
a rule that the draft matches the plan.

## 2. Choice

```decision
id: dec.2026-12-01.plan-items-have-a-status-and-a-source
question: How does the plan say what happens to each section and what it rests on, and is the draft held to it?
options: [Keep the seven labels of 2026-11-26 as they are | Every item has one status (In, To decide, Leaving out) and every In item names one or more of twelve sources; From your ask and Not checked lines; the draft matches the plan]
chosen: Every item has one status (In, To decide, Leaving out) and every In item names one or more of twelve sources; From your ask and Not checked lines; the draft matches the plan
reason: Hitansh Chandra, for the PM team, on 2026-12-01 after LB-1608, pm:request-2026-12-01-templates-plan-status-and-source.md "Yes"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-01
replaces: []
answers: []
changes: [legal-template.start-describing.t.drafted, legal-template.start-describing.t.reply-variants, conv.template-drafting.r.the-plan-labels, conv.template-drafting.r.plan-items-name-their-basis, conv.template-drafting.r.every-section-has-one-status, conv.template-drafting.r.the-plan-sources, conv.template-drafting.r.market-wording-only-when-samples-were-read, conv.template-drafting.r.from-your-ask-and-not-checked, conv.template-drafting.r.the-draft-matches-the-plan, conv.template-drafting.r.the-reply-after-drafting, legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.start-describing.r.the-reply-says-what-it-was-based-on]
may_change_if: the PM team finds a plan reads better grouped by source again, or wants a new kind of source
```

## 3. Why
Hitansh Chandra answered "Yes" to the full model (pm:request-2026-12-01-templates-plan-status-and-source.md "Yes").
It is two-way: it changes what Clavia writes in a chat message and how a draft is checked against it;
it stores nothing new and nothing about a template already made changes.

What it settles:
- **One status per section.** In · To decide (asked next) · Leaving out, with the reason. Nothing Clavia
  considered is missing from the plan (conv.template-drafting.r.every-section-has-one-status).
- **The status is the grouping; the source rides on the item.** The old labels Kept from your templates,
  Standard for <type>, Required in <jurisdiction>, Changed for … and Added for … are no longer groups:
  they become sources after the dash on an In item ("— your Mutual NDA v4", "— 3 market NDAs read",
  "— required under UK GDPR", "— changed from v4: 3 → 5 years"). This reading was chosen over keeping
  the old headings inside In because the QA fault was exactly a heading ("Standard for") that hid where
  each item came from, and because one item may rest on more than one source, which a heading cannot
  show (conv.template-drafting.r.the-plan-labels).
- **Twelve sources** (conv.template-drafting.r.the-plan-sources). How they sit on kind.template-source:
  the ask, a card answer, a file given and a context note are the person's words; the base template, a
  borrowed clause, a change from vN and a translation are the company's templates; "N of M signed" is
  signed contracts; "N market <type>s read" is market samples; "standard drafting, no sample read" is
  Clavia's own drafting; "required under <law>" is the law. As before, a playbook is
  not read for a template; edits after drafting (an Editor's suggestion, typing) are left to the reply
  and the template's Activity.
- **"Market standard" only when samples were read in this run**; otherwise the item says "standard
  drafting, no sample read" (conv.template-drafting.r.market-wording-only-when-samples-were-read). This is
  conv.template-drafting.r.never-states-without-a-source-read-this-run applied to the plan's own words
  (Atlas LB-1605).
- **From your ask and Not checked**, each only when it has items (conv.template-drafting.r.from-your-ask-and-not-checked).
- **The draft matches the plan** (conv.template-drafting.r.the-draft-matches-the-plan): exactly the In
  sections; anything added or dropped after the plan is named in the reply with its cause.

What it keeps: the plan is still an ordinary chat message with nothing to press, changed by typing
(conv.template-drafting.r.the-plan-is-a-chat-message, dec.2026-11-26.clavias-template-drafting-is-decided).

What it left open, answered by Hitansh Chandra on 2026-12-01 (word for word at the foot of the request
file): what the market options on two cards (Describe's Basis, Extract's wording) become in a run that read
no sample (q.legal-template-market-standard-option-when-no-sample-was-read). He said such a run should not
happen, and chose "Retry, then ask you (Recommended)": reading market samples is required; on failure
Clavia tries again, then stops before drafting and asks "I couldn't read market samples (<reason>). Draft
from standard drafting anyway, or wait?", never drafting silently without them
(conv.template-drafting.r.market-samples-are-required-retry-then-ask). Going on is the person's choice, and
only then are Basis's two market options renamed for standard drafting and Extract's dropped
(conv.template-drafting.r.market-wording-only-when-samples-were-read). Still open: whether Upload, which only checks its file
against market samples, asks the same card (q.legal-template-upload-check-when-no-market-sample-was-read).
