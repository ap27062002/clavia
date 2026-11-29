---
id: obj-lb-playbook-clause.remove
kind: action
feature: feat.playbooks-build.scope.remove
thing: obj-lb-playbook-clause
verb: delete
title: Delete a clause or a whole section
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.confirm-delete-clause.delete, screen.confirm-delete-section.delete, screen.playbook-view.delete-clause]
started_by: []
touches: [obj-lb-playbook-version.l.snapshot-clauses, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
status: draft
old_ids: []
---

# Delete a clause or a whole section

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-clause-remove.md](../../answers/obj-lb-playbook-clause-remove.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor deletes one clause, or a whole section with every clause in it, from the playbook sheet.
The rows are deleted for real, and a message offers Undo. Marked `ours:
no-code-yet`, for one gap: the delete is to run in an automation that checks the editor
(obj-lb-playbook.r.every-write-checks-the-editor); today the browser deletes the row unchecked
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself). A clause delete asks first, as a
section delete does.
For the first gap, op `remove_clauses` of the edit automation now deletes only clauses of this
playbook (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "ks.each { k -> deleted << [clause_key: k, id: byKey[k].id] }"). The browser does not use it yet,
so this page keeps `ours: no-code-yet`.

The clauses after it are numbered again (obj-lb-playbook-clause.r.order-is-worked-out-on-each-save),
and a section left with no clause is gone (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share).
Each delete starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last
updated time. Undo is obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again.

## 2. Rules

#### obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first · Deleting a clause asks first
**When** an editor presses Delete Clause, **the system shall** ask first, naming the clause, and delete nothing until the person presses Delete in that question; Cancel, Escape or a click outside the question leaves the clause as it is.

```rule
id: obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clause-delete-confirms]
examples: [obj-lb-playbook-clause.remove.x.ana-is-asked-before-liability-goes]
proofs: []
sources:
  - pm:answers.md "both confirm: deleting a clause asks first, as deleting a section already does"
  - fe:clavia/playbooks/PlaybookView.tsx "const deleteClause = (c: Clause) => {"
```

The trash button opens screen.confirm-delete-clause
(fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setConfirmCl(c)}>"); only its Delete takes the
clause off (fe:clavia/playbooks/PlaybookView.tsx "change((p) => void (p.clauses = p.clauses.filter((x) => x.id !== c.id)))").
It used to delete at once (f.playbook-clause-delete-has-no-confirm). This rule decides that a
clause delete asks first; the words the question uses are not decided yet. They are
obj-lb-playbook-clause.remove.r.the-clause-question-words.

#### obj-lb-playbook-clause.remove.r.the-clause-question-words · The words of the clause delete question
**The system shall** word the clause delete question as q.obj-lb-playbook-clause-delete-question-words decides. Today it is built with words copied from the section's question, which is the pattern to follow: the title Delete Clause and the line This will delete “<clause>”., with Untitled clause for a clause with no title. When the clause is its section's last, the section goes with it, and today's words do not say so.

```rule
id: obj-lb-playbook-clause.remove.r.the-clause-question-words
ears: ubiquitous
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-playbook-clause-delete-question-words]
examples: [obj-lb-playbook-clause.remove.x.the-last-clause-takes-its-section]
proofs: []
sources:
  - fe:clavia/playbooks/playbookModel.ts "return { title: 'Delete Clause', lead: `This will delete “${topic || 'Untitled clause'}”.` }"
  - fe:clavia/playbooks/PlaybookView.tsx ": `This will delete “${confirmSec}” and the ${confirmN} clauses in it.`"
```

The words were copied, not decided: no PM answer and no decision names them. A section left with no
clause is gone (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share), so pressing Delete
on a section's only clause takes the section too, with no word of it in the question.

#### obj-lb-playbook-clause.remove.r.a-section-delete-asks-first · Deleting a section asks first and says how many clauses go
**When** an editor presses Delete Section, **the system shall** ask first, saying the section's name and how many clauses go with it, and delete nothing until the person presses Delete; Cancel, Escape or a click outside the question leaves the section as it is.

