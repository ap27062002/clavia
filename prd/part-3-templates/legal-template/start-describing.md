---
id: legal-template.start-describing
kind: action
thing: legal-template
verb: create
title: Start describing a template, and get one Draft back
feature: feat.template-describe.scope.entry
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.create-template-page.send, screen.composer.send, screen.bot-turn.follow-up]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version, legal-repository-document, chat-thread]
ours: no-code-yet
status: draft
old_ids: [legal-template.describe.r.who-may -> legal-template.start-describing.r.who-may, legal-template.describe.r.send-opens-a-new-chat -> legal-template.start-describing.r.send-opens-a-new-chat, legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow -> legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow, legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one -> legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one, legal-template.describe.r.a-template-made-in-a-shared-chat -> legal-template.start-describing.r.a-template-made-in-a-shared-chat, legal-template.describe.r.one-template-per-chat -> legal-template.start-describing.r.one-template-per-chat, legal-template.describe.r.the-reply-says-what-it-was-based-on -> legal-template.start-describing.r.the-reply-says-what-it-was-based-on, legal-template.describe.r.makes-one-draft-template -> legal-template.start-describing.r.makes-one-draft-template, legal-template.describe.x.a-non-legal-person-has-no-new-template -> legal-template.start-describing.x.a-non-legal-person-has-no-new-template, legal-template.describe.x.a-mutual-nda-from-the-create-page -> legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.describe.x.turn-a-redline-into-a-template -> legal-template.start-describing.x.turn-a-redline-into-a-template, legal-template.describe.x.made-in-a-chat-shared-with-ravi -> legal-template.start-describing.x.made-in-a-chat-shared-with-ravi, legal-template.describe.x.an-nda-and-a-dpa -> legal-template.start-describing.x.an-nda-and-a-dpa, legal-template.describe.k.outside -> legal-template.start-describing.k.outside, legal-template.describe.k.who-may -> legal-template.start-describing.k.who-may, legal-template.describe.k.server-check -> legal-template.start-describing.k.server-check, legal-template.describe.k.time -> legal-template.start-describing.k.time, legal-template.describe.k.part-done -> legal-template.start-describing.k.part-done, legal-template.describe.k.call-fails -> legal-template.start-describing.k.call-fails, legal-template.describe.k.input-while-busy -> legal-template.start-describing.k.input-while-busy, legal-template.describe.k.empty-input -> legal-template.start-describing.k.empty-input, legal-template.describe.k.outside-value -> legal-template.start-describing.k.outside-value, legal-template.describe.k.outside-must-not-hold -> legal-template.start-describing.k.outside-must-not-hold, legal-template.describe.k.numeric-range -> legal-template.start-describing.k.numeric-range, legal-template.describe.k.lands-where -> legal-template.start-describing.k.lands-where, legal-template.describe.k.lost-answer -> legal-template.start-describing.k.lost-answer, legal-template.describe~legal-template.l.owner -> legal-template.start-describing~legal-template.l.owner, legal-template.describe~legal-template.l.conversation -> legal-template.start-describing~legal-template.l.conversation, legal-template.describe.t.another-template -> legal-template.start-describing.t.another-template, legal-template.describe.t.drafted -> legal-template.start-describing.t.drafted, legal-template.describe.t.reply-variants -> legal-template.start-describing.t.reply-variants, legal-template.describe.t.taken-name -> legal-template.start-describing.t.taken-name, legal-template.describe.t.counts-before-questions -> legal-template.start-describing.t.counts-before-questions, legal-template.describe.t.i-need-this-one -> legal-template.start-describing.t.i-need-this-one]
---

# Start describing a template, and get one Draft back

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-start-describing.md](../../answers/legal-template-start-describing.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Describe's own start, since chg.2026-11-29.split-describe: a Legal user opens it from the Create New Template page, from New Chat, or with "Turn it into a template" after a redline, and this page holds who may, who owns the result, the reply and the one Draft written. In that same chat the run goes on, each part started by the one before it, through legal-template.describe-run-the-steps, legal-template.describe-read-the-ask, legal-template.describe-base-and-draft, legal-template.describe-ask-the-questions, legal-template.describe-use-the-question-sets and legal-template.describe-name-and-use-files, where the rest of Describe sits, from its six steps and reading the ask to its questions, drafting, naming and attached files.

Describe's page said, before it was split:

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

## 2. Rules

### Who starts it, and from where

#### legal-template.start-describing.r.who-may · Only a Legal role may describe a template
**If** a person who is not on the Legal side (not a Legal Admin, Senior or Junior) tries to describe a template, **then the system shall** refuse: New Template is not offered to them, and a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action); a share role on some template or chat never counts.

