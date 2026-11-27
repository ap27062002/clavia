---
id: legal-template.describe
kind: action
thing: legal-template
verb: create
title: Describe a template and let Clavia draft it
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.create-template-page.send, screen.composer.send, screen.bot-turn.follow-up]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.drafts-made, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, legal-repository-document, chat-thread]
ours: no-code-yet
status: draft
old_ids: []
---

# Describe a template and let Clavia draft it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-describe.md](../../answers/legal-template-describe.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user (a Legal Admin, Senior or Junior) describes the document they want a template for, in
words, with files, or both. They start from New Template → Describe a template (the Create New
Template page), by asking for a template in New Chat, or by picking "Turn it into a template" after a
redline. Clavia runs every step of conv.template-drafting.r.every-flow-runs-its-steps in that chat:
it works out what is asked; it settles where to look, and reads; it writes the plan as a chat message;
it asks what the evidence does not settle, with question cards; it drafts; and it checks the draft. It then makes one template, a Draft at v1 owned by the person, opens it
beside the chat and replies with what it did. Nothing of this is built (`ours: no-code-yet`).

Every rule shared by Describe, Upload, Extract and Edit with Chat lives once on
`conv.template-drafting` (the six steps, the cases Clavia works out first, the 13 points, the order of
sources, never making things up, the plan message, the question card's template words, the check,
the reply, suggestions, field groups A, B and C, how details and names are set). This page holds what is
Describe's own: how it starts, how it reads the ask, what it bases the template on, which questions it
asks (with the question sets it is given as worked examples), how it names the template, what it does
with files, and its reply. The question card itself is part-1's (chat-turn.r.question-card-one-question-at-a-time
and the rules after it).

## 2. Rules

### Who starts it, and from where

#### legal-template.describe.r.who-may · Only a Legal role may describe a template
**If** a person who is not on the Legal side (not a Legal Admin, Senior or Junior) tries to describe a template, **then the system shall** refuse: New Template is not offered to them, and a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action); a share role on some template or chat never counts.

```rule
id: legal-template.describe.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-non-legal-person-has-no-new-template, legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.describe.r.send-opens-a-new-chat · Send on the Create New Template page opens a new chat
**When** a Legal user presses Send on the Create New Template page, **the system shall** open a new chat whose first message is the person's words, or "Draft a template from <files>." when only files were given, with the files as chips under it, and run Describe in that chat; Send stays off while the ask box holds neither text nor a file.

```rule
id: legal-template.describe.r.send-opens-a-new-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page, legal-template.describe.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "is on once there is text or a file. Send opens a new chat: the person's words (or"
  - pm:request-2026-11-26-templates.md "when only files were given) as the first message, files as chips."
```

#### legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow · A template ask in New Chat, or "Turn it into a template", runs the same flow
**When** someone asks for a template in New Chat ("make a template for…"), or picks the suggestion "Turn it into a template" after a redline, **the system shall** run Describe in that same chat, with what the chat already holds as the description, and open the template beside that chat when it is made.

```rule
id: legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow
ears: event
uses: [legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.turn-a-redline-into-a-template]
sources:
  - pm:request-2026-11-26-templates.md "The same flow runs when someone asks for a template in"
  - pm:request-2026-11-26-templates.md "after a redline: the template then opens beside that chat."
```

#### legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one · The person is the owner, and Clavia adds no one to the share list
**When** Describe makes a template, **the system shall** make the person who started the flow its owner, for good, and add no one to its share list: Clavia never shares a template (conv.template-drafting.r.never-publishes-or-manages-a-template). A chat that was already shared before the template was made is legal-template.describe.r.a-template-made-in-a-shared-chat.

```rule
id: legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

#### legal-template.describe.r.a-template-made-in-a-shared-chat · A template made in a chat already shared with others starts shared with them
**When** Describe makes a template in a New Chat conversation that its owner had already shared with other people, **the system shall** take that chat's share as the template's share list from the start, a chat Admin or Contributor as Editor and a Commenter as Commenter, so they see the template's draft, and name in its reply who can see the draft; list share and chat share are one list (legal-template.r.list-share-and-chat-share-are-one-list).

```rule
id: legal-template.describe.r.a-template-made-in-a-shared-chat
ears: event
uses: [legal-template.f.shared-with, legal-template.l.conversation]
cases: [who-may]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-11-27.a-shared-chats-people-share-the-template-made-in-it
questions: []
examples: [legal-template.describe.x.made-in-a-chat-shared-with-ravi]
sources:
  - pm:request-2026-11-26-templates.md "List Share and chat share are one list."
  - pm:answers.md "yes: the chat's share is the template's share list, Admin and Contributor as Editor, Commenter as Commenter, and the reply names who can see the draft"
```

#### legal-template.describe.r.one-template-per-chat · One template per Describe chat
**When** the ask names more than one template ("an NDA and a DPA"), **the system shall** make only the first one, and say "I'll make the <first> here. For the <second>, please start a new chat."; when a second template is asked for later in a Describe chat that already made one, **the system shall** make nothing more and say "For another template, please start a new chat."

```rule
id: legal-template.describe.r.one-template-per-chat
ears: event
uses: [legal-template.f.conversation]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-and-a-dpa]
sources:
  - pm:request-2026-11-26-templates.md "Describe makes one template per chat."
  - pm:request-2026-11-26-templates.md "Makes the **first** one, and says:"
  - pm:request-2026-11-26-templates.md "For another template, please start a new chat."
```

### How Describe thinks: the six steps and the cases

#### legal-template.describe.r.runs-all-six-steps · Describe runs all six steps
**When** Describe runs, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps in order: understand, research, plan, decide, draft and check, each shown as it happens in the working steps.

```rule
id: legal-template.describe.r.runs-all-six-steps
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Describe runs all six steps of §B2: understand, research, plan, decide, draft, check."
  - pm:request-2026-11-26-templates.md "B2.1 Six steps: Describe · All six"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.describe.r.the-working-steps-of-describe · The working steps Describe shows
**While** Describe runs, **the system shall** show these working steps, in this order, each with its result after a middle dot (conv.template-drafting.r.working-steps-name-what-and-the-result): "Read what you asked for"; with files, "Read <file>" for one or "Read N files" for more; "Looked through your templates · <name> vN", or "Looked through your templates · none of this kind"; the research of conv.template-drafting.r.sources-rank-in-this-order, one step per thing read ("Read N signed <type>s in the Repository", "Read N market samples", "Read <law>"); "Planned N sections"; then "Based on <name> vN" when a company template is the basis, or "Drafted N sections" when not; and last "Marked N fields to fill in".

```rule
id: legal-template.describe.r.the-working-steps-of-describe
ears: state
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Read what you asked for"
  - pm:request-2026-11-26-templates.md "Looked through your templates · <name> vN"
  - pm:request-2026-11-26-templates.md "then the research of §B2.3 ("
  - pm:request-2026-11-26-templates.md "Planned N sections"
  - pm:request-2026-11-26-templates.md "Marked N fields to fill in"
```

#### legal-template.describe.r.case-known-type-we-dont-have · Case 1: a known type the company does not have
**When** the ask is for a known type of document the company has no template of ("A mutual NDA for our sales team"), **the system shall** find out first who will use it (only legal, or the business filling it in on its own), which side we are, the law and the language, and the company's positions on the main points of that type (conv.template-drafting.r.type-knowledge-is-worked-examples); and it shall read similar company templates (for style and boilerplate), signed contracts of the type, market samples and the law, in the rank of conv.template-drafting.r.sources-rank-in-this-order (the company's templates, then its signed contracts, then the law, then market samples); the case names what is read, not an order of its own. Of the signed contracts it reads the 20 newest of that type that the person can open, and when there are more the step says how many of how many it read ("Read 20 of 312 signed NDAs").

```rule
id: legal-template.describe.r.case-known-type-we-dont-have
ears: event
uses: [legal-template.f.type, legal-template.f.jurisdiction, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: [q.legal-template-how-many-signed-contracts-clavia-reads]
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:answers.md "the 20 newest signed contracts of that type the person can open; the step reads Read 20 of 312 signed NDAs"
  - pm:request-2026-11-26-templates.md "Who will use it (legal only, or the business fills it in) · which side we are · law and language · our positions on the main points (§B2.10)"
  - pm:request-2026-11-26-templates.md "Similar company templates (style, boilerplate), signed contracts of the type, market samples, the law"
  - pm:request-2026-11-26-templates.md "then reads the evidence, in the order of §B2.3"
```

#### legal-template.describe.r.case-unfamiliar-type · Case 2: an unfamiliar or new type
**When** the ask is for an unfamiliar or new type ("A PoC agreement", "licensing our training data to AI developers"), **the system shall** find out first what the document is, confirmed with the person on the **Is this what you mean?** card (kind.template-card.is-that-what-you-mean), what moves under it, who pays and the main risks, any example the person has, the closest template the company keeps, and which rules the person thinks apply; and it shall read the closest company template and the person's examples, search the web only if the person agrees, and flag every point that has no source.

```rule
id: legal-template.describe.r.case-unfamiliar-type
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.a-poc-agreement]
sources:
  - pm:request-2026-11-26-templates.md "What the document is (confirmed with the person) · what moves, who pays, the main risks · any example they have · the closest template we keep · which rules they think apply"
  - pm:request-2026-11-26-templates.md "The closest company template, the person's examples, web research only if the person agrees; every point without a source flagged"
