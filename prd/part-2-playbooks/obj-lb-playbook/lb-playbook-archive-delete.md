---
id: obj-lb-playbook.lb-playbook-archive-delete
kind: action
thing: obj-lb-playbook
verb: delete
title: Delete a playbook, or archive it when it was published or a contract uses it
feature: feat.playbooks-archive-and-delete.scope.archive-delete
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbooks-list-screen.delete, screen.confirm-delete-playbook.delete]
started_by: []
touches: [obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.playbook, legal-request.l.playbook, canvas.l.playbook, chat-thread.l.playbook, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook.f.status, obj-lb-playbook.f.updated-at]
writes_history: [kind.playbook-history.deleted]
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Delete a playbook, or archive it when it was published or a contract uses it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-archive-delete.md](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner chooses Delete, on a row of the Playbooks list or in the playbook's title menu, and a
dialog asks first. The playbook leaves the screen at once and Undo is offered for 6 seconds. When
the 6 seconds pass, the browser calls `LB | playbook.archive` with the job `delete`.

The automation deletes for real only when the playbook was never published and no contract, open or
closed, names it (obj-lb-playbook.c.delete-is-real). Then it removes every clause row, every version
row and the playbook row. Otherwise it archives the playbook instead, and the screen says so.

The PM kept today's rule and today's Undo, and asked for one history row of ids. The history row is
the gap: today none is written (f.playbook-delete-writes-no-history). The PM also moved Delete off
the list's row menu (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download), so the
list's Delete is today's code and a gap that will go. The decided start is the title menu's Delete,
which opens the same dialog (screen.confirm-delete-playbook.delete).

Two facts about the code, which are not rules. Since version 4 of the automation (LB-301) the clause
delete and the version delete each take 500 rows a page and go round until none is left
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "While clause rows are left"). If rows are still left when the rounds run out, the playbook row
is not removed and the answer says to delete again
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "some of its clause or version rows are still left. Delete again to finish."). And the steps
are not one transaction, so a failure part way leaves some rows gone (obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run).

## 2. Rules

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions · A real delete removes every clause, every version and then the playbook
**When** a delete may be real, **the system shall** remove every clause row of the playbook, then every version row, then the playbook row, so nothing is left that names the playbook.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions
ears: event
uses: [obj-lb-playbook.c.delete-is-real, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-version.f.playbook]
cases: [cascade]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-what-delete-erases]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes]
proofs: []
sources:
  - pm:answers.md "a real delete erases the playbook, its clause rows and its version rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Remove a page of its clause rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Remove a page of its version rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Refuse to remove the playbook row while rows still name it"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Remove the playbook row"
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead · A playbook that was published, or that any contract names, is archived instead of deleted
**If** the playbook was ever published, or any contract, open or closed, names it, **then the system shall** not delete it, and shall archive it instead and answer how many contracts name it and how many of them are open.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead
ears: unwanted
uses: [obj-lb-playbook.c.delete-is-real, obj-lb-playbook.f.published-version]
cases: [bad-state]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-when-delete-is-real]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived]
proofs: []
sources:
  - pm:answers.md "a delete really deletes only when the playbook was never published and no contract, open or closed, uses it; otherwise it is archived instead"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Count every contract that references the playbook"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "could not be deleted, because it has a published version"
```

A contract counts when its `playbook` lookup or its old text field `playbook_key` holds the key
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Count every contract that references the playbook").
Open means status new, progress or waiting. What the archive does to reviews is
obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook.

#### obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first · Delete asks before it does anything
**When** the owner chooses Delete, **the system shall** first ask in a "Delete Playbook" dialog, and shall do nothing unless the owner presses Delete in it.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.cancel-keeps-it]
proofs: []
sources:
  - fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "Delete Playbook"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "confirmDelete.ask(row.name, () =>"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "run: () => confirmDelete.ask(pb.name, onDelete)"
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo · The delete is sent only after 6 seconds with no Undo
**When** the owner confirms Delete, **the system shall** take the playbook off every list and page at once, show "Deleted “<name>”" with Undo for at least 6 seconds (longer while the pointer rests on it), and send the delete only when the 6 seconds pass with no Undo; a tab that is closed or left in that time sends it at once.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-delete-undo-window]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.undo-brings-it-back, obj-lb-playbook.lb-playbook-archive-delete.x.a-closed-tab-still-deletes]
proofs: []
sources:
  - pm:answers.md "keep it: a 6-second Undo kept in the browser; a closed tab still sends the delete"
  - fe:clavia/playbooks/pendingDelete.ts "export const UNDO_MS = 6000"
  - fe:clavia/playbooks/pendingDelete.ts "window.addEventListener('pagehide', runPendingDeletes)"
  - fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate to="
```