```rule
id: obj-lb-playbook-clause.remove.r.a-section-delete-asks-first
ears: event
uses: [obj-lb-playbook-clause.f.section]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clause-delete-confirms]
examples: [obj-lb-playbook-clause.remove.x.the-payment-section-goes]
proofs: []
sources:
  - pm:answers.md "both confirm: deleting a clause asks first, as deleting a section already does"
  - fe:clavia/playbooks/PlaybookView.tsx ": `This will delete “${confirmSec}” and the ${confirmN} clauses in it.`"
  - fe:clavia/shared/ClaviaConfirm.tsx "Cancel"
```

#### obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows · A confirmed delete removes the rows at once and offers Undo
**When** an editor confirms a delete, **the system shall** take the clause, or every clause of the section, off the sheet, delete each row with the next save, number the clauses after it again, and show "Deleted “<title>”", or "Deleted “<section>” and its <n> clauses", with Undo.

```rule
id: obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows
ears: event
uses: [obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.clause-order]
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.remove.x.ana-is-asked-before-liability-goes, obj-lb-playbook-clause.remove.x.the-payment-section-goes]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "change((p) => void (p.clauses = p.clauses.filter((c) => c.section !== name)))"
  - fe:clavia/playbooks/playbookEdits.ts "if (gone.length) return { op: 'remove_clauses', clauseKeys: gone }"
  - fe:clavia/playbooks/PlaybookView.tsx "toast(`Deleted “${c.topic || 'Untitled clause'}”`, { action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) } })"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "List list2 = L.findAll { !(it.key in ks) }"
```

A section's clauses are deleted one by one. If one delete fails, the ones before it are gone and the
rest stay (obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails).

#### obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause · Every version keeps a deleted clause as it was
**When** a clause is deleted, **the system shall** leave every version of the playbook as it was, so each version that held the clause still shows it with its wording, and restoring such a version writes the clause again under the same clause key.

```rule
id: obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause
ears: event
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-when-made]
examples: [obj-lb-playbook-clause.remove.x.v1-still-holds-liability]
proofs: []
sources:
  - pm:answers.md "a version is saved only on publish and on duplicate"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "upserts the snapshot's clause rows"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "def ck = key + '-' + id"
```

A delete writes no version, so the published version is not changed either. Reviews keep reading
the version the playbook's published version names, which still holds the clause, until the
playbook is published again.

#### obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too · A clause a contract review cites is removed like any other; the review reads its pinned version
**When** an editor deletes a clause that a contract review cites, **the system shall** delete it like any other clause, and leave the review clause with its key; the review keeps working, because it reads the clause from the version it pinned, and a screen that looks the clause up shows it as deleted.

```rule
id: obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too
ears: event
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-clause-remove-a-cited-clause]
examples: [obj-lb-playbook-clause.remove.x.a-cited-clause-goes]
proofs: []
sources:
  - pm:answers.md "remove it, and the review uses its version"
  - pm:answers.md "a clause a review cites is removed from the draft, by hand, by Restore and by the agent's import alike, and the review keeps working because it reads the clause from the version it pinned"
  - be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "pins the published playbook version"
```

The sheet already deletes such a clause with no check. The store declares the review clause's `playbook_clause`
as a foreign key, so it may stop the delete today.
For the decided removal, that key must let the clause row go and stay as a plain key: a stored-shape
change that follows from the PM's answer, not a new choice. It is finding
`f.review-clause-fk-blocks-clause-delete`, and the example below is its proof. A gone clause on a screen follows conv.deleted-link.r.a-deleted-link-reads-as-deleted.

## 3. Examples

```example
id: obj-lb-playbook-clause.remove.x.the-last-clause-takes-its-section
rules: [obj-lb-playbook-clause.remove.r.the-clause-question-words]
case: happy path
states: []
given:
  - "Vendor MSA" has the sections "Risk" (2 clauses) and "Notices", whose only clause is "Addresses"
when: Ana presses Delete Clause on "Addresses"
then:
  - the question is worded as q.obj-lb-playbook-clause-delete-question-words decides; today it says This will delete “Addresses”. and nothing of "Notices"
  - after Delete, "Addresses" and the section "Notices" are both gone from the sheet
  - read back: Ana reopens "Vendor MSA"; only the section "Risk" is there
proof: none
```

