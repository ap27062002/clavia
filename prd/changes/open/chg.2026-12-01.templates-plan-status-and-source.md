---
id: chg.2026-12-01.templates-plan-status-and-source
kind: change
title: Every plan item has one status and names its source, and the draft matches the plan
status: open
---

# Every plan item has one status and names its source, and the draft matches the plan

## 1. Why
In QA (Atlas LB-1608) Clavia's Describe plan listed six sections under "Standard for Mutual NDA", each
"as in Mutual NDA", and the draft then added Obligations and Return of Information the plan never named.
On 2026-12-01 Hitansh Chandra, for the PM team, approved a full model
(pm:request-2026-12-01-templates-plan-status-and-source.md "Yes"), carried by
dec.2026-12-01.plan-items-have-a-status-and-a-source.

- The plan's labels are now the three statuses: In · To decide (asked next) · Leaving out. Every section
  Clavia considered is under exactly one.
- Every In item names one or more of twelve sources after a dash. The old labels Kept from your
  templates, Standard for <type>, Required in <jurisdiction>, Changed for … and Added for … are now
  sources on the item, not groups.
- "Market standard" is said only when market samples were read in this run; otherwise "standard
  drafting, no sample read". This reaches Describe's "Based on market standard." reply line and Extract's
  "In none of them — standard for this type".
- Two lines, each only with items: From your ask, and Not checked.
- The draft holds exactly the In sections; anything added or dropped since the plan is named in the
  reply under Also added or Also taken out, with its cause.
- The plan stays an ordinary chat message with nothing to press, changed by typing.

Its open question, q.legal-template-market-standard-option-when-no-sample-was-read, was answered by
Hitansh Chandra on 2026-12-01: reading market samples is required; Clavia retries, then stops before
drafting and asks "I couldn't read market samples (<reason>). Draft from standard drafting anyway, or
wait?"; only after the person chooses to go on do the Basis card's options read "Standard drafting" and
"Both: ours where we have it, standard drafting for the rest", and Extract's wording card drops its market
option. New open question: q.legal-template-upload-check-when-no-market-sample-was-read (two-way, product):
whether Upload, which writes no plan, asks the same card. Nothing here is built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.every-section-has-one-status | added | conventions/template-drafting.md | one status per section, none missing |
| conv.template-drafting.r.the-plan-sources | added | conventions/template-drafting.md | the twelve sources |
| conv.template-drafting.r.market-wording-only-when-samples-were-read | added | conventions/template-drafting.md | "market" only when samples were read |
| conv.template-drafting.r.from-your-ask-and-not-checked | added | conventions/template-drafting.md | the two fixed lines |
| conv.template-drafting.r.the-draft-matches-the-plan | added | conventions/template-drafting.md | exactly the In sections; Also added, Also taken out |
| conv.template-drafting.x.a-section-added-after-the-plan-is-named, conv.template-drafting.x.no-market-sample-read-says-standard-drafting | added | conventions/template-drafting.md | examples |
| q.legal-template-market-standard-option-when-no-sample-was-read | added | conventions/template-drafting.md | answered by Hitansh Chandra, 2026-12-01 |
| conv.template-drafting.r.market-samples-are-required-retry-then-ask | added | conventions/template-drafting.md | retry, then ask before drafting |
| kind.template-card.market-samples-not-read | added | part-3-templates/kinds-template-card.md | the card it asks |
| conv.template-drafting.x.the-search-service-is-down-and-grace-waits, conv.template-drafting.x.the-basis-card-after-going-on-without-samples | added | conventions/template-drafting.md | examples |
| q.legal-template-upload-check-when-no-market-sample-was-read | added | conventions/template-drafting.md | open, product |
| legal-template.describe-base-and-draft.r.basis-options | changed | part-3-templates/legal-template/describe-base-and-draft.md | standard drafting options after going on |
| legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance | changed | part-3-templates/legal-template/describe-base-and-draft.md | only after going on |
| legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis | changed | part-3-templates/legal-template/extract-group-and-ask.md | no market option after going on |
| conv.template-drafting.r.the-plan-labels | changed | conventions/template-drafting.md | the labels are the three statuses |
| conv.template-drafting.r.plan-items-name-their-basis | changed | conventions/template-drafting.md | In items name sources, Leaving out items reasons |
| conv.template-drafting.r.the-plan-is-a-chat-message | changed | conventions/template-drafting.md | points to the new rules; nothing to press, as before |
| conv.template-drafting.r.the-reply-after-drafting | changed | conventions/template-drafting.md | Also added and Also taken out |
| conv.template-drafting.x.the-plan-message-for-a-mutual-nda, conv.template-drafting.x.the-plan-changed-by-typing, conv.template-drafting.x.the-gdpr-section-taken-out | changed | conventions/template-drafting.md | new model |
| legal-template.describe-read-the-ask.x.an-msa-for-germany | changed | part-3-templates/legal-template/describe-read-the-ask.md | new model |
| legal-template.start-reworking-with-chat.x.an-msa-for-germany | changed | part-3-templates/legal-template/start-reworking-with-chat.md | new model |
| legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section | changed | part-3-templates/legal-template/extract-group-and-ask.md | counts are sources; none of them is To decide |
| legal-template.extract-check-the-contracts.x.four-msas | changed | part-3-templates/legal-template/extract-check-the-contracts.md | new model |
| legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa | changed | part-3-templates/legal-template/describe-base-and-draft.md | standard drafting when no sample read |
| legal-template.start-describing.r.the-reply-says-what-it-was-based-on, legal-template.start-describing.t.drafted | changed | part-3-templates/legal-template/start-describing.md | Also added, Also taken out; standard drafting |
| kind.template-step.plan, kind.template-check.plan-and-decisions | changed | part-3-templates/kinds-template-step.md, part-3-templates/kinds-template-check.md | status and sources; the check names changes |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.templates-plan-status-and-source
why: Hitansh Chandra approved a status and a source on every plan item, twelve sources, the From your ask and Not checked lines, and a draft that matches the plan, after LB-1608
decisions: [dec.2026-12-01.plan-items-have-a-status-and-a-source]
added: [conv.template-drafting.r.market-samples-are-required-retry-then-ask, kind.template-card.market-samples-not-read, conv.template-drafting.x.the-search-service-is-down-and-grace-waits, conv.template-drafting.x.the-basis-card-after-going-on-without-samples, q.legal-template-upload-check-when-no-market-sample-was-read, conv.template-drafting.r.every-section-has-one-status, conv.template-drafting.r.the-plan-sources, conv.template-drafting.r.market-wording-only-when-samples-were-read, conv.template-drafting.r.from-your-ask-and-not-checked, conv.template-drafting.r.the-draft-matches-the-plan, conv.template-drafting.x.a-section-added-after-the-plan-is-named, conv.template-drafting.x.no-market-sample-read-says-standard-drafting, q.legal-template-market-standard-option-when-no-sample-was-read]
changed: [legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis, conv.template-drafting.r.the-plan-labels, conv.template-drafting.r.plan-items-name-their-basis, conv.template-drafting.r.the-plan-is-a-chat-message, conv.template-drafting.r.the-reply-after-drafting, conv.template-drafting.x.the-plan-message-for-a-mutual-nda, conv.template-drafting.x.the-plan-changed-by-typing, conv.template-drafting.x.the-gdpr-section-taken-out, legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.start-reworking-with-chat.x.an-msa-for-germany, legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.extract-check-the-contracts.x.four-msas, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.x.a-dpa-with-no-company-dpa, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, legal-template.start-describing.t.drafted, kind.template-step.plan, kind.template-check.plan-and-decisions]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its question is
answered.
