---
id: legal-request.legal-intake-update-draft
kind: action
thing: legal-request
verb: domain
title: Build the draft request behind a Submit with AI chat, a turn at a time
who_may: [actor.clavia]
started_from: []
started_by: []
touches: [legal-request.l.submitter, legal-request.l.draft-case, legal-request.l.templates, legal-request.l.deal-crm, legal-request.l.contact-crm]
writes_fields: [legal-request.f.title, legal-request.f.type, legal-request.f.status, legal-request.f.stage, legal-request.f.source, legal-request.f.received, legal-request.f.submitter, legal-request.f.followers, legal-request.f.linked-to, legal-request.f.detail, legal-request.f.purpose, legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.urgent, legal-request.f.needed-by, legal-request.f.counterparty, legal-request.f.counterparty-name, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.contact, legal-request.f.template-ids, legal-request.f.sources, legal-request.f.missing, legal-request.f.ready, legal-request.f.last-activity-at, legal-request.f.draft-case-id, legal-request.f.open-comments, legal-request.f.signed-count, legal-request.f.portal-token]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Build the draft request behind a Submit with AI chat, a turn at a time

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-legal-intake-update-draft.md](../../answers/legal-request-legal-intake-update-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia calls this on each turn of a Submit with AI conversation. On the first call it makes the
request itself, as a draft with no number, and ties it to the chat; on every call after that it
writes down what that turn learned, keeps a note of where each fact came from, measures the draft
against the checklist for its type, and renames the chat after it. No screen calls it. The agent is
its only starter, which is why it is listed on actor.clavia and nowhere else.

## 2. Rules

#### legal-request.legal-intake-update-draft.r.the-first-call-makes-the-draft · The first call of a chat makes the draft, and a call that names no chat and no draft is refused
**When** this action is called, **the system shall** look for a request already tied to the calling chat and work on that one; **when** there is none, **the system shall** create one itself, as a draft with no number, marked as having come from a chat and tied to that chat; and **when** the call names neither a draft nor a chat, **the system shall** refuse and say which of the two it wanted.

```rule
id: legal-request.legal-intake-update-draft.r.the-first-call-makes-the-draft
ears: event
uses: [legal-request.f.status, legal-request.f.source, legal-request.f.draft-case-id, legal-request.f.number]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-first-call-makes-the-draft]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:404 "properties_draftCaseId"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:619 "storage_by_unifyapps_create_record"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:570 "status: 'draft'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:570 "which draft? give requestId, or call from the chat the draft is built in"
```

**So this is the one action of this book that makes a request and does not give it a number.** The
create run in part-9-settings claims the next number off the settings counter before it writes
anything; this one writes a row with no number at all and says so in its own words
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:570 "it gets its RQ number when it is submitted"`).
A draft is therefore a request in every other respect — it has a row, a submitter, a portal token
and a state of its own, legal-request.s.draft — and has nothing a person could quote at legal until
it is sent. Which run sends it, and where the number comes from, is
legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter.

**Finding the draft again is done by the chat and not by the person.** The lookup filters on the
chat's key alone, and when the call carries no chat the key becomes the word `none`, so a call with
neither a draft nor a chat cannot accidentally pick up somebody else's row: it finds nothing and the
refusal above fires.

#### legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported · Only the fields of this turn are written, and a value it cannot read is handed back rather than stored
**When** a turn hands over fields, **the system shall** write only those fields, **shall** leave every other field of the draft exactly as it stands, and **shall** accept a value only when it can read it: a request type must be one of the seven, a mutual-or-one-way answer and a whose-paper answer must be one of the words it knows, and a needed-by date must parse; anything else, and any field name it does not know, **shall** be named in a rejected list handed back to the caller and **shall not** be stored.

```rule
id: legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported
ears: event
uses: [legal-request.f.type, legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.needed-by, legal-request.f.counterparty, legal-request.f.deal]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:309 "Only what you learned this turn"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "default: bad << ('unknown field ' + k)"
```

**Two of the fields grow rather than replace, and one replaces outright.** The counterparty and the
deal are merged onto what the draft already holds, key by key, so a turn that learns only the
counterparty's registered number keeps the name learned three turns ago. An attached file is added
to the files already noted and the list is made unique by where the file came from
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "set.draftFiles = (asList(r.draftFiles) + fl).unique"`).
The template list is not merged: whatever the turn sends replaces it whole.