```example
id: obj-lb-playbook-clause.remove.x.a-cited-clause-goes
rules: [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too]
case: link
states: []
given:
  - "Vendor MSA" is published as v1, and a review of contract C1 pinned v1 and cites "Liability"
when: Ana deletes "Liability" from the draft and confirms
then:
  - the clause row is gone; the review clause still holds its key
  - read back: Ana opens the review of C1, and it still grades "Liability" against v1's wording
proof: none
```

```example
id: obj-lb-playbook-clause.remove.x.ana-is-asked-before-liability-goes
rules: [obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first, obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows]
case: happy path
states: []
given:
  - Ana owns the draft "Vendor MSA"; its section "Risk" holds "Liability" (1.1) and "Indemnity" (1.2)
when: Ana presses Delete Clause on "Liability", then Delete in the question
then:
  - before she presses Delete, "Liability" is still on the sheet
  - after it, "Liability" is gone, "Indemnity" is 1.1, and a message says Deleted “Liability” with Undo
  - read back: Ana reopens "Vendor MSA" from the Playbooks list; "Liability" is not there and the Clauses column says 1 less
proof: none
```

```example
id: obj-lb-playbook-clause.remove.x.the-payment-section-goes
rules: [obj-lb-playbook-clause.remove.r.a-section-delete-asks-first, obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows]
case: happy path
states: []
given:
  - "Vendor MSA" has the sections "Risk" (2 clauses) and "Payment" (3 clauses)
when: Ana presses Delete Section on "Payment"
then:
  - the question says This will delete “Payment” and the 3 clauses in it.
  - Cancel leaves all 3 clauses; Delete takes all 3 off and the message says Deleted “Payment” and its 3 clauses
  - read back: after Delete, reopening "Vendor MSA" shows only the section "Risk"
proof: none
```