```rule
id: legal-template.start-describing.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-non-legal-person-has-no-new-template, legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.start-describing.r.send-opens-a-new-chat · Send on the Create New Template page opens a new chat
**When** a Legal user presses Send on the Create New Template page, **the system shall** open a new chat whose first message is the person's words, or "Draft a template from <files>." when only files were given, with the files as chips under it, and run Describe in that chat; Send stays off while the ask box holds neither text nor a file.

```rule
id: legal-template.start-describing.r.send-opens-a-new-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.describe-name-and-use-files.x.files-only]
sources:
  - pm:request-2026-11-26-templates.md "is on once there is text or a file. Send opens a new chat: the person's words (or"
  - pm:request-2026-11-26-templates.md "when only files were given) as the first message, files as chips."
```

#### legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow · A template ask in New Chat, or "Turn it into a template", runs the same flow
**When** someone asks for a template in New Chat ("make a template for…"), or picks the suggestion "Turn it into a template" after a redline, **the system shall** run Describe in that same chat, with what the chat already holds as the description, and open the template beside that chat when it is made.

```rule
id: legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow
ears: event
uses: [legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.turn-a-redline-into-a-template]
sources:
  - pm:request-2026-11-26-templates.md "The same flow runs when someone asks for a template in"
  - pm:request-2026-11-26-templates.md "after a redline: the template then opens beside that chat."
```

#### legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one · The person is the owner, and Clavia adds no one to the share list
**When** Describe makes a template, **the system shall** make the person who started the flow its owner, for good, and add no one to its share list: Clavia never shares a template (conv.template-drafting.r.never-publishes-or-manages-a-template). A chat that was already shared before the template was made is legal-template.start-describing.r.a-template-made-in-a-shared-chat.

```rule
id: legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

#### legal-template.start-describing.r.a-template-made-in-a-shared-chat · A template made in a chat already shared with others starts shared with them
**When** Describe makes a template in a New Chat conversation that its owner had already shared with other people, **the system shall** take that chat's share as the template's share list from the start, a chat Admin or Contributor as Editor and a Commenter as Commenter, so they see the template's draft, and name in its reply who can see the draft; list share and chat share are one list (legal-template.r.list-share-and-chat-share-are-one-list).

```rule
id: legal-template.start-describing.r.a-template-made-in-a-shared-chat
ears: event
uses: [legal-template.f.shared-with, legal-template.l.conversation]
cases: [who-may]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-11-27.a-shared-chats-people-share-the-template-made-in-it
questions: []
examples: [legal-template.start-describing.x.made-in-a-chat-shared-with-ravi]
sources:
  - pm:request-2026-11-26-templates.md "List Share and chat share are one list."
  - pm:answers.md "yes: the chat's share is the template's share list, Admin and Contributor as Editor, Commenter as Commenter, and the reply names who can see the draft"
```

#### legal-template.start-describing.r.one-template-per-chat · (removed) One template per Describe chat
Removed on 2026-12-03 by dec.2026-12-03.several-templates-in-any-template-chat: a Describe chat may make several templates, one after the other (legal-template.start-describing.r.several-templates-in-one-chat). As it was: **When** the ask names more than one template ("an NDA and a DPA"), **the system shall** make only the first one, and say "I'll make the <first> here. For the <second>, please start a new chat."; when a second template is asked for later in a Describe chat that already made one, **the system shall** make nothing more and say "For another template, please start a new chat."

```rule
id: legal-template.start-describing.r.one-template-per-chat
ears: event
uses: [legal-template.f.conversation]
cases: [bad-input]
states: []
status: removed
decision: dec.2026-12-03.several-templates-in-any-template-chat
questions: []
examples: []
sources:
  - pm:request-2026-11-26-templates.md "Describe makes one template per chat."
  - pm:request-2026-11-26-templates.md "Makes the **first** one, and says:"
  - pm:request-2026-11-26-templates.md "For another template, please start a new chat."
```

#### legal-template.start-describing.r.several-templates-in-one-chat · Several templates in one chat, one after the other
**When** the ask names more than one template ("an NDA and a DPA"), **the system shall** make each in the same chat, one after the other in the order asked, each through its own Existing check, plan, questions, draft and reply, and start the next one, once the one before is drafted, with "Next, the <second>."; **when** a later ask in the chat asks for a new template, **the system shall** make it in the same chat, and treat any other ask as a change to the template open beside the chat.

