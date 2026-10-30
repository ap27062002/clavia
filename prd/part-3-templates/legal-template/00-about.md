---
id: legal-template
kind: thing
title: Legal template
part: part-3-templates
features: [feat.templates-library]
stored_as: legal_template
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal template

## 1. What it is
One approved piece of our own paper, kept as a body of paragraphs with named blanks in it. A blank is written `{{key}}` in a paragraph, and the template's own field list says what each blank is called and which fact about the request fills it. A request names the templates picked for it through `templateIds`, which is why this page exists in a book that does not yet write the Templates part.

It is read in three places and written in none. `Legal Intake | Create Request` reads the live templates to find the standard one for a request's type, `Legal Document | Add` reads one by its key and turns it into a request's first draft, and `Legal Intake | List Templates` hands the live ones to a caller. No automation and no screen writes a template, and the Templates screens work on a list built into the browser instead of on this object; legal-template.conflict.screens-read-another-store is that split.

This page opens `part-3-templates`, and with [feature-templates-library.md](../feature-templates-library.md) and [kinds-legal-template-kind.md](../kinds-legal-template-kind.md) it is the whole of the part. The part has no screens page and this thing has no action, so the feature beside it carries a boundary rather than a journey: its depth is open under q.templates-depth on [features.md](../../part-0-front/features.md).

## 2. Fields
The store declares 9 fields, every one of them optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.f.key | key | `key` | text | no | no | n/a: it is this record's own key, not a pointer | the handle a request and an automation name a template by, like `mutual-nda`. It is the object's one unique key, and it is what `Legal Document \| Add` matches on when it is asked for a template's first draft | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" · be:entities/ENTITY_TYPE/legal_template_0.json:45 "uniqueKey" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:631 "properties_key" |
| legal-template.f.title | title | `title` | text | no | no | n/a: not an id | what the template is called. It becomes the title of the document the first draft is saved as, and the first heading of that draft's own text | be:entities/ENTITY_TYPE/legal_template_0.json:47 "title" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "title = str(tpl.title)" |
| legal-template.f.kind | kind | `kind` | choice | no | no | n/a: not an id | what shape of paper it is: one of four values, whose closed list is on [kinds-legal-template-kind.md](../kinds-legal-template-kind.md). Nothing filters or branches on it; the lister hands it to its caller and that is all | be:entities/ENTITY_TYPE/legal_template_0.json:54 "kind" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:189 "kind: str(p.kind)" |
| legal-template.f.request-type | request type | `requestType` | choice | no | no | n/a: not an id | which kind of legal request this template is for, as one of the seven request types, whose closed list is on [kinds-legal-request-type.md](../../part-4-requests/kinds-legal-request-type.md). The values are stored as the labels, not as the request's own codes. Nothing reads it to pick a template: the one place that needs exactly this fact uses a built-in map of request types to template keys instead, which legal-template.conflict.request-type-is-not-what-picks-one sets out | be:entities/ENTITY_TYPE/legal_template_0.json:80 "requestType" · be:entities/ENTITY_TYPE/legal_template_0.json:89 "NDA" |
| legal-template.f.version | version | `version` | number | no | no | n/a: not an id | which version of the wording this row holds. One number on the row, not a history: the object keeps no earlier version of a template anywhere, so raising this number overwrites what the last one said. The lister hands it to its caller and nothing else reads it | be:entities/ENTITY_TYPE/legal_template_0.json:118 "version" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:189 "version: p.version" |
| legal-template.f.live | live | `live` | bool | no | no | n/a: not an id | true means the template is approved and may be offered. It is the one column anything filters on: both the automation that picks a type's standard template and the lister read only the rows where it is true | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:124 "properties_live" |
| legal-template.f.description | description | `description` | text | no | no | n/a: not an id | a free-text line saying when to reach for this template, kept as a text area. The lister hands it to its caller; nothing else reads it and nothing puts it into a draft | be:entities/ENTITY_TYPE/legal_template_0.json:130 "description" · be:entities/ENTITY_TYPE/legal_template_0.json:133 "textarea" |
| legal-template.f.blocks | paragraphs | `blocks` | list | no | no | n/a: a paragraph's `id` is its own handle inside this row, and names no other record | the wording, in order: one item per paragraph, each with its own handle, a tag saying what it is, and the words themselves. A tag of `h1`, `h2` or `h3` makes the words a heading of that depth in the draft; anything else makes them a plain paragraph. `{{key}}` anywhere in the words is a blank the field list names | be:entities/ENTITY_TYPE/legal_template_0.json:136 "blocks" · be:entities/ENTITY_TYPE/legal_template_0.json:138 "Paragraphs" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "t ==~ /h[1-3]/" |
| legal-template.f.field-list | fields | `fieldList` | list | no | no | n/a: a field's `from` names a property of the request by name, not a record by id | one item per blank in the wording: the blank's key, the label a person reads where it is unfilled, and which fact about the request fills it. Four facts can be filled today — the counterparty's name, the counterparty's address, the request's purpose and its governing law — and a blank naming anything else is left as its own label in square brackets for somebody to fill in by hand | be:entities/ENTITY_TYPE/legal_template_0.json:156 "fieldList" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "vals[str(f.key)] = [label: str(f.label), value: facts[str(f.from)]]" |

