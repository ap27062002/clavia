---
id: legal-template.fill-with-clavia
kind: action
thing: legal-template
verb: domain
title: Fill a template's fields with Clavia on Use Template
feature: feat.use-template.scope.fill-with-clavia
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.use-template.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template-version, legal-repository-document]
ours: no-code-yet
status: removed
old_ids: []
---

# Fill a template's fields with Clavia on Use Template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-fill-with-clavia.md](../../answers/legal-template-fill-with-clavia.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record.

What follows is the page as it stood before.

On the Use Template page (legal-template.r.use-template-shows-the-published-wording), the left side
holds a box "Describe the deal, or attach a document", with a paperclip and a send arrow, and under it
FILL IN with one box per field. A person writes a sentence about the deal or attaches a document and
sends it; Clavia fills the boxes with **only what is stated**, never a guess, never over a value typed
by hand without asking, and says what it filled and what is still empty. Nothing is stored: the boxes
are the page's own until Create Draft (legal-template.make-a-draft), and the values typed are cleared
once the draft is made. Nothing of it is built (`ours: no-code-yet`).

Clavia acts with the asker's rights and reads only what the person could open
(conv.template-drafting.r.never-reads-what-the-person-cannot-open). It is not a template flow: it changes
no template, and none of the six drafting steps runs.

## 2. Rules

#### legal-template.fill-with-clavia.r.who-may · Everyone who may use the template may fill it with Clavia
**The system shall** offer the describe box on Use Template to everyone who may use the template, that is everyone who can see a Published template, and refuse a fill for anyone else.

```rule
id: legal-template.fill-with-clavia.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-use]
cases: [who-may]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.a-draft-has-no-use-template, legal-template.fill-with-clavia.x.priya-fills-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Use Template · Everyone who can see a published template"
  - pm:request-2026-11-26-templates.md "Row ⋯ → **Use Template** — **Published templates only**, always from the **published version**."
```

#### legal-template.fill-with-clavia.r.the-describe-box · The box takes a sentence or a document
**When** a person writes in the box "Describe the deal, or attach a document" or attaches a file with its paperclip, from the computer or the Repository, **the system shall** turn the send arrow on, send on the arrow or on Enter, and make a new line on Shift+Enter; with no text and no file the arrow stays off.

```rule
id: legal-template.fill-with-clavia.r.the-describe-box
ears: event
uses: []
cases: [empty-input, keyboard]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.priya-fills-the-nda, legal-template.fill-with-clavia.x.an-empty-box-sends-nothing]
sources:
  - pm:request-2026-11-26-templates.md "A box **"
  - pm:request-2026-11-26-templates.md "with a paperclip (a file from the computer or the Repository) and a send arrow (off until there is text or a file). Enter sends; Shift+Enter is a new line."
```

#### legal-template.fill-with-clavia.r.fills-only-what-is-stated · Clavia fills only what is stated
**When** a sentence or a document is sent, **the system shall** have Clavia fill each field's box only with a value the sentence or the document states for it, never a guess, and leave every field it finds no value for empty.

```rule
id: legal-template.fill-with-clavia.r.fills-only-what-is-stated
ears: event
uses: [legal-template-version.f.fields, conv.template-drafting.r.never-states-without-a-source-read-this-run]
cases: []
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.priya-fills-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "From a sentence or an attached document, Clavia fills **only what is stated** — never a guess. A missing value stays empty."
```

#### legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking · Clavia never overwrites a value typed by hand without asking
**If** a box already holds a value typed by hand and what was sent states another, **then the system shall** have Clavia ask before it changes that box, keeping the typed value unless the person picks the new one.

```rule
id: legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking
ears: unwanted
uses: []
cases: [changed-while-open]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.priya-typed-the-counterparty, legal-template.fill-with-clavia.x.priya-fills-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "It **never overwrites a value typed by hand** without asking."
```

#### legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked · A precedent's effective date is asked for, never copied
**When** what was sent is a precedent with its own effective date, **the system shall** leave the Effective date box empty and have Clavia ask for the date, by the chat's rule (canvas.r.a-precedents-effective-date-is-never-copied).

