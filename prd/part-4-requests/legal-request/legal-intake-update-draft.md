---
id: legal-request.legal-intake-update-draft
kind: action
thing: legal-request
verb: domain
title: Make and fill the assistant's draft request in a chat
feature: feat.intake-submit.scope.ai-path-writes-nothing-real
who_may: [actor.clavia, actor.requester]
started_from: [actor.clavia, actor.requester]
started_by: []
touches: [legal-request.l.submitter, legal-request.l.draft-case, legal-request.l.templates, legal-request.l.deal-crm, legal-request.l.contact-crm]
writes_fields: [legal-request.f.title, legal-request.f.type, legal-request.f.status, legal-request.f.stage, legal-request.f.source, legal-request.f.received, legal-request.f.submitter, legal-request.f.followers, legal-request.f.linked-to, legal-request.f.detail, legal-request.f.purpose, legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.urgent, legal-request.f.needed-by, legal-request.f.counterparty, legal-request.f.counterparty-name, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.contact, legal-request.f.template-ids, legal-request.f.governing-law, legal-request.f.fields, legal-request.f.sources, legal-request.f.missing, legal-request.f.ready, legal-request.f.last-activity-at, legal-request.f.draft-case-id, legal-request.f.open-comments, legal-request.f.signed-count, legal-request.f.portal-token, legal-request.f.no-deal, legal-request.f.draft-files, legal-request.f.held-files]
writes_history: []
edits_kinds: []
reads: [legal-template, legal-template-version]
status: draft
old_ids: [legal-request.legal-intake-update-draft.r.the-first-call-makes-the-draft, legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing, legal-request.legal-intake-update-draft.x.the-first-call-makes-the-draft, legal-request.legal-intake-update-draft.r.the-draft-beside-the-chat-is-pushed-and-nothing-shows, legal-request.legal-intake-update-draft.x.the-draft-beside-the-chat-is-pushed-and-nothing-shows, legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported -> legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported, legal-request.legal-intake-update-draft.x.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported -> legal-request.legal-intake-update-draft.x.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported, legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title-and-the-defaults-follow -> legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title]
---

# Make and fill the assistant's draft request in a chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-legal-intake-update-draft.md](../../answers/legal-request-legal-intake-update-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia calls this on each turn of a Submit with AI conversation. On the first call it makes the
request itself, as a draft with no number, and ties it to the chat; on every call after that it
writes down what that turn learned, keeps a note of where each fact came from, measures the draft
against the checklist for its type, and renames the chat after it. Since LB-425 the person who started
the chat can also change the draft from the card beside the chat, while it is a draft
(legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand);
everything else is Clavia's.

## 2. Rules

#### legal-request.legal-intake-update-draft.r.one-draft-per-chat · The first call of a chat makes the draft, and a call that names no chat and no draft is refused
**When** this action is called, **the system shall** look for a request already tied to the calling chat and work on that one; **when** there is none, **the system shall** create one itself, as a draft with no number, marked as having come from a chat and tied to that chat; and **when** the call names neither a draft nor a chat, **the system shall** refuse and say which of the two it wanted.

```rule
id: legal-request.legal-intake-update-draft.r.one-draft-per-chat
ears: event
uses: [legal-request.f.status, legal-request.f.source, legal-request.f.draft-case-id, legal-request.f.number]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.ana-starts-a-chat]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "properties_draftCaseId"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "storage_by_unifyapps_create_record"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "status: 'draft'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "which draft? give requestId, or call from the chat the draft is built in"
```

**So this is the one action of this book that makes a request and does not give it a number.** The
create run in part-9-settings claims the next number off the settings counter before it writes
anything; this one writes a row with no number at all and says so in its own words
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "it gets its RQ number when it is submitted"`).
A draft is therefore a request in every other respect — it has a row, a submitter, a portal token
and a state of its own, legal-request.s.draft — and has nothing a person could quote at legal until
it is sent. Which run sends it, and where the number comes from, is
legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter.

**Finding the draft again is done by the chat and not by the person.** The lookup filters on the
chat's key alone, and when the call carries no chat the key becomes the word `none`, so a call with
neither a draft nor a chat cannot accidentally pick up somebody else's row: it finds nothing and the
refusal above fires.

#### legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported · What the turn learned is written, with what follows from it, and a value it cannot read is handed back rather than stored
**When** a turn hands over fields, **the system shall** write those fields and what follows from them — a question added to the request's detail, a title that named the old counterparty renamed after the new one, a blank's answer kept in the request's contract fields, and, while nobody has picked a template, the template that fits, by legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits — **shall** leave every other field of the draft as it stands, and **shall** accept a value only when it can read it: a request type must be one of the seven, a mutual-or-one-way answer and a whose-paper answer must be one of the words it knows, and a needed-by date must parse; anything else, and any field name it does not know, **shall** be named in a rejected list handed back to the caller and **shall not** be stored.

```rule
id: legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported
ears: event
uses: [legal-request.f.type, legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.needed-by, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.title, legal-request.f.detail, legal-request.f.template-ids, legal-request.f.fields, legal-request.f.governing-law]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported, legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Only what you learned this turn"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "default: bad << ('unknown field ' + k)"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "a question about this request is added to what it says, never in its place"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.title = str(r.title).replace(oldName, str(set.counterpartyName))"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.fields = asMap(r.fields) + blankAnswers"
```

**The keys it takes.** Besides the type, the paper, the dates and the people, a turn may send the
governing law, which is stored as given
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'governingLaw': if (str(v)) set.governingLaw = str(v)"`),
a question, and the answers to a template's blanks. A question is added to the end of the detail on
a new line, and only when the detail does not already hold it. A blank's answer is kept in
legal-request.f.fields under the blank's own key, where the first draft fills it from; a blank the
template ties to the governing law or the purpose sets that field too, unless the turn set it
itself. A blank answered with nothing, or with the word skip, is not stored: it is marked as
skipped in the sources, so it is left off the list of blanks still to fill.