The 6 seconds live only in the browser's memory. A second tab of the same person does not know of
them: it still lists the playbook until the delete lands and the list is read again.

#### obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late · An Undo pressed after the delete was sent changes nothing
**If** the owner presses Undo after the delete has been sent, **then the system shall** change nothing and say "Too late to undo — the delete has already been sent."

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late
ears: unwanted
uses: []
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.undo-too-late]
proofs: []
sources:
  - fe:clavia/playbooks/deleteWithUndo.ts "Too late to undo — the delete has already been sent."
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened · When the delete became an archive, the playbook comes back and the screen says so
**When** the answer says the playbook was archived instead, **the system shall** put the playbook back in the list, as archived, and say "“<name>” was archived, not deleted —" with the number of open contracts that still use it.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened
ears: event
uses: []
cases: []
states: [obj-lb-playbook.s.archived]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived]
proofs: []
sources:
  - fe:clavia/playbooks/deleteWithUndo.ts "was archived, not deleted — "
  - fe:clavia/playbooks/deleteWithUndo.ts "showPlaybook(key)"
```

The words name open contracts only. A published playbook that no contract uses is archived too, and
then the toast says "0 open contracts still use it" (screen text row
obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast).

#### obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes · Only the owner may delete a playbook
**If** the person who asks is not the playbook's owner, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Only the owner of this playbook can archive, unarchive or delete it."
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Only the owner can delete this playbook."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!mine) return"
```

An Admin who is not the owner may not delete it either, since an Admin only reads
(obj-lb-playbook.r.an-admin-reads-drafts-too). This is the automation's own check, so it already holds on the server.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused · A delete of a playbook that is already gone is refused
**If** the key names no playbook, **then the system shall** write nothing and answer "No playbook found with key <key>"; the screen puts the row back until the list is read again, and says the delete failed.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused
ears: unwanted
uses: []
cases: [not-found, same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "No playbook found with key"
  - fe:clavia/playbooks/deleteWithUndo.ts "could not be deleted."
```

The automation also refuses a blank key ("playbook_key is required") and an unknown job ("action must
be one of archive, delete, unarchive"). The screens never send either.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row · A real delete writes one history row of ids
**When** a playbook is really deleted, **the system shall** write one history row of kind kind.playbook-history.deleted that holds who deleted it, as a platform user id, which playbook, by its key, and when, and copies no name or email.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row
ears: event
uses: [obj-lb-playbook.f.playbook-key]
cases: [history]
states: []
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-what-delete-erases]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes]
proofs: []
sources:
  - pm:answers.md "writes one history row of who deleted which playbook and when, keeping ids and not personal values"
```

Today none is written (be:docs/automations/lb-playbook-archive.md "It then removes clause rows, version rows and the playbook row"). A
delete that became an archive writes no history row. How long the row is kept is
obj-lb-playbook.history.playbook-events.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run · A step that fails stops the run, and pressing Delete again finishes it
**If** a step of a real delete fails, **then the system shall** stop there, leave gone what it already removed, put the playbook back on screen and say why, in the failure's own words or else that it could not be deleted; pressing Delete again finishes the job, because the draft is still never published and unused.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-delete-half-done]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails]
proofs: []
sources:
  - pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again finishes the job"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Remove a page of its clause rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json "Delete again to finish."
  - fe:clavia/playbooks/deleteWithUndo.ts "showPlaybook(key)"
```

Today each step stops the run on an error, and the three deletes are not one transaction. So a
failure after the clause step leaves a draft with no clauses, and its version rows, until the next
Delete.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused · A save from a screen still open on a really deleted playbook is refused
**If** an editor's sheet, or the owner's second tab, saves typing after the playbook was really deleted, **then the system shall** refuse the save, write no clause row and no playbook row, keep the typing on that screen, and say the playbook was deleted.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused
ears: unwanted
uses: [obj-lb-playbook-clause.f.playbook]
cases: [changed-while-open, link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-save-after-a-real-delete]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const result = await edit(editOpInput(key, op))"
```

Today `LB | playbook.edit` finds no playbook with that key and writes nothing, and the sheet keeps the
typing and shows the automation's words (fe:clavia/playbooks/usePlaybookEditor.ts "noteSaveError(failureMessage(failure, 'This change could not be saved.'))");
it used to make a new clause row naming a playbook that is gone (f.playbook-save-after-delete-writes-an-orphan-clause). It is the twin of
obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused.

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row]
case: cascade
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", never published, with 12 clauses and one version row from a copy
  - no contract names "Vendor MSA"