**Two columns it writes are not declared on the record.** `noDeal`, the mark that says there is no
deal behind the ask
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "case 'noDeal': set.noDeal ="`),
and `draftFiles`, the files noted during the chat, are both written to `legal_request` and neither is
a declared property of it, which is why neither has a field row on
[00-about.md](00-about.md) — the field rows are one per declared property. The write gets through
because the save turns the store's own shape check off
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:999 "skipSchemaValidation"`).
Nothing in the app reads either column. `f.a-draft-writes-two-columns-the-record-does-not-declare`
in `prd-work/findings.md` is the row for the developers.

#### legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date · A needed-by date of zero means no date, not the epoch
**When** a turn hands over a needed-by date of zero, **the system shall** read it as no date at all, **shall** leave the field on the draft exactly as it stands, and **shall** say so in the contract the caller is given, so that nobody sends a zero meaning the epoch.

```rule
id: legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date
ears: event
uses: [legal-request.f.needed-by]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-needed-by-date-of-zero-is-no-date]
proofs: []
sources:
  - pm:answers.md:48 "treat zero as no date, carry on as today"
  - pm:answers.md:48 "say so in the connector contract so nobody sends zero meaning the epoch"
```

**The ruling was given about a different run, and the date it is about moved rather than went.** The
PM settled it on 2026-10-29 about the superseded create run, which took a due date from the caller
and tested it against the string `'0'` before using it. On this layer no caller gives a due date at
all: legal-request.f.due is worked out from the matched routing rule's working days and nothing can
pass one in. The date a person asks for arrives instead as legal-request.f.needed-by, on this run, so
this is where the answer now belongs — under a new id, because the old one named the retired run.