**What it writes that the turn did not send.** Three things follow from a turn without being in it.
When the counterparty is now another company and the title still holds the old company's name, that
name in the title is swapped for the new one, unless the turn sent a title or the title was one the
run made up. While nobody has picked a template, the draft gets the Published template that fits it
(legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits). A list the
turn sends is a pick, and replaces the list whole.

**The template pick, as it runs today.** Not yet as decided. Today the run picks the type's standard
template on our paper from a map written into it, and marks it as the default
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "src.templateIds = 'default'"`): a mutual
or one-way NDA template once the NDA's kind is known, the non-renewal letter for a termination, the order
form, reseller or short MSA template for drafting (by words in the title, the detail and the purpose), and
the DPA for privacy. It picks none when files were noted or the paper is theirs, and only a template whose
`live` flag is on, from the first fifty it reads. The pick follows the type until somebody picks one. The
submit run makes the same pick again at submit for a draft that still has none
(legal-intake-settings.legal-intake-create-request). That map goes under
dec.2026-11-26.clavia-offers-the-template-that-fits; the code that still runs it is
legal-template.conflict.request-type-is-not-what-picks-one.

**How the counterparty and the deal are merged.** The deal is merged onto what the draft already
holds, key by key, so a turn that learns only the deal's value keeps the name learned before. The
counterparty is merged the same way while it is the same company, so a turn that learns only the
registered number keeps the name. When the turn names another company — none of the old names
matches the new ones once words like Ltd and Inc are taken off — the new counterparty replaces the
old one whole, and the title is renamed as above
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.counterparty = other ? c : was + c"`).
An attached file is added to the files already noted and the list is made unique by where each file
came from (`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json ".unique { str(it.source) }"`);
in the chat, a file new to a draft that already holds one waits for the person to say what it is
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "a file new to a draft that already holds one is held until the person says what it is"`).
The contact replaces the old one whole.

**Three columns it writes are now declared on the record.** `noDeal`, the mark that says there is no
deal behind the ask
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'noDeal': set.noDeal ="`),
and `draftFiles`, the files noted during the chat, were written to `legal_request` while neither was a
declared property of it. The write got through because the save turns the store's own shape check off
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "skipSchemaValidation"`), but a
later edit that does check the shape was refused: a title edit of such a draft failed with HTTP 500
(LB-338). Under dec.2026-11-05.a-draft-declares-no-deal-and-draft-files, `legal_request` version 4
declares both, so that edit now saves, and each has a field row on [00-about.md](00-about.md):
legal-request.f.no-deal and legal-request.f.draft-files
(`be:entities/ENTITY_TYPE/legal_request_29.json "Draft files"`). The request card reads `noDeal`, and
Create Request reads `draftFiles`. `f.a-draft-writes-two-columns-the-record-does-not-declare` in
`prd-work/findings.md` is closed by it; on UAT on 2026-11-10 the test rows d1 and d3
(`tests/automations/6adcfd7f230de622dde3affc.json`) edited such drafts and the edits saved.

**A third column, `heldFiles`, is declared too.** It holds a file sent while the draft already has one,
until the person says whether it is a new version or another document. It had the same fault: a title
edit of a draft holding such a file was refused with HTTP 500 naming `heldFiles`. Under
dec.2026-11-05.a-draft-declares-held-files, `legal_request` version 5 declares it
(`be:entities/ENTITY_TYPE/legal_request_29.json "Held files"`), the same edit now saves, and it has the
field row legal-request.f.held-files. With that, every column the run writes is declared.

#### legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits · Clavia works out the request and picks the Published template that fits it
**When** a Submit with AI turn tells Clavia what the request is, in the person's own words or in a document they upload, and the draft is on our paper with no template picked, **the system shall** work out from it what contract the request needs (its contract type, kind.legal-repository-type), which side we are, its jurisdiction and its language, and put on the draft the one Published template that fits all four, from its last published version, marked as Clavia's pick rather than the person's; **shall** choose from every Published template and from nothing else, never by a fixed map from request types to templates; and **shall** leave a template the person picked as it is. The submit adds no template of its own. Not built yet: today the run picks from a fixed map (The template pick, as it runs today, below).

```rule
id: legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits
ears: event
feature: feat.use-template.scope.submit-with-ai-picks
uses: [legal-request.f.template-ids, legal-request.f.type, legal-request.f.paper, legal-request.f.governing-law, legal-request.f.sources, legal-request.f.draft-files, legal-template.c.is-offered, legal-template.f.type, legal-template.f.jurisdiction, legal-template.f.language, legal-template-version.c.is-the-last-published]
cases: [read-cap]
states: [legal-request.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.clavia-offers-the-template-that-fits
questions: []
examples: [legal-request.legal-intake-update-draft.x.ana-gets-the-uk-nda, legal-request.legal-intake-update-draft.x.ana-keeps-the-template-she-picked]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "picks the template that fits the request (type, which side we are, jurisdiction, language)."
  - pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type"
  - pm:request-2026-11-26-templates.md "the fixed request-type map goes; whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type (and side, jurisdiction, language) and offers the published template that fits"
  - pm:request-2026-11-26-templates.md "Yes, that's it"
  - pm:request-2026-11-26-templates.md "Intake always uses the published version."
```

The request's type (legal-request.f.type) is one of the seven request types, a different list from the
contract types a template carries (kinds-legal-request-type.md, kind.legal-repository-type): Clavia works the
contract type out of the request itself, not out of its request type. A pick reads every Published template,
with no cap, where today's run stops at fifty. Several Published templates may share a type
(legal-template.r.several-published-templates-may-share-a-type), which is why the side, the jurisdiction and the
language count too. How the draft's blanks are then filled is Intake's, as it stands.

#### legal-request.legal-intake-update-draft.r.more-than-one-template-fits-asks-with-a-card · When more than one Published template could fit, Clavia asks with a card
**When** more than one Published template could fit the request, **the system shall** ask the person which one with a question card (chat-turn.r.question-card-one-question-at-a-time), one option per template that could fit, by its name, and put on the draft the one they pick, as their pick.

```rule
id: legal-request.legal-intake-update-draft.r.more-than-one-template-fits-asks-with-a-card
ears: event
feature: feat.use-template.scope.submit-with-ai-picks
uses: [legal-request.f.template-ids, legal-request.f.sources, legal-template.c.is-offered, chat-turn.r.question-card-one-question-at-a-time]
cases: []
states: [legal-request.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.clavia-offers-the-template-that-fits
questions: []
examples: [legal-request.legal-intake-update-draft.x.two-msas-could-fit]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "When more than one could fit, it asks with a card"
  - pm:request-2026-11-26-templates.md "asking with a card when more than one could fit"
```

#### legal-request.legal-intake-update-draft.r.no-template-fits-says-so · When no Published template fits, Clavia says so
**When** no Published template fits the request, **the system shall** say so in Clavia's reply and put no template on the draft, so the request goes on with none.

```rule
id: legal-request.legal-intake-update-draft.r.no-template-fits-says-so
ears: event
feature: feat.use-template.scope.submit-with-ai-picks
uses: [legal-request.f.template-ids, legal-template.c.is-offered]
cases: [empty-input]
states: [legal-request.s.draft]
status: decided
decision: dec.2026-11-26.clavia-offers-the-template-that-fits
questions: []
level: edge
examples: [legal-request.legal-intake-update-draft.x.no-reseller-template]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "when none fits, it says so."
```

#### legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date · A needed-by date of zero means no date, not the epoch
**When** a turn hands over a needed-by date of zero, **the system shall** read it as no date at all, **shall** leave the field on the draft exactly as it stands, and **shall** say so in the contract the caller is given, so that nobody sends a zero meaning the epoch. **This is met.** LB-94 gave the needed-by case a zero test of its own, so a zero is ignored and the date on the draft stands, and put what a zero means into the run's own `fields` description, which is the contract a caller is handed.

```rule
id: legal-request.legal-intake-update-draft.r.a-needed-by-date-of-zero-is-no-date
ears: event
uses: [legal-request.f.needed-by]
cases: []
states: []
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-needed-by-date-of-zero-is-no-date]
proofs: []
sources:
  - pm:answers.md "treat zero as no date, carry on as today"
  - pm:answers.md "say so in the connector contract so nobody sends zero meaning the epoch"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "boolean noDate = (v instanceof Number) ? ((Number) v).doubleValue() == 0 : str(v) == '0'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "a zero means no date and is ignored, so never send 0 meaning the epoch"
```

**The ruling was given about a different run, and the date it is about moved rather than went.** The
PM settled it on 2026-10-29 about the superseded create run, which took a due date from the caller
and tested it against the string `'0'` before using it. On this layer no caller gives a due date at
all: legal-request.f.due is the later of the needed-by date and a floor, which is the matched routing
rule's working days or, when no rule days apply, the due already stamped on the row, and nothing can pass one in. The date a person asks for arrives instead as legal-request.f.needed-by, on this run, so
this is where the answer now belongs — under a new id, because the old one named the retired run.

**This was a gap and it is closed, both halves of it.** The reader this run uses for a date returns
any number straight back as it stands
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "def epochOf = { Object v -> if (v instanceof Number) return v as long"`),
so a numeric zero was not a value it failed to read: it read perfectly and stored the epoch as the
date the person asked for. LB-94 put a zero test in front of that reader on the needed-by case
alone — the number zero and the string `0` are both taken as no date — so the run writes nothing
and names nothing, and the date already on the draft stands
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "if (!noDate) {"`).
The reader itself was left as it is, because it reads the deal's expected close as well, where a
zero is a different question. The second half of the ruling is met in the same change: the run's
`fields` input says a zero means no date and is ignored, so never send 0 meaning the epoch, and that
description is the whole of the contract a caller is handed. Four runs against one draft showed it:
the number `0` and the string `"0"` each changed nothing and rejected nothing and left the stored
date alone, a real date changed the needed-by, and words that are not a date were rejected as
before. The saved export in this repo is the deployed one, version 13. It still does not overlap
legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported,
which hands back a date it cannot parse — a zero is not one of those, which is exactly why it
needed a test of its own. `f.a-needed-by-of-zero-is-stored-as-the-first-moment-of-1970` in
`prd-work/findings.md` is closed.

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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Where each field came from"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "sources[k] = [source: str(src[k]) ?: (byForm ? 'form' : 'user'), at: now]"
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
questions: [q.legal-request-a-chat-requests-title-stays-as-today]
examples: [legal-request.legal-intake-update-draft.x.a-title-is-written-when-nobody-gave-one]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "src.title = 'auto'"
  - pm:answers.md "keep it as it is today"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "status: 'draft'"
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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "already submitted as "
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "error: 'no such draft'"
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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.missing = asList(n.missing)"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.ready = blockingNow.isEmpty()"
```

