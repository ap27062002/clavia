---
id: legal-template.create
kind: action
thing: legal-template
verb: create
title: Add a template to the library
feature: feat.templates-library.scope.the-stored-record
who_may: [actor.legal-admin]
started_from: [screen.templates-list.new-template]
started_by: []
touches: []
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.kind, legal-template.f.request-type, legal-template.f.description, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.live]
writes_history: []
edits_kinds: [kind.legal-template-kind]
reads: []
status: removed
old_ids: []
---

# Add a template to the library

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-create.md](../../answers/legal-template-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-11-26.** A template is no longer made with a New Template dialog that names a title,
a kind and a request type. New Template opens a menu of three ways, each with Clavia:
legal-template.start-describing, legal-template.start-uploading and legal-template.start-extracting, and any Legal role may use
them (legal-template.c.may-create). The four kinds are replaced by the contract types
(dec.2026-11-26.templates-use-the-contract-types), the live switch by the statuses
(dec.2026-11-26.owner-or-legal-admin-publishes), and a key is still made once for each new template
(legal-template.f.key). The page and its rules are kept for the record.

What follows is the page as it stood before.

Not built yet (`ours: no-code-yet`). A legal admin presses New Template and names a title, a kind
and the request type it is for. The row is written not live: it is a draft until
[update](update.md)'s approve verb says otherwise, the same two-step shape `legal-document`'s
Delete confirms before it runs rather than undoing after — approved before it is offered, not
offered then withdrawn.

## 2. Rules

#### legal-template.create.r.a-new-template-starts-not-live · A new template starts not live
**When** a legal admin creates a template, **the system shall** write it with `live` false and a key generated from the title, and **shall** leave `blocks` and `field-list` empty until the admin fills them on the template's own edit screen.

```rule
id: legal-template.create.r.a-new-template-starts-not-live
ears: event
uses: [legal-template.f.live, legal-template.f.key]
cases: [outside]
states: [legal-template.s.not-live]
status: removed
decision: dec.2026-10-31.legal-template-is-the-library
questions: []
examples: [legal-template.create.x.a-new-template-starts-as-a-draft]
proofs: []
sources:
  - pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes"
```

#### legal-template.create.r.a-key-already-in-use-is-refused · A key already in use is refused
**If** the key generated from the title matches a key already on the object, **the system shall** refuse and ask for a different title, since `legal-template.f.key` is the object's own unique key.

```rule
id: legal-template.create.r.a-key-already-in-use-is-refused
ears: unwanted
uses: [legal-template.f.key]
cases: [outside]
states: []
status: removed
decision: dec.2026-10-31.legal-template-is-the-library
questions: []
examples: [legal-template.create.x.a-duplicate-title-is-refused]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/legal_template_12.json "uniqueKey"
```

#### legal-template.create.r.who-may · Only a legal admin may create a template
**The system shall** offer New Template to a legal admin only, the one role the PM's own answer named.

```rule
id: legal-template.create.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-31.legal-template-is-the-library
questions: [q.legal-template-create-who-else-may]
examples: [legal-template.create.x.a-lawyer-does-not-see-the-control]
proofs: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

## 3. Examples

```example
id: legal-template.create.x.a-new-template-starts-as-a-draft
rules: [legal-template.create.r.a-new-template-starts-not-live]
case: outside
states: [legal-template.s.not-live]
given:
  - Grace, a legal admin, presses New Template
when: she names it "Mutual NDA v2" and picks Agreement and NDA
then:
  - a row is written with key mutual-nda-v2, live false, and empty blocks and field-list
  - no reader offers it yet, because every reader filters on live
proof: none
```

```example
id: legal-template.create.x.a-duplicate-title-is-refused
rules: [legal-template.create.r.a-key-already-in-use-is-refused]
case: outside
states: []
given:
  - a template already exists with key mutual-nda
when: Grace tries to create another one titled "Mutual NDA"
then:
  - the create is refused, naming the key already in use
proof: none
```

```example
id: legal-template.create.x.a-lawyer-does-not-see-the-control
rules: [legal-template.create.r.who-may]
case: who-may
states: []
given:
  - Ana is a lawyer, not a legal admin
when: Ana opens the Templates screen
then:
  - she sees the library, but no New Template control on it
proof: none
```

## 4. Ripple
None: this action touches no link. A new template is a row of its own, naming no request and no
document.

## 5. People part way through
None: a create takes effect in one call and puts nobody into a part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.create.k.same-time | same-time | legal-template.create.r.a-key-already-in-use-is-refused |
| legal-template.create.k.copy | copy | n/a: a create builds a fresh row from what the admin types; it copies nothing from another template |
| legal-template.create.k.outside | outside | legal-template.create.x.a-duplicate-title-is-refused |
| legal-template.create.k.who-may | who-may | legal-template.create.r.who-may |
| legal-template.create.k.time | time | n/a: it takes effect the moment the call runs |
| legal-template.create.k.changed-while-open | changed-while-open | n/a: a create starts a new row; there is nothing open on screen before it exists to go stale |
| legal-template.create.k.input-while-busy | input-while-busy | n/a: not built yet; the busy shape for the New Template dialog is not asked here |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.create.t.new-template | screen.templates-list.new-template | "New Template" | not built yet: today it writes to the browser-only list, under legal-template.conflict.screens-read-another-store | legal-template.create.r.a-new-template-starts-not-live | no, not yet — see `ours: no-code-yet` above |

## 8. Open questions

```question
id: q.legal-template-create-who-else-may
blocks: [legal-template.create.k.who-may]
ask: The PM's own answer names "a legal admin" as who approves a template. It does not say whether a lawyer may also create or edit one before approval, only that a legal admin approves. Is template authoring legal-admin-only, or may a lawyer draft one for a legal admin to approve?
options: [legal admin only, for both authoring and approval, read literally (recommended); a lawyer may create and edit a draft; only a legal admin may approve it (make it live)]
recommended: legal admin only, for both authoring and approval, read literally
default_if_no_answer: legal admin only, for both authoring and approval, read literally
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred — pm:answers.md "that we will take up later". The recommended option stood in the meantime, since it was already the default and this is a two-way door: legal admin only, for both authoring and approval, read literally. Taken up on 2026-11-26 by Hitansh Chandra: any Legal role creates a template, in any of the three ways, and the owner or a Legal Admin publishes it — pm:request-2026-11-26-templates.md "3.2 Roles: Create (New Template, any way) · Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template". This page is removed; legal-template.c.may-create holds the answer
```