**And here the code does the opposite of the ruling.** The reader this run uses for a date returns
any number straight back as it stands
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "def epochOf = { Object v -> if (v instanceof Number) return v as long"`),
so a numeric zero is not a value it fails to read: it reads perfectly and stores the epoch as the
date the person asked for. The rule above is therefore what must happen and not what
runs. It does not overlap
legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported,
which hands back a date it cannot parse — a zero is not one of those, which is exactly why it gets
through. `f.a-needed-by-of-zero-is-stored-as-the-first-moment-of-1970` in `prd-work/findings.md` is
the row the developers work from, and the second half of the ruling, that the contract handed to a
caller says what a zero means, is unwritten anywhere: the run's own input description does not
mention it.

#### legal-request.legal-intake-update-draft.r.where-each-fact-came-from-is-stored-beside-it · Every fact written carries a note of where it came from and when
**When** a field of a draft is written, **the system shall** store beside it where that fact came from and the moment it was stored, taking the origin from what the caller said it was — a company register, the web, or the person themselves — and falling back to the form when the form made the call and to the person when it did not.

```rule
id: legal-request.legal-intake-update-draft.r.where-each-fact-came-from-is-stored-beside-it
ears: event
uses: [legal-request.f.sources]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.where-each-fact-came-from-is-stored-beside-it]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:320 "Where each field came from"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "sources[k] = [source: str(src[k]) ?: (byForm ? 'form' : 'user'), at: now]"
```

**Two of the fields it writes get no such note, on purpose.** The counterparty's short name and the
deal's short name are both worked out from the object beside them rather than learned, so the run
leaves them out of the list — a derived value has no origin of its own to record. Nothing on any
screen reads this column, so what it is for is a question for whoever builds the draft view; it is
written either way, on every accepted call.

#### legal-request.legal-intake-update-draft.r.a-title-is-written-when-nobody-gave-one · The run titles the draft itself while nobody has titled it
**When** a turn learns the request's type or the counterparty's name, and the draft has no title of its own — it is empty, or it still says New request, or the title standing on it was one the run made up before — **the system shall** compose a title from what it now knows and **shall** mark that title's origin as made up, so that a later turn may replace it and a title a person typed is never overwritten.

```rule
id: legal-request.legal-intake-update-draft.r.a-title-is-written-when-nobody-gave-one
ears: event
uses: [legal-request.f.title, legal-request.f.sources]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-title-is-written-when-nobody-gave-one]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "src.title = 'auto'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:570 "status: 'draft'"
```

**The mark is what makes this safe to run again.** Because the origin says the title was made up, the
next turn is free to improve it; because a typed title has a different origin, the same test refuses
to touch it. The wording follows a small ladder: a contract review of a named counterparty becomes a
review of their paper, a counterparty and a type together become the two joined, a type alone becomes
a new request of that type, a counterparty alone becomes a request about them, and with neither it
stays the words the draft was created with.

#### legal-request.legal-intake-update-draft.r.a-request-that-has-gone-to-legal-is-refused · Once a draft has been sent to legal this action refuses it, and names the number
**If** this action is called on a request whose state is anything but Draft, **the system shall** write nothing at all and **shall** refuse with the request's number and the fact that legal has it now; and **if** the row it was pointed at does not exist, **the system shall** refuse by saying there is no such draft.

```rule
id: legal-request.legal-intake-update-draft.r.a-request-that-has-gone-to-legal-is-refused
ears: unwanted
uses: [legal-request.f.status, legal-request.f.number]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-request-that-has-gone-to-legal-is-refused]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "already submitted as "
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "error: 'no such draft'"
```

**This is the one boundary the action does enforce, and it is a boundary about state and not about
people.** It stops a conversation left open in a tab from editing a request that is already with a
lawyer, which is worth having. It says nothing about who is calling: see
legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling.

#### legal-request.legal-intake-update-draft.r.the-checklist-is-measured-on-every-accepted-call · Every accepted call measures the draft against its type's checklist, and readiness turns only on the blocking items
**When** a call is accepted, **the system shall** read the list of details the draft's type needs, from the workspace's own settings or from the list written into the run when the workspace has named none, **shall** store which of them the draft still lacks, and **shall** mark the draft ready when none of the lacking details is one of the three that block a submission — so a draft may be short of details and ready at the same time; **and when** no type has been given yet, **the system shall** record the type itself as the one thing missing.

```rule
id: legal-request.legal-intake-update-draft.r.the-checklist-is-measured-on-every-accepted-call
ears: event
uses: [legal-request.f.missing, legal-request.f.ready, legal-request.f.type, legal-request.f.paper]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-checklist-is-measured-on-every-accepted-call]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "set.missing = n.missing"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "set.ready = n.blocking.isEmpty()"
```

**A draft is the only kind of request this measuring ever reaches.** The same checklist is read by
the create run, and there too it is read on the draft branch only, so a request that arrives from the
form, from a channel or by hand is never measured against its type at all — the correction under the
Fields table on
[../../part-9-settings/legal-intake-settings/00-about.md](../../part-9-settings/legal-intake-settings/00-about.md)
sets that out, and `f.a-request-is-only-measured-when-it-was-a-draft` is the finding. One more thing
turns the mark: a draft on the other side's paper with no file noted is held back whether or not its
type's checklist asked for a document.

#### legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft · The chat is renamed after the draft on every accepted call
**When** a call is accepted, **the system shall** write the draft's title onto the chat the draft was built in, as that chat's subject, so a person looking at their list of conversations sees what each one was about rather than its opening words.

```rule
id: legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft
ears: event
uses: [legal-request.f.title, legal-request.f.draft-case-id]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-chat-is-renamed-after-the-draft]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1052 "Title the chat after the request"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1034 "service_hub_case"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1039 "properties.subject"
```

**It is the only write this action makes outside this book's own records.** The chat is a platform
record, `service_hub_case`, which has no page here and a not-written row on
[../../part-0-front/features.md](../../part-0-front/features.md) instead. One field of it is written
and nothing else, and the write is made unconditionally on every accepted call, so a title the run
made up is pushed onto the chat just as readily as one a person typed.

#### legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail · Building a draft writes no line on its thread, however many turns it takes
**The system shall** write no activity line at any point while a draft is being built: not when the draft is created, not when a turn adds to it, not when a value is rejected, and not when the chat is renamed — so a request's thread begins at the moment it is sent to legal, and what was asked, offered and changed over the conversation before that is nowhere in the record.

```rule
id: legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail
ears: ubiquitous
uses: [legal-request.f.last-activity-at]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:26 "The agent's update_draft tool, and the form beside the chat"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:619 "storage_by_unifyapps_create_record"
```

**The evidence is an absence, and it was looked for rather than assumed.** Of the three writes this
run makes, two go to `legal_request` and one to `service_hub_case`; no node of it names
`legal_activity` at all, and it calls no other automation that does. The run does move the request's
last-active moment on every accepted call, so a draft looks freshly touched while its thread stays
empty. This is the exception legal-request.history.activity names on
[00-about.md](00-about.md): every other write to a request puts a line on its thread, and this one
never does.

#### legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling · Nothing here asks who is calling, and the one check in the run is the platform's own
**The system shall** take the caller's key, name and email address from the platform and store them as the draft's submitter, and **shall** test nobody against anything: no role is read, no membership is read, and no comparison is made between whoever is calling and whoever the draft belongs to — so anyone who can reach the tool can add to any draft that is still a draft.

```rule
id: legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling
ears: ubiquitous
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.nobody-is-asked-who-is-calling]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:997 "skipPermissionCheck"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:880 "error: 'no such draft'"
```

**One thing does stand between a caller and a draft, and it is not this run's.** The save leaves the
store's own record-level permission check switched on, so whatever the platform enforces on a
`legal_request` row is enforced here. The create does not carry that setting at all, and neither does
the chat rename. Identity is read three times in the run and used only to write it down or to decide
whether a canvas can be pushed; it is never used to decide whether the call is allowed.

**This is the same gap in the same place as the rest of the layer, not a new one.** The PM settled on
2026-10-29 that who may reach a request is the whole of the protection, under
dec.2026-10-29.nothing-is-masked-access-is-the-protection, and nothing of that kind has been built on
any of these automations; `f.add-note-is-not-gated` and `f.requester-view-leaks-every-request` in
`prd-work/findings.md` are the two already open, and this action belongs with them rather than
raising a question of its own, because what must happen is already decided.

#### legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows · The run pushes the draft to the chat as a canvas of a kind the chat cannot draw
**When** a call is accepted from the agent rather than the form, and the turn learned something, and the chat has an agent answering in it, **the system shall** push the draft to that chat as a canvas, carrying the draft's key, its title, its state, what changed this turn and what it still lacks; and the chat **shall** draw nothing, because the kind of canvas pushed is not one it can draw — so the form beside the thread that this was built for never appears.

```rule
id: legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows
ears: event
uses: [legal-request.f.missing, legal-request.f.ready, legal-request.f.title, legal-request.f.status]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-draft-beside-the-chat-is-pushed-and-nothing-shows]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1159 "canvasType: 'legal_request_draft'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1220 "689aed17aebbc06353598193"
  - fe:clavia/assistant/AssistantScreen.tsx:61 "fires and pushes a canvas with"
  - fe:clavia/assistant/AssistantScreen.tsx:62 "and the SDK DISCARDS it"
