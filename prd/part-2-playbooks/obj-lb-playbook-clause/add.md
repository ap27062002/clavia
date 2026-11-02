---
id: obj-lb-playbook-clause.add
kind: action
feature: feat.playbooks-build.scope.add
thing: obj-lb-playbook-clause
verb: create
title: Add a clause or a section to a playbook
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-view.add-clause-after, screen.playbook-view.section-add-clause, screen.playbook-view.add-section, screen.playbook-view.empty-add-clause, screen.playbook-view.empty-add-section, screen.playbook-view.undo-delete]
started_by: []
touches: [obj-lb-playbook-clause.l.playbook]
writes_fields: [obj-lb-playbook-clause.f.record-id, obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order, obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.covers, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.starting-drafting, obj-lb-playbook-clause.f.not-acceptable, obj-lb-playbook-clause.f.not-acceptable-drafting, obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-1-drafting, obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-2-drafting, obj-lb-playbook-clause.f.fallback-3, obj-lb-playbook-clause.f.fallback-3-drafting, obj-lb-playbook-clause.f.fallback-4, obj-lb-playbook-clause.f.fallback-4-drafting, obj-lb-playbook-clause.f.created-time, obj-lb-playbook-clause.f.modified-time]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Add a clause or a section to a playbook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-clause-add.md](../../answers/obj-lb-playbook-clause-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor adds a blank clause to the playbook sheet: after a clause, at the end of a section, or as
the first clause of a new section. The Undo after a delete also comes here, because it writes the
deleted clauses again. Marked `ours: no-code-yet`: the new row is to be made by an automation that first checks the
person is an editor (obj-lb-playbook.r.every-write-checks-the-editor). Today the browser makes it,
unchecked (obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself). Where the new clause
lands and what it holds stay as written here.
Op `add_clause` of the edit automation is that automation, deployed; it refuses a key already on the
playbook (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "is already on this playbook. Nothing was written."). The sheet does not call it
yet, so `ours: no-code-yet` stays on this page.

A section is not a record (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share), so
adding a section is adding one clause under a new section name. Each add starts
obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last updated time.

## 2. Rules

#### obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked · A new clause goes where the person asked, blank
**When** an editor presses Add Clause under a clause, or the + on a section's heading, or Add a clause on an empty playbook, **the system shall** add one blank clause with a new clause key: just after that clause, in its section; at the end of that section; or at the end of the last section, under "General" when the playbook has none. It then numbers the clauses again and saves the new row with the next save, typed into or not.

```rule
id: obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked
ears: event
uses: [obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.clause-key]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.add.x.a-clause-after-liability, obj-lb-playbook-clause.add.x.the-first-clause-of-an-empty-playbook]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "change((p) => p.clauses.splice(p.clauses.findIndex((x) => x.id === after.id) + 1, 0, c))"
  - fe:clavia/playbooks/PlaybookView.tsx "const section = secName && names.includes(secName) ? secName : (names[names.length - 1] ?? 'General')"
  - fe:data/playbooks.ts "export const newClauseKey = (playbookKey: string) => `${playbookKey}-${token()}`"
  - fe:clavia/playbooks/usePlaybookEditor.ts "if (!have) {"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "at = list.findIndexOf { it.key == after } + 1"
```

The new clause has no title, so it shows as "Untitled clause", and the cursor goes into its title
(fe:clavia/playbooks/PlaybookView.tsx "const landOn = (id: string) => {"). A blank clause is a
real row as soon as the save runs. Publishing then refuses it until it has a Starting Position
(obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused).

#### obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause · A new section is one blank clause under a new name
**When** an editor picks Add New Section from the + in the sheet's bar, or Add a section on an empty playbook, **the system shall** add one blank clause at the end of the playbook under the name "New section", or "New section 2", "New section 3" and on when that name is taken, and put the cursor in the section's name, selected, so typing renames it.

```rule
id: obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause
ears: event
uses: [obj-lb-playbook-clause.f.section]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.add.x.a-second-new-section]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "let name = 'New section'"
  - fe:clavia/playbooks/PlaybookView.tsx "while (names.has(name)) name = `New section ${n++}`"
  - fe:clavia/playbooks/PlaybookView.tsx "change((p) => void p.clauses.push(c))"
```

Renaming it is obj-lb-playbook-clause.rename-section.

#### obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again · Undo after a delete writes the clauses again under their old keys
**When** an editor presses Undo on the message after a clause or a section was deleted, **the system shall** put the playbook's clauses back as they were just before the delete, in their old places, and write each deleted clause again as a new row under its old clause key, so a contract review that names that key finds it again.

```rule
id: obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again
ears: event
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.add.x.undo-brings-liability-back]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) }"
  - fe:clavia/playbooks/usePlaybookEditor.ts "rowsRef.current.delete(was.id)"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json "def pc = txt(p['playbook_clause'])"
```

The row it writes gets a new record id; only the clause key is the same. Undo puts back the whole
list as it was at the delete, so an edit made to another clause between the delete and the Undo is
put back too. That is the same last-write-wins rule as every other clause write
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).