## 3. States
One stored field holds a state. `live` says whether the template may be offered at all. The enters-by and leaves-by cells are `n/a` on both rows for the same reason: nothing in this app writes a template, so nothing moves one between the two.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template.s.live | Live | the template is approved, and both the first-draft pick and the lister will offer it | `live = true` | n/a: nothing in this app writes a template, so no action puts a row into this state. Who is meant to was deferred to the Templates chapter on 2026-10-30 under q.legal-template-who-writes-one, so this cell records that nothing does it today and claims nothing about who will; legal-template.conflict.screens-read-another-store holds the two lists | n/a: nothing in this app writes a template, so no action takes a row out of this state | no | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| legal-template.s.not-live | Not live | the template is not approved, and no reader will offer it: both readers filter on the column being true, so a row with it false or missing is invisible to the whole app | `live = false`, or the column left empty | n/a: nothing in this app writes a template, and a row seeded without the column is in this state from the start | n/a: nothing in this app writes a template | no | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:124 "properties_live" |

## 4. Part-way states
None: a template holds nobody part way through anything. It is read at the moment a draft is made and nothing waits on it.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a template, and this thing has no action page that could own a part-way row.

## 6. Links it stores
None: a template stores no id of any other record. Two of its columns hold handles that are not links. A paragraph's `id` is its own handle inside this row, used to replace that paragraph's words in the editable doc. A field's `from` names a property of the request by name, like `counterpartyName` or `governingLaw`, so it points at a shape and not at a row.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-request.l.templates | [legal-request](../../part-4-requests/legal-request/00-about.md) | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.templates | keep | a template row is read for its key and its live flag and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it is a document of its own | n/a: the template row itself is not touched | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.legal-intake-update-draft (Make and fill the assistant's draft request in a chat) | legal-request.l.templates | keep | no template row is touched, read or checked; the keys the turn sends are stored as they come, and a key that names no template is stored just the same | legal-request.legal-intake-update-draft.r.only-this-turn-is-written-and-a-value-it-cannot-read-is-reported | [open](../../answers/legal-request-legal-intake-update-draft.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: a condition is a test several rules share, and this page holds no rule, because no action in the inventory writes a template.

## 9. Always-true rules
None: nothing in this app creates, changes or deletes a template, so there is no behaviour of this thing to write down. What the three readers do with a template belongs to their own actions: making a first draft from one is `Legal Document | Add`, which is a not-written row on [features.md](../../part-0-front/features.md) whose page is owed under [dec.2026-10-30.intake-documents-back-in](../../decisions/dec.2026-10-30.intake-documents-back-in.md), and picking a type's standard template is part of `Legal Intake | Create Request`, whose page is in part-9-settings.

## 10. Actions
No action in the inventory writes this object, so every verb is `n/a`. The three automations that read a template are named where they matter above; a reader is not an action on the thing it reads.

| verb | action | source |
|---|---|---|
| create | n/a: nothing in the app or in any automation creates a template; the rows that exist were seeded, and legal-template.conflict.screens-read-another-store asks who is meant to write one | be:entities/ENTITY_TYPE/legal_template_0.json:224 "referenceKeys" |
| update | n/a: nothing writes a template's wording, its fields or its live flag | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" |
| delete | n/a: nothing deletes a template; the object declares no removed flag and no automation touches a row | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" |
| archive | n/a: a template has no archive; `live` set false is what takes one out of use, and nothing writes that either | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| restore | n/a: nothing archives a template, so nothing restores one | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| move | n/a: a template belongs to the workspace and moves nowhere | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" |
| copy | n/a: nothing copies a template; its key is unique, so a copy would need a key of its own and nothing hands one out | be:entities/ENTITY_TYPE/legal_template_0.json:45 "uniqueKey" |
| merge | n/a: templates are never merged | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" |
| publish a version | n/a: the object keeps one version number on the row and no earlier version anywhere, so there is nothing to publish from and nothing to publish to | be:entities/ENTITY_TYPE/legal_template_0.json:118 "version" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template.history.none | n/a: no action in this book writes a template, so no action of this app's writes a history row about one | n/a: the object is marked auditable, so the platform keeps its own trail of writes to it, and this book defines no record of its own for a template's history. Nothing in the app writes a template, so that trail has nothing in it from this app | n/a: nothing in this app writes a template, so no field of one is copied anywhere | n/a: a template names no person and no other record, so no name on it could become unreadable | n/a: whatever the platform keeps is kept on the platform's own terms, which this book does not set | be:entities/ENTITY_TYPE/legal_template_0.json:186 "auditable" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template.keep.for-ever | A template is kept as long as the workspace: nothing sweeps one away on a timer and nothing deletes one, because no action in this app writes the object at all. There is nothing on a template to erase: every column holds our own paper — a key, a title, a kind, a request type, a version number, a flag, a description, the paragraphs and the named blanks — and not one of them holds anything about a person, so no field on this page is marked personal and no request to be forgotten reaches this record. A draft made from a template does hold a person's details, and where those are kept is legal-document.keep.for-ever. | n/a: no duty on the goals page names a template | be:entities/ENTITY_TYPE/legal_template_0.json:17 "An approved template a request's first draft is filled from" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-template.conflict.screens-read-another-store | the store has a template object with nine columns, three readers behind it, and a lister automation whose whole job is to hand the live templates to whoever asks | the Templates screens, and the template picker on the request form, read a list compiled into the browser from the reference app's seed, filter it on a status of `live` of its own, and edit, duplicate and delete rows in browser memory. Nothing in the app calls the lister, and nothing anywhere writes the stored object, so the templates a person maintains and the templates a draft is made from are two different lists | deferred to the Templates chapter on 2026-10-30, to be settled there rather than from the Intake side; q.legal-template-who-writes-one carries the deferral. This book records both lists and picks neither, and the consequence the PM accepted meanwhile is on that question: pm:answers.md:73 "a template added on the Templates screen can never reach a draft, and the browser list is per-person and per-device". **The deferral was escalated the same day and confirmed as a deferral**, so this row has not moved and was not left unexamined either; the round trip, and the senior lead's two opposite answers that it resolved, are set out on that question under dec.2026-10-30.the-senior-lead-is-the-final-word | fe:clavia/data/templateStore.ts:15 "templates: SEED_TEMPLATES," · fe:clavia/intake/RequestForm.tsx:60 "all.filter((t) => t.status === 'live')" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:189 "return [templates: rows.sort { str(it.title) }]" |
| legal-template.conflict.request-type-is-not-what-picks-one | the object declares a Request type column with the seven request types in it, which says a template is for one kind of legal work, and that is exactly the fact needed to offer the right template for a request | the automation that picks a type's standard template when nobody chose one never reads the column. It reads the request's own type and some words off the ask, and turns them into a template key with a map written into the automation itself, then checks only that the key is among the live ones. So adding a template for a request type changes nothing until somebody edits that map | q.legal-template-request-type-picks-nothing | be:entities/ENTITY_TYPE/legal_template_0.json:80 "requestType" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:963 "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }" |

## 14. Open questions

```question
id: q.legal-template-who-writes-one
blocks: [legal-template.conflict.screens-read-another-store, legal-template.s.live, legal-template.s.not-live, legal-template.f.live]
ask: Templates are maintained on screens that keep their own list inside the browser, and drafts are made from a stored object nothing writes. One of the two has to become the record. Which is the template library, and who may change it?
options: [the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes; the browser list stays the library and the stored object goes, with a draft made from whatever the screens hold at the time; both stay, with the stored object as the approved copy that drafts read and the screens as a place to draft a new template before it is approved]
recommended: the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with the senior lead, Abhishek Singh, asked to confirm the deferral
status: answered
answer: deferred, and deferred to a named place — pm:answers.md:73 "deferred to the Templates chapter (part-3-templates), to be settled there rather than from the Intake side". The Templates chapter is this part, part-3-templates, which was opened by the Intake re-point rather than by a run of its own; the answer will be given there, with the Templates screens read off the files. None of the three options was taken and none is recommended here: pm:answers.md:73 "the book records both and picks neither". Both lists, in the PM's own words: pm:answers.md:73 "the Templates screens keep their own list inside the browser, and drafts are built from a stored legal_template record that nothing writes". legal-template.conflict.screens-read-another-store holds them side by side. The consequence of waiting was put and taken: pm:answers.md:73 "The consequence was put to the PM and accepted for now" — pm:answers.md:73 "a template added on the Templates screen can never reach a draft, and the browser list is per-person and per-device". **This deferral was escalated on 2026-10-30 and came back a deferral, so it is one two decision-makers have now examined rather than a gap nobody looked at.** The new Intake spec treats live templates as one library a requester picks from and a draft is built from, which is a position on this very question, so it went to the senior lead with the other spec conflicts. He answered it twice, in opposite directions: once as pm:ruling-2026-10-30-abhishek.md:32 "for Templates -> Stick with Apoorva's verdict", and once as pm:ruling-2026-10-30-abhishek.md:39 "Object is the library". A later message the same day resolved his own contradiction back to hers — pm:ruling-2026-10-30-abhishek.md:47 "accept apoorva's stance in all except for docusign one" — and her stance is the deferral quoted above. **That later word governs, under dec.2026-10-30.the-senior-lead-is-the-final-word, and it is also the more conservative of the two:** a deferral asserts nothing, where naming the library would close a one-way door on a point his own two answers disagreed about. He has been told plainly that it reverses his "Object is the library" and asked to say so if he meant that to stand. Until he does, this question sits exactly where Apoorva left it and not one rule, state or scope row of this book moved on it
```

```question
id: q.legal-template-request-type-picks-nothing
blocks: [legal-template.conflict.request-type-is-not-what-picks-one, legal-template.f.request-type, legal-template.f.kind]
ask: A template says which request type it is for, and the code that picks a standard template for a request type ignores it and uses a map of types to template keys written into the automation. Which should decide?
options: [the column decides: the pick reads the live templates for the request's type and the map in the automation goes, so adding a template is enough to have it offered; the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it; the column decides and the map stays as the tie-break, for a type with more than one live template]
recommended: the column decides: the pick reads the live templates for the request's type and the map in the automation goes, so adding a template is enough to have it offered
default_if_no_answer: the map decides, which is what happens today, and the column stays unread
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