```

**The two halves of this rule were checked in two different places, and the page says which is
which.** The pushing half is read straight off the run: the canvas is built with the draft's key and
its missing list in it, handed to a platform automation that posts it into the chat, and pushed only
under a guard — not from the form, a draft to point at, a chat to post into, an agent already
answering there, and something actually changed this turn
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1159 "push: !byForm && rid && c && agent && !changed.isEmpty()"`).
So the push is narrower than it reads: a turn that learns nothing pushes nothing, and neither does the
form. The drawing half is not in this repository at all. The chat's own code records it as a closed
list of canvas kinds with everything else logged and dropped, and marks the finding as watched
happening (`fe:clavia/assistant/AssistantScreen.tsx:66 "Verified in a browser"`). That list lives in
the platform's chat library, which is not in the tree, so this book has the app's own statement about
it and no second source.

**It is written as a dead end and not as a thing to put right here.** The run's end is behaving
exactly as designed; the mismatch is between the kind of canvas it names and the kinds the chat
draws, and the fix is a change to this automation rather than to any screen. The screen's comment
says as much. `f.the-draft-canvas-is-pushed-into-nothing` in `prd-work/findings.md` carries it, with
the one further detail that the child call is set to carry on if it fails, so neither the run nor
the person is ever told.

## 3. Examples