```

#### legal-template.describe.r.case-new-business-line · Case 3: a new business line, product or market
**When** the ask is a template for a new business line, product or market ("Customer agreement for our new managed services"), **the system shall** find out first how it differs from what the company sells today, whether it is a new template or an addition to one the company keeps, whether the customers are businesses or consumers, where it is sold, the pricing model, and any regulated activity; and it shall read the company's existing main agreement and its schedules, the person's description, and the law.

```rule
id: legal-template.describe.r.case-new-business-line
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.managed-services-customer-agreement]
sources:
  - pm:request-2026-11-26-templates.md "How it differs from what we sell today · a new template, or an addition to an existing one · business or consumer customers · where it's sold · pricing model · any regulated activity"
  - pm:request-2026-11-26-templates.md "Our existing main agreement and its schedules, the person's description, the law"
```

#### legal-template.describe.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes
**When** the ask gives a template or precedent and asks for changes to it, in Describe with a file attached ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** find out first which parts stay and which change, the exact changes, whether the result is a new template or a replacement, and anything in the ask that conflicts with the precedent; and it shall read the precedent and the ask. The same case asked in a template's own conversation is legal-template.rework-with-chat.r.case-precedent-plus-changes.

```rule
id: legal-template.describe.r.case-precedent-plus-changes
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.a-consultancy-version-of-the-uk-services-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent"
  - pm:request-2026-11-26-templates.md "B2.2 The cases Clavia handles: 7 · **A template or precedent plus changes** (Describe with a file, or Edit with Chat)"
```

#### legal-template.describe.r.case-other-sides-form · Case 8: the other side's form, turned into ours
**When** the ask attaches the other side's form and asks for the company's own version of it ("Customers keep sending this procurement form; make our own version"), **the system shall** find out first which side we are, which of their positions we accept and which become ours, and whether we may reuse their wording (conv.template-drafting.r.edge-someone-elses-wording); and it shall read the form for its structure and the company's templates for its positions, and flag every clause that still favours them.

```rule
id: legal-template.describe.r.case-other-sides-form
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.describe.x.a-procurement-form-made-ours]
sources:
  - pm:request-2026-11-26-templates.md "Which side we are · which of their positions we accept and which become ours · whether we may reuse their wording"
  - pm:request-2026-11-26-templates.md "The form for structure; our templates for positions; every clause that still favours them flagged"
```

### Step 1: reading the ask

#### legal-template.describe.r.a-clear-kind · A clear kind goes straight to the basis
**When** the ask names a clear kind ("A mutual NDA for early partnership talks"), **the system shall** take that kind, set the template's type to the closest of the company's contract types from the words it read (conv.template-drafting.r.how-the-type-is-set; no fixed list maps words to a type), and go on to the basis (legal-template.describe.r.only-published-templates-are-a-basis).

```rule
id: legal-template.describe.r.a-clear-kind
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Knows the kind; goes to §B7.3."
  - pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type"
```

#### legal-template.describe.r.a-kind-outside-the-contract-types · A kind outside the contract types is filed under Other, never turned into another type
**When** the ask names a kind that fits none of the company's contract types ("A consulting agreement for contractors", "a PoC agreement"), **the system shall** handle it as case 2 (legal-template.describe.r.case-unfamiliar-type): confirm what it is with **Is this what you mean?**, research, then plan and ask; it shall ask no question about the type, file the template under **Other**, and say so in the reply (legal-template.describe.t.filed-under-other); it shall never turn it, silently or otherwise, into an MSA or any other type.

```rule
id: legal-template.describe.r.a-kind-outside-the-contract-types
ears: event
uses: [legal-template.f.type]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-consulting-agreement-is-filed-under-other, legal-template.describe.x.questions-other]
sources:
  - pm:request-2026-11-26-templates.md "Filed under **Other**; the reply says a Legal Admin can add the type in Settings. Never turns it into an MSA or another type silently. (Fixes the design, which made any unknown kind a short-form MSA.)"
  - pm:request-2026-11-26-templates.md "No question. The template is filed under **Other**, and the reply says:"
  - pm:request-2026-11-26-templates.md "Contract types are defined in **Settings**; the Repository picks from the same list."
```

#### legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction · A type the company keeps, for a new jurisdiction or variant
**When** the ask is a type the company already keeps, for a new jurisdiction or a variant ("an MSA for Germany"), **the system shall** handle it as case 16 (legal-template.rework-with-chat.r.case-another-jurisdiction): compare every company template of that type side by side, read the new jurisdiction's law and its market samples, then write the plan message with the labels Kept, Changed, Added and Leaving out (conv.template-drafting.r.the-plan-labels); it makes a new template, and the templates it compared are left as they are. Which card asks the template to base it on is legal-template.describe.r.the-basis-card-for-another-jurisdiction.

```rule
id: legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "compares the company's templates of the type, reads the new jurisdiction's law and samples, then writes the plan message with Kept / Changed / Added / Leaving out."
  - pm:request-2026-11-26-templates.md "**Example — case 16: an MSA for Germany, from our India, US and UK MSAs**"
```

#### legal-template.describe.r.the-basis-card-for-another-jurisdiction · Which card asks the base, for a type the company keeps in other jurisdictions
**While** Describe makes a template of a type the company keeps, for a new jurisdiction (legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction), **when** it asks which of the company's templates to base it on, **the system shall** ask with case 16's Base it on, which lists every published template of the type with the closest one Recommended and its reason (the UK MSA: "closest in style and in how liability is written"); and Clavia shall also go through the law of the new jurisdiction and, from what it reads there, suggest positions and ask the person clarifying questions (on the cards of conv.template-drafting.r.never-drafts-until-the-ask-is-clear). The Basis card of legal-template.describe.r.basis-options, at most two, newest first, with Market standard and Both, stays for every other Describe.

```rule
id: legal-template.describe.r.the-basis-card-for-another-jurisdiction
ears: complex
uses: [legal-template.f.jurisdiction, legal-template.f.type, kind.template-card.basis]
cases: []
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-basis-card-for-another-jurisdiction]
examples: [legal-template.describe.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "(your UK MSA — Recommended: closest in style and in how liability is written · your US MSA · your India MSA)"
  - pm:request-2026-11-26-templates.md "(Recommended; one row per published template of that type, newest first, at most two)"
  - pm:answers.md "List every published MSA, with the closest (UK) recommended and a reason"
  - pm:answers.md "make sure you also go through the Germanu laws and acoordingly suggest and ask clarifying questions to the user"
```

#### legal-template.describe.r.too-little-to-know-the-kind · Too little to know the kind: Kind is asked first
**When** the ask says too little to know the kind ("contract", "template"), **the system shall** ask **Kind** first (legal-template.describe.x.questions-kind), before any other question, and draft nothing until it is answered.

```rule
id: legal-template.describe.r.too-little-to-know-the-kind
ears: event
uses: [legal-template.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.just-contract, legal-template.describe.x.questions-kind]
sources:
  - pm:request-2026-11-26-templates.md "Asks **Kind** first (§B7.4)."
```

#### legal-template.describe.r.not-a-template-ask · Not a template ask: nothing is drafted
**If** the ask is not for a template ("review this contract", "what's our NDA position?"), **then the system shall** draft nothing and make nothing, reply "This makes templates. For that, start a new chat.", and offer the suggestion "Open New Chat" under the reply.

```rule
id: legal-template.describe.r.not-a-template-ask
ears: unwanted
uses: [legal-template.f.conversation]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.review-this-contract, legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Does not draft. Says"
  - pm:request-2026-11-26-templates.md "with a suggestion"
  - pm:request-2026-11-26-templates.md "Open New Chat"
  - pm:request-2026-11-26-templates.md "Nothing is made."
```

#### legal-template.describe.r.a-specific-deal-drafts-the-template · A specific deal still drafts the template
**When** the ask names a specific deal ("NDA with Northwind for 3 years from 1 Dec"), **the system shall** draft the template, not the deal: Northwind, the date and the other values of group A stay fields; a stated position of group B (3 years, the confidentiality period) is written in; the reply says which were left as fields and adds, as a note and not a button, "Use this template for Northwind" once it is published.

```rule
id: legal-template.describe.r.a-specific-deal-drafts-the-template
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "Drafts the **template**; Northwind, the date and other group-A values stay fields; 3 years is written in as the confidentiality period (group B, stated)."
  - pm:request-2026-11-26-templates.md "only once it is published (as a note, not a button)."
```

#### legal-template.describe.r.a-language-asked-for · A language asked for
**When** the ask names a language ("…in German"), **the system shall** draft the template in that language and set its Language to it.

```rule
id: legal-template.describe.r.a-language-asked-for
ears: event
uses: [legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-in-german]
sources:
  - pm:request-2026-11-26-templates.md "Drafts in that language; Language = German."
```

#### legal-template.describe.r.files-only · Files with no words are the description
**When** the person gives files and no words, **the system shall** treat the files as the description: read them for the kind and the wording, as legal-template.describe.r.files-are-the-wording-to-start-from says.

```rule
id: legal-template.describe.r.files-only
ears: event
uses: [legal-template.f.type, legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Treats the files as the description: reads them for kind and wording (§B7.7)."
```

### Step 2: what to base it on

#### legal-template.describe.r.only-published-templates-are-a-basis · Only published templates of the same type are a basis
**When** Describe looks for a basis, **the system shall** look only at the company's **published** templates of the same type, reading each one's last published version; drafts are never offered as a basis.

```rule
id: legal-template.describe.r.only-published-templates-are-a-basis
ears: event
uses: [legal-template.f.status, legal-template.f.type, legal-template.c.is-offered]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.basis-from-two-published-ndas]
sources:
  - pm:request-2026-11-26-templates.md "Clavia looks for **published** templates of the same type. Drafts are not offered."
```

#### legal-template.describe.r.basis-options · The Basis card and its options
**When** the company has one or more published templates of that type, **the system shall** ask **Basis**, a needed, fixed-choice question card (kind.template-card.basis), titled as legal-template.describe.t.basis-title says, with the options "<name> vN" (one row for each published template of that type, newest first, at most two, the first marked Recommended), "Market standard", and "Both: ours where we have it, market standard for the rest".

```rule
id: legal-template.describe.r.basis-options
ears: event
uses: [legal-template.f.title, legal-template.f.type]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.basis-from-two-published-ndas]
sources:
  - pm:request-2026-11-26-templates.md "If there are any, it asks **Basis** (needed, fixed choice):"
  - pm:request-2026-11-26-templates.md "(Recommended; one row per published template of that type, newest first, at most two)"
  - pm:request-2026-11-26-templates.md "Both: ours where we have it, market standard for the rest"