**This run's measuring reaches a draft and nothing else.** The same checklist is read by the create
run, and there too only on the draft branch, so a request that arrives from the form, from a channel
or by hand is never measured against its type by either of them. `Legal Intake | Check Details` can
measure any request and is called from the request page rather than from a submission, so it is a
check a person asks for and not one that happens on the way in — the correction under the
Fields table on
[../../part-9-settings/legal-intake-settings/00-about.md](../../part-9-settings/legal-intake-settings/00-about.md)
sets that out, and `f.a-request-is-only-measured-when-it-was-a-draft` is the finding. One more thing
turns the mark: a draft on the other side's paper with no file noted is held back whether or not its
type's checklist asked for a document.

#### legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request · An NDA, a Drafting request and a Privacy request have Whose paper on their checklist
**While** an NDA, a Drafting request or a Privacy request has no `paper`, **the system shall** list "Whose paper" in its `missing`, so intake asks whose paper the work starts from; **when** the answer is theirs, "Their document" blocks the draft until a file is noted, so intake asks for it. The label is read from the workspace settings when they name the type, and from the list written into the run otherwise; both carry it since 2026-11-04 (LB-427).

```rule
id: legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request
ears: state
uses: [legal-request.f.paper, legal-request.f.missing]
cases: []
states: []
status: today
decision: dec.2026-11-04.intake-asks-whose-paper
questions: [q.legal-request-which-types-ask-whose-paper]
examples: [legal-request.legal-intake-update-draft.x.whose-paper-is-asked-for-an-msa]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "'Whose paper': 'paper'"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "'Drafting': ['Counterparty', 'Whose paper', 'The deal'"
  - pm:answers.md "an NDA, a Drafting request and a Privacy request ask whose paper the work starts from"
```

#### legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand · While it is a draft, the person who started the chat may change the card by hand
**While** a request is a draft, **the system shall** let the person who started its chat change every row of the card beside the chat by hand — its type, needed-by date, priority, NDA kind, purpose, whose paper it starts from, the other party's name, the other party's company type, number and registered office, its contact, the deal's name, value, stage, expected close and owner, and each blank of the document it starts from — keeping each as set by them, and **shall** refuse the change from anybody else and on a request already submitted. The rows found in the public register, on the web or in Salesforce are changed by hand like any other; naming another company still replaces them all. The files rows are not values: a file is attached in the chat. A change made on the card writes no history row, as a draft keeps none, and posts nothing in the chat; Clavia is told at its next turn (LB-425).

```rule
id: legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand
ears: state
uses: [legal-request.f.sources, legal-request.f.submitter, legal-request.f.type, legal-request.f.needed-by, legal-request.f.urgent, legal-request.f.nda-kind, legal-request.f.purpose, legal-request.f.paper, legal-request.f.counterparty]
cases: []
states: [legal-request.s.draft]
status: today
decision: dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand
questions: [q.legal-request-the-card-edited-by-hand, q.legal-request-every-card-row-editable]
examples: [legal-request.legal-intake-update-draft.x.ana-moves-the-date-on-the-card, legal-request.legal-intake-update-draft.x.ana-fixes-the-deal-value-on-the-card]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Only the person who started this request can change it."
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "(byForm ? 'form' : 'user')"
  - be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "Map EDIT = [type: [field: 'type', input: 'choice'"
  - be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "if (draft) sections.each"
  - pm:answers.md "the person who started the chat"
  - pm:answers.md "Everything should be editable in the requeast"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'templateFields':"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "kd in ['name','value','currency','stage','expectedClose','ownerName','crmId']"
  - fe:data/draftCardEdit.ts "case 'dealValue': {"
```

#### legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first · What the person set on the card wins, and Clavia asks before changing it
**When** Clavia sends a different value for a field the person set on the card, **the system shall not** save it, and **shall** hand it back to Clavia with a note that it was not saved, so Clavia asks them first; **the system shall** save it once Clavia sends it again naming the field as agreed, after the person said so. The same value sent again, or more facts about the same company, leave what the person set as theirs (LB-425). Every row the person may change on the card is such a field (q.legal-request-every-card-row-editable). Today Update Draft holds back only the seven fields of the first answer — type, needed by, priority, kind, purpose, whose paper and the other party's name — so a document blank, a deal fact, the contact or a register fact the person set by hand can still be overwritten by Clavia without asking: a gap for the developers (f.2026-11-06-hand-edit-guard-covers-seven-fields). Whether a row filled from Salesforce or the register stops following its source once edited by hand is asked (q.legal-request-a-hand-edited-looked-up-row-stops-following); until it is answered the book keeps this rule for it: the person's value wins and Clavia asks first.

```rule
id: legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first
ears: event
uses: [legal-request.f.sources, legal-request.f.type, legal-request.f.needed-by, legal-request.f.urgent, legal-request.f.nda-kind, legal-request.f.purpose, legal-request.f.paper, legal-request.f.counterparty]
cases: []
states: [legal-request.s.draft]
status: today
decision: dec.2026-11-04.the-request-card-can-be-edited-by-hand
questions: [q.legal-request-the-card-edited-by-hand, q.legal-request-a-hand-edited-looked-up-row-stops-following]
examples: [legal-request.legal-intake-update-draft.x.clavia-asks-before-moving-a-date-ana-set]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Not saved, because the person set these on the card themselves"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "they set on the request card that this call"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "the same value again changes nothing, so the field stays the person's"
  - pm:answers.md "the person's edit wins, and Clavia asks before changing it"
```

#### legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list · A check that could check nothing leaves the stored list alone
**If** the request's type has no list of details, or the settings cannot be read, **then the system shall** leave the stored missing list as it found it and say that nothing was checked. Today a type with no list stores an empty missing list, which reads as nothing outstanding.

```rule
id: legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list
ears: unwanted
uses: [legal-request.f.missing, legal-intake-settings.f.details-by-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.legal-intake-update-draft.x.nothing-could-be-checked]
proofs: []
sources:
  - pm:answers.md "leave the stored list alone when nothing could be checked, and say on screen that nothing was checked"
```