```example
id: obj-lb-playbook-clause.remove.x.v1-still-holds-liability
rules: [obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause]
case: link
states: []
given:
  - "Vendor MSA" is published as v1, which holds "Liability"
when: Ana deletes "Liability" from the draft
then:
  - the v1 row is unchanged
  - read back: Ana opens v1 from Versions and reads "Liability" with its wording; restoring v1 brings "Liability" back under its old key
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.remove~obj-lb-playbook-version.l.snapshot-clauses | obj-lb-playbook-version.l.snapshot-clauses | keep | every version keeps the clause's id and its wording in its snapshot, unchanged | obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | decided | see obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause |
| obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause keeps the deleted clause's key and reads the clause from the version it pinned; the store's foreign key on that key must allow the clause row to go (`f.review-clause-fk-blocks-clause-delete`) | obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | decided | pm:answers.md "remove it, and the review uses its version" |

## 5. People part way through
None: a clause has no part-way state. A contract review that names the clause is stored on
part-7-contracts' records, and its answer is the ripple row above.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-clause.remove.k.same-time | same-time | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself |
| obj-lb-playbook-clause.remove.k.copy | copy | n/a: a delete never copies a clause |
| obj-lb-playbook-clause.remove.k.outside | outside | n/a: nothing leaves the app |
| obj-lb-playbook-clause.remove.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook-clause.remove.k.time | time | n/a: the delete is written with the next save, 700 ms later, and Undo after that writes the clauses again rather than holding the delete back |
| obj-lb-playbook-clause.remove.k.part-done | part-done | obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails |
| obj-lb-playbook-clause.remove.k.call-fails | call-fails | obj-lb-playbook-clause.x.a-save-fails |
| obj-lb-playbook-clause.remove.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved |
| obj-lb-playbook-clause.remove.k.input-while-busy | input-while-busy | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.remove.k.empty-input | empty-input | obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share |
| obj-lb-playbook-clause.remove.k.deleted-link | deleted-link | obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too |

The clause may already be gone: another editor deleted it first. The save sends nothing for a clause
the last read no longer lists (fe:clavia/playbooks/usePlaybookEditor.ts "a clause deleted here that another editor deleted first, and the last read no longer"), so nothing fails.

Nothing is deleted from an archived playbook (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.remove.t.trash-deletes-at-once | screen.playbook-view.delete-clause | Delete Clause (the tooltip) | it asks first, and deletes nothing until Delete is pressed | obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | yes |
| obj-lb-playbook-clause.remove.t.clause-question-words | screen.confirm-delete-clause.delete | Delete Clause; This will delete “<clause>”. | the clause is deleted, and when it is its section's last, the section goes too, which the words do not say; the words were copied from the section's question and are not decided | obj-lb-playbook-clause.remove.r.the-clause-question-words | no |
| obj-lb-playbook-clause.remove.t.section-question | screen.confirm-delete-section.delete | This will delete “Payment” and the 3 clauses in it. | every clause of the section is deleted | obj-lb-playbook-clause.remove.r.a-section-delete-asks-first | yes |
| obj-lb-playbook-clause.remove.t.deleted-message | screen.confirm-delete-section.delete | Deleted “Payment” and its 3 clauses, with Undo | the rows are deleted for real; Undo writes them again as new rows | obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-clause-delete-confirms
blocks: [obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first]
ask: Deleting a section asks first; deleting a clause does not. Should a clause delete ask first too?
options: [both confirm: deleting a clause asks first, as deleting a section already does; neither asks, Undo is enough; as today, a section asks and a clause does not]
recommended: both confirm: deleting a clause asks first, as deleting a section already does
default_if_no_answer: both confirm: deleting a clause asks first, as deleting a section already does
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "both confirm: deleting a clause asks first, as deleting a section already does". dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-clause-delete-question-words
blocks: [obj-lb-playbook-clause.remove.r.the-clause-question-words]
ask: Deleting a clause now asks first. Its words were copied from the section's question - the title "Delete Clause" and the line This will delete “<clause>”. - and no one decided them. When the clause is the last one in its section, the section goes with it and the words do not say so. Which words should the question use?
options: [the title Delete Clause and the line This will delete “<clause>”.; when it is the section's last clause, the line says so: This will delete “<clause>” and the section “<section>”, which has no other clause. (recommended); other words, which the PM writes]
recommended: the title Delete Clause and the line This will delete “<clause>”.; when it is the section's last clause, the line says so: This will delete “<clause>” and the section “<section>”, which has no other clause. (recommended)
default_if_no_answer: the title Delete Clause and the line This will delete “<clause>”.; when it is the section's last clause, the line says so: This will delete “<clause>” and the section “<section>”, which has no other clause. (recommended)
door: two-way
who: the PM, Saumya Pandey
status: open
answer: none
```

It is recommended because the section's question already names everything a delete takes
(fe:clavia/playbooks/PlaybookView.tsx ": `This will delete “${confirmSec}” and the ${confirmN} clauses in it.`"),
and a section that goes unnamed with its last clause is a loss the person was not told about.

```question
id: q.obj-lb-playbook-clause-remove-a-cited-clause
blocks: [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too, obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause]
ask: A contract review clause names the playbook clause it was graded against, by its key. When an editor deletes that clause from the draft, what happens? Restoring a version keeps such a clause; the sheet's delete does not check.
options: [delete it; the review keeps the key and reads the clause from the version it pinned, and any screen that looks the clause up shows it as deleted (recommended); refuse the delete while a review names the clause, as restoring a version keeps it; delete it and clear the key on the review]
recommended: delete it; the review keeps the key and reads the clause from the version it pinned, and any screen that looks the clause up shows it as deleted (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "remove it, and the review uses its version: the same answer as q.obj-lb-playbook-replaced-clause-a-review-cites, given once for all three ways a clause is removed". dec.2026-11-02.playbook-versions-and-history carries it
```

It was recommended because a review grades against the version it pinned when it started
(be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "pins the published playbook version"),
and that version keeps the clause (obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause).
It is a one-way door because it decides whether a delete may leave a review pointing at nothing; the PM chose that it may.