```

#### legal-template.describe.r.a-basis-copies-the-published-wording · A basis copies the published wording and fields; the original is untouched
**When** the person picks a company template as the basis, **the system shall** copy that template's last **published** wording and fields into the new draft, and leave the original template, its draft and its versions untouched.

```rule
id: legal-template.describe.r.a-basis-copies-the-published-wording
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template-version.f.wording, legal-template-version.f.fields]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.basis-from-two-published-ndas]
sources:
  - pm:request-2026-11-26-templates.md "Basing it on a template copies its **published** wording and fields into the new draft; the original is untouched."
```

#### legal-template.describe.r.no-basis-means-market-standard-and-stance · No published template of the type: market standard, and Stance is asked
**When** the company has no published template of that type, **the system shall** show no Basis card, draft to market standard, say so in the reply ("Based on market standard."), and ask **Stance** (kind.template-card.stance): "How balanced should it be?", with the options "Balanced, so the other side signs quickly" (Recommended) and "Protective of us". Stance may be skipped: skipping it uses the recommended Balanced, and the reply says so.

```rule
id: legal-template.describe.r.no-basis-means-market-standard-and-stance
ears: event
uses: [legal-template.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page, legal-template.describe.x.a-poc-agreement, legal-template.describe.x.a-dpa-with-no-company-dpa]
sources:
  - pm:request-2026-11-26-templates.md "With none, there is no card: Clavia drafts to market standard and the reply says so, and it asks"
  - pm:request-2026-11-26-templates.md "Balanced, so the other side signs quickly (Recommended) · Protective of us"
  - pm:request-2026-11-26-templates.md "skipping uses the recommended Balanced, and Clavia says so in its reply."
```

#### legal-template.describe.r.a-basis-gone-before-drafting · The basis template is archived or deleted before the draft is made
**If** the template picked as the basis is archived or deleted between the Basis answer and the draft, **then the system shall** say that the template is no longer available and ask Basis again (kind.template-card.basis).

```rule
id: legal-template.describe.r.a-basis-gone-before-drafting
ears: unwanted
uses: [legal-template.f.status, legal-template.c.is-offered]
cases: [deleted-link]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-describe-basis-gone]
examples: [legal-template.describe.x.the-basis-is-archived-mid-way]
sources:
  - pm:request-2026-11-26-templates.md "Clavia looks for **published** templates of the same type. Drafts are not offered."
  - pm:answers.md "it says the template is no longer available and asks Basis again"
```

### Step 3: the questions

#### legal-template.describe.r.the-questions-are-the-to-decide-items · The questions are the plan's To decide items, plus Kind, Our side, Basis and Stance
**When** Describe asks, **the system shall** ask the **To decide** items of the plan message (conv.template-drafting.r.the-plan-is-a-chat-message), plus Kind, Our side, Basis and Stance when they are needed; every point of the type that the evidence settles goes into the plan with no question, and only what the evidence does not settle is asked; Clavia chooses the questions itself, from its legal knowledge of the contract type and its research, within legal-template.describe.r.only-positions-set-once-are-asked and the rules after it.

```rule
id: legal-template.describe.r.the-questions-are-the-to-decide-items
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page, legal-template.describe.x.questions-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "items of the plan message (§B2.5), plus Kind, Our side, Basis and Stance when needed."
  - pm:request-2026-11-26-templates.md "Every point of the type (§B2.10) that the evidence settles goes into the plan without a question; only what the evidence does not settle is asked."
  - pm:request-2026-11-26-templates.md "from its legal knowledge of the contract type and its research, within these rules:"
```

#### legal-template.describe.r.only-positions-set-once-are-asked · Only positions set once for every deal are asked; never deal values
**When** Describe chooses its questions, **the system shall** ask only about positions the company sets once for every deal (governing law, liability cap, renewal, confidentiality period and the like), and never about a deal's own values (the other party, the fee, dates): those are fields.

```rule
id: legal-template.describe.r.only-positions-set-once-are-asked
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "(governing law, liability cap, renewal, confidentiality period…). Never about deal values (the other party, the fee, dates): those are fields."
```

#### legal-template.describe.r.the-four-that-change-the-wording-most · At most four at a time, the ones that change the wording most
**When** Describe asks, **the system shall** ask at most four questions at a time, Kind, Our side, Basis and Stance counted among the four, choosing the positions that change the wording most for that type; if more are needed it asks another round, and it never drafts until the ask is clear (chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear).

```rule
id: legal-template.describe.r.the-four-that-change-the-wording-most
ears: event
uses: [legal-template.f.type]
cases: [too-many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-dpa]
sources:
  - pm:request-2026-11-26-templates.md "(Kind, Our side, Basis and Stance included), choosing the positions that change the wording most for that type. If more are needed, ask another round. Never draft until the ask is clear."
```

#### legal-template.describe.r.direction-questions-must-be-answered · Direction and role questions must be answered; the rest may be skipped
**When** Describe asks a question about direction or role (who shares, which side we are), **the system shall** mark it needed, so it cannot be skipped by Skip or by typed words; every other question may be skipped, and a skipped value stays a field (conv.template-drafting.r.a-skipped-value-stays-a-field).

```rule
id: legal-template.describe.r.direction-questions-must-be-answered
ears: event
uses: [legal-template.f.field-list]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-mutual-nda, legal-template.describe.x.skip-typed-on-who-shares]
sources:
  - pm:request-2026-11-26-templates.md "(who shares, which side we are) must be answered; all others can be skipped."
```

#### legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field · A value question: Recommended with its basis, two or three alternatives, and Leave it as a field
**When** Describe asks a value question, **the system shall** offer a **Recommended** answer with its basis written in the message above the card (company templates, signed contracts, market samples or the law: conv.template-drafting.r.the-basis-is-written-above-the-card), two or three alternatives, and **Leave it as a field**; with no basis, the card shows no Recommended and says why (conv.template-drafting.r.weak-evidence-means-a-question).

```rule
id: legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-msa, legal-template.describe.x.a-poc-agreement]
sources:
  - pm:request-2026-11-26-templates.md "answer with its basis (company templates, signed contracts, market samples or the law — §B2.4), two or three alternatives, and"
  - pm:request-2026-11-26-templates.md "With no basis, there is no Recommended, and the card says why."
```

#### legal-template.describe.r.the-plan-comes-before-the-first-question · The plan message comes just before the first question
**When** Describe is about to ask its first question, **the system shall** post the plan message first (conv.template-drafting.r.the-plan-is-a-chat-message), so the person sees the whole picture before any card.

```rule
id: legal-template.describe.r.the-plan-comes-before-the-first-question
ears: event
uses: [legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "The plan message comes just before the first question, so the person sees the whole picture first."
```

#### legal-template.describe.r.an-answered-point-is-not-asked · A point the description already answers is not asked
**When** the description already answers a question (it says "mutual", names the law, gives the cap), **the system shall** not ask it, and take the description's answer.

```rule
id: legal-template.describe.r.an-answered-point-is-not-asked
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "A question is **not asked** when the description already answers it."
```

#### legal-template.describe.r.question-sets-are-worked-examples · The question sets are worked examples given to Clavia, not a fixed list
**When** Describe chooses its questions for a type, **the system shall** be guided by the question sets of section 3 (Kind, a kind outside the contract types, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal, Other), given to Clavia as worked examples and never followed as a fixed list; a type with no example (one a Legal Admin added in Settings) gets questions Clavia chooses by the same rules.

```rule
id: legal-template.describe.r.question-sets-are-worked-examples
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-kind, legal-template.describe.x.questions-mutual-nda, legal-template.describe.x.questions-one-way-nda, legal-template.describe.x.questions-msa, legal-template.describe.x.questions-dpa, legal-template.describe.x.questions-sow, legal-template.describe.x.questions-order-form, legal-template.describe.x.questions-notice-of-non-renewal, legal-template.describe.x.questions-other]
sources:
  - pm:request-2026-11-26-templates.md "The sets below are **examples** that guide Clavia (given to it as worked examples), not a fixed list."
  - pm:request-2026-11-26-templates.md "A type with no example here (one added in Settings) gets questions Clavia chooses by the same rules."