## 3. Examples

```example
id: obj-lb-playbook-clause.add.x.a-clause-after-liability
rules: [obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked]
case: happy path
states: []
given:
  - Ana owns the draft "Vendor MSA", whose section "Risk" holds "Liability" (1.1) then "Indemnity" (1.2)
when: Ana presses Add Clause under "Liability", types nothing, and waits a second
then:
  - a blank clause "Untitled clause" sits at 1.2, and "Indemnity" moves to 1.3
  - the new row's clause key starts with the playbook's key and a dash
  - read back: Ana closes "Vendor MSA" and opens it again from the Playbooks list, and "Untitled clause" is still at 1.2
proof: none
```

```example
id: obj-lb-playbook-clause.add.x.the-first-clause-of-an-empty-playbook
rules: [obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked]
case: empty-input
states: []
given:
  - Ana's draft "NDA" has no clauses, so the sheet says "No clauses yet"
when: Ana presses Add a clause
then:
  - one blank clause shows, in a section named "General"
  - read back: the Playbooks list shows "NDA" with 1 in its Clauses column
proof: none
```

```example
id: obj-lb-playbook-clause.add.x.a-second-new-section
rules: [obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause]
case: empty-input
states: []
given:
  - "Vendor MSA" already has a section named "New section"
when: Ana picks Add New Section from the + in the sheet's bar
then:
  - a section "New section 2" with one blank clause shows at the end
  - its name is selected, ready to type over
  - read back: reopening "Vendor MSA" shows "New section 2" as the last section
proof: none
```

```example
id: obj-lb-playbook-clause.add.x.undo-brings-liability-back
rules: [obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again]
case: link
states: []
given:
  - "Vendor MSA" has the clause "Liability" with the key vendor-msa-k3x9qa
  - a contract review clause names vendor-msa-k3x9qa
when: Ana deletes "Liability" and presses Undo on the message that follows
then:
  - "Liability" is back in its old place with its old wording
  - the row for it has the key vendor-msa-k3x9qa again, under a new record id
  - read back: reopening "Vendor MSA" shows "Liability", and the review clause's key names a row again
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | keep | the new row names its playbook by the playbook's key, and the playbook row itself is not changed by the add; its last updated time is stamped by obj-lb-playbook.lb-playbook-on-clause-change | obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked | decided | see obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked |

## 5. People part way through
None: a clause has no part-way state, and nobody moves through a playbook over time
(obj-lb-playbook-clause/00-about.md, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-clause.add.k.same-time | same-time | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself |
| obj-lb-playbook-clause.add.k.copy | copy | n/a: an add never copies a clause; copying a playbook copies its clauses, which is obj-lb-playbook.lb-playbook-duplicate |
| obj-lb-playbook-clause.add.k.outside | outside | n/a: nothing leaves the app; the agent reads the new clause only on the next turn of the chat |
| obj-lb-playbook-clause.add.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook-clause.add.k.time | time | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.add.k.part-done | part-done | obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails |
| obj-lb-playbook-clause.add.k.call-fails | call-fails | obj-lb-playbook-clause.x.a-save-fails |
| obj-lb-playbook-clause.add.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved |
| obj-lb-playbook-clause.add.k.input-while-busy | input-while-busy | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.add.k.empty-input | empty-input | obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked |
| obj-lb-playbook-clause.add.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |

Too many: nothing stops a playbook growing past 300 clauses, but the sheet reads only the first 300
(obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses), and publish refuses past 500
(obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused).

On an older version nothing can be added: the sheet draws no add control there
(canvas.set-version.r.an-older-version-is-read-only).

No clause is added to an archived playbook (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.add.t.empty-sheet | screen.playbook-view.empty-add-clause | No clauses yet. Add one to set out your starting position, what you will not accept, and the fallbacks you would concede. | the first clause goes under "General" and is saved blank at once | obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked | yes |
| obj-lb-playbook-clause.add.t.undo | screen.playbook-view.undo-delete | Undo | the deleted clauses come back under their old keys, as new rows | obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again | yes |

## 8. Open questions
None: nothing is open on this page. A save of many rows that fails half way is not undone:
obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails.