**A third run now does exactly this, and these two still do not.** `Legal Intake | Check Details`
(LB-86) is a gated detail check of its own, and it keeps both halves of the answer: it leaves the
stored list alone when it could test nothing, and hands back a sentence saying why nothing was checked
— a request with no type, a workspace with no settings row, settings it could not read, a type the
settings list no details for, or a list of labels none of which it knows how to test
(`be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json "a run that tested nothing leaves the stored list alone"`,
`be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json "Return what is missing, or say nothing was checked"`).
This run does not: a type with no list and an unreadable settings row both end as an empty missing
list, which a reader cannot tell from a draft with nothing outstanding, and nothing says that nothing
was checked. The create run overwrites the measurement the same way.

So the rule lives here, on the run that measures a draft, and the gap is the two runs that write the
list without the guard rather than the absence of the behaviour anywhere:
`f.a-check-that-checked-nothing-reads-as-nothing-missing` in `prd-work/findings.md` is the row for the
developers, and `Legal Intake | Check Details` is the implementation to copy rather than to design.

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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Title the chat after the request"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "service_hub_case"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "properties.subject"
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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "The agent's update_draft tool, and the form beside the chat"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "storage_by_unifyapps_create_record"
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
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "skipPermissionCheck"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "error: 'no such draft'"
```

**One thing does stand between a caller and a draft, and it is not this run's.** The save leaves the
store's own record-level permission check switched on, so whatever the platform enforces on a
`legal_request` row is enforced here. The create does not carry that setting at all, and neither does
the chat rename. Identity is read three times in the run and used only to write it down or to decide
whether a canvas can be pushed; it is never used to decide whether the call is allowed.

**This run is no longer the odd one out.** The PM settled on 2026-10-29 that who may reach a
request is the whole of the protection, under
dec.2026-10-29.nothing-is-masked-access-is-the-protection, and for a while two of the runs beside
this one resolved the acting member and refused a stranger. Since
dec.2026-10-31.intake-people-are-platform-users neither reads a member row: `Legal Intake | Add Note`
lets any signed-in user post (legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked),
and `Legal Intake | Update Field` lets any signed-in user change every field but status, due date and
assignee (legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change). This one tests
nobody either. Who should
replace it is now settled — legal-request.legal-intake-update-draft.r.who-may, below — though the
automation itself still tests nobody. `f.requester-view-leaks-every-request` in
`prd-work/findings.md` is the read half of the same hole and is still open.

#### legal-request.legal-intake-update-draft.r.who-may · Only the person who started the chat, or legal, may change a draft
**The system shall** refuse to change a draft for anybody but the person whose chat it belongs to or legal — a lawyer or a legal admin — though the run that would enforce this tests no one yet.

```rule
id: legal-request.legal-intake-update-draft.r.who-may
ears: ubiquitous
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.legal-intake-update-draft.x.a-stranger-may-not-change-the-draft]
proofs: []
sources:
  - pm:answers.md "the update field should only be visible to lawyer ( admin ) + assigness"
```

**Read loosely, the way this book already reads a near match elsewhere.** The PM's own words name
an assignee, and a draft has none — nothing is assigned until it is submitted and becomes a request.
The person who started the chat is the one role a draft actually has that plays the same part an
assignee plays once a request exists, so that is who stands in its place here, the same way
[legal-document.open-in-editor.r.who-may](../legal-document/open-in-editor.md)'s own answer already
reads a spec's wording as loose rather than literal. This is decided without being built: `Legal
Intake | Update Draft` checks none of it yet, the same unbuilt shape q.legal-activity-change-deal-team-who-may's
own answer is in for the run beside it.

#### legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat · The run posts the draft into the chat as the request's card
**When** a call is accepted from the agent rather than the form, and the turn learned something, and the chat has an agent answering in it, **the system shall** hand the draft to `Legal Intake | Show Request`, which posts the request's card into that chat the first time — an `intake_viewer` canvas carrying the draft's title, its state and the row it reads — and on every accepted call, the form's included, tells the card already open to read the row again, so the person sees the draft taking shape beside the thread.

```rule
id: legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat
ears: event
uses: [legal-request.f.missing, legal-request.f.ready, legal-request.f.title, legal-request.f.status]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.the-draft-is-pushed-beside-the-chat]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "return [push: !byForm && !changed.isEmpty()]"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "properties.automationIds.show"
  - be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "previewDetails: [canvas: [type: 'intake_viewer', props: [fileName: title, pageInputs: pi]]"
  - be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "post: push && !str(art.messageId)"
  - be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "689aed17aebbc06353598193"
```

**The push is narrower than it reads.** Update Draft asks to post only when the call is not from the
form and something changed this turn
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "return [push: !byForm && !changed.isEmpty()]"`).
Update Draft still calls Show Request on every accepted call, form or agent. When the draft has a
chat, Show Request points the canvas record at the request's new version each time. It posts the
card only when the draft has a chat, its canvas (made on the first call) has not been posted before,
and an agent is answering in the chat
(`be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "properties.currentAIAgentId"`).
Whether it posted or not, it then sends `intake_changed_<canvas id>` so a card already open reads
the row again
(`be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json "intake_changed_"`).
So a turn that learns nothing posts nothing, neither does the form, and the card is posted once;
only the post is skipped, and the open card is told to re-read on every call.

**This rule has changed twice, and the code is what changed.** The run's first saved version
named the canvas `legal_request_draft`, a kind the platform's chat library does not draw, so the
payload arrived complete and was thrown away and nothing appeared beside the thread. A later version
pushed a frame pointing at the app's own route `/assistant/draft/<row id>`. The deployed version no longer
builds a canvas itself: it hands every call to Show Request, which builds the `intake_viewer` card
and posts it through the same platform automation as before. The app still has the
`/assistant/draft/` route and its screen, but nothing in the backend points the chat at it any more
(f.draft-canvas-route-is-no-longer-pushed in `prd-work/findings.md`). The assistant screen no longer carries the comment about the discarded payload: since 2026-11-01 it draws the request beside the chat itself, reading the draft this run made by the chat's id (`fe:data/intakeRecords.ts "{ property: 'properties.draftCaseId', filter: { operator: 'EQUAL', value: caseId ?? '' } },"`), so `f.the-assistant-screen-comment-describes-the-old-canvas` in `prd-work/findings.md` is settled.

