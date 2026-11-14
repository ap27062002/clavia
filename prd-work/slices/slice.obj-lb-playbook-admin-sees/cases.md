---
id: cases.lb-766-admin-sees-all
kind: cases
slice: slice.obj-lb-playbook-admin-sees
change: chg.2026-11-15.lb-766-admin-sees-all
status: draft
---

# Cases: slice.obj-lb-playbook-admin-sees

## 1. What changes
`canSee` gains an Admin case (a new `admin` argument, true for `isLegalAdmin(me)`), checked right
after the owner check and before the chat and published-audience checks, so a Legal Admin sees
every playbook whatever its status or audience. The title menu's non-owner branch gains Archive
(or Restore) beside Delete, gated on the same `deleter` test Delete already used. `canEdit` is
untouched.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.view (the list row, the playbook page) | obj-lb-playbook | read | `canSee` decides whether the row and the page are reachable at all | yes |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | update | the title menu now offers Archive to a non-owner Admin | yes |
| obj-lb-playbook.lb-playbook-archive-unarchive | obj-lb-playbook | update | the title menu now offers Restore to a non-owner Admin | yes |
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-playbook | delete | unchanged: `mayDeletePlaybook` already carried the Admin case (LB-642) | yes |

No action is added or removed. No new field, link or state is introduced: `canSee`'s new
argument is computed from the signed-in person's own roles and teams (`isLegalAdmin`), never
stored on the playbook row.

## 3. Ripple rows
None: the change adds no link and touches no existing link's ripple. `canSee`/`canEdit` read the
playbook's own stamped fields (`ownerUserId`, `status`, `audience`, `shared_with`) and the
signed-in person's own roles/teams; nothing here points at or away from another thing.

## 4. Part-way rows
None: a playbook has no members, run or queue. Who reads it is a point-in-time test on every
render, not a state a person is "inside" of.

## 5. Step kind rows
None: no multi-step flow changes; Archive, Restore and Delete are each one automation call,
unchanged by this slice beyond which screens offer them.

## 6. History rows
None: `canSee` writes no history row (a read gate, not a write). Archive/Restore/Delete's own
history rows are unchanged; only who the title menu shows them to changes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.r.an-admin-reads-drafts-too~sharing-setting | other | sharingConfig.sharingOn | n/a: not in the book | keep | the app's `enableArtifactSharing` kill-switch gates `canSee` at the call site in `PlaybooksListScreen`, not inside `canSee` itself; while it is off (never in this deploy: `SHARING.enableArtifactSharing: true`), the list falls back to `isOwner` for everyone, Admin included, same as before this slice | o.01 (today.md) | two-way | app:data/sharingConfig.ts "export const SHARING: SharingConfig = {" |
| obj-lb-playbook.lb-playbook-archive-archive~qa-automation-owner-gate | other | the archive/unarchive automation on QA | book's done gap (LB-642 PR #576): the delete automation's legal-admin test lets an admin past only for a delete, not archive | keep | the automation gate is a separate, already-tracked gap (not this ticket's); the app now offers Archive/Restore to an Admin and shows the automation's own refusal words if QA still refuses a non-owner archive, same as any other refused call | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Not the playbook's owner, and not a legal admin asking for a delete?" |

## 8. Questions
None: obj-lb-playbook.r.an-admin-reads-drafts-too is already `status: decided`
(decision: dec.2026-11-02.who-may-see-and-change-a-playbook), and q.playbook-admins-see-all-drafts-too
is answered (pm:answers.md "yes, drafts too: an admin sees every playbook, draft or live, read only
unless they are also an editor"). No new question is opened by this slice.