```rule
id: legal-template.start-describing.r.several-templates-in-one-chat
ears: event
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-12-03.several-templates-in-any-template-chat
questions: []
examples: [legal-template.start-describing.x.an-nda-and-a-dpa]
sources:
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Multiple templates possible in any chat, even in describe and rework"
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "makes them one after the other in the same chat, in the order"
```

Until 2026-12-03 a Describe chat made one template and sent the person to a new chat for the next
(legal-template.start-describing.r.one-template-per-chat). The chat is the conversation of every template it made, as it is for Upload and Extract, and a
change asked there goes to the template open beside it
(legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat).

### The reply

#### legal-template.start-describing.r.the-reply-says-what-it-was-based-on · The reply of Describe, and its variants
**When** Describe has made the template, **the system shall** reply in one shape, legal-template.start-describing.t.drafted: first one sentence of what was made, its counts and what the template is, with the positions written in and the rest fields (conv.template-drafting.r.the-reply-shape); then the plan's lists, shown here for the first time: Built from your answers, Added beyond your answers and Left out when they have items, and Please check (conv.template-drafting.r.the-reply-after-drafting), since Describe runs all six steps; then the ending of conv.template-drafting.r.the-reply-ends-with-the-next-step; with these variants of the first line: "The blanks are fields someone fills in." when nothing was written in; "Based on <name> vN.", "Based on market standard." or "Based on <name> vN, with market standard where it says nothing." by the basis, with "standard drafting, no market sample read" in place of "market standard" if the run read no market sample (conv.template-drafting.r.market-wording-only-when-samples-were-read); "<name> is a new version in its draft." in place of "Your <name> is ready" when the person picked a new version on Existing, the words of Upload's reply (legal-template.upload-build-and-reply.r.the-reply-of-upload); and, for a kind outside the contract types, the Other line of legal-template.describe-read-the-ask.t.filed-under-other; then the template's card and the suggestions (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, conv.template-drafting.r.up-to-three-suggestions).

```rule
id: legal-template.start-describing.r.the-reply-says-what-it-was-based-on
ears: event
uses: [legal-template.f.title, legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-12-03.the-reply-has-four-lists
questions: []
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page, legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.describe-read-the-ask.x.an-msa-for-germany]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "Built from your answers · Added beyond your answers · Left out · Please check, and opens with one sentence saying what the template is."
  - pm:request-2026-11-26-templates.md "when nothing was written in;"
  - pm:request-2026-11-26-templates.md "for a kind outside the contract types."
  - pm:request-2026-11-26-templates.md "Card + suggestions (§B4)."
  - pm:request-2026-11-26-templates.md "Describe runs all six steps of §B2: understand, research, plan, decide, draft, check."
  - pm:request-2026-11-26-templates.md "**After drafting**, the same lists come back in the reply (§B2.9)"
  - pm:request-2026-12-01-templates-plan-status-and-source.md "Anything added or dropped after the plan is named in the draft reply with its cause"
  - pm:request-2026-12-01-templates-plan-status-and-source.md "market sample wording may be used only when samples were actually read in this run; otherwise the source says "
  - pm:request-2026-11-26-templates.md "is a new version in its draft."
```

### What it writes