```rule
id: legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked
ears: event
uses: [canvas.r.a-precedents-effective-date-is-never-copied]
cases: [time]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.priya-attaches-last-years-nda]
sources:
  - pm:request-2026-11-26-templates.md "A precedent's **effective date is never copied** (Chat rule); Clavia asks for it."
```

#### legal-template.fill-with-clavia.r.two-values-ask-with-a-card · Two values for one field are asked with a card
**If** the sentence or the document gives two values for one field, **then the system shall** fill neither and have Clavia ask which with a card, one option per value, and fill the one the person picks.

```rule
id: legal-template.fill-with-clavia.r.two-values-ask-with-a-card
ears: unwanted
uses: [chat-turn.r.question-card-one-question-at-a-time]
cases: [bad-input]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.two-governing-laws, legal-template.fill-with-clavia.x.priya-fills-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "Where the sentence or document gives two values for one field, it asks with a card."
```

#### legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty · Clavia says what it filled and what is still empty
**When** Clavia has filled what it found, **the system shall** say "Filled N of M:" followed by the fields it filled, then "Still empty:" followed by the rest, update FILL IN's "n of N filled", and, when it found none, say "I couldn't find any of these fields in what you gave me."

```rule
id: legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty
ears: event
uses: [legal-template-version.f.fields]
cases: [figures]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.fill-with-clavia.x.priya-fills-the-nda, legal-template.fill-with-clavia.x.nothing-in-the-email]
sources:
  - pm:request-2026-11-26-templates.md "It says what it filled and what is still empty:"
  - pm:request-2026-11-26-templates.md "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."
  - pm:request-2026-11-26-templates.md "I couldn't find any of these fields in what you gave me."
  - pm:request-2026-11-26-templates.md "n of N filled"
```

#### legal-template.fill-with-clavia.r.the-repository-is-offered-to-legal-roles · The Repository in the paperclip is offered to Legal roles only
**When** a person opens the paperclip on Use Template, **the system shall** offer a file from the computer to everyone, and the Repository to Legal roles only, each Repository document only when the person may open it (recommended; open).

```rule
id: legal-template.fill-with-clavia.r.the-repository-is-offered-to-legal-roles
ears: event
uses: [legal-template.c.may-create, conv.template-drafting.r.never-reads-what-the-person-cannot-open]
cases: [who-may]
states: []
level: edge
status: removed
decision: none
questions: [q.legal-template-use-template-repository-for-non-legal]
examples: [legal-template.fill-with-clavia.x.priyas-paperclip]
sources:
  - pm:request-2026-11-26-templates.md "with a paperclip (a file from the computer or the Repository) and a send arrow (off until there is text or a file). Enter sends; Shift+Enter is a new line."
```

#### legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files · One fill at a time, and a file Clavia cannot read
**While** Clavia is filling, **the system shall** keep the send arrow off and anything typed in the box, and, for an attached file that is not a PDF, DOC or DOCX or cannot be read, say "<file> could not be read." and fill nothing from it (recommended; open).

```rule
id: legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files
ears: state
uses: [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box]
cases: [same-time, input-while-busy, bad-input]
states: []
level: edge
status: removed
decision: none
questions: [q.legal-template-fill-with-clavia-open-points]
examples: [legal-template.fill-with-clavia.x.priya-sends-twice]
sources:
  - pm:request-2026-11-26-templates.md "While Clavia is working, a typed message is not sent: it stays in the box and the send button is off until the reply ends."
```

#### legal-template.fill-with-clavia.r.what-goes-to-clavia · What goes to the model, and what comes back
**When** a fill runs, **the system shall** send the model only the sentence, the attached file and the names and examples of the template's fields, keep nothing with the model after the fill, and put back into the boxes only values found in what was sent (recommended; open).

```rule
id: legal-template.fill-with-clavia.r.what-goes-to-clavia
ears: event
uses: [legal-template-version.f.fields, legal-template-field.f.example]
cases: [outside, outside-value, outside-must-not-hold]
states: []
level: main
status: removed
decision: none
questions: []
examples: [legal-template.fill-with-clavia.x.priya-fills-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "It never reads anything the person could not open themselves: only the files they give, Repository documents they can see, and published templates."
```

## 3. Examples

