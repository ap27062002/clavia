---
id: kind.template-case
kind: kinds
title: The cases Clavia works out before it drafts a template
of: nothing stored; the case Clavia works out first in a template flow (conv.template-drafting.r.works-out-the-case-first-and-asks-when-unsure)
closed: yes
status: draft
---

# The cases Clavia works out before it drafts a template

## 1. What the list is
Before it drafts, Clavia works out which case it is in, and asks with the question card when it is not
sure (conv.template-drafting.r.works-out-the-case-first-and-asks-when-unsure). The list comes from how
law firms' knowledge teams and AI drafting tools build templates
(pm:request-2026-11-26-templates.md "From how law firms' knowledge teams and AI drafting tools build templates."):
18 cases in three groups (starting from nothing, starting from documents, changing a template we keep),
and 9 edge cases Clavia must recognise in any flow. The PM confirmed the cases as decided
(pm:request-2026-11-26-templates.md "Confirmed, write as decided"), which
dec.2026-11-26.clavias-template-drafting-is-decided carries. No record stores the case: it is what
Clavia works out for one ask. Nothing is built yet, so every case is `planned`.

A case starts nothing of its own. Its "calls actions" cell names the flow whose rule says what Clavia
does in it; where the request names two ways in, the cell reads `or`. Each of the 18 cases has its
example request, what Clavia must find out first and what it reads in the second table below; each
edge case's behaviour is one rule on conv.template-drafting, named in the third table. A case reaches
outside the app only through the Research step (kind.template-step.research), so no row here has an
outside effect of its own.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-case.known-type-we-dont-have | n/a: not stored; Clavia works it out per ask | 1. A known type we don't have (Describe) | planned | legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**A known type we don't have** (Describe)" |
| kind.template-case.unfamiliar-type | n/a: not stored; Clavia works it out per ask | 2. An unfamiliar or new type (Describe) | planned | legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**An unfamiliar or new type** (Describe)" |
| kind.template-case.new-business-line | n/a: not stored; Clavia works it out per ask | 3. A new business line, product or market (Describe) | planned | legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**A new business line, product or market** (Describe)" |
| kind.template-case.existing-template-file | n/a: not stored; Clavia works it out per ask | 4. An existing template in Word or PDF (Upload) | planned | legal-template.upload | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**An existing template in Word or PDF** (Upload)" |
| kind.template-case.one-signed-contract | n/a: not stored; Clavia works it out per ask | 5. One signed contract (Extract) | planned | legal-template.extract | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**One signed contract** (Extract)" |
| kind.template-case.many-signed-contracts | n/a: not stored; Clavia works it out per ask | 6. Many signed contracts (Extract) | planned | legal-template.extract | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Many signed contracts** (Extract)" |
| kind.template-case.precedent-plus-changes | n/a: not stored; Clavia works it out per ask | 7. A template or precedent plus changes (Describe with a file, or Edit with Chat) | planned | legal-template.describe or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**A template or precedent plus changes** (Describe with a file, or Edit with Chat)" |
| kind.template-case.other-sides-form | n/a: not stored; Clavia works it out per ask | 8. The other side's form, turned into ours (Describe with the form attached) | planned | legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**The other side's form, turned into ours** (Describe with the form attached)" |
| kind.template-case.change-clauses | n/a: not stored; Clavia works it out per ask | 9. Change clauses or positions | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Change clauses or positions**" |
| kind.template-case.health-check | n/a: not stored; Clavia works it out per ask | 10. Health check of an old template | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Health check of an old template**" |
| kind.template-case.change-in-the-law | n/a: not stored; Clavia works it out per ask | 11. A change in the law | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**A change in the law**" |
| kind.template-case.side-flipped | n/a: not stored; Clavia works it out per ask | 12. Our side flipped | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Our side flipped**" |
| kind.template-case.short-or-long-form | n/a: not stored; Clavia works it out per ask | 13. Short form from long form, or the reverse | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Short form from long form, or the reverse**" |
| kind.template-case.split-into-variants | n/a: not stored; Clavia works it out per ask | 14. Split into variants | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Split into variants**" |
| kind.template-case.companion-document | n/a: not stored; Clavia works it out per ask | 15. Add a companion document | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Add a companion document**" |
| kind.template-case.another-jurisdiction | n/a: not stored; Clavia works it out per ask | 16. Another jurisdiction | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Another jurisdiction**" |
| kind.template-case.plain-english | n/a: not stored; Clavia works it out per ask | 17. Plain-English rewrite | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Plain-English rewrite**" |
| kind.template-case.translation | n/a: not stored; Clavia works it out per ask | 18. Translation or a bilingual version | planned | legal-template.rework-with-chat or legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "**Translation or a bilingual version**" |
| kind.template-case.not-a-template | n/a: not stored; Clavia works it out per ask | Edge: It isn't a template | planned | legal-template.describe | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Asks: a reusable template, or one document from a template (Use Template)?" |
| kind.template-case.one-like-it-exists | n/a: not stored; Clavia works it out per ask | Edge: A template like it already exists | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Change it, make a variant, or start a new one?" |
| kind.template-case.sources-disagree | n/a: not stored; Clavia works it out per ask | Edge: The sources disagree | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "The sources disagree" · pm:request-2026-11-26-templates.md "Shows the disagreement and asks; never averages" |
| kind.template-case.someone-elses-wording | n/a: not stored; Clavia works it out per ask | Edge: Wording that may be someone else's (a customer's form, a licensed form) | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Wording that may be someone else's (a customer's form, a licensed form)" · pm:request-2026-11-26-templates.md "Asks before reusing it word for word" |
| kind.template-case.confidential-details | n/a: not stored; Clavia works it out per ask | Edge: Confidential details in signed contracts | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Confidential details in signed contracts" · pm:request-2026-11-26-templates.md "Removes every one and lists what was removed" |
| kind.template-case.law-not-found | n/a: not stored; Clavia works it out per ask | Edge: A request that assumes a law Clavia can't find | planned | legal-template.describe or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Asks for the source instead of drafting to it" |
| kind.template-case.likely-unenforceable | n/a: not stored; Clavia works it out per ask | Edge: A clause likely to be unenforceable or unlawful in that jurisdiction | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "A clause likely to be unenforceable or unlawful in that jurisdiction" · pm:request-2026-11-26-templates.md "Says so, with the source; the lawyer decides" |
| kind.template-case.official-form | n/a: not stored; Clavia works it out per ask | Edge: An official form that may not be edited (EU data transfer clauses) | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "An official form that may not be edited (EU data transfer clauses)" · pm:request-2026-11-26-templates.md "Keeps its wording; fills only what may be filled" |
| kind.template-case.cannot-hold | n/a: not stored; Clavia works it out per ask | Edge: Something Clavia can't hold (a format, a language, a structure) | planned | legal-template.describe or legal-template.upload or legal-template.extract or legal-template.edit-with-chat or legal-template.rework-with-chat | n/a: a case stores no id | no | n/a: a case is not a trigger | pm:request-2026-11-26-templates.md "Something Clavia can't hold (a format, a language, a structure)" · pm:request-2026-11-26-templates.md "Says so before drafting" |

