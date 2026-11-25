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

It is read in three places: `Legal Intake | Create Request` reads the live templates to find the standard one for a request's type, `Legal Document | Add` reads one by its key and turns it into a request's first draft, and `Legal Intake | List Templates` hands the live ones to a caller. Under [dec.2026-10-31.legal-template-is-the-library](../../decisions/dec.2026-10-31.legal-template-is-the-library.md) this object is now decided to be the one real library a legal admin writes, through [create](create.md) and [update](update.md), replacing the Templates screens' own browser-only list — decided, not yet built. `Legal Document | Add` already reads it as this page always said it should; the gap this decision closes is on the write side.

This page opens `part-3-templates`, and with [feature-templates-library.md](../feature-templates-library.md) and [kinds-legal-template-kind.md](../kinds-legal-template-kind.md) it is the whole of the part. Its depth is open under q.templates-depth on [features.md](../../part-0-front/features.md), which this pass does not reopen.

## 2. Fields
The store declares 9 fields, every one of them optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.f.key | key | `key` | text | no | no | n/a: it is this record's own key, not a pointer | the handle a request and an automation name a template by, like `mutual-nda`. It is the object's one unique key, and it is what `Legal Document \| Add` matches on when it is asked for a template's first draft | be:entities/ENTITY_TYPE/legal_template_12.json "key" · be:entities/ENTITY_TYPE/legal_template_12.json "uniqueKey" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json "properties_key" |
| legal-template.f.title | title | `title` | text | no | no | n/a: not an id | what the template is called. It becomes the title of the document the first draft is saved as, and the first heading of that draft's own text | be:entities/ENTITY_TYPE/legal_template_12.json "title" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json "title = str(tpl.title)" |
| legal-template.f.kind | kind | `kind` | choice | no | no | n/a: not an id | what shape of paper it is: one of four values, whose closed list is on [kinds-legal-template-kind.md](../kinds-legal-template-kind.md). Nothing filters or branches on it; the lister hands it to its caller and that is all | be:entities/ENTITY_TYPE/legal_template_12.json "kind" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "kind: str(p.kind)" |
| legal-template.f.request-type | request type | `requestType` | choice | no | no | n/a: not an id | decided to come off the object (pm:answers.md:152): the automation's own map of request types to template keys is the one place that decides what is offered, and this column claims a say it does not have. Today it still holds one of the seven request types, whose closed list is on [kinds-legal-request-type.md](../../part-4-requests/kinds-legal-request-type.md), stored as the label rather than the request's own code, and nothing reads it | be:entities/ENTITY_TYPE/legal_template_12.json "requestType" · be:entities/ENTITY_TYPE/legal_template_12.json "NDA" |
| legal-template.f.version | version | `version` | number | no | no | n/a: not an id | which version of the wording this row holds, as the store declares it today: one number, not a history — raising it overwrites what the last one said. Superseded by legal-template.f.versions under dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder; decided, not built. The lister hands it to its caller and nothing else reads it | be:entities/ENTITY_TYPE/legal_template_12.json "version" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "version: p.version" |
| legal-template.f.versions | versions | `versions` | list | no | yes | n/a: the only ids inside a version are the file handles of an outside store, and no thing page in this book stands behind them | personal, because each entry names who made it. not built yet (`ours: no-code-yet`). Every saved version of the template's wording, newest last, each with its number, who made it, the paragraph blocks that version held, a note and a moment — the shape dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder settled, mirroring legal-document.f.versions. The newest entry is what `live` gates: the field keeps meaning "the template's current version may be offered," now pointed at a list instead of a single number | pm:answers.md "real version history, like documents" |
| legal-template.f.live | live | `live` | bool | no | no | n/a: not an id | true means the template is approved and may be offered. It is the one column anything filters on: both the automation that picks a type's standard template and the lister read only the rows where it is true | be:entities/ENTITY_TYPE/legal_template_12.json "live" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "properties_live" |
| legal-template.f.description | description | `description` | text | no | no | n/a: not an id | a free-text line saying when to reach for this template, kept as a text area. The lister hands it to its caller; nothing else reads it and nothing puts it into a draft | be:entities/ENTITY_TYPE/legal_template_12.json "description" · be:entities/ENTITY_TYPE/legal_template_12.json "textarea" |
| legal-template.f.blocks | paragraphs | `blocks` | list | no | no | n/a: a paragraph's `id` is its own handle inside this row, and names no other record | the wording, in order: one item per paragraph, each with its own handle, a tag saying what it is, and the words themselves. A tag of `h1`, `h2` or `h3` makes the words a heading of that depth in the draft; anything else makes them a plain paragraph. `{{key}}` anywhere in the words is a blank the field list names | be:entities/ENTITY_TYPE/legal_template_12.json "blocks" · be:entities/ENTITY_TYPE/legal_template_12.json "Paragraphs" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json "t ==~ /h[1-3]/" |
| legal-template.f.field-list | fields | `fieldList` | list | no | no | n/a: a field's `from` names a property of the request by name, not a record by id | one item per blank in the wording: the blank's key, the label a person reads where it is unfilled, and which fact about the request fills it. A blank is filled from the request path its `from` names (any dotted path on the request), else from the request form's own field under the blank's key; a blank neither of them knows is left as its own label in square brackets for somebody to fill in by hand. Once [reclaim-as-version](reclaim-as-version.md) exists, a version made from an edited Word file re-derives this list from whatever `{{key}}` tokens the edited paragraphs still contain, by the same rule — not built yet (`ours: no-code-yet`) | be:entities/ENTITY_TYPE/legal_template_12.json "fieldList" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json "value: str(at(r, str(f.from))) ?: str(given[k])" |
| legal-template.f.editor-file | editor file | `editorFile` | json | no | yes | legal-template.l.editor-session-users | not built yet (`ours: no-code-yet`). The live editing session on this template: which provider the `editorFile.provider` key names — the closed list is on [kinds-legal-template-editor.md](../kinds-legal-template-editor.md) — the file's id inside the shared library folder (legal-intake-settings.f.template-library-folder), who has it open right now as a list of platform users under `openedBy`, when it was opened, when it was last synced, and whether the connector is live or needs reconnecting. Personal, because it names the people who have the file open. It is not a version: what gets saved when editing stops is a new row in legal-template.f.versions | pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" |

