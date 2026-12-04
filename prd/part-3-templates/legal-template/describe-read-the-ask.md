---
id: legal-template.describe-read-the-ask
kind: action
thing: legal-template
verb: domain
title: Read a Describe ask: its kind, its language and its files
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.describe-run-the-steps]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.a-clear-kind -> legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe.r.a-kind-outside-the-contract-types -> legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction -> legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe.r.the-basis-card-for-another-jurisdiction -> legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction, legal-template.describe.r.too-little-to-know-the-kind -> legal-template.describe-read-the-ask.r.too-little-to-know-the-kind, legal-template.describe.r.not-a-template-ask -> legal-template.describe-read-the-ask.r.not-a-template-ask, legal-template.describe.r.a-specific-deal-drafts-the-template -> legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe.r.a-language-asked-for -> legal-template.describe-read-the-ask.r.a-language-asked-for, legal-template.describe.r.files-only -> legal-template.describe-read-the-ask.r.files-only, legal-template.describe.x.an-msa-for-germany -> legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.describe.x.a-consulting-agreement-is-filed-under-other -> legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other, legal-template.describe.x.just-contract -> legal-template.describe-read-the-ask.x.just-contract, legal-template.describe.x.review-this-contract -> legal-template.describe-read-the-ask.x.review-this-contract, legal-template.describe.x.an-nda-in-german -> legal-template.describe-read-the-ask.x.an-nda-in-german, legal-template.describe.t.kind-unclear -> legal-template.describe-read-the-ask.t.kind-unclear, legal-template.describe.t.not-a-template-ask -> legal-template.describe-read-the-ask.t.not-a-template-ask, legal-template.describe.t.filed-under-other -> legal-template.describe-read-the-ask.t.filed-under-other]
---

