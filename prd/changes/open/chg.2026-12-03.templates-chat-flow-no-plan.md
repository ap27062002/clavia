---
id: chg.2026-12-03.templates-chat-flow-no-plan
kind: change
title: The template chat shows no plan, drafts answers as picked, writes no new tables, and replies under four lists
status: open
---

# The template chat shows no plan, drafts answers as picked, writes no new tables, and replies under four lists

## 1. Why
A QA Describe chat ("Create an SoW template", tensor-qa) posted the plan, asked three questions, posted
the plan again, asked two more, then drafted; added deemed acceptance after the person picked written
approval; added and dropped sections with no line; wrote the schedules as tables that showed as raw text;
wrote "Nothing I read settles this" four times; and named a field by its key. Hitansh Chandra, for the PM
team, on 2026-12-03, chose the ideal flow he was shown and asked for the fixes to hold for every type and
flow (pm:request-2026-12-03-templates-chat-flow-no-plan.md). Carried by dec.2026-12-03.the-plan-is-made-but-not-shown, dec.2026-12-03.answers-are-drafted-as-picked, dec.2026-12-03.no-new-tables, dec.2026-12-03.the-reply-has-four-lists, dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words.

What changes, in short: Clavia makes its plan but never posts it; after research it says one line on what
it found, then asks on the card, at most four at a time with more rounds as needed; every answer is drafted
exactly as picked; no new table is written; and the reply after drafting opens with one sentence on what
was made, then Built from your answers · Added beyond your answers · Left out · Please check, the one place
the plan's lists appear (Extract's reply now carries them too). Nothing is built yet (`ours: no-code-yet`).