```example
id: legal-request.legal-intake-update-draft.x.a-needed-by-date-of-zero-is-no-date
rules: [legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya's draft holds no needed-by date, and the channel that feeds Clavia sends a zero when a person names no date
when: a turn hands over a needed-by date of zero
then:
  - what must happen is that the draft is left with no needed-by date, and the caller's contract has told them a zero means that
  - what happens is that the epoch is stored as the date Priya asked for, because a number is read back as it stands
  - the value is not handed back in the rejected list either, because it parsed: it is a date the run believes in
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.the-first-call-makes-the-draft
rules: [legal-request.legal-intake-update-draft.r.the-first-call-makes-the-draft]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya opens Submit with AI and says she needs an NDA with Northwind before Friday
  - no request is tied to that chat yet
when: Clavia makes its first call of the conversation
then:
  - a request row is created, in Draft, marked as having come from a chat, and tied to that chat
  - it has no number: nothing has been claimed from the settings counter
  - Priya is stored as its submitter, by key, name and email address
  - Clavia's next call finds the same row again by the chat, and creates nothing further
  - a call that names neither a draft nor a chat is refused with the words "which draft?"
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported
rules: [legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya's draft already holds Northwind as the counterparty's name and NDA as its type
when: a turn hands over the counterparty's registered number, a whose-paper answer of "maybe", and a field called hurry
then:
  - the registered number is added to the counterparty already stored, and the name Northwind stays
  - the type stays NDA, because the turn did not send one
  - the whose-paper answer is not stored, and "paper maybe" is handed back in the rejected list
  - the field called hurry is not stored either, and "unknown field hurry" is handed back with it
  - nothing tells Priya that two of the three were thrown out: only the caller is told
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.where-each-fact-came-from-is-stored-beside-it
rules: [legal-request.legal-intake-update-draft.r.where-each-fact-came-from-is-stored-beside-it]
case: n/a: an always-true rule, not a case
states: []
given:
  - Clavia looked Northwind's registered name up in a company register, and Priya said herself when she needs it by
when: the turn writes both
then:
  - the counterparty carries an origin of the register, with the moment it was stored
  - the needed-by date carries an origin of the person, with its own moment
  - the counterparty's short name, which the run worked out from the registered name, carries no origin at all
  - no screen shows any of this, and the same note is written again on every later call that touches the field
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.a-title-is-written-when-nobody-gave-one
rules: [legal-request.legal-intake-update-draft.r.a-title-is-written-when-nobody-gave-one]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya's draft was created with the words New request and she has typed no title
when: a turn learns that the type is Contract review and the counterparty is Northwind
then:
  - the title becomes a review of Northwind's paper, and its origin is recorded as made up
  - the chat is renamed to match it
  - a later turn that learns a better counterparty name may write the title again, because the origin says it was made up
  - had Priya typed a title of her own, the same turn would have left it untouched
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.a-request-that-has-gone-to-legal-is-refused
rules: [legal-request.legal-intake-update-draft.r.a-request-that-has-gone-to-legal-is-refused]
case: who-may
states: []
given:
  - Priya's draft was sent to legal an hour ago and is now RQ-1052, in New
  - her Submit with AI chat is still open in another tab
when: Clavia calls this action from that chat with one more detail
then:
  - nothing is written: not the detail, not the missing list, not the chat's name
  - the refusal names the number, RQ-1052, and says it is with legal now
  - a call pointed at a row that does not exist is refused with "no such draft" instead
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.the-checklist-is-measured-on-every-accepted-call
rules: [legal-request.legal-intake-update-draft.r.the-checklist-is-measured-on-every-accepted-call]
case: n/a: an always-true rule, not a case
states: []
given:
  - the workspace has named no details for Contract review, so the list written into the run is used
  - Priya's draft is a Contract review of Northwind's paper, with no file noted and no deal value
when: the turn is accepted
then:
  - the draft is recorded as still lacking their document and the deal value
  - it is not marked ready, because their document is one of the three that block a submission
  - had the paper been ours rather than theirs, and the document the only thing lacking, it would have been marked ready while still short of it
  - before any type was given, the one thing recorded as missing was the type itself
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.the-chat-is-renamed-after-the-draft
rules: [legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft]
case: outside
states: []
given:
  - Priya's draft is titled a review of Northwind's paper
  - the chat it was built in is a platform record this book does not describe
when: any call of this action is accepted
then:
  - that chat's subject becomes a review of Northwind's paper
  - nothing else on the chat is touched, and no line is written anywhere about the rename
  - the rename happens on every accepted call, whether the title changed this turn or not
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail
rules: [legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya's conversation ran to nine turns and changed the counterparty twice and the needed-by date once
when: the draft is sent to legal and a lawyer opens its thread
then:
  - the thread holds one line, written by the run that sent it, and nothing from the nine turns
  - the two changes of counterparty and the change of date are nowhere in the record
  - the draft's last-active moment moved nine times all the same, so the row looked busy while its thread was empty
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.nobody-is-asked-who-is-calling
rules: [legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling]
case: who-may
states: []
given:
  - Priya's draft is tied to her own chat and names her as its submitter
  - Roger is in sales and has nothing to do with it
when: a call reaches this action carrying Roger's identity and Priya's draft
then:
  - Roger's detail is written onto Priya's draft, and the origin stored beside it says the person
  - nothing compares Roger with Priya, with the submitter, or with any role
  - the only thing that could stop it is whatever the store enforces on the row itself, which this run leaves switched on for the save and does not set at all for the create
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.the-draft-beside-the-chat-is-pushed-and-nothing-shows
rules: [legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows]
case: outside
states: []
given:
  - Priya is in a Submit with AI chat and an agent is answering in it
  - this turn learned the counterparty and the needed-by date
when: the call is accepted
then:
  - a canvas is built carrying the draft's key, its title, its state, the two fields that changed and what it still lacks, and handed to the platform to post into the chat
  - nothing appears beside the thread: the kind of canvas named is not one the chat can draw
  - neither Priya nor the run is told, because the child call is set to carry on when it fails
  - a turn that learned nothing would not have pushed at all, and nor would the same call made by the form
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.legal-intake-update-draft~legal-request.l.submitter | legal-request.l.submitter | copy | whatever the platform holds for the signed-in person is not touched; the draft takes its own copy of their key, their name and their email address when it is created, and never reads them again | legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling | today | see legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling |
| legal-request.legal-intake-update-draft~legal-request.l.draft-case | legal-request.l.draft-case | keep | the chat stays where it is and keeps its own key, which is what the draft stores; one field of it is written, its subject, and nothing else about it is read or changed | legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft | today | see legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |
| legal-request.legal-intake-update-draft~legal-request.l.templates | legal-request.l.templates | keep | no template row is touched, read or checked; the keys the turn sends are stored as they come, and a key that names no template is stored just the same | legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported | today | see legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft~legal-request.l.deal-crm | legal-request.l.deal-crm | keep | nothing in this app holds the deal the key names, so there is nothing to touch; the key is kept inside the deal object as the turn gave it, unchecked | legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported | today | see legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft~legal-request.l.contact-crm | legal-request.l.contact-crm | keep | the same: the contact's key is kept inside the contact object as given and nothing resolves it. The run accepts this key although the tool's own description of the contact does not mention it | legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported | today | see legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported |

## 5. People part way through
None: no reach row on [00-about.md](00-about.md) names a part-way state, and the three waits a
request can hold are all entered and left by the change-one-field action, never by this one. A draft
is not a place a person is parked either: nothing moves it on a timer and nothing picks an abandoned
one up.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.legal-intake-update-draft.k.same-time | same-time | n/a: two calls cannot be in flight for one draft on the agent's side, because a turn is finished before the next begins, and the one field that two callers could fight over is the title, which the run only writes while nobody has titled it. Each call reads the row, merges its own fields and writes them, so a second writer would overwrite the first's fields rather than lose them |
| legal-request.legal-intake-update-draft.k.copy | copy | n/a: a draft is never copied. The one thing this run creates is a new row built from fresh values, and a second conversation makes a second draft of its own |
| legal-request.legal-intake-update-draft.k.outside | outside | legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows |
| legal-request.legal-intake-update-draft.k.who-may | who-may | legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling |
| legal-request.legal-intake-update-draft.k.time | time | legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail |
| legal-request.legal-intake-update-draft.k.part-done | part-done | legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |

**Why part-done is answered here although every field written is a request's own.** The run writes
two records, not one: the request, and then the chat's subject. The two writes are separate steps
with no undoing between them, so a run that stops in the middle leaves the draft written and the chat
still carrying its old name — which is the harmless way round, because the chat's name is a
convenience and the draft is the record. The reverse cannot happen: the chat is renamed after the
draft is saved and never before it.

## 7. Screen text that must match
None: no control in this book names this action, and there is nothing on a screen for its text to
match. The one surface it runs behind is the assistant screen at `/assistant`, which
feat.chat-ask.scope.copilot puts out of scope, so the book defines no control on it. What that screen
does say about this action is a comment in its own code rather than words shown to anybody, and it is
quoted on
legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows,
where it belongs.

## 8. Open questions
None of this action's own. Nothing here waits on a decision: every rule above is read off the run,
the one clash with a closed door would be a question for the create path and not for this one, and
the three gaps this page records — the two undeclared columns, the canvas that draws nothing, and the
absence of any check on who is calling — are each a defect for the developers rather than a choice
for the product owner. The questions about what a request stores sit on [00-about.md](00-about.md).