## 3. States
One stored field holds a state. `live` says whether the template may be offered at all.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template.s.live | Live | the template is approved, and both the first-draft pick and the lister will offer it | `live = true` | [update](update.md) (the approve verb), when a legal admin sets it; decided, not built — nothing in this app writes a template yet | [update](update.md) (the approve verb), when a legal admin unsets it; decided, not built | no | be:entities/ENTITY_TYPE/legal_template_12.json "live" |
| legal-template.s.not-live | Not live | the template is not approved, and no reader will offer it: both readers filter on the column being true, so a row with it false or missing is invisible to the whole app | `live = false`, or the column left empty | [create](create.md), since a new template is not approved until a legal admin says so; decided, not built | [update](update.md) (the approve verb); decided, not built | no | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "properties_live" |

## 4. Part-way states
None: a template holds nobody part way through anything. It is read at the moment a draft is made and nothing waits on it.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a template, and this thing has no action page that could own a part-way row.

## 6. Links it stores
Two of its columns hold handles that are not links. A paragraph's `id` is its own handle inside this row, used to replace that paragraph's words in the editable doc. A field's `from` names a property of the request by name, like `counterpartyName` or `governingLaw`, so it points at a shape and not at a row. `legal-template.f.editor-file` is not built yet and adds the one real link below.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template.l.editor-session-users | n/a: the platform's own user table, which is not an object of this app and has no page in this book | `editorFile.openedBy` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a template is never copied | pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add a template to the library](../../answers/legal-template-create.md), [Open a template in Word or Google Docs](../../answers/legal-template-open-in-editor.md), [Reclaim an editor session as a new template version](../../answers/legal-template-reclaim-as-version.md), [Edit a template's wording, or approve it](../../answers/legal-template-update.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-request.l.templates | [legal-request](../../part-4-requests/legal-request/00-about.md) | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.templates | keep | a template row is read for its key and its live flag and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it is a document of its own | n/a: the template row itself is not touched | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.legal-intake-update-draft (Make and fill the assistant's draft request in a chat) | legal-request.l.templates | keep | no template row is written. The live templates are read, up to fifty: the default pick is made only from them, and their blanks are listed for the person to fill. Keys the turn sends are stored as they come, and a key that names no template is stored just the same and simply has no blanks listed | legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported | [open](../../answers/legal-request-legal-intake-update-draft.md) |
| legal-request.submit-slack-form (Submit the Slack or Teams request form and raise the request from it) | legal-request.l.templates | keep | the chosen template is pointed at and never written; its copy becomes the first draft | legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft | [open](../../answers/legal-request-submit-slack-form.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Editor connector (outside) (`actor.editor-connector`) | legal-template.reclaim-as-version | [open](../../answers/legal-template-reclaim-as-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: a condition is a test several rules share, and this page holds no rule, because no action in the inventory writes a template.

## 9. Always-true rules
None of its own: the thing's behaviour now lives on its action pages — [create](create.md), [update](update.md), [open-in-editor](open-in-editor.md) and [reclaim-as-version](reclaim-as-version.md) — each decided, not built. What the three existing readers do with a template still belongs to their own actions: making a first draft from one is `Legal Document | Add`, which is a not-written row on [features.md](../../part-0-front/features.md) whose page is owed under [dec.2026-10-30.intake-documents-back-in](../../decisions/dec.2026-10-30.intake-documents-back-in.md), and picking a type's standard template is part of `Legal Intake | Create Request`, whose page is in part-9-settings.

## 10. Actions
Decided under [dec.2026-10-31.legal-template-is-the-library](../../decisions/dec.2026-10-31.legal-template-is-the-library.md); not one of the four has any code yet.

| verb | action | source |
|---|---|---|
| create | legal-template.create | pm:answers.md "yes — the stored object is the library" |
| update | legal-template.update | pm:answers.md "yes — the stored object is the library" · pm:answers.md "a legal admin approves a template by making it live" |
| delete | n/a: the PM's own answer named create, update and approval; delete was not asked and is not assumed. A template that should no longer be offered is set not live instead | pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes" |
| archive | n/a: `live` false is the nearest state to an archive, and [update](update.md) is what sets it | be:entities/ENTITY_TYPE/legal_template_12.json "live" |
| restore | n/a: setting `live` true again is [update](update.md), not a separate restore | be:entities/ENTITY_TYPE/legal_template_12.json "live" |
| move | n/a: a template belongs to the workspace and moves nowhere | be:entities/ENTITY_TYPE/legal_template_12.json "key" |
| copy | n/a: a template's key is unique, so a copy would need a key of its own and nothing hands one out | be:entities/ENTITY_TYPE/legal_template_12.json "uniqueKey" |
| merge | n/a: templates are never merged | be:entities/ENTITY_TYPE/legal_template_12.json "key" |
| publish a version | n/a: the object keeps one version number on the row and no earlier version anywhere, so there is nothing to publish from and nothing to publish to on the old model; legal-template.f.versions supersedes it under dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder | be:entities/ENTITY_TYPE/legal_template_12.json "version" |
| open in an editor | legal-template.open-in-editor | pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" |
| reclaim an editor session as a version | legal-template.reclaim-as-version | pm:answers.md "real version history, like documents" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template.history.none | n/a: no action in this book writes a template yet; create, update and the two editor actions are decided but not built | n/a: the object is marked auditable, so the platform keeps its own trail of writes to it, and this book defines no record of its own for a template's history. Until the four actions are built, that trail has nothing in it from this app | n/a: nothing in this app writes a template yet, so no field of one is copied anywhere | n/a: a template names no person and no other record, so no name on it could become unreadable | n/a: whatever the platform keeps is kept on the platform's own terms, which this book does not set | be:entities/ENTITY_TYPE/legal_template_12.json "auditable" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template.keep.for-ever | A template is kept as long as the workspace: nothing sweeps one away on a timer, and no delete verb exists for one — a template that should stop being offered is set not live instead. There is nothing on a template's own nine columns to erase: a key, a title, a kind, a request type, a version number, a flag, a description, the paragraphs and the named blanks hold our own paper, and not one of them holds anything about a person. The two new not-built fields do: `editor-file` names whoever has it open, and `versions` names whoever made each one, exactly as `legal-document.f.editor-file` and `legal-document.f.versions` already do, and are personal for the same reason. A draft made from a template does hold a person's details, and where those are kept is legal-document.keep.for-ever | n/a: no duty on the goals page names a template | be:entities/ENTITY_TYPE/legal_template_12.json "An approved template a request's first draft is filled from" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-template.conflict.screens-read-another-store | the store has a template object with nine columns, three readers behind it, and a lister automation whose whole job is to hand the live templates to whoever asks | the Templates screens, and the template picker on the request form, read a list compiled into the browser from the reference app's seed, filter it on a status of `live` of its own, and edit, duplicate and delete rows in browser memory. Nothing in the app calls the lister, and nothing anywhere writes the stored object, so the templates a person maintains and the templates a draft is made from are two different lists | settled by dec.2026-10-31.legal-template-is-the-library: the stored object is the library, and the browser list goes (pm:answers.md "yes — the stored object is the library"). Decided, not built: the Templates screens and the request form's picker still read the browser list today, under q.legal-template-who-writes-one, which carries the earlier deferral and the senior lead's round trip for the record | fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES," · fe:clavia/intake/RequestForm.tsx "all.filter((t) => t.status === 'live')" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "return [templates: rows.sort { str(it.title) }]" |
| legal-template.conflict.request-type-is-not-what-picks-one | the object declares a Request type column with the seven request types in it, which says a template is for one kind of legal work, and that is exactly the fact needed to offer the right template for a request | the automation that picks a type's standard template when nobody chose one never reads the column. It reads the request's own type and some words off the ask, and turns them into a template key with a map written into the automation itself, then checks only that the key is among the live ones. So adding a template for a request type changes nothing until somebody edits that map | settled: the map decides, and the column comes off (pm:answers.md "the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it"). Decided, not built: `requestType` is still a declared column today, read by nothing | be:entities/ENTITY_TYPE/legal_template_12.json "requestType" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }" |
| legal-template.conflict.editor-shape-reused-on-purpose | `legal-document.f.editor-file` and `legal-template.f.editor-file` are both declared `editorFile`, as the identical JSON shape — provider, file id, openedBy, opened and synced moments, connector status | `legal-template.f.versions` and `legal-document.f.versions` are both declared `versions`, as the identical list shape — number, who made it, a note, a moment | not a collision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder deliberately copied `legal-document.f.editor-file` and `legal-document.f.versions`'s own shapes onto this object rather than inventing new ones, the same way the four document Word-sync fields were themselves new rather than reused from an older page. Neither shape is split into a thing of its own, because nothing else stores either id and no screen reads one across both objects at once; the reuse is in the book's own wording, not in the store | pm:answers.md "one shared library folder, one file per template" · pm:answers.md "real version history, like documents" |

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
answer: the recommended option, finally taken — pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes". The deferral recorded below stood from 2026-10-30 until building Open in Word and per-template storage forced the question back open, since a folder and a file need a real row to hang off and the browser-only list has none. Carried by dec.2026-10-31.legal-template-is-the-library.

**What stood before this answer, for the record.** Deferred, and deferred to a named place — pm:answers.md "deferred to the Templates chapter (part-3-templates), to be settled there rather than from the Intake side". None of the three options was taken and none was recommended at the time: pm:answers.md "the book records both and picks neither". **This deferral had been escalated on 2026-10-30 and came back a deferral**: the senior lead answered it twice, in opposite directions — once as pm:ruling-2026-10-30-abhishek.md "for Templates -> Stick with Apoorva's verdict", once as pm:ruling-2026-10-30-abhishek.md "Object is the library" — and a later message the same day resolved his own contradiction back to hers, pm:ruling-2026-10-30-abhishek.md "accept apoorva's stance in all except for docusign one", under dec.2026-10-30.the-senior-lead-is-the-final-word. That history is why this is a fresh answer dated 2026-10-31 and not a reopening of a settled one-way door: the door was never closed, only left open on purpose until now
```

```question
id: q.legal-template-storage-folder
blocks: [legal-intake-settings.f.template-library-folder, legal-template.f.editor-file]
ask: Documents already have this shape: one SharePoint or Drive folder per request, one file per document inside it. Templates have no request to group under — they are a flat library. How should a template's Word file and folder be organized?
options: [one shared workspace-level Templates folder, one file per template inside it (recommended); one folder per template, each holding that one template's file; no folder — one file per template, dropped at the root of the connected drive]
recommended: one shared workspace-level Templates folder, one file per template inside it
default_if_no_answer: one shared workspace-level Templates folder, one file per template inside it
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one shared library folder, one file per template". Carried by dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder and legal-intake-settings.f.template-library-folder
```

```question
id: q.legal-template-storage-versions
blocks: [legal-template.f.version, legal-template.f.versions]
ask: Documents keep a real version history, an appended list, each version numbered. Templates today have just one version number on the row, overwritten each time, no history. Should opening a template in Word and saving create a new version, matching documents, or keep the single-overwrite model?
options: [real version history, like documents: an appended versions list, each Word save a new version, old ones kept (recommended); keep single-version overwrite: one version number on the row, a Word save just bumps it]
recommended: real version history, like documents: an appended versions list, each Word save a new version, old ones kept
default_if_no_answer: real version history, like documents: an appended versions list, each Word save a new version, old ones kept
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "real version history, like documents". Carried by dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder and legal-template.f.versions, which supersedes legal-template.f.version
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
status: answered
answer: the second option, not the recommended one — pm:answers.md "the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it". Decided, not built: the column is still declared and still unread today
answer: none
```
