---
id: legal-document.update
kind: action
thing: legal-document
verb: update
title: Rename a document or one of its versions
feature: feat.intake-work.scope.tabs
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.rename-document, screen.request-page.rename-version]
started_by: []
touches: []
writes_fields: [legal-document.f.title, legal-document.f.versions]
writes_history: [kind.legal-activity-ev.version]
edits_kinds: []
reads: []
status: today
old_ids: []
---

# Rename a document or one of its versions

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-update.md](../../answers/legal-document-update.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Document | Change`, called with `op: 'rename'`, renames either the document's own title (no
`version` given) or one version's name (`version` given — truthy, so `0` would be read as the title
path too). Delete and restore are the same automation's other two ops, covered on
[legal-document.delete](delete.md).

## 2. Rules

#### legal-document.update.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse every op — rename, delete and restore alike — with "no such document" and write nothing.

```rule
id: legal-document.update.r.a-missing-document-is-refused
ears: unwanted
uses: []
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-document.update.x.no-such-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "if (!d.id) return [ok: false, error: 'no such document']"
```

#### legal-document.update.r.a-bad-version-number-is-refused · Renaming a version that does not exist is refused
**If** `version` names a number outside the document's own version list, **the system shall** refuse with "no version {n}" and write nothing.

```rule
id: legal-document.update.r.a-bad-version-number-is-refused
ears: unwanted
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-document.update.x.bad-version-number]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "if (n < 1 || n > vs.size()) return [ok: false, error: 'no version ' + n]"
```

#### legal-document.update.r.an-empty-name-is-refused · An empty new name or title is refused
**If** the new name (renaming a version) or the new title (renaming the document) is empty, **the system shall** refuse — "the new name is empty" or "the new title is empty" — and write nothing.

```rule
id: legal-document.update.r.an-empty-name-is-refused
ears: unwanted
uses: [legal-document.f.title, legal-document.f.versions]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-document.update.x.empty-name, legal-document.update.x.empty-title]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "if (!str(p.name)) return [ok: false, error: 'the new name is empty']"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "if (!str(p.title)) return [ok: false, error: 'the new title is empty']"
```

#### legal-document.update.r.a-version-rename-rewrites-the-whole-list · Renaming a version rewrites the whole versions list, with just that one entry's name changed
**When** a version is renamed, **the system shall** write the whole `versions` array back with only that one entry's `name` changed, and **shall** write one activity line naming the version number, the old name and the new one.

```rule
id: legal-document.update.r.a-version-rename-rewrites-the-whole-list
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-document.update.x.rename-a-version]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "String old = str(vs[n - 1].name)\n        vs[n - 1].name = str(p.name)\n        ups << [actionType: 'SET', fieldName: 'properties.versions', setValue: vs]"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "what = 'renamed v' + n + ' from ' + old + ' to ' + str(p.name)"
```

#### legal-document.update.r.a-title-rename-writes-one-field · Renaming the document writes its title alone
**When** the document's own title is renamed (no `version` given), **the system shall** write `title` and nothing else, and **shall** write one activity line naming the old title and the new one.

```rule
id: legal-document.update.r.a-title-rename-writes-one-field
ears: event
uses: [legal-document.f.title]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-document.update.x.rename-the-title]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "ups << [actionType: 'SET', fieldName: 'properties.title', setValue: str(p.title)]"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "what = 'renamed ' + str(d.title) + ' to ' + str(p.title)"
```

## 3. Examples

```example
id: legal-document.update.x.no-such-document
rules: [legal-document.update.r.a-missing-document-is-refused]
case: who-may
states: []
given:
  - a caller sends a documentId no row matches
when: Legal Document | Change runs with op rename
then:
  - it refuses with "no such document"
proof: none
```

```example
id: legal-document.update.x.bad-version-number
rules: [legal-document.update.r.a-bad-version-number-is-refused]
case: outside
states: []
given:
  - the Northwind NDA has 3 versions
when: a caller asks to rename version 7
then:
  - it refuses with "no version 7"
proof: none
```

```example
id: legal-document.update.x.empty-name
rules: [legal-document.update.r.an-empty-name-is-refused]
case: outside
states: []
given:
  - Ana asks to rename v2 of the Northwind NDA
when: she sends an empty name
then:
  - it refuses with "the new name is empty"
proof: none
```

```example
id: legal-document.update.x.empty-title
rules: [legal-document.update.r.an-empty-name-is-refused]
case: outside
states: []
given:
  - Ana asks to rename the Northwind NDA's own title
when: she sends an empty title
then:
  - it refuses with "the new title is empty"
proof: none
```

```example
id: legal-document.update.x.rename-a-version
rules: [legal-document.update.r.a-version-rename-rewrites-the-whole-list]
case: outside
states: []
given:
  - v2 of the Northwind NDA is named "Draft"
when: Ana renames it to "Priya's price cut"
then:
  - the whole versions array is written back, with v2's name now "Priya's price cut" and every other version unchanged
  - an activity line reads "renamed v2 from Draft to Priya's price cut"
  - read back: reopening the version list afterward shows v2 as "Priya's price cut", and every other version still carries the name it had before
proof: none
```

```example
id: legal-document.update.x.rename-the-title
rules: [legal-document.update.r.a-title-rename-writes-one-field]
case: outside
states: []
given:
  - the document is titled "Northwind NDA"
