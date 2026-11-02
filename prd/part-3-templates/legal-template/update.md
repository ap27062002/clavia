---
id: legal-template.update
kind: action
thing: legal-template
verb: update
title: Edit a template's wording, or approve it
feature: feat.templates-library.scope.the-stored-record
who_may: [actor.legal-admin]
started_from: [screen.templates-list.edit-template, screen.templates-list.publish]
started_by: []
touches: []
writes_fields: [legal-template.f.title, legal-template.f.kind, legal-template.f.request-type, legal-template.f.description, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.live]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Edit a template's wording, or approve it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-update.md](../../answers/legal-template-update.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Two verbs on one automation, the same split
[legal-document.update](../legal-document/update.md) draws between renaming a document and
renaming a version: **edit** writes any of the template's own fields except `live`, and
**approve** flips `live` on or off and touches nothing else. A legal admin reaches edit on the
template's own screen and approve through Publish (and its reverse, Unpublish).

## 2. Rules

#### legal-template.update.r.editing-does-not-touch-live · Editing a template's wording never changes whether it is live
**When** a legal admin edits a template's title, kind, request type, description, blocks or field list, **the system shall** write only the fields given and **shall not** change `live`, so a live template's current words can be corrected without first taking it out of use and putting it back.

```rule
id: legal-template.update.r.editing-does-not-touch-live
ears: event
uses: [legal-template.f.live]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.legal-template-is-the-library
questions: [q.legal-template-update-editing-a-live-template]
examples: [legal-template.update.x.editing-a-live-template]
proofs: []
sources:
  - pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes"
```

#### legal-template.update.r.approve-sets-live-and-nothing-else · Approve sets live true or false, and writes nothing else
**When** a legal admin presses Publish or Unpublish, **the system shall** write `live` to the given value and **shall** write no other field, so approval is a decision about the words already on the row, not a second chance to change them.

```rule
id: legal-template.update.r.approve-sets-live-and-nothing-else
ears: event
uses: [legal-template.f.live]
cases: [outside]
states: [legal-template.s.live, legal-template.s.not-live]
status: decided
decision: dec.2026-10-31.legal-template-is-the-library
questions: []
examples: [legal-template.update.x.publish-makes-it-live]
proofs: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

#### legal-template.update.r.who-may · Only a legal admin may edit or approve a template
**The system shall** offer editing and Publish/Unpublish to a legal admin only, the same role [create](create.md) is gated to.

```rule
id: legal-template.update.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.legal-template-is-the-library
questions: [q.legal-template-create-who-else-may]
examples: [legal-template.update.x.a-lawyer-does-not-see-publish]
proofs: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

## 3. Examples

```example
id: legal-template.update.x.editing-a-live-template
rules: [legal-template.update.r.editing-does-not-touch-live]
case: outside
states: [legal-template.s.live]
given:
  - "Mutual NDA v2" is live and offered today
when: Grace fixes a typo in one paragraph and saves
then:
  - only blocks is written
  - the template stays live throughout, and is offered with the fixed wording the moment the save lands
proof: none
```

```example
id: legal-template.update.x.publish-makes-it-live
rules: [legal-template.update.r.approve-sets-live-and-nothing-else]
case: outside
states: [legal-template.s.not-live]
given:
  - "Mutual NDA v2" is a draft, not live
when: Grace presses Publish
then:
  - live is set true, and nothing else on the row changes
  - the template is now offered by both readers
  - read back: reopening the Templates list afterward shows "Mutual NDA v2" among the live templates, and the request form's picker now offers it too
proof: none
```

```example
id: legal-template.update.x.a-lawyer-does-not-see-publish
rules: [legal-template.update.r.who-may]
case: who-may
states: []
given:
  - Ana is a lawyer, not a legal admin
when: Ana opens a template's own screen
then:
  - she can read it, but sees no field she can edit and no Publish or Unpublish control
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the one template's own fields.

## 5. People part way through
None: an edit or an approval takes effect in one call and puts nobody into a part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.update.k.same-time | same-time | q.legal-template-update-same-time |
| legal-template.update.k.copy | copy | n/a: editing copies nothing |
| legal-template.update.k.outside | outside | legal-template.update.x.editing-a-live-template |
| legal-template.update.k.who-may | who-may | legal-template.update.r.who-may |
| legal-template.update.k.time | time | n/a: it takes effect the moment the call runs |
| legal-template.update.k.changed-while-open | changed-while-open | n/a: not built yet; the template edit screen's own reload behaviour on a stale read is not asked here |
| legal-template.update.k.input-while-busy | input-while-busy | n/a: not built yet; the busy shape for Publish and for saving an edit is not asked here |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.update.t.edit | screen.templates-list.edit-template | "Edit" | not built yet: today it opens the template's own screen against the browser-only list, under legal-template.conflict.screens-read-another-store | legal-template.update.r.editing-does-not-touch-live | no, not yet — see `ours: no-code-yet` above |
| legal-template.update.t.publish | screen.templates-list.publish | "Publish" | not built yet: today it writes to the browser-only list, under legal-template.conflict.screens-read-another-store | legal-template.update.r.approve-sets-live-and-nothing-else | no, not yet — see `ours: no-code-yet` above |

## 8. Open questions

```question
id: q.legal-template-update-editing-a-live-template
blocks: [legal-template.update.r.editing-does-not-touch-live]
ask: Editing a live template's wording takes effect at once, the same moment it is offered to the next request that reads it. A request already mid-draft from an earlier version of the wording is untouched — only a new first draft reads the current row. Is taking effect immediately, with no "save as a new draft, publish when ready" step, the right shape for a template that is already live and in active use?
options: [yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish (recommended); no: editing a live template should write to a pending copy, leaving the live wording untouched until the edit is itself approved]
recommended: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish
default_if_no_answer: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred to the Templates chapter — pm:answers.md "that we would take up in templates". The recommended option stands in the meantime, since it was already the default and this is a two-way door: takes effect at once, unpublish-edit-republish for staging. Not reopened as part of this pass
```

```question
id: q.legal-template-update-same-time
blocks: [legal-template.update.k.same-time]
ask: Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard?
options: [acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it (recommended); the write should use a conditional update, so the second save refuses instead of silently overwriting; the developers' own judgement, once there is a real multi-user test to run against]
recommended: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it
default_if_no_answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it"
```
