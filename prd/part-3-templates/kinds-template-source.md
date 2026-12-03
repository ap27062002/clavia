---
id: kind.template-source
kind: kinds
title: Where Clavia's knowledge comes from, in order
of: chat-turn.f.cites and chat-turn.f.steps, as the kind of source a claim, a plan item or a working step rests on; no record stores the kind itself
closed: yes
status: draft
---

# Where Clavia's knowledge comes from, in order

## 1. What the list is
The six sources Clavia reads in a template flow, in rank: a higher source wins over a lower one
(conv.template-drafting.r.sources-rank-in-this-order; where a higher and a lower source disagree,
conv.template-drafting.r.when-ranked-sources-disagree holds the open point). Every claim, plan item and
working step names what it rests on (conv.template-drafting.r.every-reason-has-a-source), and the
kind of that source is one of these six. The citation and the working step (chat-turn.f.cites,
chat-turn.f.steps) hold the source itself, its name, version, clause or date; this list is the kind,
which nothing stores on its own. It is not kind.trace-source, which names the system a working step
went to.

The list is closed: the request names six sources
(pm:request-2026-11-26-templates.md "In this order; a higher source wins over a lower one."), and the
PM confirmed the order as decided (pm:request-2026-11-26-templates.md "Confirmed, write as decided"),
which dec.2026-11-26.clavias-template-drafting-is-decided carries. Never used as a source: playbooks,
other customers' data, and anything the person could not open
(conv.template-drafting.r.never-used-sources). Nothing is built yet, so every source is `planned`.

In the plan, and in the reply after drafting that shows it, a source is named in the words of conv.template-drafting.r.the-plan-sources
(dec.2026-12-01.plan-items-have-a-status-and-a-source says which kind each one names), and "Market
standard" is said only when market samples were read in this run
(conv.template-drafting.r.market-wording-only-when-samples-were-read).

A source starts nothing. Its "calls actions" cell names the flows that read it, one at a time, so the
cell reads `or`. Two sources reach outside the app, through web and legal search (actor.legal-research):
the law and market-standard samples.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-source.persons-words | n/a: not stored; the kind of a cited source | 1. The person's words and files in this chat | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: the kind stores no id; a file is a chip of the person's own turn | no | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**The person's words and files in this chat**" · pm:request-2026-11-26-templates.md "Always wins" |
| kind.template-source.company-templates | n/a: not stored; the kind of a cited source | 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: the kind stores no id; a citation names the template, its version and clause | no | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**The company's templates** — published, and drafts the person can see — of this type and of others" · pm:request-2026-11-26-templates.md "Named with version and clause" · pm:answers.md "Clavia reads only published templates as a source; drafts are not read" |
| kind.template-source.signed-contracts | n/a: not stored; the kind of a cited source | 3. The company's signed contracts in the Repository the person can open | planned | legal-template.start-describing or legal-template.start-extracting or legal-template.start-reworking-with-chat | n/a: the kind stores no id; a citation names the contracts read | no | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**The company's signed contracts** in the Repository the person can open" |
| kind.template-source.the-law | n/a: not stored; the kind of a cited source | 4. The law of the jurisdiction | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: the kind stores no id; a citation names the section and the date read | yes | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**The law** of the jurisdiction" · pm:request-2026-11-26-templates.md "Official sources only (legislation and regulator sites); the section and the date read are named" |
| kind.template-source.market-samples | n/a: not stored; the kind of a cited source | 5. Market-standard samples | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: the kind stores no id; a citation names the sample and its publisher | yes | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**Market-standard samples**" · pm:request-2026-11-26-templates.md "What such documents usually contain, and the usual positions" |
| kind.template-source.clavias-drafting | n/a: not stored; the kind of a cited source | 6. Clavia's own drafting | planned | legal-template.start-describing or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: the kind stores no id | no | n/a: a source is not a trigger | pm:request-2026-11-26-templates.md "**Clavia's own drafting**" · pm:request-2026-11-26-templates.md "Never presented as law or market fact; a section written this way is marked " |

What each source is used for, and the rules that hold it:

| source | rank | used for | rules |
|---|---|---|---|
| kind.template-source.persons-words | 1 | What they want | Always wins (conv.template-drafting.r.sources-rank-in-this-order) |
| kind.template-source.company-templates | 2 | The company's positions, wording, defined terms, numbering and style | Named with version and clause (conv.template-drafting.r.company-templates-are-named-with-version-and-clause); only published templates are read, never a draft (conv.template-drafting.r.only-published-templates-are-read) |
| kind.template-source.signed-contracts | 3 | What the company actually agrees in practice ("9 of 12 signed NDAs use three years") | Used in Extract and when building from scratch, or whenever the person picks them on the Where should I look? question. Counts only from what was read; no client names in replies unless the person can open them (conv.template-drafting.r.signed-contracts-when-and-how) |
| kind.template-source.the-law | 4 | What is required or not allowed | Official sources only (legislation and regulator sites); the section and the date read are named (conv.template-drafting.r.no-law-without-an-official-source) |
| kind.template-source.market-samples | 5 | What such documents usually contain, and the usual positions | Recognised publishers only: open standard forms, government and regulator model contracts, bar associations, law firms' published forms, licensed legal content when connected. Never template marketplaces, blogs, forums or undated pages (conv.template-drafting.r.market-samples-only-from-recognised-publishers) |
| kind.template-source.clavias-drafting | 6 | Writing clear wording to the plan | Never presented as law or market fact; a section written this way is marked "Drafted by Clavia — check" (conv.template-drafting.r.every-section-knows-its-origin) |

## 3. Open questions
None: the list is closed. The request names six sources in rank, and the PM confirmed the order. The
open points about them are questions on conv.template-drafting
(one named service, dec.2026-11-29.one-named-research-service); Clavia reads only published templates
(conv.template-drafting.r.only-published-templates-are-read). When two
sources disagree, only the person's own words win without a question; anything else is asked
(conv.template-drafting.r.when-ranked-sources-disagree, dec.2026-11-27.the-persons-words-win-and-other-disagreements-are-asked).
