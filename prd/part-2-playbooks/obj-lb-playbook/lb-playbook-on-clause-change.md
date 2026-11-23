---
id: obj-lb-playbook.lb-playbook-on-clause-change
kind: action
thing: obj-lb-playbook
verb: update
title: Stamp a playbook's last change whenever one of its clauses changes
feature: feat.playbooks-build.scope.on-clause-change
who_may: [actor.lawyer, actor.legal-admin, actor.clavia]
started_from: []
started_by: [obj-lb-playbook-clause.add, obj-lb-playbook-clause.edit, obj-lb-playbook-clause.remove, obj-lb-playbook-clause.reorder, obj-lb-playbook-clause.rename-section, obj-lb-playbook.lb-playbook-duplicate, obj-lb-playbook.lb-playbook-import-from-eb, obj-lb-playbook.lb-playbook-restore-version, obj-lb-playbook.lb-playbook-archive-delete]
touches: []
writes_fields: [obj-lb-playbook.f.updated-at]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook-clause]
status: draft
old_ids: []
---

# Stamp a playbook's last change whenever one of its clauses changes

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-on-clause-change.md](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`LB | playbook.on_clause_change` is a record trigger on the clause object. Each time a clause row is
created, changed or deleted, by the sheet or by an automation, it sets `updated_at` on the playbook
that row names. Nobody presses anything to start it.

The stamp is what the screens read as "unpublished changes": a playbook whose last change is newer
than its newest version has work not yet published
(fe:clavia/playbooks/playbookModel.ts "export function hasUnpublishedChanges(pb: Playbook): boolean {").
The list also sorts by it and shows it as Last updated.

## 2. Rules

#### obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook · Every clause change stamps its playbook's last change
**When** a clause row is created, changed or deleted, **the system shall** set the last change of the playbook the row names to now, taking the playbook from the row as it was before when the row is gone, and shall write no other field.

```rule
id: obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook
ears: event
uses: [obj-lb-playbook-clause.f.playbook, obj-lb-playbook.f.updated-at]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-on-clause-change.x.a-title-edit-shows-unpublished-changes]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Stamps a playbook's updated_at whenever one of its clause rows is created, updated or deleted"
  - be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Take the key from the row as it was before the change"
  - be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Stamp the playbook's edit time"
```

It stamps a published or an archived playbook the same way, so an import or a restore on a published
playbook shows as unpublished changes. A real DELETED event has never been seen to run
(be:docs/automations/lb-playbook-on-clause-change.md "A real DELETED event has never run."), so the
delete case rests on the automation's own branch, not on a run.

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped · A clause change that names no playbook writes nothing
**If** the changed clause row names no playbook, before or after the change, **then the system shall** write nothing.

```rule
id: obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped
ears: unwanted
uses: [obj-lb-playbook-clause.f.playbook]
cases: [empty-input]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-on-clause-change.x.a-keyless-row]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Is there a key to stamp?"
```

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped · A clause change of a playbook that is gone writes nothing and ends without an error
**If** the playbook a changed clause row names no longer exists, as during a real delete, **then the system shall** write nothing, leave no playbook row behind, and end the run without an error.

```rule
id: obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped
ears: unwanted
uses: [obj-lb-playbook-clause.f.playbook]
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-stamp-when-playbook-gone]
examples: [obj-lb-playbook.lb-playbook-on-clause-change.x.a-real-delete]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Stamp the playbook's edit time"
```

Today the stamp step stops the run on an error, and what an update of a missing row does on this
platform has not been seen to run (be:docs/automations/lb-playbook-on-clause-change.md "A real DELETED event has never run."). So today may fail the run; that is a gap to prove
(f.playbook-on-clause-change-delete-unproved).

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row · A write of many clauses stamps once per row, and the stamps agree
**When** one run writes many clause rows (a restore, an import, a copy, a delete), **the system shall** stamp the playbook once per row, each with the time of that run, so the last stamp stands.

```rule
id: obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row
ears: event
uses: [obj-lb-playbook.f.updated-at]
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-on-clause-change.x.a-restore-of-ten-clauses]
proofs: []
sources:
  - be:docs/automations/lb-playbook-on-clause-change.md "A bulk clause rewrite (a restore, for example) produces one run per changed row."
```

The sheet's own save also writes `updated_at`, and it replaces the whole playbook row
(obj-lb-playbook.r.the-browser-writes-the-row-itself). Both times are "about now", so whichever lands
last stands and nothing the screen reads goes wrong.

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-on-clause-change.x.a-title-edit-shows-unpublished-changes
rules: [obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook]
case: stamp
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" was published as v3 yesterday and not changed since
when: the agent changes the title of one of its clauses
then:
  - the playbook's last change is now
  - read back: the Playbooks list, read again, shows "Vendor MSA" as last updated today, and its page offers Publish Changes
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-on-clause-change.x.a-keyless-row
rules: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped]
case: empty-input
states: []
given:
  - a clause row is written with no playbook named
when: the trigger runs
then:
  - nothing is written, and the run ends without an error
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-on-clause-change.x.a-real-delete
rules: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped]
case: link
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Old NDA" has 5 clauses and is never published or used
when: a real delete removes its clause rows and then its playbook row, and the trigger runs for each clause
then:
  - no stamp is written, and no run ends in an error
  - read back: the Playbooks list, read again, has no "Old NDA" and no row in its place
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-on-clause-change.x.a-restore-of-ten-clauses
rules: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row]
case: same-time
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" has 10 clauses
when: a restore writes all 10 clause rows in one run
then:
  - the trigger runs 10 times and each stamps the playbook
  - read back: the playbook, read again, has one last change, from the last of the 10 runs
proof: none
```

## 4. Ripple
None: the stamp writes one field of the playbook and changes no link.

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-on-clause-change.k.same-time | same-time | obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row |
| obj-lb-playbook.lb-playbook-on-clause-change.k.copy | copy | n/a: a copy's clause rows name the copy, so the copy is stamped, never the source |
| obj-lb-playbook.lb-playbook-on-clause-change.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.lb-playbook-on-clause-change.k.who-may | who-may | n/a: a record trigger runs for every clause write, whoever made it; who may write the clause is the clause action's rule |
| obj-lb-playbook.lb-playbook-on-clause-change.k.time | time | obj-lb-playbook.lb-playbook-on-clause-change.x.a-title-edit-shows-unpublished-changes |
| obj-lb-playbook.lb-playbook-on-clause-change.k.empty-input | empty-input | obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped |
| obj-lb-playbook.lb-playbook-on-clause-change.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-on-clause-change.t.publish-changes | screen.publish-playbook-dialog.publish-changes-publish | Publish Changes | offered once a clause change has stamped the playbook later than its newest version | obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-stamp-when-playbook-gone
blocks: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped]
ask: A real delete removes the clause rows and then the playbook row. Each clause removed starts the stamp. What should the stamp do when the playbook row is already gone?
options: [write nothing and end without an error (recommended); fail the run, as a missing row may do today]
recommended: write nothing and end without an error (recommended)
default_if_no_answer: write nothing and end without an error (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