**What is still true is how a failed push is reported, which is not at all.** Both child calls, Update
Draft's call to Show Request and Show Request's call that posts the card, are set to carry on when
they fail, so neither the run nor the person is told that the draft did not reach the chat.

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
  - the zero is read as no date, so the draft is left with no needed-by date and nothing is written
  - the needed-by date is not in the list of fields the turn changed, because the turn changed none
  - it is not handed back in the rejected list either: a zero is not a value the run failed to read, it is one it is told to ignore
  - the same holds for a zero sent as the word "0", which is the shape a channel is likelier to send
  - the run's own contract has told the caller that a zero means no date, so nobody sends one meaning the epoch
  - read back: the draft shown beside the chat on the next turn has no needed-by date
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.ana-starts-a-chat
rules: [legal-request.legal-intake-update-draft.r.one-draft-per-chat]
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
id: legal-request.legal-intake-update-draft.x.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported
rules: [legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported]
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
id: legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title
rules: [legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya's NDA draft is titled "Mutual NDA with Northwind", a title Priya gave it, with Northwind as the counterparty
  - its detail does not yet hold the question "Can we cap liability at fees paid?"
when: a turn names Acme as the counterparty and hands over that question, and sends no title
then:
  - Acme replaces Northwind whole, because it is another company, and the title becomes "Mutual NDA with Acme"
  - the question is added to the detail, and a second turn with the same question does not add it again
  - read back: the form beside the chat shows Acme, the new title and the question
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
  - read back: reading the draft row again finds the register beside the counterparty and the person beside the needed-by date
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
  - read back: Priya's list of conversations, opened next, names the chat after the new title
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
  - read back: the list of conversations, opened next, shows the chat as a review of Northwind's paper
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
  - read back: the request page's Activity tab, opened by the lawyer, shows the one line and nothing before it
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
id: legal-request.legal-intake-update-draft.x.the-draft-is-pushed-beside-the-chat
rules: [legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat]
case: outside
states: []
given:
  - Priya is in a Submit with AI chat and an agent is answering in it
  - this turn learned the counterparty and the needed-by date
when: the call is accepted
then:
  - this is the first change the agent made, so Show Request posts the request's card into the chat: an intake_viewer canvas carrying the draft's title, its state and the row it reads
  - the next turn that learns something does not post a second card; it tells the open card to read the row again
  - had the post failed, neither Priya nor the run would have been told, because both child calls are set to carry on when they fail
  - a turn that learned nothing would not have posted at all, and nor would the same call made by the form; both still tell the open card to read the row again
  - read back: reopening the chat shows the request's card beside the thread, with the two fields filled
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.nothing-could-be-checked
rules: [legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list]
case: "n/a: an always-true rule, not a case"
states: []
given:
  - Priya's draft has two details stored as still missing, and its type has no list of details in the settings row
when: the next turn stores another fact
then:
  - what must happen is that the two details stay stored as missing and the assistant is told nothing was checked
  - what happens is that the missing list is written empty, which reads exactly like a draft with nothing outstanding
  - the same thing happens when the settings row cannot be read at all, and nothing tells the difference between the two
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.a-stranger-may-not-change-the-draft
rules: [legal-request.legal-intake-update-draft.r.who-may]
case: who-may
states: []
given:
  - Priya's draft is tied to her own chat and names her as its submitter
  - Roger is in sales and has nothing to do with it; Ana is legal with no part on it at all
when: each of the three tries to change the draft
then:
  - Priya may change it, because she started the chat it is tied to
  - Ana may change it too, because she is legal
  - Roger may not, and the book's own rule refuses him
  - the automation itself tests none of this yet, so the refusal is the target this page owes, not what the code does today
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.whose-paper-is-asked-for-an-msa
rules: [legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request]
case: n/a: an always-true rule, not a case
states: []
given:
  - a person asks "create a msa for Globex Corporation", and the draft is a Drafting request with no paper
when: update_draft answers
then:
  - its missing list starts with "Whose paper", and intake asks "Whose paper will this MSA start from?" with Ours and Globex Corporation's
  - answering Globex Corporation's stores `paper` theirs, and intake asks them to attach Globex Corporation's MSA
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.ana-moves-the-date-on-the-card
rules: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand]
case: n/a: an always-true rule, not a case
states: [legal-request.s.draft]
given:
  - Ana started a Submit with AI chat for an NDA with Northwind, and its draft has no needed-by date
when: she sets Needed by to 27 November on the card
then:
  - the draft holds 27 November, kept as set by her, and the card shows it
  - nothing is posted in the chat, and at its next turn Clavia is told she changed it
  - Roger, who did not start the chat, is told "Only the person who started this request can change it."
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.ana-fixes-the-deal-value-on-the-card
rules: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand]
case: n/a: an always-true rule, not a case
states: [legal-request.s.draft]
given:
  - Ana's draft NDA with Northwind shows the Deal from Salesforce, Value USD 50,000, and a Document blank Effective date that is empty
when: she sets Value to 65,000 and Effective date to 1 December 2026 on the card
then:
  - the deal holds 65,000 in USD and the document's Effective date blank holds "1 December 2026", each kept as set by her
  - the Documents row stays as text: a file is attached in the chat
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.clavia-asks-before-moving-a-date-ana-set
rules: [legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first]
case: n/a: an always-true rule, not a case
states: [legal-request.s.draft]
given:
  - Ana set Needed by to 27 November on the card
