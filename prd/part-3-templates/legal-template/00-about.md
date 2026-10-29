---
id: legal-template
kind: thing
title: Legal template
part: part-3-templates
features: []
stored_as: legal_template
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal template

## 1. What it is
An approved template a request's first draft is filled from: its paragraphs, with fields in double braces, and the list of those fields. A request names the templates picked for it through `templateIds`, which is why this page exists in a book that does not yet write the Templates part.

Nothing in the export writes a template. `Legal Intake | List Templates` lists them, and `Legal Intake | Create Request` and `Legal Document | Add` read them.

## 2. Fields
The store declares 9 fields, every one optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.f.key | key | `key` | text | no | no | n/a: the template's own handle, not a pointer | the handle a template is known by | be:entities/ENTITY_TYPE/legal_template_0.json:39 "key" |
| legal-template.f.title | title | `title` | text | no | no | n/a: not an id | the template's name | be:entities/ENTITY_TYPE/legal_template_0.json:47 "title" |
| legal-template.f.kind | kind | `kind` | choice | no | no | n/a: not an id | what sort of paper it is; the closed list is kind.legal-template-kind | be:entities/ENTITY_TYPE/legal_template_0.json:54 "kind" |
| legal-template.f.request-type | request type | `requestType` | choice | no | no | n/a: not an id | which type of request it is for; the same seven values as kind.legal-request-type | be:entities/ENTITY_TYPE/legal_template_0.json:80 "requestType" |
| legal-template.f.version | version | `version` | number | no | no | n/a: a version number, not an id | which version of the template this is | be:entities/ENTITY_TYPE/legal_template_0.json:118 "version" |
| legal-template.f.live | live | `live` | bool | no | no | n/a: not an id | true offers the template for new drafts | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| legal-template.f.description | description | `description` | text | no | no | n/a: not an id | what the template is for, in words | be:entities/ENTITY_TYPE/legal_template_0.json:130 "description" |
| legal-template.f.blocks | paragraphs | `blocks` | json | no | no | n/a: keys are id, t and v; id names a paragraph inside this template, not another record | the paragraphs, in order | be:entities/ENTITY_TYPE/legal_template_0.json:136 "blocks" |
| legal-template.f.field-list | fields | `fieldList` | json | no | no | n/a: keys are key, label and from, which name a field and where its value comes from, none an id | the fields the paragraphs fill in | be:entities/ENTITY_TYPE/legal_template_0.json:156 "fieldList" |

## 3. States
None: a template has no status field; `live` is a flag.

## 4. Part-way states
None: a template holds nobody part way through anything.

## 5. Part-way things that reach it
None: no link carries a wait into a template.

## 6. Links it stores
None: a template stores no id of another record. Its paragraph ids name parts of itself.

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
| legal-intake-settings.legal-intake-create-request (Submit a request to legal) | legal-request.l.templates | keep | the templates picked are named on the request and are not changed | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.legal-intake-update-draft (Make and fill the assistant's draft request in a chat) | legal-request.l.templates | keep | the templates named are stored on the draft and are not changed | legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing | [open](../../answers/legal-request-legal-intake-update-draft.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting, and taken out of it when the status leaves Waiting, with a line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no rule about a template is written yet.

## 9. Always-true rules
None: nothing in the export writes a template, and the Templates part is not written.

## 10. Actions
Nothing in the export writes `legal_template`. Every core verb is therefore n/a.

| verb | action | source |
|---|---|---|
| create | n/a: no automation in the export makes a template | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |
| update | n/a: no automation in the export changes a template | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |
| delete | n/a: no automation in the export deletes a template | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |
| archive | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| restore | n/a: nothing takes a template away | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |
| move | n/a: a template belongs to nothing it could move between | be:entities/ENTITY_TYPE/legal_template_0.json:17 "An approved template" |
| copy | n/a: no automation in the export copies a template; a new version is a row with its own version number | be:entities/ENTITY_TYPE/legal_template_0.json:118 "version" |
| merge | n/a: templates are never merged | be:entities/ENTITY_TYPE/legal_template_0.json:17 "An approved template" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template.history.none | n/a: nothing in the export writes a template | none: nothing writes a template, so nothing writes a line about one. The store marks the object auditable, and what the platform's own audit keeps is not read here | none | n/a: nothing is copied | n/a: nothing is written | be:entities/ENTITY_TYPE/legal_template_0.json:186 "auditable" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template.keep.until-the-templates-part | A template stays until someone removes it outside the app; nothing in the export deletes one. It holds no personal value. How templates are kept is written with the Templates part. | n/a: no duty names a template | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |

## 13. Conflicts
None: no two sources disagree about a template.

## 14. Open questions
None: the stored shape is declared in full, and its behaviour is for the Templates part.
