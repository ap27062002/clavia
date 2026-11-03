---
id: book.answer-obj-lb-playbook-lb-playbook-archive-delete
kind: generated
title: What happens when someone does this: Delete a playbook, or archive it when it was published or a contract uses it
status: generated
---

# What happens when: Delete a playbook, or archive it when it was published or a contract uses it

Action `obj-lb-playbook.lb-playbook-archive-delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete, under This will delete “<name>” and its clauses. If an open contract still uses it, it is archived instead." on Delete Playbook (the question's foot, on the right); "Delete; greyed for anyone but the owner" on Playbooks list (a row's menu, below a rule; **today's code, to be removed** (Delete in the title menu stays)); the Deleted kind on Playbook history rows.
- **Where the code starts it:** `screen.playbooks-list-screen.delete`, `screen.confirm-delete-playbook.delete`.
- **Its own rules:** 11 (6 decided, 5 today).
- **Linked things it reaches:** 13 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → keep; chat-thread.l.playbook → keep; legal-request.l.playbook → keep; obj-lb-contract-review-clause.l.playbook-clause → block; obj-lb-playbook-clause.l.playbook → cascade; obj-lb-playbook-version.l.playbook → cascade; canvas.l.playbook → keep; chat-thread.l.playbook → keep; legal-request.l.playbook → keep; obj-lb-playbook-clause.l.playbook → cascade; obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-version.l.snapshot-clauses → keep; obj-lb-playbook-version.l.playbook → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions · A real delete removes every clause, every version and then the playbook
**When** a delete may be real, **the system shall** remove every clause row of the playbook, then every version row, then the playbook row, so nothing is left that names the playbook.
- Status: decided; open: q.obj-lb-playbook-what-delete-erases.
- Uses the test [obj-lb-playbook.c.delete-is-real](../part-2-playbooks/obj-lb-playbook/00-about.md) (a delete may really delete): the playbook was never published (`published_version` is empty), and no contract, open or closed, names it. Otherwise a delete archives it instead
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes: Given Ana owns the draft "Vendor MSA", never published, with 12 clauses and one version row from a copy; no contract names "Vendor MSA". When Ana chooses Delete, confirms, and waits 6 seconds. Then the playbook row, its 12 clause rows and its version row are gone; one history row of kind deleted holds Ana's user id, the key of "Vendor MSA" and the time, and no name; read back: the Playbooks list, read again, has no "Vendor MSA", and `/playbooks/<its key>` says "This playbook no longer exists.".

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead · A playbook that was published, or that any contract names, is archived instead of deleted
**If** the playbook was ever published, or any contract, open or closed, names it, **then the system shall** not delete it, and shall archive it instead and answer how many contracts name it and how many of them are open.
- Status: decided; open: q.obj-lb-playbook-when-delete-is-real.
- Uses the test [obj-lb-playbook.c.delete-is-real](../part-2-playbooks/obj-lb-playbook/00-about.md) (a delete may really delete): the playbook was never published (`published_version` is empty), and no contract, open or closed, names it. Otherwise a delete archives it instead
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived: Given Ana owns "NDA", published as v2; one closed contract and one contract at status progress name "NDA". When Ana deletes "NDA" and the 6 seconds pass. Then "NDA" is archived; its clauses and versions stay; the toast says "“NDA” was archived, not deleted — 1 open contract still uses it."; read back: the Playbooks list, read again, shows "NDA" with status Archived.

#### obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first · Delete asks before it does anything
**When** the owner chooses Delete, **the system shall** first ask in a "Delete Playbook" dialog, and shall do nothing unless the owner presses Delete in it.
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.cancel-keeps-it: Given Ana owns the draft "Vendor MSA". When Ana chooses Delete in its title menu, then presses Cancel in "Delete Playbook". Then nothing is sent and nothing changes; read back: "Vendor MSA" is still in the Playbooks list.

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo · The delete is sent only after 6 seconds with no Undo
**When** the owner confirms Delete, **the system shall** take the playbook off every list and page at once, show "Deleted “<name>”" with Undo for at least 6 seconds (longer while the pointer rests on it), and send the delete only when the 6 seconds pass with no Undo; a tab that is closed or left in that time sends it at once.
- Status: decided; open: q.obj-lb-playbook-delete-undo-window.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.undo-brings-it-back: Given Ana owns the draft "Vendor MSA" and has it open over the list. When Ana confirms Delete, and presses Undo 3 seconds later. Then the page closes to the list at once, and "Deleted “Vendor MSA”" shows with Undo; after Undo the playbook page opens again, and nothing was sent to the server; read back: the Playbooks list, read again, still has "Vendor MSA" as a draft.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-closed-tab-still-deletes: Given Ana owns the draft "Old NDA", never published and unused. When Ana confirms Delete and closes the tab 2 seconds later. Then the delete is sent as the tab closes; read back: on a new tab, the Playbooks list has no "Old NDA".

#### obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late · An Undo pressed after the delete was sent changes nothing
**If** the owner presses Undo after the delete has been sent, **then the system shall** change nothing and say "Too late to undo — the delete has already been sent."
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.undo-too-late: Given Ana confirmed Delete of "Old NDA" 6 seconds ago, and the delete has been sent. When Ana presses Undo on a toast still on screen. Then the screen says "Too late to undo — the delete has already been sent."; "Old NDA" does not come back.

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened · When the delete became an archive, the playbook comes back and the screen says so
**When** the answer says the playbook was archived instead, **the system shall** put the playbook back in the list, as archived, and say "“<name>” was archived, not deleted —" with the number of open contracts that still use it.
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived: Given Ana owns "NDA", published as v2; one closed contract and one contract at status progress name "NDA". When Ana deletes "NDA" and the 6 seconds pass. Then "NDA" is archived; its clauses and versions stay; the toast says "“NDA” was archived, not deleted — 1 open contract still uses it."; read back: the Playbooks list, read again, shows "NDA" with status Archived.

#### obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes · Only the owner may delete a playbook
**If** the person who asks is not the playbook's owner, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete: Given Ana owns the draft "Vendor MSA"; Priya is an Admin on the Legal team and is not the owner. When Priya calls the archive automation with the job delete for "Vendor MSA", going round the screens. Then the call is refused with "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."; "Vendor MSA" is unchanged.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused · A delete of a playbook that is already gone is refused
**If** the key names no playbook, **then the system shall** write nothing and answer "No playbook found with key <key>"; the screen puts the row back until the list is read again, and says the delete failed.
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once: Given Ana has the Playbooks list open in two tabs, and "Old NDA" is a never-used draft. When Ana deletes "Old NDA" in both tabs, one second apart, and both 6 second windows pass. Then the first delete removes it; the second is refused, and its tab shows the automation's own words, "No playbook found with key <its key>"; the row shows again in the second tab until the list is read again, then it is gone.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row · A real delete writes one history row of ids
**When** a playbook is really deleted, **the system shall** write one history row of kind kind.playbook-history.deleted that holds who deleted it, as a platform user id, which playbook, by its key, and when, and copies no name or email.
- Status: decided; open: q.obj-lb-playbook-what-delete-erases.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes: Given Ana owns the draft "Vendor MSA", never published, with 12 clauses and one version row from a copy; no contract names "Vendor MSA". When Ana chooses Delete, confirms, and waits 6 seconds. Then the playbook row, its 12 clause rows and its version row are gone; one history row of kind deleted holds Ana's user id, the key of "Vendor MSA" and the time, and no name; read back: the Playbooks list, read again, has no "Vendor MSA", and `/playbooks/<its key>` says "This playbook no longer exists.".

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run · A step that fails stops the run, and pressing Delete again finishes it
**If** a step of a real delete fails, **then the system shall** stop there, leave gone what it already removed, put the playbook back on screen and say why, in the failure's own words or else that it could not be deleted; pressing Delete again finishes the job, because the draft is still never published and unused.
- Status: decided; open: q.obj-lb-playbook-delete-half-done.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails: Given Ana's draft "Old NDA" has 5 clauses and one version row, and is never published and unused. When the delete runs and the version step fails. Then the 5 clause rows are gone, and the version row and the playbook row stay; the screen puts "Old NDA" back and says "“Old NDA” could not be deleted."; Ana presses Delete again, and this time the version row and the playbook row are removed; read back: the Playbooks list, read again, has no "Old NDA".

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused · A save from a screen still open on a really deleted playbook is refused
**If** an editor's sheet, or the owner's second tab, saves typing after the playbook was really deleted, **then the system shall** refuse the save, write no clause row and no playbook row, keep the typing on that screen, and say the playbook was deleted.
- Status: decided; open: q.obj-lb-playbook-save-after-a-real-delete.
- Example obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete: Given Ana has the never-used draft "Old NDA" open in two tabs. When Ana deletes it in the first tab, and 10 seconds later types a new clause in the second tab. Then the save is refused, the typing stays on the second tab, and it says the playbook was deleted; read back: no clause row names "Old NDA", and the Playbooks list has no "Old NDA".

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → obj-lb-playbook): **keep**. A canvas open on the playbook keeps its key; the panel reads it again and says "This playbook no longer exists.".
  - Rule [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) (today): **When** the canvas is opened for something, **the system shall** keep what it needs to draw a frame — its kind, its handle, the version being read, the page it was opened for, whether it came from a list and whether it came from a playbook's link — and **shall not** check that a record with that handle exists or that the person may read it; the panel asks for the record when it draws, and says on screen which of a failed read, a read still running, a record that is not there, or a record this person may not see it got.
- **chat-thread.l.playbook** (chat-thread → obj-lb-playbook): **keep**. The playbook's chat keeps its address, `pb-ses-<key>`; it still opens, with no playbook beside it, and brings nothing in for a playbook that is gone.
  - Rule [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) (decided; open: q.obj-lb-playbook-version-publish-history-row): **While** a screen shows a link whose thing has been deleted, or can no longer be read, **the system shall** show a plain deleted state in its place, in words, and keep drawing everything else on the screen; it shall never show a blank, a raw id, or an error that stops the screen.
- **legal-request.l.playbook** (legal-request → obj-lb-playbook): **keep**. A request keeps the playbook id it holds, and a screen that shows it shows the plain deleted state. No request run writes this id today, so every request holds none.
  - Rule [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (its words are above).
- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause → obj-lb-playbook-clause): **block**. No review clause can point at a clause a real delete removes: a review grades against a published version, and a delete of a playbook that was published or that a contract names becomes an archive.
  - Rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A playbook that was published, or that any contract names, is archived instead of deleted (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **cascade**. Every clause row of the playbook is removed, before the playbook row.
  - Rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A real delete removes every clause, every version and then the playbook (its words are above).
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version → obj-lb-playbook): **cascade**. Every version row of the playbook is removed, before the playbook row.
  - Rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A real delete removes every clause, every version and then the playbook (its words are above).

### Things that point at this obj-lb-playbook, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **canvas.l.playbook** (canvas stores it at `open.artifact.props.entityId`, while `open.artifact.type` is `Playbook`): **keep**. Home: [canvas.l.playbook](../part-1-chat/canvas/00-about.md).
  - Rule [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) · The frame keeps a handle, not a record (its words are above).
- **chat-thread.l.playbook** (chat-thread stores it at `id` on `Thread`, everything after the `pb-ses-` prefix. It names the playbook only; the id of the playbook's chat is kept on the playbook, obj-lb-playbook.l.chat): **keep**. Home: [chat-thread.l.playbook](../part-1-chat/chat-thread/00-about.md).
  - Rule [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (its words are above).
- **legal-request.l.playbook** (legal-request stores it at `playbookId`): **keep**. Home: [legal-request.l.playbook](../part-4-requests/legal-request/00-about.md).
  - Rule [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause stores it at `playbook` (the playbook's `playbook_key`)): **cascade**. Home: [obj-lb-playbook-clause.l.playbook](../part-2-playbooks/obj-lb-playbook-clause/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A real delete removes every clause, every version and then the playbook (its words are above).
  - **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause stores it at `playbook_clause`): **keep**. Home: [obj-lb-contract-review-clause.l.playbook-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md).
    - Rule [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (decided; open: q.obj-lb-playbook-clause-remove-a-cited-clause): **When** an editor deletes a clause that a contract review cites, **the system shall** delete it like any other clause, and leave the review clause with its key; the review keeps working, because it reads the clause from the version it pinned, and a screen that looks the clause up shows it as deleted.
  - **obj-lb-playbook-version.l.snapshot-clauses** (obj-lb-playbook-version stores it at `snapshot.clauses[].id` (the clause key without the playbook key and the dash)): **keep**. Home: [obj-lb-playbook-version.l.snapshot-clauses](../part-2-playbooks/obj-lb-playbook-version/00-about.md).
    - Rule [obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (decided; open: q.obj-lb-playbook-version-when-made): **When** a clause is deleted, **the system shall** leave every version of the playbook as it was, so each version that held the clause still shows it with its wording, and restoring such a version writes the clause again under the same clause key.
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version stores it at `playbook` (the playbook's `playbook_key`)): **cascade**. Home: [obj-lb-playbook-version.l.playbook](../part-2-playbooks/obj-lb-playbook-version/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A real delete removes every clause, every version and then the playbook (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Deleted (kind.playbook-history.deleted): the Deleted kind on Playbook history rows. Home: [kind.playbook-history.deleted](../part-2-playbooks/kinds-playbook-history.md).

History types it writes, and the triggers that listen to them:

- Deleted (kind.playbook-history.deleted). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).

## 6. History rows it writes

- [obj-lb-playbook.history.playbook-events](../part-2-playbooks/obj-lb-playbook/00-about.md): one playbook history row each (decided), of a kind from kinds-playbook-history.md: kind.playbook-history.deleted, kind.playbook-history.restored, kind.playbook-history.owner-changed. Each carries who acted, as a platform user id, and when. Where the row is stored is the developers' call. **Today none is written**. Copies: obj-lb-playbook.f.playbook-key · obj-lb-playbook.f.owner-user-id · obj-lb-playbook-version.f.number. Name readable after the target is deleted: no: the row keeps ids only, never a name or an email, so after a delete the screen shows the plain deleted state (conv.deleted-link.r.a-deleted-link-reads-as-deleted). Kept for: for ever, ids only; a person who is erased keeps their id and the screen shows Deleted user (q.obj-lb-playbook-history-kept-for).
- A person's history row of type Deleted (kind.playbook-history.deleted); see [kind.playbook-history.deleted](../part-2-playbooks/kinds-playbook-history.md).

## 7. Other cases

- **call-fails**: [obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md). Given Ana's draft "Old NDA" has 5 clauses and one version row, and is never published and unused. When the delete runs and the version step fails. Then the 5 clause rows are gone, and the version row and the playbook row stay; the screen puts "Old NDA" back and says "“Old NDA” could not be deleted."; Ana presses Delete again, and this time the version row and the playbook row are removed; read back: the Playbooks list, read again, has no "Old NDA".
- **changed-while-open**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; open: q.obj-lb-playbook-save-after-a-real-delete).
- **copy**: n/a, a copy made before the delete is its own playbook, with its own key, and the delete never reads it.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A delete of a playbook that is already gone is refused (today).
- **empty-input**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A delete of a playbook that is already gone is refused (today).
- **outside**: n/a, nothing leaves Legal Brain; the agent's own playbook is not touched.
- **part-done**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A step that fails stops the run, and pressing Delete again finishes it (decided; open: q.obj-lb-playbook-delete-half-done).
- **same-time**: [obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md). Given Ana has the Playbooks list open in two tabs, and "Old NDA" is a never-used draft. When Ana deletes "Old NDA" in both tabs, one second apart, and both 6 second windows pass. Then the first delete removes it; the second is refused, and its tab shows the automation's own words, "No playbook found with key <its key>"; the row shows again in the second tab until the list is read again, then it is gone.
- **time**: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · The delete is sent only after 6 seconds with no Undo (decided; open: q.obj-lb-playbook-delete-undo-window).
- **who-may**: [obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · Only the owner may delete a playbook (today).

## 8. Where the screen says something else

- screen.confirm-delete-playbook.delete shows: This will delete “<name>” and its clauses. If an open contract still uses it, it is archived instead.. What really happens: a closed contract also stops the delete, and so does a version ever published; the versions are deleted too, and the dialog does not say so (rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md)).
- screen.confirm-delete-playbook.delete shows: Deleted “<name>”. What really happens: nothing is deleted yet: the delete is sent after 6 seconds, and may then become an archive, so the words say a thing not yet done (rule [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md)).
- screen.confirm-delete-playbook.delete shows: “<name>” was archived, not deleted — <n> open contracts still use it.. What really happens: a playbook published once and used by no contract is archived too, and the toast then says 0 open contracts (rule [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md)).
- screen.playbooks-list-screen.delete shows: Delete. What really happens: the list's row menu should hold Copy Link and Download only; Delete stays in the title menu (rule [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download](../part-2-playbooks/obj-lb-playbook/00-about.md)).

## 9. Rules on other pages that decide part of this

- [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) · The frame keeps a handle, not a record (today).
- [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; open: q.obj-lb-playbook-version-publish-history-row).
- [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · A clause a contract review cites is removed like any other; the review reads its pinned version (decided; open: q.obj-lb-playbook-clause-remove-a-cited-clause).
- [obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · Every version keeps a deleted clause as it was (decided; open: q.obj-lb-playbook-version-when-made).
- [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download](../part-2-playbooks/obj-lb-playbook/00-about.md) · A list row's menu holds Copy Link and Download only (decided; open: q.playbook-list-row-menu).

## 10. Open questions on the way

- [q.obj-lb-playbook-clause-remove-a-cited-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (one-way door, answered): A contract review clause names the playbook clause it was graded against, by its key. When an editor deletes that clause from the draft, what happens? Restoring a version keeps such a clause; the sheet's delete does not check. If no answer: wait.
- [q.obj-lb-playbook-delete-half-done](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): A real delete removes the clauses, then the versions, then the playbook, and the platform has no transaction across them. If a later step fails, the clauses are already gone for good and the draft stays, empty. Is that acceptable? If no answer: wait.
- [q.obj-lb-playbook-delete-undo-window](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): Keep the 6-second Undo that lives only in the browser, so a closed tab still sends the delete? If no answer: wait.
- [q.obj-lb-playbook-history-kept-for](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): How long are the playbook history rows kept (deleted, restored, owner changed, published)? They hold ids only. If no answer: wait.
- [q.obj-lb-playbook-version-publish-history-row](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Should each publish write a history row, and what may it copy? If no answer: wait.
- [q.obj-lb-playbook-version-when-made](../part-2-playbooks/obj-lb-playbook-version/00-about.md) (one-way door, answered): When is a playbook version saved? If no answer: wait.
- [q.obj-lb-playbook-what-delete-erases](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): What does a real delete erase, and what does it keep? If no answer: wait.
- [q.obj-lb-playbook-when-delete-is-real](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): When may a delete really remove a playbook? If no answer: wait.
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.playbook-list-row-menu](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): What does the menu on a Playbooks list row hold? If no answer: as the enterprise chat: Copy Link and Download only.

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