```

#### legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda · "Only we do" or "Only they do" makes a One-way NDA, in type and wording
**When** the answer to **Who shares** on a Mutual NDA is "Only we do" or "Only they do", **the system shall** make the template a **One-way NDA** in its type and in its wording, with the right side as the discloser (we disclose, or they disclose), not only in its name.

```rule
id: legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda
ears: event
uses: [legal-template.f.type, legal-template.f.blocks, legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "(type and wording, with the right side as discloser — fixes the design, which changed only the name)."
```

#### legal-template.describe.r.our-dpa-role-sets-processor-and-controller · The DPA role answer sets Processor and Controller throughout
**When** the answer to **Our role** on a DPA is given, **the system shall** set who is the Processor and who is the Controller everywhere in the wording from it: we are the Processor for "The processor: we hold customers' data", the Controller for "The controller: a supplier holds ours".

```rule
id: legal-template.describe.r.our-dpa-role-sets-processor-and-controller
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-dpa]
sources:
  - pm:request-2026-11-26-templates.md "Sets who is Processor and Controller throughout (fixes the design, which asked and ignored it)."
```

#### legal-template.describe.r.us-is-not-the-united-states · "us" in "for us" is not the United States
**When** Describe reads the hosting region from the ask, **the system shall** take "The United States" only from words that name it, and never from the word "us" (as in "for us").

```rule
id: legal-template.describe.r.us-is-not-the-united-states
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-dpa]
sources:
  - pm:request-2026-11-26-templates.md "no longer counts as the United States.)"
```

#### legal-template.describe.r.the-delivery-answer-is-written-in · The Delivery answer of a Notice of Non-renewal is written in
**When** the answer to **Delivery** on a Notice of Non-renewal is given, **the system shall** write it into the notice's delivery line.

```rule
id: legal-template.describe.r.the-delivery-answer-is-written-in
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-notice-of-non-renewal]
sources:
  - pm:request-2026-11-26-templates.md "Written into the notice's delivery line (fixes the design, which ignored it)."
```

#### legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa · An "agreement" with no clearer kind takes the MSA set
**When** the ask says only "agreement", with no clearer kind, **the system shall** take the MSA question set as its default.

```rule
id: legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa
ears: event
uses: [legal-template.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "(also the default for an"
```

### Step 4: drafting

#### legal-template.describe.r.sections-follow-the-type-or-the-basis · Sections follow the type, or the basis template
**When** Describe drafts, **the system shall** write the standard sections for the type, in their usual order, ending with governing law and signatures; when a company template is the basis, it shall use that template's sections instead.

```rule
id: legal-template.describe.r.sections-follow-the-type-or-the-basis
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.basis-from-two-published-ndas, legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Sections: the standard sections for the type, in the usual order, ending with governing law and signatures. When based on a company template: that template's sections."
```

#### legal-template.describe.r.answers-are-written-in-and-skips-are-fields · Every answer is written in; every skip or Leave it as a field is a field
**When** Describe drafts, **the system shall** write every answer into the wording, and make every skipped question and every "Leave it as a field" a field; which other values are fields follows conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, and the details follow conv.template-drafting.r.how-the-type-is-set and the rules beside it.

```rule
id: legal-template.describe.r.answers-are-written-in-and-skips-are-fields
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Every answer is **written into the wording**; every skip or"
  - pm:request-2026-11-26-templates.md "is a field."
```

#### legal-template.describe.r.group-a-values-are-fields · From a description, every group A value is a field
**When** Describe drafts from a description, **the system shall** make every value of group A (kind.template-value-group.deal-values: the parties and their entity types, addresses, numbers, contacts and signatories, dates, prices and amounts, quantities, deal-specific products and services, reference numbers) a field, since no values exist yet.

```rule
id: legal-template.describe.r.group-a-values-are-fields
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "Everything in group A is a field (no values exist yet)."
```

#### legal-template.describe.r.group-b-is-written-in-or-a-field · Group B is written in when given, and a field when skipped
**When** Describe drafts from a description, **the system shall** write a value of group B (kind.template-value-group.positions) into the wording when the description or the answers give it ("governed by English law", "12-month cap"), and make it a field when the person skips it or picks "Leave it as a field".

```rule
id: legal-template.describe.r.group-b-is-written-in-or-a-field
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-with-northwind, legal-template.describe.x.questions-msa]
sources:
  - pm:request-2026-11-26-templates.md "is **written in** when the person's description or answers give it"
  - pm:request-2026-11-26-templates.md "and is a **field** when they skip or choose"
```

#### legal-template.describe.r.a-named-counterparty-stays-a-field · A counterparty named in the description stays a field
**When** the description names a counterparty ("an NDA with Northwind"), **the system shall** not write the name in: Counterparty stays a field, and the reply says "<Name> is left as a field, since it changes from deal to deal." (legal-template.describe.t.deal-name-left-as-a-field).

```rule
id: legal-template.describe.r.a-named-counterparty-stays-a-field
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.an-nda-with-northwind]
sources:
  - pm:request-2026-11-26-templates.md "the name is **not** written in: Counterparty stays a field, and the reply says"
```

### Name

#### legal-template.describe.r.the-name-from-the-description · The name is cut from the description
**When** Describe names the template, **the system shall** take the description, drop "I need", "we need", "create", "draft", "make", "build", the words "a", "an", "the", "our", and a trailing "template", then cut at the first "for", "to", "about", "with", "between" or punctuation; if five words or fewer are left, they are the name, with a capital first letter ("A consulting agreement for independent contractors" → **Consulting agreement**); otherwise the name is the type's name ("Mutual NDA"). When the template is made for one country or language, that country or language is added in brackets ("An MSA for Germany" → **MSA (Germany)**). A name another Published template already has gets a number (conv.template-drafting.r.a-taken-name-gets-a-number).

```rule
id: legal-template.describe.r.the-name-from-the-description
ears: event
uses: [legal-template.f.title]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-consulting-agreement-is-filed-under-other, legal-template.describe.x.two-people-describe-a-mutual-nda-at-once, legal-template.describe.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "and a trailing"
  - pm:request-2026-11-26-templates.md "or punctuation. If what is left is five words or fewer, it is the name (first letter capital):"
  - pm:request-2026-11-26-templates.md "Otherwise the type's name"
  - pm:request-2026-11-26-templates.md "the country or language is added in brackets when the template is made for one."
  - pm:request-2026-11-26-templates.md "the same rule in every flow."
```

#### legal-template.describe.r.one-way-nda-names · The names of the two One-way NDAs
**When** the answer to **Who shares** is "Only we do", **the system shall** name the template **One-way NDA**; when it is "Only they do", **One-way NDA (they disclose)**.

```rule
id: legal-template.describe.r.one-way-nda-names
ears: event
uses: [legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.questions-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "B7.6 Name"
  - pm:request-2026-11-26-templates.md "**One-way NDA (they disclose)**."
```

### Files attached in Describe

#### legal-template.describe.r.only-pdf-doc-docx · Only PDF, DOC and DOCX files can be added
**If** a file that is not a PDF, DOC or DOCX is added to the ask box (by the + menu, a picker or a drop), **then the system shall** refuse it when it is added, keep the files already there, and say "Only PDF, DOC or DOCX files can be added" (B11.2's exact words, with no full stop), or "N files weren't PDF, DOC or DOCX" for several (legal-template.describe.t.wrong-file-type), as the Repository does.

```rule
id: legal-template.describe.r.only-pdf-doc-docx
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.describe.x.a-spreadsheet-is-refused, legal-template.describe.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Accepted: PDF, DOC, DOCX (as the Repository). Other files are refused when added:"
  - pm:request-2026-11-26-templates.md "Only PDF, DOC or DOCX files can be added"
  - pm:answers.md "the wrong-file message with no full stop, from B11.2"
```

#### legal-template.describe.r.files-are-the-wording-to-start-from · Attached files are the wording to start from
**When** files are attached in Describe, **the system shall** use them, together with the description, as the wording to start from, by what each file is (the next three rules).

```rule
id: legal-template.describe.r.files-are-the-wording-to-start-from
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.files-only, legal-template.describe.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "Clavia uses them as **the wording to start from**, together with the description:"
```

#### legal-template.describe.r.each-file-source-is-one-company-connection · Each file source is the company's one connection, and only a connected one is offered
**When** a person opens the + menu of Create New Template, or Add From in Upload or Extract, **the system shall** offer each file source (SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box, and DocuSign in Extract) through the company's one connection to it, as dec.2026-11-12.one-company-connection says, leave out a source that is not connected, and offer the Repository only to a Legal role.

```rule
id: legal-template.describe.r.each-file-source-is-one-company-connection
ears: event
uses: [legal-template.c.may-create]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-27.each-file-source-is-one-company-connection
questions: []
examples: [legal-template.describe.x.dropbox-not-connected]
sources:
  - pm:answers.md "one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles"
  - pm:request-2026-11-26-templates.md "The box's **+** menu: **Upload files** (PDF, DOC, DOCX), then **Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box** (each opens its own picker), as in the design."
```

The three flows are offered to Legal roles only (legal-template.c.may-create), so the Repository is
never offered to anyone else here. No person connects a source of their own.

#### legal-template.describe.r.a-template-file-keeps-its-blanks · A template file keeps its wording and blanks; the answers are written in
**When** an attached file is a template with blanks, **the system shall** keep its wording and its blanks, and write the description's answers into it.

```rule
id: legal-template.describe.r.a-template-file-keeps-its-blanks
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "A template with blanks → its wording and blanks are kept; the description's answers are written in."
```

#### legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card · A filled or signed contract goes through the blanks card before drafting
**When** an attached file is a filled-in or signed contract ("Make a mutual NDA template like this one" with "Northwind NDA – signed.pdf"), **the system shall** use its wording and, before drafting, show the blanks card (kind.template-card.blanks; the same card as Upload and Extract, conv.template-drafting.r.a-blanks-card-row) so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date] and so on).

```rule
id: legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date]…). Same card as Upload and Extract."
```

#### legal-template.describe.r.several-files-follow-the-newest · Several files: the newest is followed, or Clavia asks which
**When** several files are attached, **the system shall** follow the newest and say in the reply which one it followed; when the files are of different kinds, it shall instead ask **Which file to follow** (kind.template-card.which-file): "These files differ. Which should I follow?", needed, one row per file, the newest Recommended.

```rule
id: legal-template.describe.r.several-files-follow-the-newest
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.two-ndas-of-different-kinds]
sources:
  - pm:request-2026-11-26-templates.md "Several files → the newest is followed and the reply says which; when they are of different kinds, Clavia asks which to follow (§B3.4)."
  - pm:request-2026-11-26-templates.md "These files differ. Which should I follow?"