# Read a Describe ask: its kind, its language and its files

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe-read-the-ask.md](../../answers/legal-template-describe-read-the-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-describe, Describe's step 1, reading the ask for its kind, its language and whether it is a template ask at all, is an action of its own, started in the same run by legal-template.describe-run-the-steps.

## 2. Rules

### Step 1: reading the ask

#### legal-template.describe-read-the-ask.r.a-clear-kind · A clear kind goes straight to the basis
**When** the ask names a clear kind ("A mutual NDA for early partnership talks"), **the system shall** take that kind, set the template's type to the closest of the company's contract types from the words it read (conv.template-drafting.r.how-the-type-is-set; no fixed list maps words to a type), and go on to the basis (legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis), asking Existing first when the company keeps a published template of that type with a close name (legal-template.describe-base-and-draft.r.basis-comes-after-existing).

```rule
id: legal-template.describe-read-the-ask.r.a-clear-kind
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Knows the kind; goes to §B7.3."
  - pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type"
```

#### legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types · A kind outside the contract types is filed under Other, never turned into another type
**When** the ask names a kind that fits none of the company's contract types ("A consulting agreement for contractors", "a PoC agreement"), **the system shall** handle it as case 2 (legal-template.describe-run-the-steps.r.case-unfamiliar-type): confirm what it is with **Is this what you mean?**, research, then plan and ask; it shall ask no question about the type, file the template under **Other**, and say so in the reply (legal-template.describe-read-the-ask.t.filed-under-other); it shall never turn it, silently or otherwise, into an MSA or any other type.

```rule
id: legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types
ears: event
uses: [legal-template.f.type]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other, legal-template.describe-use-the-question-sets.x.questions-other]
sources:
  - pm:request-2026-11-26-templates.md "Filed under **Other**; the reply says a Legal Admin can add the type in Settings. Never turns it into an MSA or another type silently. (Fixes the design, which made any unknown kind a short-form MSA.)"
  - pm:request-2026-11-26-templates.md "No question. The template is filed under **Other**, and the reply says:"
  - pm:request-2026-11-26-templates.md "Contract types are defined in **Settings**; the Repository picks from the same list."
```

#### legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction · A type the company keeps, for a new jurisdiction or variant
**When** the ask is a type the company already keeps, for a new jurisdiction or a variant ("an MSA for Germany"), **the system shall** handle it as case 16 (legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction): compare every company template of that type side by side, read the new jurisdiction's law and its market samples, then make the plan without posting it, each item kept, changed or added for the new jurisdiction, or left out (conv.template-drafting.r.the-plan-labels, conv.template-drafting.r.the-plan-is-made-but-not-shown); it makes a new template, and the templates it compared are left as they are; for a jurisdiction Clavia judges clearly new it asks no Existing (legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing), and a variant in a jurisdiction the company keeps is asked Existing first when a kept template's name is close. Which card asks the template to base it on is legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction.

```rule
id: legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.describe-read-the-ask.x.an-msa-for-germany]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike"
  - pm:request-2026-11-26-templates.md "compares the company's templates of the type, reads the new jurisdiction's law and samples"
  - pm:request-2026-11-26-templates.md "**Example — case 16: an MSA for Germany, from our India, US and UK MSAs**"
  - pm:request-2026-12-01-templates-describe-new-or-version.md "as at all places the agent is same"
```

#### legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing · A clearly new jurisdiction asks no Existing: it is a new template
**When** Clavia judges from the ask, its files, its instructions and the company's memory that the ask is clearly a type the company keeps for a jurisdiction none of its published templates of that type is for (case 16, "an MSA for Germany"), **the system shall** not ask Existing (kind.template-card.new-or-version): a new version keeps its template's jurisdiction, so the ask makes a new template, and the base is asked on case 16's Base it on (legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction). An ask with nothing pointing to a new jurisdiction is treated as the kept template's and asked Existing as usual, and one Clavia really cannot place is asked first on Is that what you mean?; Upload and Extract judge the same way (legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context).

```rule
id: legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.type, kind.template-card.new-or-version]
cases: []
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-12-01.describe-asks-new-or-version-like-upload
questions: [q.legal-template-another-jurisdiction-asks-no-existing-in-every-flow]
examples: [legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.take-a-new-version-from-a-file.x.ana-describes-a-services-msa-with-no-jurisdiction]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "The reply after drafting is the one place the plan's lists appear"
  - pm:request-2026-11-26-templates.md "compares the company's templates of the type, reads the new jurisdiction's law and samples"
  - pm:request-2026-12-01-templates-describe-new-or-version.md "so the behaviour cannot be different"
  - pm:request-2026-12-01-templates-describe-new-or-version.md "Clavia works out the jurisdiction from the ask, the file, its instructions and memory."
  - pm:request-2026-12-01-templates-describe-new-or-version.md "it doesn't ask new-version-or-new."
```

#### legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction · Which card asks the base, for a type the company keeps in other jurisdictions
**While** Describe makes a template of a type the company keeps, for a new jurisdiction (legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction), **when** it asks which of the company's templates to base it on, **the system shall** ask with case 16's Base it on, which lists every published template of the type with the closest one Recommended and its reason (the UK MSA: "closest in style and in how liability is written"); and Clavia shall also go through the law of the new jurisdiction and, from what it reads there, suggest positions and ask the person clarifying questions (on the cards of conv.template-drafting.r.never-drafts-until-the-ask-is-clear). The Basis card of legal-template.describe-base-and-draft.r.basis-options, at most two, newest first, with Market standard and Both, stays for every other Describe.

```rule
id: legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction
ears: complex
uses: [legal-template.f.jurisdiction, legal-template.f.type, kind.template-card.basis]
cases: []
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-basis-card-for-another-jurisdiction]
examples: [legal-template.describe-read-the-ask.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "(your UK MSA — Recommended: closest in style and in how liability is written · your US MSA · your India MSA)"
  - pm:request-2026-11-26-templates.md "(Recommended; one row per published template of that type, newest first, at most two)"
  - pm:answers.md "List every published MSA, with the closest (UK) recommended and a reason"
  - pm:answers.md "make sure you also go through the Germanu laws and acoordingly suggest and ask clarifying questions to the user"
```

#### legal-template.describe-read-the-ask.r.too-little-to-know-the-kind · Too little to know the kind: Kind is asked first
**When** the ask says too little to know the kind ("contract", "template"), **the system shall** ask **Kind** first (legal-template.describe-use-the-question-sets.x.questions-kind), before any other question, and draft nothing until it is answered.

```rule
id: legal-template.describe-read-the-ask.r.too-little-to-know-the-kind
ears: event
uses: [legal-template.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-read-the-ask.x.just-contract, legal-template.describe-use-the-question-sets.x.questions-kind]
sources:
  - pm:request-2026-11-26-templates.md "Asks **Kind** first (§B7.4)."
```

#### legal-template.describe-read-the-ask.r.not-a-template-ask · Not a template ask: nothing is drafted
**If** the ask is not for a template ("review this contract", "what's our NDA position?"), **then the system shall** draft nothing and make nothing, reply "This makes templates. For that, start a new chat.", and offer the suggestion "Open New Chat" under the reply.

```rule
id: legal-template.describe-read-the-ask.r.not-a-template-ask
ears: unwanted
uses: [legal-template.f.conversation]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-read-the-ask.x.review-this-contract, legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Does not draft. Says"
  - pm:request-2026-11-26-templates.md "with a suggestion"
  - pm:request-2026-11-26-templates.md "Open New Chat"
  - pm:request-2026-11-26-templates.md "Nothing is made."
```

#### legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template · A specific deal still drafts the template
**When** the ask names a specific deal ("NDA with Northwind for 3 years from 1 Dec"), **the system shall** draft the template, not the deal: Northwind, the date and the other values of group A stay fields; a stated position of group B (3 years, the confidentiality period) is written in; the reply says which were left as fields and adds, as a note and not a button, "Use this template for Northwind" once it is published.

```rule
id: legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-base-and-draft.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "Drafts the **template**; Northwind, the date and other group-A values stay fields; 3 years is written in as the confidentiality period (group B, stated)."
  - pm:request-2026-11-26-templates.md "only once it is published (as a note, not a button)."
```

#### legal-template.describe-read-the-ask.r.a-language-asked-for · A language asked for
**When** the ask names a language ("…in German"), **the system shall** draft the template in that language and set its Language to it.

```rule
id: legal-template.describe-read-the-ask.r.a-language-asked-for
ears: event
uses: [legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-read-the-ask.x.an-nda-in-german]
sources:
  - pm:request-2026-11-26-templates.md "Drafts in that language; Language = German."
```

#### legal-template.describe-read-the-ask.r.files-only · Files with no words are the description
**When** the person gives files and no words, **the system shall** treat the files as the description: read them for the kind and the wording, as legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from says.

```rule
id: legal-template.describe-read-the-ask.r.files-only
ears: event
uses: [legal-template.f.type, legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe-name-and-use-files.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Treats the files as the description: reads them for kind and wording (§B7.7)."
```

## 3. Examples

```example
id: legal-template.describe-read-the-ask.x.an-msa-for-germany
rules: [legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing, legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context, legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction, legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.the-plan-sources, conv.template-drafting.r.the-plan-labels, legal-template.describe-name-and-use-files.r.the-name-from-the-description]
case: worked-example
states: [legal-template.s.published]
given:
  - the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three
when: Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send
then:
  - no Existing card is asked: Clavia judges the ask clearly for Germany, which none of the three MSAs is for, so this is a new template, and no Is that what you mean? card is asked either
  - step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs
  - step 2, the plan, which no message shows: In: Services · Fees · Payment · Term — your India, US and UK MSAs, the same in all three; Liability cap — changed for Germany: kept at 12 months of fees, carve-outs added under the German Civil Code § 309, read 26 Nov 2026; Indemnity — changed for Germany: rewritten in German practice, 4 market German MSAs read. Left out: Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. To decide: Base template · Courts or arbitration · Language · Our German entity. Every section Clavia looked at has one of the three statuses; Clavia says one line on what it read, then the cards
  - step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion
  - Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany
  - one new template is made, named "MSA Template", with no country in the name, a Draft at v1 owned by Grace, and opens beside the chat
  - read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes
proof: none
```

```example
id: legal-template.describe-read-the-ask.x.a-consulting-agreement-is-filed-under-other
rules: [legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe-name-and-use-files.r.the-name-from-the-description]
case: bad-input
states: [legal-template.s.draft]
given:
  - the company's contract types are the seven plus Other; none is a consulting agreement
when: Grace sends "A consulting agreement for independent contractors"
then:
  - Clavia confirms what it is with Is this what you mean?, researches, plans and asks; no question about the type
  - the template is named "Consulting agreement", type Other, never an MSA
  - the reply says "Consulting agreements aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings."
  - read back: the Templates list filtered by Type Other shows "Consulting agreement"
proof: none
```

```example
id: legal-template.describe-read-the-ask.x.just-contract
rules: [legal-template.describe-read-the-ask.r.too-little-to-know-the-kind]
case: empty-input
states: []
given:
  - Grace is on the Create New Template page
when: she sends "contract"
then:
  - the first card is Kind, "What kind of document should it be?", with the company's four most used contract types and Something else
  - nothing is drafted until she answers it
  - read back: reopening the chat from History shows the Kind card still waiting
proof: none
```

```example
id: legal-template.describe-read-the-ask.x.review-this-contract
rules: [legal-template.describe-read-the-ask.r.not-a-template-ask]
case: bad-input
states: []
given:
  - Grace attaches a supplier contract
when: she sends "review this contract" from the Create New Template page
then:
  - Clavia replies "This makes templates. For that, start a new chat." with the suggestion "Open New Chat"
  - no template is made
proof: none
```

```example
id: legal-template.describe-read-the-ask.x.an-nda-in-german
rules: [legal-template.describe-read-the-ask.r.a-language-asked-for]
case: happy
states: [legal-template.s.draft]
given:
  - Grace is on the Create New Template page
when: she sends "A mutual NDA in German"
then:
  - the wording is drafted in German
  - read back: the Details tab of the template after a reload shows Language German
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-describing.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-describing, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe-read-the-ask.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-read-the-ask.k.copy | copy | n/a: Describe makes a new template, or a new version of a kept one picked on Existing; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.describe-read-the-ask.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.describe-read-the-ask.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.describe-read-the-ask.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe-read-the-ask.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-read-the-ask.k.empty-input | empty-input | legal-template.describe-read-the-ask.r.too-little-to-know-the-kind |
| legal-template.describe-read-the-ask.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.describe-read-the-ask.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.describe-read-the-ask.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.describe-read-the-ask.t.kind-unclear | screen.question-card | What kind of document should it be? | the Kind card, asked first when the ask says too little (legal-template.describe-read-the-ask.r.too-little-to-know-the-kind); B11.1's exact words are used, not B7.4's and B3.4's "What kind of document is it?" (pm:answers.md "B11's exact words where it gives them") | kind.template-card.kind | yes |
| legal-template.describe-read-the-ask.t.not-a-template-ask | screen.bot-turn | This makes templates. For that, start a new chat. | nothing is drafted or made, and an "Open New Chat" suggestion under the reply starts a new chat | legal-template.describe-read-the-ask.r.not-a-template-ask | yes |
| legal-template.describe-read-the-ask.t.filed-under-other | screen.bot-turn | <Kind>s aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings. | the type is set to Other with no question (legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types); contract types cannot be added in Settings yet (feat.templates-library.scope.contract-types-in-settings is planned for later), so a Legal Admin has no way to add it today; whether the words stay until Settings is built is q.legal-template-settings-words-before-settings | conv.template-drafting.r.how-the-type-is-set | no |

## 8. Open questions

```question
id: q.legal-template-basis-card-for-another-jurisdiction
blocks: [legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction]
ask: Describe is asked for a type the company keeps in other jurisdictions ("An MSA for Germany", with published India, US and UK MSAs). The worked example of case 16 (B2.2) asks Base it on, listing all three MSAs with the UK one Recommended as "closest in style and in how liability is written". B7.3's Basis card lists at most two published templates of the type, newest first, the first Recommended, then Market standard and Both. Which card asks the base here?
options: [case 16's Base it on for a type kept in other jurisdictions: every published template of the type, the closest Recommended with its reason; B7.3's Basis card for every other Describe (recommended) | B7.3's Basis card everywhere: at most two, newest first, then Market standard and Both | one card with B7.3's title, Market standard and Both, listing every published template of the type with the closest Recommended]
recommended: case 16's Base it on for a type kept in other jurisdictions: every published template of the type, the closest Recommended with its reason; B7.3's Basis card for every other Describe
default_if_no_answer: case 16's Base it on for a type kept in other jurisdictions: every published template of the type, the closest Recommended with its reason; B7.3's Basis card for every other Describe
door: two-way
level: edge
who: [product]
status: answered
answer: case 16's Base it on for a type kept in other jurisdictions, and Clavia also reads that country's law, suggests and asks clarifying questions; B7.3's Basis card for every other Describe — pm:answers.md "List every published MSA, with the closest (UK) recommended and a reason. But make sure you also go through the Germanu laws and acoordingly suggest and ask clarifying questions to the user". Decided by Hitansh Chandra, 2026-11-27
```