```example
id: legal-template.fill-with-clavia.x.a-draft-has-no-use-template
rules: [legal-template.fill-with-clavia.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - "DPA (EU)" is a Draft; Priya is Non-legal and its Commenter
when: Priya opens its row ⋯, then sends a fill for it straight to the server
then:
  - there is no Use Template on the row, and the fill is refused
proof: none
```

```example
id: legal-template.fill-with-clavia.x.priya-fills-the-nda
rules: [legal-template.fill-with-clavia.r.who-may, legal-template.fill-with-clavia.r.the-describe-box, legal-template.fill-with-clavia.r.fills-only-what-is-stated, legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking, legal-template.fill-with-clavia.r.two-values-ask-with-a-card, legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty, legal-template.fill-with-clavia.r.what-goes-to-clavia]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4 with 7 fields; FILL IN reads "0 of 7 filled"
when: Priya types "NDA with Northwind Ltd from 1 Dec 2026, to discuss a reseller deal, confidential for 3 years, English law" and presses Enter
then:
  - Counterparty reads Northwind Ltd, Effective date 1 Dec 2026, Purpose "to discuss a reseller deal", Confidentiality period 3 years, Governing law English law
  - Clavia says "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."
  - FILL IN reads "5 of 7 filled", and the wording shows the five values in every place of their fields
proof: none
```

```example
id: legal-template.fill-with-clavia.x.an-empty-box-sends-nothing
rules: [legal-template.fill-with-clavia.r.the-describe-box]
case: empty-input
states: []
given:
  - the describe box is empty and nothing is attached
when: Priya presses Enter
then:
  - the arrow is off and nothing is sent
proof: none
```

```example
id: legal-template.fill-with-clavia.x.priya-typed-the-counterparty
rules: [legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking]
case: changed-while-open
states: []
given:
  - Priya typed "Northwind Group plc" in the Counterparty box
when: she sends "NDA with Northwind Ltd for 3 years"
then:
  - Clavia asks before changing Counterparty, offering Northwind Group plc and Northwind Ltd; the box keeps "Northwind Group plc" until she picks
  - Confidentiality period, empty before, is filled with 3 years at once
proof: none
```

```example
id: legal-template.fill-with-clavia.x.priya-attaches-last-years-nda
rules: [legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked]
case: time
states: []
given:
  - Priya attaches last year's signed NDA with Northwind Ltd, effective 1 Jan 2025
when: she sends it
then:
  - Counterparty reads Northwind Ltd; Effective date stays empty, and Clavia asks for the effective date
proof: none
```

```example
id: legal-template.fill-with-clavia.x.two-governing-laws
rules: [legal-template.fill-with-clavia.r.two-values-ask-with-a-card]
case: bad-input
states: []
given:
  - Priya's attached term sheet names English law on page 1 and the law of Ireland on page 3
when: she sends it
then:
  - Governing law stays empty, and a card asks which, with English law and the law of Ireland as options
  - she picks English law, and the box reads English law
proof: none
```

```example
id: legal-template.fill-with-clavia.x.nothing-in-the-email
rules: [legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty]
case: figures
states: []
given:
  - FILL IN reads "0 of 7 filled"
when: Priya sends "Please can we get this done soon"
then:
  - Clavia says "I couldn't find any of these fields in what you gave me." and FILL IN still reads "0 of 7 filled"
proof: none
```

```example
id: legal-template.fill-with-clavia.x.priyas-paperclip
rules: [legal-template.fill-with-clavia.r.the-repository-is-offered-to-legal-roles]
case: who-may
states: []
given:
  - Priya is Non-legal; Nora is a Legal Junior
when: each opens the paperclip on Use Template
then:
  - under the recommended answer, Priya is offered her computer only; Nora is offered her computer and the Repository, listing only documents she may open
proof: none
```

```example
id: legal-template.fill-with-clavia.x.priya-sends-twice
rules: [legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files]
case: input-while-busy
states: []
given:
  - Clavia is filling from Priya's first sentence
when: Priya types a second sentence and presses Enter, and then attaches a .png
then:
  - under the recommended answer, the second sentence stays in the box with the arrow off until the fill ends
  - the .png is said to be unreadable with "<file> could not be read." and nothing is filled from it
proof: none
```

## 4. Ripple
None: a fill writes nothing stored; it fills the page's own boxes.