when: a document she attaches says the work is needed by 4 December, and Clavia sends that date
then:
  - the draft keeps 27 November, and Clavia asks her which date she wants
  - when she says 4 December, Clavia sends it again as agreed and the draft holds 4 December
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.ana-gets-the-uk-nda
rules: [legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits]
case: n/a: the main path, not a case
states: [legal-request.s.draft, legal-template.s.published]
given:
  - the library holds the Published Mutual NDA (UK) (Mutual NDA, England and Wales, English) and Mutual NDA (US) (Mutual NDA, New York, English), and the Draft Mutual NDA (DE)
  - Ana's draft is on our paper and has no template
when: Ana types in Submit with AI that she needs a mutual NDA with Acme Ltd, a London company, before we share our roadmap
then:
  - Clavia puts Mutual NDA (UK) on the draft, from its last published version, marked as Clavia's pick
  - read back: the card beside the chat shows Mutual NDA (UK) as the template it starts from
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.ana-keeps-the-template-she-picked
rules: [legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits]
case: n/a: the main path, not a case
states: [legal-request.s.draft, legal-template.s.published]
given:
  - the same library, and Ana has asked for Mutual NDA (US) herself
when: a later turn says Acme Ltd is a London company
then:
  - the draft keeps Mutual NDA (US); Clavia does not swap in Mutual NDA (UK)
  - read back: Ana reopens the chat, and the card still shows Mutual NDA (US)
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.two-msas-could-fit
rules: [legal-request.legal-intake-update-draft.r.more-than-one-template-fits-asks-with-a-card]
case: n/a: the main path, not a case
states: [legal-request.s.draft, legal-template.s.published]
given:
  - the Published Vendor MSA and SaaS MSA are both MSAs, for England and Wales, in English, with us as the supplier
when: Ana asks in Submit with AI for an MSA with Northwind, where we supply the service
then:
  - a question card asks which template to start from, with Vendor MSA and SaaS MSA as its options
  - Ana picks SaaS MSA, and it goes on the draft as her pick
  - read back: the card beside the chat shows SaaS MSA
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.no-reseller-template
rules: [legal-request.legal-intake-update-draft.r.no-template-fits-says-so]
case: empty-input
states: [legal-request.s.draft]
given:
  - the library's Published templates are Mutual NDA (UK), Vendor MSA and SaaS MSA
when: Ana asks in Submit with AI for a reseller agreement with Birch Labs
then:
  - Clavia says in its reply that no published template fits, and puts none on the draft
  - read back: the card beside the chat shows no template
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.legal-intake-update-draft~legal-request.l.submitter | legal-request.l.submitter | copy | whatever the platform holds for the signed-in person is not touched; the draft takes its own copy of their key, their name and their email address when it is created, and never reads them again | legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling | today | see legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling |
| legal-request.legal-intake-update-draft~legal-request.l.draft-case | legal-request.l.draft-case | keep | the chat stays where it is and keeps its own key, which is what the draft stores; one field of it is written, its subject, and nothing else about it is read or changed | legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft | today | see legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |
| legal-request.legal-intake-update-draft~legal-request.l.templates | legal-request.l.templates | keep | no template row is written. Only Published templates are read, every one of them, each from its last published version: Clavia's pick is made only from them, and their blanks are listed for the person to fill. A template the draft names that is Archived or deleted before the submit is no longer available on the card (legal-request.r.a-picked-template-that-is-gone). Today the run reads the templates marked live, up to fifty, and a key the turn sends is stored as it comes, even one that names no template | legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits | decided | see legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits |
| legal-request.legal-intake-update-draft~legal-request.l.deal-crm | legal-request.l.deal-crm | keep | nothing in this app holds the deal the key names, so there is nothing to touch; the key is kept inside the deal object as the turn gave it, unchecked | legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported | today | see legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft~legal-request.l.contact-crm | legal-request.l.contact-crm | keep | the same: the contact's key is kept inside the contact object as given and nothing resolves it. The run accepts this key although the tool's own description of the contact does not mention it | legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported | today | see legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |

## 5. People part way through
None: no reach row on [00-about.md](00-about.md) names a part-way state, and the three waits a
request can hold are all entered and left by the change-one-field action, never by this one. A draft
is not a place a person is parked either: nothing moves it on a timer and nothing picks an abandoned
one up.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.legal-intake-update-draft.k.same-time | same-time | q.legal-request-update-draft-same-time |
| legal-request.legal-intake-update-draft.k.copy | copy | n/a: a draft is never copied. The one thing this run creates is a new row built from fresh values, and a second conversation makes a second draft of its own |
| legal-request.legal-intake-update-draft.k.outside | outside | legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat |
| legal-request.legal-intake-update-draft.k.who-may | who-may | q.legal-request-update-draft-who-may |
| legal-request.legal-intake-update-draft.k.time | time | legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail |
| legal-request.legal-intake-update-draft.k.part-done | part-done | legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |
| legal-request.legal-intake-update-draft.k.read-cap | read-cap | legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits |
| legal-request.legal-intake-update-draft.k.deleted-link | deleted-link | legal-request.r.a-picked-template-that-is-gone |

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
legal-request.legal-intake-update-draft.r.the-draft-is-pushed-beside-the-chat,
where it belongs.

## 8. Open questions

```question
id: q.legal-request-a-chat-requests-title-stays-as-today
blocks: [legal-request.legal-intake-update-draft.r.a-title-is-written-when-nobody-gave-one]
ask: A request started in chat is titled by this run: New <type> request first, then <counterparty> — <type> once the counterparty is known (RQ-1950 went New NDA request, then Northwind Traders — NDA). The reference titles it from the person's own ask, for example An NDA with a new partner before we share the roadmap (LB-475). How should a request started in chat be titled?
options: [from the person's own ask, in a few words, kept when the counterparty is known later (recommended); from the ask first, then <counterparty> — <type> once the counterparty is known; as today, New <type> request, then <counterparty> — <type>]
recommended: from the person's own ask, in a few words, kept when the counterparty is known later
default_if_no_answer: as today, New <type> request, then <counterparty> — <type>
door: two-way
who: Aashima Chopra
status: answered
answer: as today (pm:answers.md "keep it as it is today"); the run's own ladder stands and nothing changes on the backend
```
Two, and both are about this run. The gaps this page records besides them — the check that could check nothing, and the stale comment on the assistant screen — are each
a defect for the developers rather than a choice for the product owner. The questions about what a
request stores sit on [00-about.md](00-about.md).