when: Ana renames it to "Northwind Ltd — Mutual NDA"
then:
  - only the title field is written
  - an activity line reads "renamed Northwind NDA to Northwind Ltd — Mutual NDA"
  - read back: reopening the document pane afterward shows the title "Northwind Ltd — Mutual NDA", with every version's own name unchanged
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the one document's own `title` or `versions`
field and one activity line; nothing about which request or which version a document belongs to
changes.

## 5. People part way through
None: a rename takes effect in one call and puts nobody into a part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.update.k.same-time | same-time | q.legal-document-update-rename-race |
| legal-document.update.k.copy | copy | n/a: renaming copies nothing |
| legal-document.update.k.outside | outside | legal-document.update.x.bad-version-number |
| legal-document.update.k.who-may | who-may | n/a: the automation itself tests nobody — see legal-document.conflict.change-tests-nobody; the screen gates both rename controls to a lawyer or a legal admin |
| legal-document.update.k.time | time | n/a: it takes effect the moment the call runs |
| legal-document.update.k.changed-while-open | changed-while-open | n/a: the request page reloads the document list after any write, so a renamed title or version name simply appears; there is no unsaved edit on the rename popover itself to lose, since it closes on save |
| legal-document.update.k.input-while-busy | input-while-busy | n/a: the rename popover has no busy state of its own to block input against; a second rename simply overwrites the first, same as any other field update |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.update.t.rename-document | screen.request-page.rename-document | "Rename" | renames the document's own title via `op: 'rename'` with no version given | legal-document.update.r.a-title-rename-writes-one-field | yes |
| legal-document.update.t.rename-version | screen.request-page.rename-version | "Rename a Version" | renames one version's name via `op: 'rename'` with `version` given | legal-document.update.r.a-version-rename-rewrites-the-whole-list | yes |

## 8. Open questions

```question
id: q.legal-document-the-one-rename-renames-the-version
blocks: [legal-document.update.r.a-version-rename-rewrites-the-whole-list, legal-document.update.r.a-title-rename-writes-one-field]
ask: The document ⋯ menu had two renames, Rename (the document's title) and Rename a Version (a version picked from a list). The design's menu has one Rename. Which name should that one Rename change: the document's title, or the name of the version being viewed?
options: [the name of the version on show, in a Rename v<n> dialog, as the prototype's renameVersion does, and nothing on the page renames the title (recommended); the document's title, with no way to rename a version from the page]
recommended: the name of the version on show, in a Rename v<n> dialog, as the prototype's renameVersion does, and nothing on the page renames the title
default_if_no_answer: the name of the version on show, in a Rename v<n> dialog, as the prototype's renameVersion does, and nothing on the page renames the title
door: two-way
who: QA for the PM, Hitansh Chandra
status: answered
answer: the recommended option — pm:answers.md "Only one option should exist: Rename - which would only rename the version name" and pm:answers.md "There should not be any option to rename the document name". The title rename stays in `Legal Document | Change` for a caller that reaches it directly; no screen offers it
```

```question
id: q.legal-document-change-tests-nobody
blocks: [legal-document.update.r.a-missing-document-is-refused]
ask: `Legal Document | Change` tests nobody calling it: rename, delete and restore all run for anybody who can call the automation with a documentId, the same shape of gap `legal-comment`'s automation has. The screen gates its two rename controls to a lawyer or a legal admin, but a caller going around the screen is refused nothing the automation itself asks. Is the screen gate meant to be the whole test, or does the automation itself need to test who is calling, the way `Legal Intake | Update Field` and `Legal Intake | Add Note` resolve an acting member and refuse a stranger?
options: [the screen gate is the whole test for now, same as every other document control today, and this is tracked as the same class of gap as the rest of the page (recommended); the automation should test the caller itself, the same way the two Legal Intake automations do, before any further document action pages are written; deferred to the broader who-may-read-a-request question (q.legal-request-who-may-read), since none of this app's reads or writes are gated on the server today]
recommended: the screen gate is the whole test for now, same as every other document control today, and this is tracked as the same class of gap as the rest of the page
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred to the broader request-level accessibility rule, kept simple on purpose — pm:answers.md "let us be very simple in our approach about accessibility: a person who is a requester, a person who is the attorney, deal team / stakeholders are the only ones who would be able to see the intake / request row in their dashboard per request. There is no complexity here". There is no separate rename, delete or restore check: whoever may reach the request under legal-request.r.who-may-read-a-request may do all three, and this book asks no finer question of this automation than that
```

```question
id: q.legal-document-update-rename-race
blocks: [legal-document.update.k.same-time]
ask: Renaming a version reads the whole `versions` array, changes one entry's name in memory, and writes the whole array back. If two people rename two different versions of the same document at the same moment, the second write can overwrite the first's change with a stale copy of the array it read before the first write landed. Is that race acceptable, or does it need a guard?
options: [acceptable: a lost rename is a small, visible mistake (the name just reverts), and whoever notices renames it again (recommended); the write should use a conditional update keyed on the array's own prior value, so the second write refuses instead of silently overwriting; this needs the developers' own judgement once there is a real multi-user test to run against]
recommended: acceptable: a lost rename is a small, visible mistake (the name just reverts), and whoever notices renames it again
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' own judgement — pm:answers.md "the developers' own judgement, once there is a real multi-user test to run against". Not the recommended option. This book asserts neither acceptable-as-is nor a guard: whether the race needs a conditional update is for whoever builds this page to decide once there is a real multi-user test to run it against, the same way q.legal-document-open-in-editor-folder-made-then-file-fails leaves its own half-made-write question to the real two-step call's own behaviour
```