Proofs: these agreed rows prove a rule whose sentence changed, so their agreed hash goes stale (P24) and
write-proofs re-reads them: proof.describe-a-mutual-nda-from-the-create-page,
proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base, proof.describe-basis-from-two-published-ndas,
proof.describe-both-and-nothing-written-in-lines-of-the-reply, proof.extract-msas-plan-and-wording-card,
proof.extract-msas-skip-builds-what-most-agreed, proof.extract-msas-use-it-anyway-and-said-so,
proof.extract-two-laws-two-templates, proof.journey-ben-extracts-an-msa,
proof.tec-add-a-clause-runs-six-steps-and-moves-no-owner-or-share, proof.tec-make-this-work-for-germany-changes-this-one.
Those that expect a plan message before the first card (the Describe Mutual NDA, the German MSA, Extract's
plan-and-wording card, and Edit with Chat's add-a-clause) now expect the opposite and must be rewritten.
The rows citing a renamed id were moved to its new id in `prd/data/proofs.json`. The three new rules
(answers as picked, no new tables, fields named as shown) and the new basis-line rule have no proof row yet.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.answers-are-drafted-as-picked | added | conventions/template-drafting.md | every answer drafted exactly as picked, every type and flow |
| conv.template-drafting.x.written-sign-off-has-no-deemed-acceptance | added | conventions/template-drafting.md | the SoW case from QA |
| conv.template-drafting.r.no-new-tables | added | conventions/template-drafting.md | no new table; a table in the template Clavia starts from is kept |
| conv.template-drafting.x.sow-schedules-are-numbered-lists | added | conventions/template-drafting.md | schedules as numbered lists |
| conv.template-drafting.x.an-uploaded-rate-table-is-kept | added | conventions/template-drafting.md | an uploaded table is kept, its values fields |
| conv.template-drafting.x.a-table-in-a-signed-contract-becomes-a-list | added | conventions/template-drafting.md | new row of this change |
| conv.template-drafting.x.asked-to-add-a-table | added | conventions/template-drafting.md | new row of this change |
| conv.template-drafting.r.the-plan-is-made-but-not-shown | added | conventions/template-drafting.md | replaces conv.template-drafting.r.the-plan-is-a-chat-message (old_ids): the plan is made, not posted; one line after research; the reply shows its lists |
| conv.template-drafting.r.fields-are-named-as-shown | added | conventions/template-drafting.md | a field named as the app shows it, never by its key; no tool named |
| conv.template-drafting.x.the-courts-field-by-its-name | added | conventions/template-drafting.md | the QA key dispute_resolution_courts |
| conv.template-drafting.x.the-plan-behind-a-mutual-nda | added | conventions/template-drafting.md | replaces conv.template-drafting.x.the-plan-message-for-a-mutual-nda (old_ids): no plan message; the reply's lists |
| conv.template-drafting.x.a-question-with-no-source-says-what-it-changes | added | conventions/template-drafting.md | the basis line with no source |
| legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question | added | part-3-templates/legal-template/describe-ask-the-questions.md | replaces legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question (old_ids) |
| conv.template-drafting.r.settles-every-point-before-drafting | changed | conventions/template-drafting.md | a named default is named in the reply, not the plan message |
| conv.template-drafting.r.nothing-is-assumed | changed | conventions/template-drafting.md | carried after review round 2 |
| conv.template-drafting.r.plan-items-name-their-basis | changed | conventions/template-drafting.md | sources and reasons show in the reply's lists |
| conv.template-drafting.r.the-plan-labels | changed | conventions/template-drafting.md | three statuses, none a chat label; where each shows after drafting |
| conv.template-drafting.r.every-section-has-one-status | changed | conventions/template-drafting.md | the plan, not a message; each section once in the reply |
| conv.template-drafting.r.the-plan-sources | changed | conventions/template-drafting.md | example renamed |
| conv.template-drafting.r.market-wording-only-when-samples-were-read | changed | conventions/template-drafting.md | no plan to say it in |
| conv.template-drafting.r.market-samples-are-required-retry-then-ask | changed | conventions/template-drafting.md | asked before the research line; Wait asks nothing more |
| conv.template-drafting.r.from-your-ask-and-not-checked | changed | conventions/template-drafting.md | values of the ask under Built from your answers; sources not read in the research line and Please check |
| conv.template-drafting.r.the-draft-matches-the-plan | changed | conventions/template-drafting.md | the reply names every drafted section once, and each one left out |
| conv.template-drafting.r.after-drafting-the-lists-come-back-with-suggestions | changed | conventions/template-drafting.md | the reply is the one place the lists show; no suggestion against an answer |
| conv.template-drafting.r.origins-show-only-in-the-chat | changed | conventions/template-drafting.md | the working steps and the reply |
| conv.template-drafting.r.the-basis-is-written-above-the-card | changed | conventions/template-drafting.md | with no source, what the answer changes; never nothing-settles-this |
| conv.template-drafting.r.never-drafts-until-the-ask-is-clear | changed | conventions/template-drafting.md | carried after review round 1 |
| conv.template-drafting.r.says-how-many-questions-first | changed | conventions/template-drafting.md | the count line once; a later round is count line, basis lines, card |
| conv.template-drafting.r.the-reply-after-drafting | changed | conventions/template-drafting.md | opening sentence, then Built from your answers, Added beyond your answers, Left out, Please check |
| conv.template-drafting.r.type-knowledge-is-worked-examples | changed | conventions/template-drafting.md | named in the reply, not the plan message |
| conv.template-drafting.r.the-reply-shape | changed | conventions/template-drafting.md | one sentence on what was made and what it is |
| conv.template-drafting.x.no-playbook-is-read | changed | conventions/template-drafting.md | no plan shown |
| conv.template-drafting.x.a-scratch-nda-reads-the-20-newest | changed | conventions/template-drafting.md | no plan shown |
| conv.template-drafting.x.only-the-open-period-is-asked | changed | conventions/template-drafting.md | the reply names the kept exclusions |
| conv.template-drafting.x.a-dpa-settles-its-points | changed | conventions/template-drafting.md | the reply names the default |
| conv.template-drafting.x.the-confidentiality-clause-is-copied | changed | conventions/template-drafting.md | no plan shown |
| conv.template-drafting.x.a-source-opens-on-click | changed | conventions/template-drafting.md | the reply names the sources |
| conv.template-drafting.x.the-plan-changed-by-typing | changed | conventions/template-drafting.md | no message shows the change; named under Built from your answers |
| conv.template-drafting.x.a-section-added-after-the-plan-is-named | changed | conventions/template-drafting.md | new labels |
| conv.template-drafting.x.no-market-sample-read-says-standard-drafting | changed | conventions/template-drafting.md | no plan; Please check names what was not read |
| conv.template-drafting.x.the-search-service-is-down-and-grace-waits | changed | conventions/template-drafting.md | no plan |
| conv.template-drafting.x.the-gdpr-section-taken-out | changed | conventions/template-drafting.md | the plan holds it |
| conv.template-drafting.x.put-back-the-non-compete | changed | conventions/template-drafting.md | no suggestion against her answer |
| conv.template-drafting.x.counts-before-questions | changed | conventions/template-drafting.md | the count line once |
| conv.template-drafting.x.six-questions-in-two-rounds | changed | conventions/template-drafting.md | the second round's message |
| conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany | changed | conventions/template-drafting.md | new labels |
| conv.template-drafting.x.a-consulting-agreement-reply | changed | conventions/template-drafting.md | opening sentence and labels |
| conv.template-drafting.x.points-for-a-notice-of-non-renewal | changed | conventions/template-drafting.md | named in the reply |
| feat.template-extract.scope.plan-and-questions | changed | part-3-templates/feature-template-extract.md | the plan is not posted |
| kind.template-card.market-samples-not-read | changed | part-3-templates/kinds-template-card.md | asked before the research line |
| kind.template-check.plan-and-decisions | changed | part-3-templates/kinds-template-check.md | answers as picked, every section named, no new table |
| kind.template-step.plan | changed | part-3-templates/kinds-template-step.md | not posted |
| kind.template-step.check | changed | part-3-templates/kinds-template-step.md | the reply's new lists |
| legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items | changed | part-3-templates/legal-template/describe-ask-the-questions.md | the plan's To decide items, four at a time |
| legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | changed | part-3-templates/legal-template/describe-ask-the-questions.md | carried after review round 1 |
| legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template | changed | part-3-templates/legal-template/describe-base-and-draft.md | plan not posted |
| legal-template.describe-base-and-draft.t.saved-a-new-version | changed | part-3-templates/legal-template/describe-base-and-draft.md | carried after review round 1 |
| legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction | changed | part-3-templates/legal-template/describe-read-the-ask.md | plan not posted |
| legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing | changed | part-3-templates/legal-template/describe-read-the-ask.md | carried after review round 2 |
| legal-template.describe-read-the-ask.x.an-msa-for-germany | changed | part-3-templates/legal-template/describe-read-the-ask.md | plan not posted |
| legal-template.describe-run-the-steps.x.a-poc-agreement | changed | part-3-templates/legal-template/describe-run-the-steps.md | plan not posted |
| legal-template.extract-build-and-reply.r.the-reply-of-extract | changed | part-3-templates/legal-template/extract-build-and-reply.md | now carries the plan's lists |
| legal-template.extract-build-and-reply.t.built | changed | part-3-templates/legal-template/extract-build-and-reply.md | carried after review round 1 |
| legal-template.extract-build-and-reply.t.built-several | changed | part-3-templates/legal-template/extract-build-and-reply.md | carried after review round 1 |
| legal-template.extract-check-the-contracts.x.four-msas | changed | part-3-templates/legal-template/extract-check-the-contracts.md | plan not posted |
| legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted | changed | part-3-templates/legal-template/extract-check-the-contracts.md | the reply after drafting |
| legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section | changed | part-3-templates/legal-template/extract-group-and-ask.md | plan not posted; counts in the reply |
| legal-template.start-describing.r.the-reply-says-what-it-was-based-on | changed | part-3-templates/legal-template/start-describing.md | new labels |
| legal-template.start-describing.x.a-mutual-nda-from-the-create-page | changed | part-3-templates/legal-template/start-describing.md | one line, no plan; new labels |
| legal-template.start-describing.t.drafted | changed | part-3-templates/legal-template/start-describing.md | new labels |
| legal-template.start-describing.t.reply-variants | changed | part-3-templates/legal-template/start-describing.md | carried after review round 1 |
| legal-template.start-describing.t.counts-before-questions | changed | part-3-templates/legal-template/start-describing.md | carried after review round 1 |
| legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts | changed | part-3-templates/legal-template/start-extracting.md | carried after review round 1 |
| legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six | changed | part-3-templates/legal-template/start-reworking-with-chat.md | plan not posted |
| legal-template.start-reworking-with-chat.r.ask-add-a-clause | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 1 |
| legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 1 |
| legal-template.start-reworking-with-chat.x.an-msa-for-germany | changed | part-3-templates/legal-template/start-reworking-with-chat.md | plan not posted |
| legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 2 |
| legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause | changed | part-3-templates/legal-template/start-reworking-with-chat.md | plan not posted |
| legal-template.start-reworking-with-chat.x.french-beside-the-english | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 1 |
| legal-template.start-reworking-with-chat.t.added-a-clause | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 1 |
| legal-template.start-reworking-with-chat.t.translated | changed | part-3-templates/legal-template/start-reworking-with-chat.md | carried after review round 1 |
| legal-template.take-a-new-version-from-a-file.x.grace-describes-a-mutual-nda-she-keeps | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | plan not posted |
| conv.template-drafting.r.the-plan-is-a-chat-message | removed | (old_ids) | now conv.template-drafting.r.the-plan-is-made-but-not-shown |
| conv.template-drafting.x.the-plan-message-for-a-mutual-nda | removed | (old_ids) | now conv.template-drafting.x.the-plan-behind-a-mutual-nda |
| legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | removed | (old_ids) | now legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.templates-chat-flow-no-plan
why: the template chat repeated its plan, drafted beyond an answer, wrote tables the editor could not show and used internal words; the PM chose a chat with no posted plan, answers drafted as picked, no new tables and a reply of four lists, for every type and flow
decisions: [dec.2026-12-03.the-plan-is-made-but-not-shown, dec.2026-12-03.answers-are-drafted-as-picked, dec.2026-12-03.no-new-tables, dec.2026-12-03.the-reply-has-four-lists, dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words]
added: [conv.template-drafting.r.answers-are-drafted-as-picked, conv.template-drafting.x.written-sign-off-has-no-deemed-acceptance, conv.template-drafting.r.no-new-tables, conv.template-drafting.x.sow-schedules-are-numbered-lists, conv.template-drafting.x.an-uploaded-rate-table-is-kept, conv.template-drafting.x.a-table-in-a-signed-contract-becomes-a-list, conv.template-drafting.x.asked-to-add-a-table, conv.template-drafting.r.the-plan-is-made-but-not-shown, conv.template-drafting.r.fields-are-named-as-shown, conv.template-drafting.x.the-courts-field-by-its-name, conv.template-drafting.x.the-plan-behind-a-mutual-nda, conv.template-drafting.x.a-question-with-no-source-says-what-it-changes, legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question]
changed: [conv.template-drafting.r.settles-every-point-before-drafting, conv.template-drafting.r.nothing-is-assumed, conv.template-drafting.r.plan-items-name-their-basis, conv.template-drafting.r.the-plan-labels, conv.template-drafting.r.every-section-has-one-status, conv.template-drafting.r.the-plan-sources, conv.template-drafting.r.market-wording-only-when-samples-were-read, conv.template-drafting.r.market-samples-are-required-retry-then-ask, conv.template-drafting.r.from-your-ask-and-not-checked, conv.template-drafting.r.the-draft-matches-the-plan, conv.template-drafting.r.after-drafting-the-lists-come-back-with-suggestions, conv.template-drafting.r.origins-show-only-in-the-chat, conv.template-drafting.r.the-basis-is-written-above-the-card, conv.template-drafting.r.never-drafts-until-the-ask-is-clear, conv.template-drafting.r.says-how-many-questions-first, conv.template-drafting.r.the-reply-after-drafting, conv.template-drafting.r.type-knowledge-is-worked-examples, conv.template-drafting.r.the-reply-shape, conv.template-drafting.x.no-playbook-is-read, conv.template-drafting.x.a-scratch-nda-reads-the-20-newest, conv.template-drafting.x.only-the-open-period-is-asked, conv.template-drafting.x.a-dpa-settles-its-points, conv.template-drafting.x.the-confidentiality-clause-is-copied, conv.template-drafting.x.a-source-opens-on-click, conv.template-drafting.x.the-plan-changed-by-typing, conv.template-drafting.x.a-section-added-after-the-plan-is-named, conv.template-drafting.x.no-market-sample-read-says-standard-drafting, conv.template-drafting.x.the-search-service-is-down-and-grace-waits, conv.template-drafting.x.the-gdpr-section-taken-out, conv.template-drafting.x.put-back-the-non-compete, conv.template-drafting.x.counts-before-questions, conv.template-drafting.x.six-questions-in-two-rounds, conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany, conv.template-drafting.x.a-consulting-agreement-reply, conv.template-drafting.x.points-for-a-notice-of-non-renewal, feat.template-extract.scope.plan-and-questions, kind.template-card.market-samples-not-read, kind.template-check.plan-and-decisions, kind.template-step.plan, kind.template-step.check, legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template, legal-template.describe-base-and-draft.t.saved-a-new-version, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing, legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.describe-run-the-steps.x.a-poc-agreement, legal-template.extract-build-and-reply.r.the-reply-of-extract, legal-template.extract-build-and-reply.t.built, legal-template.extract-build-and-reply.t.built-several, legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted, legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.start-describing.t.drafted, legal-template.start-describing.t.reply-variants, legal-template.start-describing.t.counts-before-questions, legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts, legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.ask-add-a-clause, legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual, legal-template.start-reworking-with-chat.x.an-msa-for-germany, legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat, legal-template.start-reworking-with-chat.x.add-a-non-solicitation-clause, legal-template.start-reworking-with-chat.x.french-beside-the-english, legal-template.start-reworking-with-chat.t.added-a-clause, legal-template.start-reworking-with-chat.t.translated, legal-template.take-a-new-version-from-a-file.x.grace-describes-a-mutual-nda-she-keeps]
removed: [conv.template-drafting.r.the-plan-is-a-chat-message, conv.template-drafting.x.the-plan-message-for-a-mutual-nda, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question]
```

The rows read in full on their pages.
