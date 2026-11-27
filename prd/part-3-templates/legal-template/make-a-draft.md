---
id: legal-template.make-a-draft
kind: action
thing: legal-template
verb: domain
title: Create a draft document from a template
feature: feat.use-template.scope.create-draft
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.create-draft]
started_by: []
touches: []
writes_fields: [legal-template.f.drafts-made]
writes_history: [kind.legal-template-activity.draft-made]
edits_kinds: []
reads: [legal-template-version, legal-request]
ours: no-code-yet
status: removed
old_ids: []
---

# Create a draft document from a template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-make-a-draft.md](../../answers/legal-template-make-a-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record. Its `started_from`, screen.template-page.create-draft, is a live control that now starts chat-thread.seed only, not this action.

What follows is the page as it stood before.

On Use Template, **Create Draft** makes a document from the template's last published version with the
values in the boxes, empty fields left as their bracketed names. Started from an Intake request, the
draft becomes the request's next document version and the person goes back to the request, by Intake's
rules (legal-document.add). Started from the list, a new chat opens with the draft beside it as a
document, saved in History and downloadable, and Clavia says what was filled and what is still empty
(chat-thread.seed). Either way the template's Drafts made goes up by one and its Activity says who made
a draft for whom; its Last updated does not change. The values typed are cleared once the draft is
made. Nothing of it is built (`ours: no-code-yet`).

The chat job "Template + precedent" (kind.chat-job.draft-from-a-template) sends an ask in a chat, not a
press of Create Draft; what Clavia does with it is chat-thread.r.a-template-draft-ask-sent-in-a-chat
(q.chat-thread-a-template-draft-ask-in-a-chat). Its one start here stays Create Draft on Use Template.

## 2. Rules

#### legal-template.make-a-draft.r.who-may · Everyone who may use the template may make a draft
**The system shall** offer Create Draft on Use Template to everyone who may use the template, and refuse it for anyone else, or for a template that is no longer offered.

```rule
id: legal-template.make-a-draft.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-use, legal-template.c.is-offered]
cases: [who-may]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.a-call-for-a-draft-template, legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Use Template · Everyone who can see a published template"
  - pm:request-2026-11-26-templates.md "Row ⋯ → **Use Template** — **Published templates only**, always from the **published version**."
```

#### legal-template.make-a-draft.r.empty-fields-stay-bracketed · A draft may be made with fields still empty
**When** a person presses Create Draft with some boxes still empty, **the system shall** make the draft all the same, each empty field standing in it as its name in brackets (legal-template-field.r.an-empty-field-stays-as-its-bracketed-name).

```rule
id: legal-template.make-a-draft.r.empty-fields-stay-bracketed
ears: event
uses: [legal-template-field.r.an-empty-field-stays-as-its-bracketed-name, legal-template-version.f.fields]
cases: [empty-input]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list]
sources:
  - pm:request-2026-11-26-templates.md "Allowed with fields still empty; they stay as their bracketed names in the draft."
```

#### legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version · From a request, the draft is the request's next document version
**When** Create Draft is pressed on a Use Template page started from an Intake request ("Draft from <template>"), **the system shall** make the draft the request's next document version, by Intake's rules (legal-document.add), and take the person back to the request.

```rule
id: legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version
ears: event
uses: [legal-document.add, legal-template-version.c.is-the-last-published]
cases: [link]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.roger-drafts-for-lr-0412]
sources:
  - pm:request-2026-11-26-templates.md "**Started from a request:** the draft becomes the request's next document version and the person goes back to the request (Intake's rules)."
  - pm:request-2026-11-26-templates.md "From an Intake request, its first-pass "
```

How the request's own details fill the blanks before the page opens is part-4's
(legal-document.add.r.blanks-fill-from-the-request-by-meaning).

#### legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft · From the list, a new chat holds the draft
**When** Create Draft is pressed on a Use Template page started from the list, **the system shall** open a new chat with the draft beside it as a document, saved in History and downloadable, in which Clavia says what was filled and what is still empty and offers next steps (chat-thread.seed).

```rule
id: legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft
ears: event
uses: [chat-thread.seed, legal-template-version.c.is-the-last-published]
cases: [link]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list]
sources:
  - pm:request-2026-11-26-templates.md "**Started from the list:** a new chat opens with the draft as a document beside it, saved in History and downloadable. Clavia says what was filled and what is still empty, and offers next steps."
```

#### legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays · Drafts made goes up by one, and Last updated stays
**When** a draft is made, **the system shall** add one to the template's Drafts made, write the Activity line "<person> made a draft for <counterparty>", and leave its Last updated as it was.

```rule
id: legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays
ears: event
uses: [legal-template.f.drafts-made, legal-template.f.last-updated, legal-template.r.last-updated-moves-on-every-change-and-never-on-use]
cases: [numeric-range, same-time]
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list, legal-template.make-a-draft.x.two-drafts-at-once]
sources:
  - pm:request-2026-11-26-templates.md "The template's **Drafts made** goes up by one and its Activity says "
  - pm:request-2026-11-26-templates.md "made a draft for <counterparty>"
  - pm:request-2026-11-26-templates.md "Its Last updated does not change."
```