```

#### legal-template.describe.r.an-unreadable-file-goes-on-from-the-words · A file that cannot be read: Clavia goes on from the description
**If** an attached file cannot be read, **then the system shall** say "<file> could not be read." (legal-template.describe.t.file-could-not-be-read), go on from the description alone, and say so in the reply.

```rule
id: legal-template.describe.r.an-unreadable-file-goes-on-from-the-words
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-broken-file, legal-template.describe.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "Clavia goes on from the description alone and says so."
```

#### legal-template.describe.r.no-signature-check-in-describe · No signature check in Describe
**When** files are attached in Describe, **the system shall** run no signature check on them: here they are only a starting point.

```rule
id: legal-template.describe.r.no-signature-check-in-describe
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.like-the-northwind-nda]
sources:
  - pm:request-2026-11-26-templates.md "No signature check in Describe: files here are only a starting point."
```

### The reply

#### legal-template.describe.r.the-reply-says-what-it-was-based-on · The reply of Describe, and its variants
**When** Describe has made the template, **the system shall** reply in one shape, legal-template.describe.t.drafted: first the line of what was made and its counts, the positions written in and the rest fields (conv.template-drafting.r.the-reply-shape); then the lists that come back after drafting, What I used, Decided, Left out and Please check (conv.template-drafting.r.the-reply-after-drafting), since Describe runs all six steps; then the ending of conv.template-drafting.r.the-reply-ends-with-the-next-step; with these variants of the first line: "The blanks are fields someone fills in." when nothing was written in; "Based on <name> vN.", "Based on market standard." or "Based on <name> vN, with market standard where it says nothing." by the basis; and, for a kind outside the contract types, the Other line of legal-template.describe.t.filed-under-other; then the template's card and the suggestions (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, conv.template-drafting.r.up-to-three-suggestions).

```rule
id: legal-template.describe.r.the-reply-says-what-it-was-based-on
ears: event
uses: [legal-template.f.title, legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page, legal-template.describe.x.basis-from-two-published-ndas, legal-template.describe.x.an-msa-for-germany]
sources:
  - pm:request-2026-11-26-templates.md "when nothing was written in;"
  - pm:request-2026-11-26-templates.md "for a kind outside the contract types."
  - pm:request-2026-11-26-templates.md "Card + suggestions (§B4)."
  - pm:request-2026-11-26-templates.md "Describe runs all six steps of §B2: understand, research, plan, decide, draft, check."
  - pm:request-2026-11-26-templates.md "**After drafting**, the same lists come back in the reply (§B2.9)"
```

### What it writes

#### legal-template.describe.r.makes-one-draft-template · Describe makes one Draft template from the run
**When** the check (conv.template-drafting.r.checks-the-draft-and-lists-please-check) is done, **the system shall** store one template as legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1 says (Draft, v1, Drafts made 0, Created and Last updated now), with its name, type, language, jurisdiction and placeholder style set by conv.template-drafting.r.how-the-name-is-set and the rules beside it, its wording and fields, a one-line description, and this chat as its conversation (legal-template.r.the-chat-a-template-was-made-in-is-its-conversation); and write one Activity line "created the template" of the kind described (legal-template.history.created). When the chat loses its connection while it builds, the chat, on reconnecting, reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again, and Try again goes on from the failed step and never makes a second template.

```rule
id: legal-template.describe.r.makes-one-draft-template
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.drafts-made, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.describe.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:request-2026-11-26-templates.md "Status **Draft**, shown as **v1**. Owner: the person who started the flow. Drafts made: 0."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
```

## 3. Examples

```example
id: legal-template.describe.x.a-non-legal-person-has-no-new-template
rules: [legal-template.describe.r.who-may]
case: who-may
states: []
given:
  - Nora, Non-legal, is shared as Editor on "Mutual NDA"
when: Nora opens the Templates list, and her browser sends a Describe call by hand
then:
  - the list shows no New Template button to Nora
  - the call is refused, and no chat and no template are made
proof: none
```

```example
id: legal-template.describe.x.a-mutual-nda-from-the-create-page
rules: [legal-template.describe.r.who-may, legal-template.describe.r.send-opens-a-new-chat, legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one, legal-template.describe.r.runs-all-six-steps, legal-template.describe.r.the-working-steps-of-describe, legal-template.describe.r.case-known-type-we-dont-have, legal-template.describe.r.a-clear-kind, legal-template.describe.r.the-questions-are-the-to-decide-items, legal-template.describe.r.the-plan-comes-before-the-first-question, legal-template.describe.r.an-answered-point-is-not-asked, legal-template.describe.r.sections-follow-the-type-or-the-basis, legal-template.describe.r.answers-are-written-in-and-skips-are-fields, legal-template.describe.r.no-basis-means-market-standard-and-stance, legal-template.describe.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.the-reply-after-drafting, legal-template.describe.r.makes-one-draft-template, legal-template.describe.r.not-a-template-ask]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open
when: Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send
then:
  - a new chat opens with her words as its first message
  - the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"
  - the plan message comes, its Leaving out naming the non-compete, then the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"
  - Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"
  - the reply reads "Drafted Mutual NDA: 11 sections and 6 fields." with governing law written in and the rest fields, and "Based on market standard."; then What I used (the 12 signed NDAs and the 3 market samples), Decided (governing law England and Wales; balanced), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."
  - "Mutual NDA" is a Draft, v1, owned by Grace, shared with no one, open beside the chat
  - read back: after Grace reloads the Templates list, "Mutual NDA" is at the top, Draft, v1, owner Grace, Drafts made 0, and its Activity reads "Grace created the template (described)"
proof: none
```

```example
id: legal-template.describe.x.dropbox-not-connected
rules: [legal-template.describe.r.each-file-source-is-one-company-connection]
case: who-may
states: []
given:
  - the company has connected SharePoint and Google Drive, and not Dropbox or Box; Grace is a Legal Senior
when: Grace opens the + menu of Create New Template
then:
  - it lists Upload files, Repository, SharePoint and Google Drive; Dropbox and Box are not there
  - SharePoint opens its picker on the company's one connection, with no connect dialog for Grace
proof: none
```

```example
id: legal-template.describe.x.files-only
rules: [legal-template.describe.r.send-opens-a-new-chat, legal-template.describe.r.files-only, legal-template.describe.r.files-are-the-wording-to-start-from, legal-template.describe.r.a-template-file-keeps-its-blanks, legal-template.describe.r.only-pdf-doc-docx, legal-template.describe.r.an-unreadable-file-goes-on-from-the-words]
case: empty-input
states: [legal-template.s.draft]
given:
  - Ravi, a Legal Junior, has "Reseller terms blank.docx", a template with "[Reseller]" and "[Territory]" marked
when: he drops the file on the Create New Template page with no words and presses Send
then:
  - the chat's first message reads "Draft a template from Reseller terms blank.docx." with the file as a chip
  - Clavia reads the file for its kind and wording, keeps its wording and its two blanks as fields
  - with no file and no words, Send stays off
  - read back: reopening the chat from History shows the same first message and chip, and the template beside it keeps [Reseller] and [Territory]
proof: none
```

```example
id: legal-template.describe.x.turn-a-redline-into-a-template
rules: [legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow]
case: happy
states: [legal-template.s.draft]
given:
  - Grace has a New Chat where Clavia redlined a supplier's DPA, and the suggestion "Turn it into a template" shows under the reply
when: Grace presses it
then:
  - Describe runs in that same chat, from the redlined DPA
  - the template it makes opens beside that chat
  - read back: Edit with Chat on the new template later opens that same chat
proof: none
```

```example
id: legal-template.describe.x.made-in-a-chat-shared-with-ravi
rules: [legal-template.describe.r.a-template-made-in-a-shared-chat]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace's New Chat is shared with Ravi as Contributor
when: Grace asks there "make a template for a mutual NDA" and Clavia makes "Mutual NDA"
then:
  - Ravi sees the draft as an Editor from the start, and Clavia's reply names Ravi among those who can see the draft
  - read back: the template's Share dialog shows Grace first, then Ravi as Editor
proof: none
```

```example
id: legal-template.describe.x.an-nda-and-a-dpa
rules: [legal-template.describe.r.one-template-per-chat]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace is on the Create New Template page
when: she sends "An NDA and a DPA for our new partner programme", and later in the same chat types "now make a supplier MSA"
then:
  - Clavia makes the NDA and says "I'll make the NDA here. For the DPA, please start a new chat."
  - to the second ask it makes nothing and says "For another template, please start a new chat."
  - read back: the Templates list after a reload holds one new template from this chat, the NDA