What Clavia finds out first in each of the 18 cases, and what it reads. Cases 9 to 18 change a
template we keep, in Edit with Chat or in Describe naming the template.

| case | example request | Clavia finds out first | it reads | its rule |
|---|---|---|---|---|
| kind.template-case.known-type-we-dont-have | "A mutual NDA for our sales team" | Who will use it (legal only, or the business fills it in) · which side we are · law and language · our positions on the main points (conv.template-drafting.x.points-for-an-nda and the other worked examples) | Similar company templates (style, boilerplate), signed contracts of the type, market samples, the law | legal-template.describe.r.case-known-type-we-dont-have |
| kind.template-case.unfamiliar-type | "A PoC agreement", "licensing our training data to AI developers" | What the document is (confirmed with the person) · what moves, who pays, the main risks · any example they have · the closest template we keep · which rules they think apply | The closest company template, the person's examples, web research only if the person agrees; every point without a source flagged | legal-template.describe.r.case-unfamiliar-type |
| kind.template-case.new-business-line | "Customer agreement for our new managed services" | How it differs from what we sell today · a new template, or an addition to an existing one · business or consumer customers · where it's sold · pricing model · any regulated activity | Our existing main agreement and its schedules, the person's description, the law | legal-template.describe.r.case-new-business-line |
| kind.template-case.existing-template-file | "Here is our standard MSA" | Nothing about the content (Upload asks nothing): which words become blanks is settled on the blanks card | The file only; every detected blank shown for confirmation | legal-template.upload.r.case-existing-template-file |
| kind.template-case.one-signed-contract | "Use the Acme supply agreement as our template" | Was it on our paper, and was it a good deal for us · which negotiated concessions stay and which go back to our usual position · every deal detail to remove | The contract; our templates to restore our usual positions; a list of every deal detail removed | legal-template.extract.r.case-one-signed-contract |
| kind.template-case.many-signed-contracts | "Build a reseller template from our last 20 reseller agreements" | Which contracts count (dates, region, our paper only) · what "best" means where they differ (most agreed, most recent, market standard) · what to do with outliers | The chosen contracts; per point, how many had which position | legal-template.extract.r.case-many-signed-contracts |
| kind.template-case.precedent-plus-changes | "Take our UK services agreement and make a consultancy version with milestone payments and no service levels" | Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent | The precedent; the request | legal-template.describe.r.case-precedent-plus-changes or legal-template.rework-with-chat.r.case-precedent-plus-changes |
| kind.template-case.other-sides-form | "Customers keep sending this procurement form; make our own version" | Which side we are · which of their positions we accept and which become ours · whether we may reuse their wording | The form for structure; our templates for positions; every clause that still favours them flagged | legal-template.describe.r.case-other-sides-form |
| kind.template-case.change-clauses | "Raise the liability cap to 2× annual fees and add an AI-use clause" | The exact change · for every deal or only some (then a variant) · knock-on changes (defined terms, cross-references, schedules) | The template; related templates that share the clause | legal-template.rework-with-chat.r.case-change-clauses |
| kind.template-case.health-check | "Our consulting agreement is from 2019. What needs updating?" | What to check (law, market practice, our positions, style) · which jurisdiction · change it, or only report | The template, market samples, the law; no "the law changed" without a source | legal-template.rework-with-chat.r.case-health-check |
| kind.template-case.change-in-the-law | "Update our DPA for the new EU transfer clauses" | Which law, from when · the source the person relies on · which other templates are affected | The official text or the person's note; the affected templates | legal-template.rework-with-chat.r.case-change-in-the-law |
| kind.template-case.side-flipped | "We have a supplier-side SaaS agreement; build a customer-side one for when we buy" | Every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) · how far to push · our buying policies | The source template; market customer-side samples. Never a find-and-replace of party names | legal-template.rework-with-chat.r.case-side-flipped |
| kind.template-case.short-or-long-form | "A 3-page MSA for deals under $25k" | When the short form is used · which clauses must stay (liability, IP, data, law) · what can go | The long (or short) template | legal-template.rework-with-chat.r.case-short-or-long-form |
| kind.template-case.split-into-variants | "One services template for EU customers and one for US" | What drives the split · how the variants stay aligned later · names | The template | legal-template.rework-with-chat.r.case-split-into-variants |
| kind.template-case.companion-document | "Add a DPA to our MSA and an SoW template under it" | How they connect (which wins if they conflict, shared defined terms) · shared fields · official forms that can't be edited | The parent template; official forms word for word | legal-template.rework-with-chat.r.case-companion-document |
| kind.template-case.another-jurisdiction | "An MSA for Germany" (we keep India, US, UK) | Which template to base it on · law and courts · language · our local entity · local law that overrides clauses (liability, termination, consumer rules) | All our templates of the type side by side, the new jurisdiction's law, local market samples; every clause needing local review flagged (legal-template.describe.x.an-msa-for-germany) | legal-template.rework-with-chat.r.case-another-jurisdiction |
| kind.template-case.plain-english | "Our terms are 40 pages; make them readable without changing our positions" | Which positions must stay exactly the same · how much of each change the person wants to see | The template; a map of every old clause to its new place, so nothing is dropped silently | legal-template.rework-with-chat.r.case-plain-english |
| kind.template-case.translation | "A German version of our English MSA", "our distribution agreement in English and Chinese side by side" | A new template or this one changed · which language wins if they differ · side by side, clause by clause (never a separate translated appendix) · who will check the translation | The template; the company's existing translations of defined terms in its other templates. Always marked as Clavia's translation, never certified | legal-template.rework-with-chat.r.case-translation |