Drafts made starts at 0 when a template is made or cloned, goes up by one per draft and never down, and
has no cap; two drafts made at the same moment count two. What the line keeps of the counterparty is
legal-template.conflict.the-draft-made-line-keeps-a-counterparty.

#### legal-template.make-a-draft.r.the-typed-values-are-cleared · The values typed are cleared once the draft is made
**When** a draft is made, **the system shall** clear every value typed or filled on the Use Template page, so the next draft starts from empty boxes.

```rule
id: legal-template.make-a-draft.r.the-typed-values-are-cleared
ears: event
uses: [legal-template-version.f.fields]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list]
sources:
  - pm:request-2026-11-26-templates.md "The values typed are cleared once the draft is made."
```

#### legal-template.make-a-draft.r.no-longer-available · A template archived or deleted while Use Template is open
**If** the template is archived or deleted while its Use Template page is open, **then the system shall** refuse Create Draft with "This template is no longer available.", make no document and keep the values on the page (recommended; open).

```rule
id: legal-template.make-a-draft.r.no-longer-available
ears: unwanted
uses: [legal-template.c.is-offered]
cases: [deleted-link, changed-while-open]
states: [legal-template.s.archived]
level: edge
status: removed
decision: none
questions: [q.legal-template-make-a-draft-after-it-is-archived]
examples: [legal-template.make-a-draft.x.roger-archives-while-priya-fills]
sources:
  - pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)."
```

#### legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty · A new version while the page is open, a draft that fails, and no counterparty
**When** a new version is published while Use Template is open, a draft cannot be made, or the template has no Counterparty value, **the system shall** make the draft from the version the page shows, add nothing to Drafts made and keep the values when the draft fails, and write "made a draft" with no name when no counterparty was given (recommended; open).

```rule
id: legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty
ears: event
uses: [legal-template.f.drafts-made, legal-template-version.f.number]
cases: [changed-while-open, part-done, call-fails, empty-input]
states: [legal-template.s.published]
level: edge
status: removed
decision: none
questions: [q.legal-template-make-a-draft-open-points]
examples: [legal-template.make-a-draft.x.v5-published-while-priya-fills, legal-template.make-a-draft.x.the-chat-cannot-be-made]
sources:
  - pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes."
```

## 3. Examples

```example
id: legal-template.make-a-draft.x.a-call-for-a-draft-template
rules: [legal-template.make-a-draft.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - "DPA (EU)" is a Draft, never published; Priya is its Commenter
when: Priya sends Create Draft for it straight to the server
then:
  - it is refused, no document is made, and its Drafts made stays 0
proof: none
```

```example
id: legal-template.make-a-draft.x.priya-makes-a-draft-from-the-list
rules: [legal-template.make-a-draft.r.who-may, legal-template.make-a-draft.r.empty-fields-stay-bracketed, legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft, legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays, legal-template.make-a-draft.r.the-typed-values-are-cleared]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, Drafts made 12, last updated 24 Sep; Priya opened Use Template from its row ⋯ and filled 5 of its 7 boxes, Counterparty Northwind Ltd; Our signatory is empty
when: on 3 Nov Priya presses Create Draft
then:
  - a new chat opens with the draft beside it; the draft reads "[Our signatory]" where the signatory goes, and Clavia says what was filled and what is still empty
  - read back: Priya goes back to Templates; the row reads Drafts made 13 and Last updated 24 Sep; its Activity's top line reads "Priya made a draft for Northwind Ltd"; History lists the new chat; Use Template on the row opens with empty boxes
proof: none
```

```example
id: legal-template.make-a-draft.x.roger-drafts-for-lr-0412
rules: [legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version]
case: link
states: [legal-template.s.published]
given:
  - request LR-0412 holds document v2; Roger Bennett opened "Draft from Mutual NDA (UK)" from its first pass, and the page reads "‹ LR-0412"
when: Roger presses Create Draft
then:
  - the draft becomes LR-0412's document v3, by Intake's rules, and Roger is back on LR-0412
  - read back: Roger reloads LR-0412; its document shows v3, made from the template, and v2 is kept
proof: none
```

```example
id: legal-template.make-a-draft.x.two-drafts-at-once
rules: [legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays]
case: same-time
states: [legal-template.s.published]
given:
  - "Vendor MSA" has Drafts made 4
when: Priya and Nora each press Create Draft in the same second
then:
  - two drafts are made
  - read back: the list reads Drafts made 6, and Activity has two "made a draft" lines
proof: none
```

```example
id: legal-template.make-a-draft.x.roger-archives-while-priya-fills
rules: [legal-template.make-a-draft.r.no-longer-available]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Priya has Use Template open on "SaaS MSA" with 4 boxes filled
when: Roger archives "SaaS MSA", the message goes, and Priya presses Create Draft
then:
  - under the recommended answer, Create Draft is refused with "This template is no longer available.", no chat opens, and her 4 values stay on the page
proof: none
```