#### legal-template.start-describing.r.makes-one-draft-template · Describe makes one Draft template from the run
**When** the check (conv.template-drafting.r.checks-the-draft-and-lists-please-check) is done, and the person did not pick "A new version of <name>" on Existing (then no template is made, and the drafted wording goes into <name>'s draft as legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft says), **the system shall** store one template as legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1 says (Draft, v1, Created and Last updated now), with its name, type, language, jurisdiction and placeholder style set by conv.template-drafting.r.how-the-name-is-set and the rules beside it, its wording and fields, a one-line description, and this chat as its conversation (legal-template.r.the-chat-a-template-was-made-in-is-its-conversation); and write one Activity line "created the template" of the kind described (legal-template.history.created). When the chat loses its connection while it builds, the chat, on reconnecting, reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again, and Try again goes on from the failed step and never makes a second template.

```rule
id: legal-template.start-describing.r.makes-one-draft-template
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.start-describing.x.a-mutual-nda-from-the-create-page]
sources:
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:request-2026-11-26-templates.md "Status **Draft**, shown as **v1**. Owner: the person who started the flow. Drafts made: 0."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
  - pm:request-2026-12-01-templates-describe-new-or-version.md "please make it consistent in PRD"
```

## 3. Examples

```example
id: legal-template.start-describing.x.a-non-legal-person-has-no-new-template
rules: [legal-template.start-describing.r.who-may]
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
id: legal-template.start-describing.x.a-mutual-nda-from-the-create-page
rules: [legal-template.start-describing.r.who-may, legal-template.start-describing.r.send-opens-a-new-chat, legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one, legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question, legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.the-reply-after-drafting, legal-template.start-describing.r.makes-one-draft-template, legal-template.describe-read-the-ask.r.not-a-template-ask]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps no NDA template; the Repository holds 12 signed NDAs Grace may open
when: Grace opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send
then:
  - a new chat opens with her words as its first message
  - the working steps read "Read what you asked for", "Looked through your templates · none of this kind", "Read 12 signed NDAs in the Repository", "Read 3 market samples", "Planned 11 sections"
  - Clavia says in one line what it read (no NDA template of hers, 12 signed NDAs, 3 market samples) and posts no plan, then the count line, the basis lines and the cards; Who shares is not asked, since "mutual" answers it; there is no Basis card, and Stance is asked: "How balanced should it be?" with "Balanced, so the other side signs quickly" (Recommended) and "Protective of us"
  - Grace keeps Balanced, answers Governing law "England and Wales" and skips Confidentiality; the steps read "Drafted 11 sections", "Marked 6 fields to fill in"
  - the reply opens "Your Mutual NDA Template is ready: 11 sections and 6 fields. It is a balanced mutual NDA for early partnership talks, under English law." with governing law written in and the rest fields, and "Based on market standard."; then Built from your answers (governing law England and Wales; balanced), Added beyond your answers ("Confidentiality period: a field — you skipped it", then each other section, with the 12 signed NDAs or the 3 market samples as its source), Left out (the non-compete) and Please check, each as conv.template-drafting.r.the-reply-after-drafting says; then "It is a draft. Tell me what to change, and publish it when it reads right."
  - "Mutual NDA Template" is a Draft, v1, owned by Grace, shared with no one, open beside the chat; the name is its type and "Template" (conv.template-drafting.r.how-the-name-is-set)
  - read back: after Grace reloads the Templates list, "Mutual NDA Template" is at the top, Draft, v1, owner Grace, and its Activity reads "Grace created the template (described)"
proof: none
```

```example
id: legal-template.start-describing.x.turn-a-redline-into-a-template
rules: [legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow]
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
id: legal-template.start-describing.x.made-in-a-chat-shared-with-ravi
rules: [legal-template.start-describing.r.a-template-made-in-a-shared-chat]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace's New Chat is shared with Ravi as Contributor
when: Grace asks there "make a template for a mutual NDA" and Clavia makes "Mutual NDA Template"
then:
  - Ravi sees the draft as an Editor from the start, and Clavia's reply names Ravi among those who can see the draft
  - read back: the template's Share dialog shows Grace first, then Ravi as Editor
proof: none
```

```example
id: legal-template.start-describing.x.an-nda-and-a-dpa
rules: [legal-template.start-describing.r.several-templates-in-one-chat]
case: happy path
states: [legal-template.s.draft]
given:
  - Grace is on the Create New Template page
when: she sends "An NDA and a DPA for our new partner programme", and later in the same chat types "now make a supplier MSA", then "make the term two years" with the supplier MSA beside the chat
then:
  - Clavia makes the NDA first, with its own research, questions, draft and reply; then it says "Next, the DPA." and makes the DPA the same way
  - to "now make a supplier MSA" it makes a third template in the same chat; nobody is sent to a new chat
  - "make the term two years" changes the supplier MSA, the one beside the chat, and neither the NDA nor the DPA
  - read back: the Templates list after a reload holds three new Drafts from this chat, and Edit with Chat on any of them opens this chat
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.start-describing~legal-template.l.owner | legal-template.l.owner | keep | the person who started the flow becomes the new template's owner, for good; the platform user is not changed | legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one | decided | see legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one |
| legal-template.start-describing~legal-template.l.conversation | legal-template.l.conversation | keep | the chat the flow ran in is kept as it is, saved in History and titled after the template, and becomes the template's conversation | legal-template.start-describing.r.makes-one-draft-template | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a template has none since 2026-12-03 (no
Word session: dec.2026-12-03.templates-have-no-open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.start-describing.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.start-describing.k.who-may | who-may | legal-template.start-describing.r.who-may |
| legal-template.start-describing.k.server-check | server-check | legal-template.start-describing.r.who-may |
| legal-template.start-describing.k.time | time | n/a: the template is made when the reply ends and nothing waits on a clock; a law read is named with the date it was read (conv.template-drafting.r.every-reason-has-a-source) |
| legal-template.start-describing.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.start-describing.k.call-fails | call-fails | legal-template.start-describing.r.makes-one-draft-template |
| legal-template.start-describing.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.start-describing.k.empty-input | empty-input | legal-template.start-describing.r.send-opens-a-new-chat |
| legal-template.start-describing.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.start-describing.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.start-describing.k.numeric-range | numeric-range | legal-template.start-describing.r.makes-one-draft-template |
| legal-template.start-describing.k.lands-where | lands-where | legal-template.start-describing.r.makes-one-draft-template |
| legal-template.start-describing.k.lost-answer | lost-answer | legal-template.start-describing.r.makes-one-draft-template |
| legal-template.start-describing.k.same-time | same-time | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.start-describing.k.copy | copy | n/a: Describe makes a new template, or a new version of a kept one picked on Existing (legal-template.take-a-new-version-from-a-file); copying one is legal-template.clone, and basing a new one on a published template copies its wording only (legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording) |
| legal-template.start-describing.k.deleted-link | deleted-link | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.start-describing.k.read-cap | read-cap | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-describing.t.another-template | screen.bot-turn | I'll make the <first> here. For the <second>, please start a new chat. / For another template, please start a new chat. | removed on 2026-12-03 (dec.2026-12-03.several-templates-in-any-template-chat): never shown, since a Describe chat makes every template asked; as it stood before: only the first template was made in this chat, and a later ask for another made nothing | legal-template.start-describing.r.one-template-per-chat | n/a: removed |
| legal-template.start-describing.t.next-template | screen.bot-turn | Next, the <second>. | the template before is drafted, and Clavia starts the next one the ask named, in the same chat | legal-template.start-describing.r.several-templates-in-one-chat | n/a: no code yet |
| legal-template.start-describing.t.drafted | screen.bot-turn | Your <name> is ready: N sections and M fields. It is <what it is>. Liability cap (12 months of fees) and governing law (England and Wales) are written in; the rest are fields someone fills in. / Built from your answers: … / Added beyond your answers: … / Left out: … / Please check: … / It is a draft. Tell me what to change, and publish it when it reads right. | one Draft template at v1 is stored and opens beside the chat; the named positions are in its wording and the other blanks are fields; the lists say what was built from the answers, what was added beyond them with its source, what was left out and why (conv.template-drafting.r.the-draft-matches-the-plan) and what the check could not settle (conv.template-drafting.r.the-reply-after-drafting); nothing is published | legal-template.start-describing.r.the-reply-says-what-it-was-based-on | yes |
| legal-template.start-describing.t.reply-variants | screen.bot-turn | The blanks are fields someone fills in. · Based on <name> vN. · Based on market standard. · Based on <name> vN, with market standard where it says nothing. · Based on standard drafting, no market sample read. | the line that says what the draft rests on: none written in, a company template's published wording, market standard (only when market samples were read in the run), standard drafting, or both; said in the reply's opening sentence, after what the template is (dec.2026-12-03.the-reply-has-four-lists) | legal-template.start-describing.r.the-reply-says-what-it-was-based-on | yes |
| legal-template.start-describing.t.taken-name | screen.bot-turn.artifact-card | <name> (2) | a described template whose name another template already has, of any status (conv.template-drafting.r.what-counts-as-a-taken-name), is made with the next free number, "(2)", "(3)" and on, the same in every flow | conv.template-drafting.r.a-taken-name-gets-a-number | yes |
| legal-template.start-describing.t.counts-before-questions | screen.bot-turn | One question before I draft it. / Two questions before I draft it. Only the first is needed; skip the rest and they stay as fields. / Four of six questions before I draft it. Two more come next. | the line above each round's card, said once in the turn before the basis lines: how many questions, and which must be answered, named rightly when more than one is needed | conv.template-drafting.r.says-how-many-questions-first | yes |
| legal-template.start-describing.t.i-need-this-one | screen.bot-turn | I need this one before I can draft it. | typed "skip", "draft it" and the like skip only the questions that can be skipped; the needed one stays on the card | chat-turn.r.question-card-typed-skip-skips-only-skippable | yes |

## 8. Open questions

```question
id: q.legal-template-describe-in-a-shared-chat
blocks: [legal-template.start-describing.r.a-template-made-in-a-shared-chat]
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
id: q.legal-template-flow-answer-lost
blocks: [legal-template.start-describing.r.makes-one-draft-template, legal-template.upload-build-and-reply.r.the-building-steps, legal-template.extract-build-and-reply.r.the-building-step]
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
blocks: [legal-template.start-describing.r.makes-one-draft-template, legal-template.upload-build-and-reply.r.the-building-steps, legal-template.extract-build-and-reply.r.the-building-step]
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
