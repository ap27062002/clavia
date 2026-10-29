---
id: legal-request.legal-intake-update-draft
kind: action
thing: legal-request
verb: domain
title: Make and fill the assistant's draft request in a chat
who_may: [actor.clavia]
started_from: [actor.clavia]
started_by: []
touches: [legal-request.l.draft-case, legal-request.l.templates]
writes_fields: [legal-request.f.title, legal-request.f.status, legal-request.f.stage, legal-request.f.source, legal-request.f.received, legal-request.f.draft-case-id, legal-request.f.submitter, legal-request.f.followers, legal-request.f.linked-to, legal-request.f.sources, legal-request.f.missing, legal-request.f.ready, legal-request.f.last-activity-at, legal-request.f.open-comments, legal-request.f.signed-count, legal-request.f.portal-token, legal-request.f.type, legal-request.f.detail, legal-request.f.purpose, legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.urgent, legal-request.f.needed-by, legal-request.f.counterparty, legal-request.f.counterparty-name, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.contact, legal-request.f.template-ids]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Make and fill the assistant's draft request in a chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-legal-intake-update-draft.md](../../answers/legal-request-legal-intake-update-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Intake | Update Draft` is the assistant's update_draft tool. On its first call in a chat it makes a draft request; on every call it stores what the assistant learned, with where each fact came from, works out what is still missing for the type, and names the chat after the request. Clavia starts it, not a screen control. A draft goes to legal through legal-intake-settings.legal-intake-create-request.

It writes no thread line. It replaced the retired check-details page under chg.2026-10-29.intake-moves-to-legal-objects, because working out what is missing now happens here.

## 2. Rules

#### legal-request.legal-intake-update-draft.r.one-draft-per-chat · The first call makes one draft for the chat
**When** the assistant first stores a fact in a chat that has no draft, **the system shall** make a draft request for that chat, from the signed-in person, with the source chat and only the type missing; **if** no chat is given, **then it shall** refuse.

```rule
id: legal-request.legal-intake-update-draft.r.one-draft-per-chat
ears: complex
uses: [legal-request.f.status, legal-request.f.draft-case-id, legal-request.f.submitter, legal-request.f.missing]
cases: [outside]
states: [legal-request.s.draft]
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.ana-starts-a-chat]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:579 "status: 'draft', stage: 0"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:579 "which draft? give requestId"
```

#### legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing · Each call stores the facts it is given and works out what is missing
**When** facts are stored, **the system shall** keep only the fields it knows, refuse a value it cannot read, record where each fact came from, and set the missing list and whether the draft is ready from the type's details in the settings row, or the built-in list when the row names none; **if** the draft has already gone to legal, **then it shall** refuse.

```rule
id: legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing
ears: complex
uses: [legal-request.f.sources, legal-request.f.missing, legal-request.f.ready, legal-intake-settings.f.details-by-type]
cases: [outside]
states: [legal-request.s.draft]
status: today
decision: none
questions: []
examples: [legal-request.legal-intake-update-draft.x.ana-starts-a-chat]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:922 "set.missing = n.missing"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:922 "l ?: (DEFAULT_DETAILS[type] ?: [])"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:922 "already submitted as "
```

#### legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list · A check that could check nothing leaves the stored list alone
**If** the request's type has no list of details, or the settings cannot be read, **then the system shall** leave the stored missing list as it found it and say that nothing was checked. Today a type with no list stores an empty missing list, which reads as nothing outstanding.

```rule
id: legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list
ears: unwanted
uses: [legal-request.f.missing]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.legal-intake-update-draft.x.nothing-could-be-checked]
proofs: []
sources:
  - pm:answers.md:19 "leave the stored list alone when nothing could be checked, and say on screen that nothing was checked"
```

## 3. Examples

```example
id: legal-request.legal-intake-update-draft.x.ana-starts-a-chat
rules: [legal-request.legal-intake-update-draft.r.one-draft-per-chat, legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing]
case: outside
states: [legal-request.s.draft]
given:
  - Ana opens the assistant and asks for an NDA with Birch Labs
when: the assistant stores the type NDA and the counterparty Birch Labs
then:
  - one draft is made for the chat, from Ana, with the source chat
  - its title becomes Birch Labs — NDA, and each fact records that it came from the chat
  - the missing list is what the NDA's details still lack, and the draft is ready when nothing on it blocks
proof: none
```

```example
id: legal-request.legal-intake-update-draft.x.nothing-could-be-checked
rules: [legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list]
case: outside
states: []
given:
  - a draft has two details stored as missing, and its type has no list of details
when: the assistant stores another fact
then:
  - the two details are still stored as missing
  - the assistant is told nothing was checked, which is not the same as nothing missing
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.legal-intake-update-draft~legal-request.l.draft-case | legal-request.l.draft-case | keep | the chat case is kept, and its subject is set to the draft's title | legal-request.legal-intake-update-draft.r.one-draft-per-chat | today | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:1103 "service_hub_case" |
| legal-request.legal-intake-update-draft~legal-request.l.templates | legal-request.l.templates | keep | the templates named are stored on the draft and are not changed | legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing | today | see legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing |

## 5. People part way through
None: a draft holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.legal-intake-update-draft.k.same-time | same-time | q.legal-request-update-draft-same-time |
| legal-request.legal-intake-update-draft.k.copy | copy | n/a: no automation copies a draft |
| legal-request.legal-intake-update-draft.k.outside | outside | legal-request.legal-intake-update-draft.x.ana-starts-a-chat |
| legal-request.legal-intake-update-draft.k.who-may | who-may | q.legal-request-update-draft-who-may |
| legal-request.legal-intake-update-draft.k.time | time | n/a: a fact is stored at once and nothing about a draft falls due |
| legal-request.legal-intake-update-draft.k.part-done | part-done | q.legal-request-update-draft-same-time |

## 7. Screen text that must match
None: no screen control starts it. The draft the assistant pushes beside the chat is thrown away by the chat screen today (fe:clavia/assistant/AssistantScreen.tsx:61 "fires and pushes a canvas with").

## 8. Open questions

```question
id: q.legal-request-update-draft-same-time
blocks: [legal-request.legal-intake-update-draft.k.same-time, legal-request.legal-intake-update-draft.k.part-done]
ask: `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then names the chat after it, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to name the chat leaves the chat with an old name. What should happen?
options: [one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix (recommended); the second call is refused while the first runs; nothing: two drafts in one chat are accepted]
recommended: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
default_if_no_answer: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-request-update-draft-who-may
blocks: [legal-request.legal-intake-update-draft.k.who-may]
ask: `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. Who may change a draft request?
options: [only the person who started the chat, through the assistant (recommended); anybody in legal as well; anybody signed in, as today]
recommended: only the person who started the chat, through the assistant
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
