---
slice: slice.obj-lb-playbook-admin-sees
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-766-agent
made_at: 2026-11-15T00:00:00Z
status: draft
slice_kind: bug
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: a Legal Admin sees every playbook, drafts and archived ones too

## 1. The ask
> Atlas LB-766 "Playbooks list | Who sees what | A Legal Admin sees every playbook, drafts and
> archived ones too"

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.an-admin-reads-drafts-too | access | obj-lb-playbook.r.an-admin-reads-drafts-too | An Admin on the Legal team sees no more than anyone else: `canSee` lets in the owner and the published audience only, so an Admin never sees another person's draft or archived playbook, and cannot reach its Delete |

Seeds given to find_touched.py: obj-lb-playbook.c.may-see, obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.c.may-edit.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing the condition and rule sit on | n/a: thing row only |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | changes | `canSee` must add the Admin case | t.01, t.02 |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the rule says the Admin case never widens `canEdit` | t.03 |
| obj-lb-playbook.r.an-admin-reads-drafts-too | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the rule this gap is against; the title menu must offer Archive/Restore too | t.02, t.04 |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | part-2-playbooks/obj-lb-playbook/00-about.md | changes | its own prose ("an Admin gets no more than anyone else") goes stale once two of its four screens carry the Admin case | t.01, t.02 |
| added by reader: obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | part-2-playbooks/obj-lb-playbook/00-about.md | reads | Delete already uses `mayDeletePlaybook` (owner or admin); the fix reuses the same `deleter` test for Archive/Restore | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| app:data/playbookAccess.ts | n/a | n/a | yes | `canSee(row, me, chat?, admin?)`; owner always, then (new) `admin`, then chat, then published audience |
| app:data/members.ts | n/a | n/a | yes | `isLegalAdmin(me)` already existed (used by `mayDeletePlaybook`, Intake); reused here for `canSee` and the title menu |
| app:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | the list's row filter: `sharing ? canSee(p, me.userId) : isOwner(p, me.userId)`, with no admin case |
| app:clavia/playbooks/PlaybookChatGate.tsx | n/a | n/a | yes | the chat route's gate: `canSee(row, me.userId, chat.rights)` decides ArtifactBlocked vs the "owner's chat" message |
| app:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | `PlaybookArtifactLive`'s guard calls `canSee` the same way; `PlaybookArtifact` computes `mine`, `owner`, `deleter` and gates Publish/Rename/Archive/Restore/Delete and `editable` |
| app:clavia/playbooks/playbookTitleMenu.ts | n/a | n/a | yes | `titleMenuItems`: the `!mine` branch offered only `restore-version` and `delete`, never `archive`/`restore` |
| app:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | `rowMenuItems`: Delete already uses `mayDeletePlaybook`; no Archive/Restore item exists in the row menu for anyone (owner included) — unaffected |
| app:review/logic/livePlaybooks.ts | n/a | n/a | yes | the Word pane's `visiblePlaybooks`; filters to `status === 'live'` before calling `canSee`/`isOwner`; out of this gap's scope (not named by the ticket, no draft/archived rows reach it) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `canSee` lets in the owner, then anyone the chat is shared with, then the published audience; it has no Admin case at all | obj-lb-playbook.c.may-see | app:data/playbookAccess.ts "if (isOwner(row, me)) return true" | no |
| t.02 | The Playbooks list and the playbook page's guard both call `canSee` with no admin flag, so a Legal Admin's list filters out another owner's draft and archived playbook, and the page shows ArtifactBlocked for it | obj-lb-playbook.r.an-admin-reads-drafts-too | app:clavia/playbooks/PlaybooksListScreen.tsx "sharing ? canSee(p, me.userId) : isOwner(p, me.userId)" | no |
| t.03 | `canEdit` is `isOwner(row, me) || !!chat?.canSend` alone; it has no Admin case, and the fix does not add one | obj-lb-playbook.c.may-edit | app:data/playbookAccess.ts "return isOwner(row, me) \|\| !!chat?.canSend" | yes |
| t.04 | The title menu's `!mine` branch offers `restore-version` (to an editor) and `delete` (to `deleter`, owner-or-admin) only; it never offers `archive` or `restore` to anyone but the owner | obj-lb-playbook.r.an-admin-reads-drafts-too | app:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return [...(restoreVersion" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at obj-lb-playbook; none touch who-may-see | 0 |
| used-by | grep for `canSee(` across app/src | 1 (listed in section 2/3: the 5 call sites) |
| history | grep for a history row this rule writes; none — a read gate writes nothing | 0 |
| timer | none; `canSee` is a pure read-time test, no timer reads it | 0 |
| shared-code | `canSee`, `canEdit`, `mayDeletePlaybook` are all shared helpers already; no new shared code added | 0 |
| copy | n/a; no duplicate or clone path reads `canSee` | 0 |

### Found
(none; `canSee` and `isLegalAdmin` take no stored link, only the signed-in person's own roles/teams and the row's own stamped fields)

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | obj-lb-playbook.r.an-admin-reads-drafts-too | [decided] an Admin sees every playbook, draft, published or archived, read only unless also an editor | `canSee` has no Admin case at all | missing-in-book → wait, the book already has the row; this is the gap itself, so: code lacks the decided rule |
| d.02 | t.02 | obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | (today) "an Admin gets no more than anyone else" | true today, but goes stale once the fix lands (two of four screens then carry the Admin case) | version-stale once this slice ships |

## 7. Already true?
Answer: no
- t.01, t.02, t.04 show `canSee` and the title menu have no Admin case today; the decided rule (obj-lb-playbook.r.an-admin-reads-drafts-too) is not met.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should the Admin bypass apply even while the app's `sharing` setting is off (today always on; `PlaybooksListScreen` only calls `canSee` when `sharing` is true)? | no | t.02 |
| o.02 | The QA automation behind Archive/Restore may still refuse a non-owner caller (LB-642's done gap row: the delete automation's legal-admin test lets an admin past only for a delete, not archive) — does the app still offer the item, with the automation's own refusal shown if it comes back? | no | t.04 |