when: Ana chooses Delete, confirms, and waits 6 seconds
then:
  - the playbook row, its 12 clause rows and its version row are gone
  - one history row of kind deleted holds Ana's user id, the key of "Vendor MSA" and the time, and no name
  - read back: the Playbooks list, read again, has no "Vendor MSA", and `/playbooks/<its key>` says "This playbook no longer exists."
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead, obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened]
case: bad-state
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "NDA", published as v2
  - one closed contract and one contract at status progress name "NDA"
when: Ana deletes "NDA" and the 6 seconds pass
then:
  - "NDA" is archived; its clauses and versions stay
  - the toast says "“NDA” was archived, not deleted — 1 open contract still uses it."
  - read back: the Playbooks list, read again, shows "NDA" with status Archived
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused]
case: changed-while-open
states: [obj-lb-playbook.s.draft]
given:
  - Ana has the never-used draft "Old NDA" open in two tabs
when: Ana deletes it in the first tab, and 10 seconds later types a new clause in the second tab
then:
  - the save is refused, the typing stays on the second tab, and it says the playbook was deleted
  - read back: no clause row names "Old NDA", and the Playbooks list has no "Old NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.cancel-keeps-it
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first]
case: confirm
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"
when: Ana chooses Delete in its title menu, then presses Cancel in "Delete Playbook"
then:
  - nothing is sent and nothing changes
  - read back: "Vendor MSA" is still in the Playbooks list
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.undo-brings-it-back
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA" and has it open over the list
when: Ana confirms Delete, and presses Undo 3 seconds later
then:
  - the page closes to the list at once, and "Deleted “Vendor MSA”" shows with Undo
  - after Undo the playbook page opens again, and nothing was sent to the server
  - read back: the Playbooks list, read again, still has "Vendor MSA" as a draft
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-closed-tab-still-deletes
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Old NDA", never published and unused
when: Ana confirms Delete and closes the tab 2 seconds later
then:
  - the delete is sent as the tab closes
  - read back: on a new tab, the Playbooks list has no "Old NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.undo-too-late
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana confirmed Delete of "Old NDA" 6 seconds ago, and the delete has been sent
when: Ana presses Undo on a toast still on screen
then:
  - the screen says "Too late to undo — the delete has already been sent."
  - "Old NDA" does not come back
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"
  - Priya is an Admin on the Legal team and is not the owner
when: Priya calls the archive automation with the job delete for "Vendor MSA", going round the screens
then:
  - the call is refused with "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."
  - "Vendor MSA" is unchanged
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - Ana has the Playbooks list open in two tabs, and "Old NDA" is a never-used draft
when: Ana deletes "Old NDA" in both tabs, one second apart, and both 6 second windows pass
then:
  - the first delete removes it
  - the second is refused, and its tab shows the automation's own words, "No playbook found with key <its key>"
  - the row shows again in the second tab until the list is read again, then it is gone
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Old NDA" has 5 clauses and one version row, and is never published and unused
when: the delete runs and the version step fails
then:
  - the 5 clause rows are gone, and the version row and the playbook row stay
  - the screen puts "Old NDA" back and says "“Old NDA” could not be deleted."
  - Ana presses Delete again, and this time the version row and the playbook row are removed
  - read back: the Playbooks list, read again, has no "Old NDA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | cascade | every clause row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | obj-lb-playbook-version.l.playbook | cascade | every version row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | legal-request.l.playbook | keep | a request keeps the playbook id it holds, and a screen that shows it shows the plain deleted state. No request run writes this id today, so every request holds none | conv.deleted-link.r.a-deleted-link-reads-as-deleted | decided | see conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | canvas.l.playbook | keep | a canvas open on the playbook keeps its key; the panel reads it again and says "This playbook no longer exists." | canvas.r.the-frame-never-checks-what-it-points-at | today | see canvas.r.the-frame-never-checks-what-it-points-at |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | chat-thread.l.playbook | keep | the playbook's chat keeps its address, `pb-ses-<key>`; it still opens, with no playbook beside it, and brings nothing in for a playbook that is gone | conv.deleted-link.r.a-deleted-link-reads-as-deleted | decided | see conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | block | no review clause can point at a clause a real delete removes: a review grades against a published version, and a delete of a playbook that was published or that a contract names becomes an archive | obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A contract under review uses a