## 5. People part way through
None: a fill changes no template, so nobody in Word or on the template page is reached by it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.fill-with-clavia.k.same-time | same-time | legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files |
| legal-template.fill-with-clavia.k.copy | copy | n/a: a fill copies nothing into a template; it fills the page's boxes |
| legal-template.fill-with-clavia.k.outside | outside | legal-template.fill-with-clavia.r.what-goes-to-clavia |
| legal-template.fill-with-clavia.k.who-may | who-may | legal-template.fill-with-clavia.r.who-may |
| legal-template.fill-with-clavia.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.fill-with-clavia.k.time | time | legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked |
| legal-template.fill-with-clavia.k.changed-while-open | changed-while-open | legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking |
| legal-template.fill-with-clavia.k.input-while-busy | input-while-busy | legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files |
| legal-template.fill-with-clavia.k.empty-input | empty-input | legal-template.fill-with-clavia.r.the-describe-box |
| legal-template.fill-with-clavia.k.deleted-link | deleted-link | q.legal-template-make-a-draft-after-it-is-archived |
| legal-template.fill-with-clavia.k.read-cap | read-cap | n/a: a fill reads the one template's last published version and the one file attached; it lists no rows |
| legal-template.fill-with-clavia.k.outside-value | outside-value | legal-template.fill-with-clavia.r.what-goes-to-clavia |
| legal-template.fill-with-clavia.k.outside-must-not-hold | outside-must-not-hold | legal-template.fill-with-clavia.r.what-goes-to-clavia |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.fill-with-clavia.t.filled-n-of-m | screen.use-template.send | Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory. | the boxes Clavia filled hold only values stated in what was sent; the ones named after Still empty stay empty and become bracketed names in a draft made now | legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty | n/a: no code yet |
| legal-template.fill-with-clavia.t.nothing-found | screen.use-template.send | I couldn't find any of these fields in what you gave me. | no box changes; the person may type the values, or send another sentence or file | legal-template.fill-with-clavia.r.says-what-it-filled-and-what-is-empty | n/a: no code yet |
| legal-template.fill-with-clavia.t.describe-box | screen.use-template.describe-box | Describe the deal, or attach a document | a sentence or one file is read by Clavia to fill the boxes; nothing is saved to the template | legal-template.fill-with-clavia.r.the-describe-box | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-use-template-repository-for-non-legal
blocks: [legal-template.fill-with-clavia.r.the-repository-is-offered-to-legal-roles]
ask: The paperclip on Use Template takes a file from the computer or the Repository. A Non-legal person may use a template but has no Repository of their own. Is the Repository offered to them?
options: [the Repository is offered to Legal roles only; a Non-legal person attaches from the computer (recommended) | it is offered to everyone, listing only documents each may open]
recommended: the Repository is offered to Legal roles only; a Non-legal person attaches from the computer
default_if_no_answer: the Repository is offered to Legal roles only; a Non-legal person attaches from the computer
door: two-way
level: edge
who: [product]
status: answered
answer: closed, not this feature's, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Use Template is the Intake part's as it stands; this page is removed with its rules
```

```question
id: q.legal-template-fill-with-clavia-open-points
blocks: [legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files]
ask: While Clavia fills the boxes, the person types again or presses send; or attaches a file Clavia cannot read. What happens?
options: [one fill at a time: typing stays in the box with the arrow off until the fill ends, as in every Clavia chat; a file that is not a PDF, DOC or DOCX or cannot be read is said to be unreadable and fills nothing (recommended) | a second send cancels the first | any file kind is read, images included, with text recognition]
recommended: one fill at a time: typing stays in the box with the arrow off until the fill ends, as in every Clavia chat; a file that is not a PDF, DOC or DOCX or cannot be read is said to be unreadable and fills nothing
default_if_no_answer: one fill at a time: typing stays in the box with the arrow off until the fill ends, as in every Clavia chat; a file that is not a PDF, DOC or DOCX or cannot be read is said to be unreadable and fills nothing
door: two-way
level: edge
who: [product]
status: answered
answer: closed, not this feature's, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Use Template is the Intake part's as it stands; this page is removed with its rules
```

What goes to the model is settled for the drafting flows by conv.template-drafting.r.what-the-model-is-given
(dec.2026-11-29.the-model-sees-only-what-the-person-may-open); this removed rule waits on nothing.