proof: none
```

```example
id: legal-template.describe.x.a-poc-agreement
rules: [legal-template.describe.r.case-unfamiliar-type, legal-template.describe.r.no-basis-means-market-standard-and-stance, legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - Grace asks for "A PoC agreement"; the company keeps no such template
when: Describe runs
then:
  - step 1, the card reads "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" with Yes and Something else
  - step 2, research reads 3 signed pilot agreements in the Repository, 4 market PoC agreements and the company's MSA v6
  - step 3, the plan message lists Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data
  - step 4, the questions are Free or paid? · How long? (30, 60 or 90 days, Recommended from what most of the signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?
  - step 5, had nothing reliable been found, Clavia would say so and ask how to go on (kind.template-card.nothing-reliable-found)
  - read back: the template beside the chat after a reload is "PoC agreement", type Other, Draft v1, with the sections of the plan
proof: none
```

```example
id: legal-template.describe.x.managed-services-customer-agreement
rules: [legal-template.describe.r.case-new-business-line]
case: happy
states: [legal-template.s.draft]
given:
  - the company keeps "Customer MSA" v6 with a Pricing schedule
when: Grace asks for "Customer agreement for our new managed services"
then:
  - Clavia reads Customer MSA v6 and its schedules, her description and the law
  - it asks how managed services differ from what is sold today, whether this is a new template or an addition to Customer MSA, business or consumer customers, where it is sold, the pricing model, and any regulated activity, at most four at a time
  - read back: reopening the chat shows the questions and Grace's answers as her messages
proof: none
```

```example
id: legal-template.describe.x.a-consultancy-version-of-the-uk-services-agreement
rules: [legal-template.describe.r.case-precedent-plus-changes]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "UK Services Agreement.docx"
when: she sends "Take our UK services agreement and make a consultancy version with milestone payments and no service levels"
then:
  - Clavia reads the precedent and the ask, and asks which parts stay, the exact changes, and whether this is a new template or a replacement
  - it says that "no service levels" conflicts with clause 7 of the precedent, which ties fees to service credits, and asks how to handle it
  - read back: after the reply, the new draft beside the chat has milestone payments and no service levels section
proof: none
```

```example
id: legal-template.describe.x.a-procurement-form-made-ours
rules: [legal-template.describe.r.case-other-sides-form]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches a customer's "Procurement Terms.pdf"
when: she sends "Customers keep sending this procurement form; make our own version"
then:
  - Clavia asks which side we are, which of their positions to accept, and whether it may reuse their wording word for word
  - the reply lists every clause that still favours the customer under Please check
  - read back: reopening the chat shows the Please check list with each clause named
proof: none
```

```example
id: legal-template.describe.x.an-msa-for-germany
rules: [legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe.r.the-basis-card-for-another-jurisdiction, legal-template.rework-with-chat.r.case-another-jurisdiction, legal-template.describe.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.the-plan-labels, legal-template.describe.r.the-name-from-the-description]
case: worked-example
states: [legal-template.s.published]
given:
  - the company keeps published MSAs for India, the US and the UK, the UK one at v6; Grace, a Legal Senior, may open all three
when: Grace opens New Template → Describe a template, types "An MSA for Germany" and presses Send
then:
  - step 1, research: all three MSAs side by side, the German law on standard business terms, and market German MSAs
  - step 2, the plan message: Kept from your templates: Services · Fees · Payment · Term, the same in all three. Changed for Germany: Liability cap kept at 12 months of fees, carve-outs adapted to German law (with its source); Indemnity rewritten in German practice (with its source). Leaving out: Stamp duty, Indian law only; Third-party rights exclusion, a UK statute. To decide (asked next): Base template · Courts or arbitration · Language · Our German entity
  - step 3, the question cards: Base it on (your UK MSA, Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · Courts or arbitration · Language (German · English · Both, side by side) · Our entity in Germany (a field, or a name you give); the base is asked on this card, listing every published MSA, not on the Basis card; the other cards ask what the German law Clavia read leaves open, each with Clavia's suggestion
  - Grace picks the UK MSA, German courts in Munich, and German and English side by side, and leaves the entity as a field; the reply is conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany
  - one new template is made, named "MSA (Germany)", a Draft at v1 owned by Grace, and opens beside the chat
  - read back: after a reload the Templates list holds the new German MSA as a Draft at v1, and the UK, US and India MSAs still show their published versions with no unpublished changes
proof: none
```

```example
id: legal-template.describe.x.a-consulting-agreement-is-filed-under-other
rules: [legal-template.describe.r.a-kind-outside-the-contract-types, legal-template.describe.r.the-name-from-the-description]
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
id: legal-template.describe.x.just-contract
rules: [legal-template.describe.r.too-little-to-know-the-kind]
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
id: legal-template.describe.x.review-this-contract
rules: [legal-template.describe.r.not-a-template-ask]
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
id: legal-template.describe.x.an-nda-with-northwind
rules: [legal-template.describe.r.a-specific-deal-drafts-the-template, legal-template.describe.r.group-a-values-are-fields, legal-template.describe.r.group-b-is-written-in-or-a-field, legal-template.describe.r.a-named-counterparty-stays-a-field]
case: happy
states: [legal-template.s.draft]
given:
  - Grace is on the Create New Template page
when: she sends "NDA with Northwind for 3 years from 1 Dec"
then:
  - Counterparty and Effective date are fields; "3 years" is written in as the confidentiality period
  - the reply says "Northwind Ltd is left as a field, since it changes from deal to deal." and notes "Use this template for Northwind" once it is published, with no button
  - read back: the Fields tab of the template after a reload lists Counterparty and Effective date, and the wording reads three years
proof: none
```

```example
id: legal-template.describe.x.an-nda-in-german
rules: [legal-template.describe.r.a-language-asked-for]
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

```example
id: legal-template.describe.x.basis-from-two-published-ndas
rules: [legal-template.describe.r.only-published-templates-are-a-basis, legal-template.describe.r.basis-options, legal-template.describe.r.a-basis-copies-the-published-wording, legal-template.describe.r.sections-follow-the-type-or-the-basis, legal-template.describe.r.the-reply-says-what-it-was-based-on]
case: happy
states: [legal-template.s.published]
given:
  - published "Mutual NDA (UK)" v4 and "Mutual NDA (US)" v2, and a draft "Mutual NDA (India)" that was never published
when: Grace asks for "a mutual NDA for our reseller partners"
then:
  - the Basis card reads "You already have 2 Mutual NDA templates. What should I base the new one on?" with "Mutual NDA (UK) v4" (Recommended), "Mutual NDA (US) v2", "Market standard" and "Both: ours where we have it, market standard for the rest"; the India draft is not offered
  - she picks Mutual NDA (UK) v4; the new draft has its published sections and fields, and the step reads "Based on Mutual NDA (UK) v4"
  - the reply says "Based on Mutual NDA (UK) v4."
  - read back: Mutual NDA (UK) still shows v4 published with no unpublished changes, and the new template's draft has its clauses
proof: none
```

```example
id: legal-template.describe.x.a-dpa-with-no-company-dpa
rules: [legal-template.describe.r.no-basis-means-market-standard-and-stance]
case: empty-input
states: [legal-template.s.draft]
given:
  - the company has no published DPA
when: Grace asks for "a DPA for our SaaS customers"
then:
  - no Basis card shows; Stance asks "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"
  - read back: the reply in the reopened chat says "Based on market standard."
proof: none
```

```example
id: legal-template.describe.x.the-basis-is-archived-mid-way
rules: [legal-template.describe.r.a-basis-gone-before-drafting]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Grace picked "Mutual NDA (UK) v4" as the basis and is answering the next question
when: Lena, a Legal Admin, archives Mutual NDA (UK)
then:
  - Clavia says that Mutual NDA (UK) is no longer available and asks Basis again; nothing is drafted from it
  - read back: Mutual NDA (UK) shows Archived and keeps v4; reopening Grace's chat shows the message and the Basis card asked again
proof: none
```

```example
id: legal-template.describe.x.skip-typed-on-who-shares
rules: [legal-template.describe.r.direction-questions-must-be-answered]
case: empty-input
states: []
given:
  - the card shows Who shares, then Governing law and Confidentiality
when: Grace types "just draft it"
then:
  - Governing law and Confidentiality are skipped and stay fields; Who shares stays, and Clavia says "I need this one before I can draft it."
  - read back: reopening the chat shows the Who shares card still waiting
proof: none
```

```example
id: legal-template.describe.x.questions-kind
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.too-little-to-know-the-kind]
case: worked-example
states: []
given:
  - the kind is unclear from the ask
when: Clavia asks Kind (needed; asked only when the kind is unclear)
then:
  - the card asks "What kind of document should it be?"
  - the options are the company's most used contract types, up to four, and Something else, whose typed words are used as the kind
  - read back: reopening the chat shows the Kind answer as the person's message, "Kind: <answer>"
proof: none
```

```example
id: legal-template.describe.x.questions-mutual-nda
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.direction-questions-must-be-answered, legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe.r.one-way-nda-names, legal-template.describe.r.the-questions-are-the-to-decide-items]
case: worked-example
states: []
given:
  - a Mutual NDA is asked for, and the ask does not say mutual, one-way or both sides
when: Clavia asks its questions
then:
  - 1, Who shares (needed, fixed choice; skipped if the description says mutual, one-way or both sides), "Who shares confidential information?": Both sides (Recommended) · Only we do · Only they do
  - "Only we do" makes a One-way NDA named "One-way NDA", with us as discloser; "Only they do" makes "One-way NDA (they disclose)", with them as discloser; type and wording both change
  - 2, Governing law, "Which law governs it?": England and Wales · Delaware · New York · Leave it as a field
  - 3, Confidentiality, "How long does confidentiality last?": Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field
  - read back: after Only we do, the template's Details show Type One-way NDA and its wording names us as the disclosing party
proof: none
```

```example
id: legal-template.describe.x.questions-one-way-nda
rules: [legal-template.describe.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - a One-way NDA is asked for
when: Clavia asks its questions
then:
  - 1, Who discloses (needed, fixed choice), "Which side shares confidential information?": We do (Recommended) · They do
  - 2, Governing law, as for the Mutual NDA
  - 3, Confidentiality, as for the Mutual NDA, with Five years Recommended
  - read back: reopening the chat shows the three answers as the person's message, one line each
proof: none
```

```example
id: legal-template.describe.x.questions-msa
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa, legal-template.describe.r.only-positions-set-once-are-asked, legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe.r.group-b-is-written-in-or-a-field]
case: worked-example
states: []
given:
  - an MSA is asked for, or an "agreement" with no clearer kind
when: Clavia asks its questions
then:
  - 1, Liability cap, "How is liability capped?": Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field
  - 2, Governing law
  - 3, Renewal, "Does it renew on its own?": Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field
  - no question asks the customer's name or the fee
  - read back: with the cap answered and Renewal left as a field, the template after a reload reads 12 months of fees and has a Renewal field
proof: none
```

```example
id: legal-template.describe.x.questions-dpa
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.our-dpa-role-sets-processor-and-controller, legal-template.describe.r.us-is-not-the-united-states, legal-template.describe.r.the-four-that-change-the-wording-most]
case: worked-example
states: []
given:
  - Grace asks for "a DPA for us"; the company has a published DPA, so Basis is asked too
when: Clavia asks its questions
then:
  - the four on the card are Basis, then 1, Our role (needed, fixed choice), "Which side are we?": The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours
  - 2, Hosting, "Where is the data hosted?": The European Union · The United Kingdom · The United States · Leave it as a field; "for us" is not read as The United States
  - 3, Breach notice, "How soon do we tell them about a breach?": Within 48 hours (Recommended) · Within 72 hours · Without undue delay
  - read back: after "The processor", the template's wording names us as Processor and the customer as Controller in every clause
proof: none
```

```example
id: legal-template.describe.x.questions-sow
rules: [legal-template.describe.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - an SoW is asked for (an example not in the design; its options use the positions the design holds for services work)
when: Clavia asks its questions and drafts
then:
  - 1, Sits under, "Which agreement does it sit under?": Our master services agreement (Recommended), so the SoW refers to it, with a field for its name and date, and leaves liability, IP and governing law to it · It stands alone, so the SoW carries its own liability, IP, warranty and governing law sections, governing law as a field
  - 2, Fees, "How are the fees charged?": Time and materials, invoiced monthly in arrears (Recommended) · A fixed fee, invoiced at each milestone · Leave it as a field
  - 3, Acceptance, "How are deliverables accepted?": Accepted unless rejected in writing within 10 business days (Recommended) · Only on written sign-off · Leave it as a field
  - always written in, changed in chat if needed: any change to scope needs a written change order signed by both sides; invoices are payable within 30 days
  - always fields: Customer, SoW start date, End date, Services and deliverables, Milestones, Fees or rates, Project contacts on each side, and, when it sits under the MSA, MSA name and MSA date
  - standalone only: the provider keeps its existing IP and the customer owns what is made for it once paid; non-conforming services reported within 30 days are re-performed; liability is capped at the fees paid under the SoW
  - read back: for "It stands alone", the template after a reload has its own liability, IP, warranty and governing law sections and a Governing law field
proof: none
```

```example
id: legal-template.describe.x.questions-order-form
rules: [legal-template.describe.r.question-sets-are-worked-examples]
case: worked-example
states: []
given:
  - an Order Form is asked for
when: Clavia asks its questions
then:
  - 1, Billing, "How are fees billed?": Annually in advance (Recommended) · Quarterly in advance · Monthly in arrears · Leave it as a field
  - 2, Governing law
  - read back: with Billing answered "Quarterly in advance", the wording after a reload reads quarterly in advance
proof: none
```

```example
id: legal-template.describe.x.questions-notice-of-non-renewal
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.the-delivery-answer-is-written-in]
case: worked-example
states: []
given:
  - a Notice of Non-renewal is asked for
when: Clavia asks Delivery, "How is the notice sent?": By email and by post (Recommended) · By post only · By email only, and Grace picks By post only
then:
  - the notice's delivery line reads that it is sent by post only
  - read back: the template's wording after a reload has the delivery line by post only
proof: none
```

```example
id: legal-template.describe.x.questions-other
rules: [legal-template.describe.r.question-sets-are-worked-examples, legal-template.describe.r.a-kind-outside-the-contract-types]
case: worked-example
states: []
given:
  - a kind outside the company's contract types is asked for
when: Clavia asks its questions
then:
  - 1, Other side, "Who is it with?": Customers · Suppliers · Partners · Employees · Something else; the answer sets which side the wording protects
  - 2, Governing law
  - read back: with Suppliers picked, the wording after a reload protects us as the buyer
proof: none
```

```example
id: legal-template.describe.x.two-people-describe-a-mutual-nda-at-once
rules: [legal-template.describe.r.the-name-from-the-description]
case: same-time
states: [legal-template.s.draft]
given:
  - no Published template is named "Mutual NDA"
when: Grace and Ravi each describe a mutual NDA in their own chat, and both drafts are saved in the same second
then:
  - each gets its own template, both named "Mutual NDA", since only a Published template's name is taken (conv.template-drafting.r.what-counts-as-a-taken-name); whichever is published second is refused at Publish until it is renamed
  - read back: the Templates list after a reload shows both, each owned by its maker
proof: none
```

```example
id: legal-template.describe.x.a-spreadsheet-is-refused
rules: [legal-template.describe.r.only-pdf-doc-docx]
case: bad-input
states: []
given:
  - Grace's ask box holds "NDA Draft.docx"
when: she drops "Fees.xlsx" and "Logo.png" on the box
then:
  - both are refused with "2 files weren't PDF, DOC or DOCX"; NDA Draft.docx stays
proof: none
```

```example
id: legal-template.describe.x.like-the-northwind-nda
rules: [legal-template.describe.r.files-are-the-wording-to-start-from, legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card, legal-template.describe.r.no-signature-check-in-describe]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "Northwind NDA – signed.pdf", signed by one party only
when: she sends "Make a mutual NDA template like this one"
then:
  - no signature check runs; the file is used as it is
  - before drafting, the blanks card shows Northwind Ltd → [Counterparty] and 1 November 2026 → [Effective date], ticked
  - Grace presses Apply 7 Placeholders; the draft uses the NDA's wording with those words as fields
  - read back: the template's Fields tab after a reload lists Counterparty and Effective date, and its wording holds no "Northwind"
proof: none
```

```example
id: legal-template.describe.x.two-ndas-of-different-kinds
rules: [legal-template.describe.r.several-files-follow-the-newest]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "NDA 2024 blank.docx" and "Northwind NDA – signed.pdf" (a blank template and a signed contract)
when: she sends "make our NDA template from these"
then:
  - the card asks "These files differ. Which should I follow?", one row per file, the newer Recommended
  - had both been blank templates, the newest would be followed and the reply would name it
  - read back: the reply in the reopened chat names the file it followed
proof: none
```

```example
id: legal-template.describe.x.a-broken-file
rules: [legal-template.describe.r.an-unreadable-file-goes-on-from-the-words]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace attaches "Old NDA.doc", which is damaged
when: she sends "A mutual NDA like this file"
then:
  - Clavia says "Old NDA.doc could not be read." and goes on from her words alone, and the reply says so
  - read back: the template after a reload is drafted to market standard, with no wording from the file
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.describe~legal-template.l.owner | legal-template.l.owner | keep | the person who started the flow becomes the new template's owner, for good; the platform user is not changed | legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one | decided | see legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one |
| legal-template.describe~legal-template.l.conversation | legal-template.l.conversation | keep | the chat the flow ran in is kept as it is, saved in History and titled after the template, and becomes the template's conversation | legal-template.describe.r.makes-one-draft-template | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a new template has no Word session yet
(legal-template.s.open-in-word starts only at legal-template.open-in-editor).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.describe.k.same-time | same-time | legal-template.describe.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe.k.copy | copy | n/a: Describe makes a new template; copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe.r.a-basis-copies-the-published-wording) |
| legal-template.describe.k.outside | outside | q.legal-template-the-model-sees-what |
| legal-template.describe.k.who-may | who-may | legal-template.describe.r.who-may |
| legal-template.describe.k.server-check | server-check | legal-template.describe.r.who-may |
| legal-template.describe.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.describe.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.describe.k.call-fails | call-fails | legal-template.describe.r.makes-one-draft-template |
| legal-template.describe.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.describe.k.empty-input | empty-input | legal-template.describe.r.send-opens-a-new-chat |
| legal-template.describe.k.deleted-link | deleted-link | legal-template.describe.r.a-basis-gone-before-drafting |
| legal-template.describe.k.read-cap | read-cap | legal-template.describe.r.case-known-type-we-dont-have |
| legal-template.describe.k.outside-value | outside-value | q.legal-template-which-research-service |
| legal-template.describe.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.describe.k.numeric-range | numeric-range | legal-template.describe.r.makes-one-draft-template |
| legal-template.describe.k.lands-where | lands-where | legal-template.describe.r.makes-one-draft-template |
| legal-template.describe.k.lost-answer | lost-answer | legal-template.describe.r.makes-one-draft-template |
| legal-template.describe.k.file-sources | file-sources | legal-template.describe.r.each-file-source-is-one-company-connection |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.describe.t.kind-unclear | screen.question-card | What kind of document should it be? | the Kind card, asked first when the ask says too little (legal-template.describe.r.too-little-to-know-the-kind); B11.1's exact words are used, not B7.4's and B3.4's "What kind of document is it?" (pm:answers.md "B11's exact words where it gives them") | kind.template-card.kind | yes |
| legal-template.describe.t.not-a-template-ask | screen.bot-turn | This makes templates. For that, start a new chat. | nothing is drafted or made, and an "Open New Chat" suggestion under the reply starts a new chat | legal-template.describe.r.not-a-template-ask | yes |
| legal-template.describe.t.another-template | screen.bot-turn | I'll make the <first> here. For the <second>, please start a new chat. / For another template, please start a new chat. | only the first template is made in this chat; a later ask for another makes nothing | legal-template.describe.r.one-template-per-chat | yes |
| legal-template.describe.t.filed-under-other | screen.bot-turn | <Kind>s aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings. | the type is set to Other with no question (legal-template.describe.r.a-kind-outside-the-contract-types); contract types cannot be added in Settings yet (feat.templates-library.scope.contract-types-in-settings is planned for later), so a Legal Admin has no way to add it today; whether the words stay until Settings is built is q.legal-template-settings-words-before-settings | conv.template-drafting.r.how-the-type-is-set | no |
| legal-template.describe.t.deal-name-left-as-a-field | screen.bot-turn | <Name> is left as a field, since it changes from deal to deal. | the counterparty named in the description is not written into the wording; Counterparty is a field | legal-template.describe.r.a-named-counterparty-stays-a-field | yes |
| legal-template.describe.t.basis-title | screen.question-card | You already have <name> vN. What should I base the new one on? / You already have <n> <type> templates. What should I base the new one on? | the Basis card, shown only when at least one published template of the type exists; its options are at most two published templates, Market standard, and Both | legal-template.describe.r.basis-options | yes |
| legal-template.describe.t.drafted | screen.bot-turn | Drafted <name>: N sections and M fields. Liability cap (12 months of fees) and governing law (England and Wales) are written in; the rest are fields someone fills in. / What I used: … / Decided: … / Left out: … / Please check: … / It is a draft. Tell me what to change, and publish it when it reads right. | one Draft template at v1 is stored and opens beside the chat; the named positions are in its wording and the other blanks are fields; the four lists say what was read, what was decided, what was left out and what the check could not settle (conv.template-drafting.r.the-reply-after-drafting); nothing is published | legal-template.describe.r.the-reply-says-what-it-was-based-on | yes |
| legal-template.describe.t.reply-variants | screen.bot-turn | The blanks are fields someone fills in. · Based on <name> vN. · Based on market standard. · Based on <name> vN, with market standard where it says nothing. | the line that says what the draft rests on: none written in, a company template's published wording, market standard, or both | legal-template.describe.r.the-reply-says-what-it-was-based-on | yes |
| legal-template.describe.t.wrong-file-type | screen.create-template-page.upload-files | Only PDF, DOC or DOCX files can be added / N files weren't PDF, DOC or DOCX | the other files are refused as they are added and the PDF, DOC and DOCX files already in the box stay; the first message has no full stop, as Upload's (legal-template.upload.t.wrong-file-type) and B11.2's exact words, not B7.7's | legal-template.describe.r.only-pdf-doc-docx | yes |
| legal-template.describe.t.file-could-not-be-read | screen.bot-turn | <file> could not be read. | Clavia goes on from the description alone and says so in the reply | legal-template.describe.r.an-unreadable-file-goes-on-from-the-words | yes |
| legal-template.describe.t.taken-name | screen.bot-turn.artifact-card | <name> (2) | a described template whose name a Published template already has is made with the next free number, "(2)", "(3)" and on, the same in every flow | conv.template-drafting.r.a-taken-name-gets-a-number | yes |
| legal-template.describe.t.counts-before-questions | screen.bot-turn | One question before I draft it. / Two questions before I draft it. Only the first is needed; skip the rest and they stay as fields. | the line above the first card: how many questions, and which must be answered, named rightly when more than one is needed | conv.template-drafting.r.says-how-many-questions-first | yes |
| legal-template.describe.t.i-need-this-one | screen.bot-turn | I need this one before I can draft it. | typed "skip", "draft it" and the like skip only the questions that can be skipped; the needed one stays on the card | chat-turn.r.question-card-typed-skip-skips-only-skippable | yes |

## 8. Open questions

```question
id: q.legal-template-which-file-sources-are-connected
blocks: [legal-template.describe.r.files-are-the-wording-to-start-from, legal-template.describe.r.each-file-source-is-one-company-connection]
ask: The + menu of the Create New Template page lists Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox and Box, and Extract's Add From adds DocuSign. Whose connection does each picker use, which of them exist, and who may pick from the Repository?
options: [one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles | each person's own connection, with a connect dialog the first time | only the Repository, SharePoint and Google Drive for now; the rest later]
recommended: one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "one company connection each, as dec.2026-11-12.one-company-connection; a source not connected is not offered; the Repository only for Legal roles". Carried by dec.2026-11-27.each-file-source-is-one-company-connection and legal-template.describe.r.each-file-source-is-one-company-connection
```

```question
id: q.legal-template-describe-in-a-shared-chat
blocks: [legal-template.describe.r.a-template-made-in-a-shared-chat]
ask: A template made in a New Chat that its owner had already shared with others. List share and chat share are one list. Do the people of that chat see the template's draft from the start?
options: [yes: the chat's share is the template's share list, Admin and Contributor as Editor, Commenter as Commenter, and the reply names who can see the draft | no: the template starts shared with no one, and the chat's people are taken off its share until the owner shares the template]
recommended: yes: the chat's share is the template's share list, Admin and Contributor as Editor, Commenter as Commenter, and the reply names who can see the draft
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes: the chat's share is the template's share list, Admin and Contributor as Editor, Commenter as Commenter, and the reply names who can see the draft". Carried by dec.2026-11-27.a-shared-chats-people-share-the-template-made-in-it
```


```question
id: q.legal-template-basis-card-for-another-jurisdiction
blocks: [legal-template.describe.r.the-basis-card-for-another-jurisdiction]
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

```question
id: q.legal-template-describe-basis-gone
blocks: [legal-template.describe.r.a-basis-gone-before-drafting]
ask: The template picked as the basis is archived or deleted before Clavia drafts. What does Clavia do?
options: [it says the template is no longer available and asks Basis again (recommended); it drafts from the published wording it already read, and says the basis is no longer available]
default_if_no_answer: it says the template is no longer available and asks Basis again
door: two-way
level: edge
who: [product]
status: answered
answer: it says the template is no longer available and asks Basis again — pm:answers.md "it says the template is no longer available and asks Basis again". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-how-many-signed-contracts-clavia-reads
blocks: [legal-template.describe.r.case-known-type-we-dont-have, conv.template-drafting.r.signed-contracts-when-and-how]
ask: Research reads the company's signed contracts of the type ("Read 12 signed NDAs in the Repository"). A company may hold thousands. How many does one run read, and what does the step say past that?
options: [the 50 most recently signed of the type that the person may open, and the step reads "Read 50 of 312 signed NDAs" (recommended); all of them, however many; the 20 most recent]
default_if_no_answer: the 50 most recently signed of the type that the person may open, and the step reads "Read 50 of 312 signed NDAs"
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the 20 most recent the person may open, and the step reads "Read 20 of 312 signed NDAs" — pm:answers.md "the 20 newest signed contracts of that type the person can open; the step reads Read 20 of 312 signed NDAs". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-flow-answer-lost
blocks: [legal-template.describe.r.makes-one-draft-template, legal-template.upload.r.the-building-steps, legal-template.extract.r.the-building-step]
ask: The chat loses its connection while Clavia builds a template (Describe, Upload or Extract); the template may still be made. What does the chat show, and how is a second copy avoided?
options: [on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; Try again goes on from the failed step and never makes a second template (recommended); the chat shows the step as failed at once, and Try again builds again]
default_if_no_answer: on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; Try again goes on from the failed step and never makes a second template
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: Try again goes on from the failed step and never makes a second template; what the chat shows on reconnecting is asked again in q.legal-template-flow-what-a-lost-connection-shows — pm:answers.md "Try again goes on from the failed step and never makes a second template". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-flow-what-a-lost-connection-shows
blocks: [legal-template.describe.r.makes-one-draft-template, legal-template.upload.r.the-building-steps, legal-template.extract.r.the-building-step]
ask: The PM settled that Try again goes on from the failed step and never makes a second template (q.legal-template-flow-answer-lost), and left out the first half of the recommended option. When the chat loses its connection while Clavia builds a template (Describe, Upload or Extract) and the template may still have been made, what does the chat show when it comes back?
options: [on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again (recommended) | the step shows as failed at once with Try again, and Try again finds the template already made and shows its card | the chat shows nothing until the person reloads the page]
recommended: on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again
default_if_no_answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: none
```
