---
id: cases.playbook-visibility-every-surface
kind: cases
slice: slice.playbook-visibility-every-surface
change: chg.2026-11-17.playbook-visibility-every-surface
status: draft
---

# Cases: slice.playbook-visibility-every-surface

## 1. What changes

Nothing is added, changed or removed about what a playbook stores or who is granted what; the
rule (`obj-lb-playbook.r.who-may-see-a-playbook`) was already decided and already right. Five
screens read `canSee`/`linkPageState`; two of them were leaving the Admin or the chat right out.
This slice makes every one of them pass the same, required viewer value, so a future caller that
drops a right fails to build instead of failing to show the playbook.

## 2. Actions the change touches

| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.r.who-may-see-a-playbook (read, every surface) | obj-lb-playbook | domain | `canSee`'s shape changes; every caller is re-checked | yes |
| obj-lb-playbook.r.an-admin-reads-drafts-too | obj-lb-playbook | domain | the link page now carries the Admin case too; so does the list's row menu (Archive/Restore) | yes |
| obj-lb-playbook.c.may-edit / obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | obj-lb-playbook | domain | the list's row menu now reads the row's chat rights for Edit with Chat on a row the viewer does not own | yes |
| screen.playbook-artifact-details (the link page) | obj-lb-playbook | read | THE BUG: `linkPageState` passed neither right | yes |
| screen.playbooks-list-screen (the list, row filter) | obj-lb-playbook | read | THE BUG: the row filter passed `admin` but not `chat` | yes |
| screen.playbooks-list-screen (the list, row ⋯ menu) | obj-lb-playbook | read | ADDED SCOPE (coordinator, same session): the row menu offered neither Archive/Restore for a non-owner Admin nor Edit with Chat for a non-owner chat editor | yes |

## 3. Ripple rows

None: `canSee` and `linkPageState` are pure reads of an already-read row; this slice touches no
link, writes nothing, and changes no other thing's field.

## 4. Cases

| case | who/what | expected | covered by |
|---|---|---|---|
| who-may: owner | the playbook's own owner | sees it, every state | existing proof rows (unchanged) |
| who-may: Admin, restricted published, not named | a Legal Admin not on `shared_with` | sees it on the list (already worked), and now on the link page too | proof.playbook-admin-opens-a-restricted-playbooks-link |
| who-may: outsider, restricted published, not named, not Admin | nobody | the no-access page | proof.playbook-outsider-is-refused-the-same-link |
| who-may: chat sharer, draft, not owner, not Admin | a Commenter/Contributor/Admin on the playbook's chat | sees it on the list under Shared with you, and on its own page, read (and comment) only | proof.playbook-chat-sharer-sees-a-draft-on-list-and-link |
| who-may: review picker (unchanged) | an Admin or a chat sharer picking a live playbook for a review | kept exactly as it behaves today, not widened by this slice | unit tests on `visiblePlaybooks` |
| row menu: Admin, not owner | a Legal Admin on a row they do not own | Archive (or Restore on an archived row) and Delete; no Edit with Chat, Rename or Share | proof.playbook-list-row-menu-admin-archive-restore |
| row menu: chat Contributor/Admin, not owner | a Contributor or Admin on the row's chat | Edit with Chat shows | proof.playbook-list-row-menu-chat-contributor-edits |
| row menu: chat Commenter, not owner | a Commenter on the row's chat | no Edit with Chat; only View, Copy Link, Download (+ Duplicate where offered) | proof.playbook-list-row-menu-chat-contributor-edits |
| row menu: outsider who sees it only because it is published | nobody named on its chat or shared_with, not an Admin | View, Copy Link, Download (+ Duplicate where offered) only | unit tests on `rowMenuItems` |
| row menu: the viewer's own row | the owner, Admin or not | Archive/Restore never show there from the list (unchanged: they stay on the playbook's own page) | unit tests on `rowMenuItems` |

## 5. People part way through

n/a: nobody is a member, a run or a queue of a playbook's visibility; this is a read, checked
fresh on every open.

## 6. History and privacy

No new history row and nothing newly kept or erased: `canSee`/`linkPageState` write nothing. This
IS a privacy-kind fix (who may read a record), which is why `size_slice.py` forces the full line.

## 7. What the screen shows

Unchanged states, now reached by the right people: the link page's `shown`/`access`/`broken`/
`loading` states (`app/src/clavia/playbooks/PlaybookDetailsPage.tsx`, `ArtifactBlocked`), and the
list's existing rows and tabs. No new screen state was added.