```question
id: q.legal-request-the-submit-with-ai-greeting-goes
blocks: [screen.intake-list.new-with-ai]
ask: In Submit with AI, Clavia's written greeting ("Tell me what you need from legal, in your own words…") stays as the first message after the person sends; the suggestions and their box go. LB-475 asked for it to stay, to match the prototype. Should it stay?
options: [keep the greeting at the top, and only the suggestions and their box go (recommended); remove the greeting after the first message too, which undoes LB-475]
recommended: keep the greeting at the top, and only the suggestions and their box go
default_if_no_answer: keep the greeting at the top, and only the suggestions and their box go
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommended one — pm:answers.md "Remove the greeting after the first message too. This undoes LB-475. It is a one-line change." Carried by screen.intake-list.new-with-ai under dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message
```

```question
id: q.legal-request-update-draft-same-time
blocks: [legal-request.legal-intake-update-draft.k.same-time]
ask: `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then renames the chat, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to rename the chat leaves the chat with an old name. The agent takes its turns one at a time, but the form beside the chat calls the same run, so an agent call and a form call can overlap. What should happen?
options: [one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix (recommended); the second call is refused while the first runs; nothing: two drafts in one chat are accepted]
recommended: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
default_if_no_answer: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: answered
answer: the PM defers this to the owning team — pm:answers.md "developers' call". Neither of the other two options is taken; the recommended option stands as what the team builds against, not as something the book asserts is already true
```

```question
id: q.legal-request-update-draft-who-may
blocks: [legal-request.legal-intake-update-draft.k.who-may]
ask: `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. The two runs beside it, `Legal Intake | Update Field` and `Legal Intake | Add Note`, once resolved the acting member and refused a stranger, and since dec.2026-10-31.intake-people-are-platform-users read no member row either; this one never did, and legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling is the record of that. Who may change a draft request?
options: [only the person who started the chat, through the assistant (recommended); anybody in legal as well; anybody signed in, as today]
recommended: only the person who started the chat, through the assistant
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommended one — pm:answers.md "the update field should only be visible to lawyer ( admin ) + assigness". A draft has no assignee of its own yet, so this is read loosely: the person who started the chat stands in for the assignee a draft does not have, plus legal (a lawyer or a legal admin). Carried by legal-request.legal-intake-update-draft.r.who-may
```

```question
id: q.legal-request-which-types-ask-whose-paper
blocks: [legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request]
ask: No request type had whose paper on its checklist, so intake never asked it and the request went to legal as our paper by default (LB-427). Which types should ask whose paper the work starts from?
options: [an NDA, a Drafting request and a Privacy request; every type that starts from a contract, Contract review included; none, keep the default]
recommended: an NDA, a Drafting request and a Privacy request
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: an NDA, a Drafting request and a Privacy request — pm:answers.md "an NDA, a Drafting request and a Privacy request ask whose paper the work starts from"
```
```question
id: q.legal-request-every-card-row-editable
blocks: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand]
ask: The card's seven Request and counterparty-name rows can be changed by hand on a draft (LB-425). Which other rows should be: the Document blanks, the Deal row, the rows from the register or the web?
options: [the Document blanks only, the Deal and register rows staying as found; every row of the card]
recommended: the Document blanks only, the Deal and register rows staying as found
default_if_no_answer: the seven rows only, as decided on 2026-11-04
door: two-way
who: Hitansh Chandra
status: answered
answer: every row of the card — pm:answers.md "Everything should be editable in the requeast"
```
```question
id: q.legal-request-a-hand-edited-looked-up-row-stops-following
blocks: [legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first]
ask: Now every row of a draft's card can be changed by hand (LB-425). When someone edits a row that came from Salesforce or the public register, does it stop following Salesforce or the register for that draft, so a later lookup does not change it without asking?
options: [yes, it stops following, the person's value wins and Clavia asks first, and the row's source shows it was set by hand; no, a later lookup may change it again]
recommended: yes, it stops following, the person's value wins and Clavia asks first, and the row's source shows it was set by hand
default_if_no_answer: yes, it stops following, the person's value wins and Clavia asks first, as for every row set on the card
door: two-way
who: Hitansh Chandra
status: answered
answer: the second option - pm:answers.md "a later look-up may change a hand-edited row again, and the change is written as a line under Activity so the overwrite is visible after the fact". Her words on Atlas LB-705 were B followed by ye and an activity record under activity. Atlas showed the same two options this page writes, so the letter reads straight across; the addition is the Activity line, which is what makes a silent overwrite visible
```
```question
id: q.legal-request-the-card-edited-by-hand
blocks: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand, legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first]
ask: Only Clavia fills in the card beside a Submit with AI chat (LB-425). Should the person change it by hand, and if so which rows, who may, which value wins when Clavia later learns a different one, and does a hand change write a history row?
options: [yes, the Request rows and the other party's name while it is a draft, by the person who started the chat, their change wins and Clavia asks first, no history row; no, only Clavia fills in the card]
recommended: yes, the Request rows and the other party's name while it is a draft, by the person who started the chat, their change wins and Clavia asks first, no history row
default_if_no_answer: no, only Clavia fills in the card
door: two-way
who: Apoorva Ankit
status: answered
answer: yes — pm:answers.md "the person's edit wins, and Clavia asks before changing it"
```