```example
id: legal-template.make-a-draft.x.v5-published-while-priya-fills
rules: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty]
case: changed-while-open
states: [legal-template.s.published]
given:
  - Priya opened Use Template on "SaaS MSA" at v4; Roger then publishes v5, which changes clause 6
when: Priya presses Create Draft
then:
  - under the recommended answer, the draft is v4's wording, as her page showed
  - read back: Priya opens the draft beside the new chat; clause 6 reads as v4's
proof: none
```

```example
id: legal-template.make-a-draft.x.the-chat-cannot-be-made
rules: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty]
case: call-fails
states: [legal-template.s.published]
given:
  - "Vendor MSA" has Drafts made 4; Priya fills 3 boxes
when: she presses Create Draft and the new chat cannot be made
then:
  - under the recommended answer, she is told the draft was not made and her 3 values stay
  - read back: the list still reads Drafts made 4, and Activity has no new line
proof: none
```

## 4. Ripple
None: a draft writes the count and the Activity line on the template; the document it makes is a
document of the request or the chat, and no link of the template is touched.

## 5. People part way through
None: making a draft reads the last published version; a person in Word works on the draft of the
template, which the document does not come from.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.make-a-draft.k.same-time | same-time | legal-template.make-a-draft.x.two-drafts-at-once |
| legal-template.make-a-draft.k.copy | copy | n/a: the document is drafted from the template, not a copy of the template record; it is a document of its own |
| legal-template.make-a-draft.k.outside | outside | n/a: the draft is made inside the app, in a request or a chat; nothing is sent out |
| legal-template.make-a-draft.k.who-may | who-may | legal-template.make-a-draft.r.who-may |
| legal-template.make-a-draft.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.make-a-draft.k.time | time | n/a: the draft is made at the press; a precedent's effective date is handled when filling (legal-template.fill-with-clavia.r.a-precedents-effective-date-is-asked) |
| legal-template.make-a-draft.k.part-done | part-done | legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty |
| legal-template.make-a-draft.k.call-fails | call-fails | legal-template.make-a-draft.x.the-chat-cannot-be-made |
| legal-template.make-a-draft.k.changed-while-open | changed-while-open | legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty |
| legal-template.make-a-draft.k.empty-input | empty-input | legal-template.make-a-draft.r.empty-fields-stay-bracketed |
| legal-template.make-a-draft.k.deleted-link | deleted-link | legal-template.make-a-draft.r.no-longer-available |
| legal-template.make-a-draft.k.read-cap | read-cap | n/a: it reads one template's last published version and, from a request, the one request |
| legal-template.make-a-draft.k.numeric-range | numeric-range | legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.make-a-draft.t.create-draft | screen.template-page.create-draft | Create Draft | removed: this live control now starts chat-thread.seed only (the Intake part's, as it stands); as it stood before: from a request, the draft is the request's next document version; from the list, a new chat holds it; Drafts made goes up by one and the boxes are cleared | legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays | n/a: no code yet |
| legal-template.make-a-draft.t.draft-made-line | screen.template-page.create-draft | <person> made a draft for <counterparty> | removed: the control now starts chat-thread.seed only, and this part writes no such line; as it stood before: the template's Activity line for each draft; its Last updated does not move | legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-make-a-draft-after-it-is-archived
blocks: [legal-template.make-a-draft.r.no-longer-available]
ask: The template is archived or deleted while its Use Template page is open. What does Create Draft do?
options: [Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page (recommended) | the draft is still made from the version the page shows | the page closes at once with the message]
recommended: Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page
default_if_no_answer: Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page
door: two-way
level: edge
who: [product]
status: answered
answer: closed, not this feature's, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Use Template is the Intake part's as it stands; this page is removed with its rules
```

Recommended because an archived or deleted template is no longer offered, and Intake's forms say the
same of one picked there (legal-template.r.every-published-template-is-offered-in-intake).

```question
id: q.legal-template-make-a-draft-open-points
blocks: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty]
ask: Three things the request does not say about Create Draft. A new version is published while Use Template is open; the chat or the request's document cannot be made; the template has no Counterparty field, or it is empty. What happens?
options: [the draft is made from the version the page shows; a draft that fails adds nothing to Drafts made and keeps the values; the line reads made a draft with no name (recommended) | the page reloads to the new version before the draft is made | Create Draft is off until Counterparty is filled]
recommended: the draft is made from the version the page shows; a draft that fails adds nothing to Drafts made and keeps the values; the line reads made a draft with no name
default_if_no_answer: the draft is made from the version the page shows; a draft that fails adds nothing to Drafts made and keeps the values; the line reads made a draft with no name
door: two-way
level: edge
who: [product]
status: answered
answer: closed, not this feature's, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Use Template is the Intake part's as it stands; this page is removed with its rules
```