The worked example of case 2 is legal-template.describe.x.a-poc-agreement; the worked example of
case 16 is legal-template.describe.x.an-msa-for-germany, a new German MSA made beside the India, US and UK ones; legal-template.rework-with-chat.x.an-msa-for-germany asks
the same in the UK MSA's own chat and changes that one. Case 7 asked in a
template's conversation is reworked there (legal-template.rework-with-chat.r.case-precedent-plus-changes). A type Clavia does not know gets its
points from research and shows them in the plan message (case 2,
conv.template-drafting.r.type-knowledge-is-worked-examples).

The edge cases, each as the request names it, and the one rule that says what Clavia does:

| edge case | as the request names it | its rule |
|---|---|---|
| kind.template-case.not-a-template | It isn't a template ("draft the contract for the Acme deal") | conv.template-drafting.r.edge-not-a-template |
| kind.template-case.one-like-it-exists | A template like it already exists | conv.template-drafting.r.edge-one-like-it-exists |
| kind.template-case.sources-disagree | The sources disagree | conv.template-drafting.r.edge-sources-disagree |
| kind.template-case.someone-elses-wording | Wording that may be someone else's (a customer's form, a licensed form) | conv.template-drafting.r.edge-someone-elses-wording |
| kind.template-case.confidential-details | Confidential details in signed contracts | conv.template-drafting.r.edge-confidential-details |
| kind.template-case.law-not-found | A request that assumes a law Clavia can't find ("the law now requires X") | conv.template-drafting.r.edge-law-not-found |
| kind.template-case.likely-unenforceable | A clause likely to be unenforceable or unlawful in that jurisdiction | conv.template-drafting.r.edge-likely-unenforceable |
| kind.template-case.official-form | An official form that may not be edited (EU data transfer clauses) | conv.template-drafting.r.edge-official-form |
| kind.template-case.cannot-hold | Something Clavia can't hold (a format, a language, a structure) | conv.template-drafting.r.edge-cannot-hold |

## 3. Open questions
None: the list is closed. The request names 18 cases and 9 edge cases, and the PM confirmed them; the
flows each edge case can arise in are read from the flows that read sources and change wording, and
"A template like it already exists" is asked before Basis
(conv.template-drafting.r.like-one-exists-comes-before-basis). When the sources disagree, the person's own words win and
anything else is asked (conv.template-drafting.r.when-ranked-sources-disagree).