published playbook, and a published playbook is never really deleted; it is archived, and
obj-lb-playbook.lb-playbook-archive-archive says what that does to reviews.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.k.same-time | same-time | obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once |
| obj-lb-playbook.lb-playbook-archive-delete.k.copy | copy | n/a: a copy made before the delete is its own playbook, with its own key, and the delete never reads it |
| obj-lb-playbook.lb-playbook-archive-delete.k.outside | outside | n/a: nothing leaves Legal Brain; the agent's own playbook is not touched |
| obj-lb-playbook.lb-playbook-archive-delete.k.who-may | who-may | obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes |
| obj-lb-playbook.lb-playbook-archive-delete.k.time | time | obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo |
| obj-lb-playbook.lb-playbook-archive-delete.k.part-done | part-done | obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run |
| obj-lb-playbook.lb-playbook-archive-delete.k.call-fails | call-fails | obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails |
| obj-lb-playbook.lb-playbook-archive-delete.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |
| obj-lb-playbook.lb-playbook-archive-delete.k.empty-input | empty-input | obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused |
| obj-lb-playbook.lb-playbook-archive-delete.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.t.confirm | screen.confirm-delete-playbook.delete | This will delete “<name>” and its clauses. If an open contract still uses it, it is archived instead. | a closed contract also stops the delete, and so does a version ever published; the versions are deleted too, and the dialog does not say so | obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | no |
| obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast | screen.confirm-delete-playbook.delete | Deleted “<name>” | nothing is deleted yet: the delete is sent after 6 seconds, and may then become an archive, so the words say a thing not yet done | obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo | no |
| obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | screen.confirm-delete-playbook.delete | “<name>” was archived, not deleted — <n> open contracts still use it. | a playbook published once and used by no contract is archived too, and the toast then says 0 open contracts | obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | no |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | screen.playbooks-list-screen.delete | Delete | the list's row menu should hold Copy Link and Download only; Delete stays in the title menu | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | no |

## 8. Open questions

```question
id: q.obj-lb-playbook-when-delete-is-real
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead, obj-lb-playbook.c.delete-is-real]
ask: When may a delete really remove a playbook?
options: [today's rule: only when it was never published and no contract, open or closed, uses it; otherwise archive it (recommended); only when no open contract uses it; always]
recommended: today's rule: only when it was never published and no contract, open or closed, uses it; otherwise archive it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "today's rule: a delete really deletes only when the playbook was never published and no contract, open or closed, uses it". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-what-delete-erases
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row]
ask: What does a real delete erase, and what does it keep?
options: [erase the playbook, its clauses and its versions, and write one history row of ids (recommended); erase everything and keep no trace]
recommended: erase the playbook, its clauses and its versions, and write one history row of ids (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a real delete erases the playbook, its clause rows and its version rows, and writes one history row of who deleted which playbook and when". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-delete-undo-window
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
ask: Keep the 6-second Undo that lives only in the browser, so a closed tab still sends the delete?
options: [keep it (recommended); hold the delete on the server so any device can undo it]
recommended: keep it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "keep it: a 6-second Undo kept in the browser; a closed tab still sends the delete". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-delete-half-done
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run]
ask: A real delete removes the clauses, then the versions, then the playbook, and the platform has no transaction across them. If a later step fails, the clauses are already gone for good and the draft stays, empty. Is that acceptable?
options: [accept it: the draft comes back, and pressing Delete again finishes the job (recommended); check the rows are gone again after each step and say which are left; remove the playbook row first, so a failure leaves only rows nobody can reach]
recommended: accept it: the draft comes back, and pressing Delete again finishes the job (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again finishes the job". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-save-after-a-real-delete
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused]
ask: A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen?
options: [refuse the save, keep the typing on screen, and say the playbook was deleted (recommended); bring the playbook back with the new clause]
recommended: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended)
default_if_no_answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
