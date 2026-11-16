---
slice: slice.app-role-ids-are-the-apps-own
kind: today
from: request
book: prd
as_built: same as book
reader: app-role-ids-agent
made_at: 2026-11-17T10:00:00Z
status: draft
slice_kind: bug
---

# Today: the screens' Admin checks use two tenant-wide UAT roles, not the app's own Admin roles

The code was read on branch lb-app-role-ids, from origin/main (6d353fa3).

## 1. The ask
> Harshal Kotti, PM, 17 Nov 2026 (prd-work/pm/request-2026-11-17-app-role-ids.md):
> "don't you think that early should have been taken from the app roles and teams itself?"
> and earlier "the role IDs and team IDs and admin IDs and everything will remain same".

On QA, Email with Outlook is hidden for a QA admin (user 520375) who holds the app's own Admin
roles, because the screen asks for two tenant-wide UAT "Admin" roles nobody on QA holds.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-email.create.r.who-may | part-4-requests/legal-email/create.md | changes | a legal admin is told by the Admin ids | t.01, t.02 |
| legal-document.open-in-editor.r.who-may | part-4-requests/legal-document/open-in-editor.md | reads | Legal is the Legal role or an Admin id (LEGAL_ROLE_IDS) | t.01, t.02 |
| obj-lb-playbook.create.r.only-the-legal-team-creates | part-2-playbooks/obj-lb-playbook/create.md | reads | New Playbook and Clone use LEGAL_ROLE_IDS | t.01, t.03 |
| legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | part-4-requests/legal-comment/sync-comment.md | reads | the Word tag prompt counts an ADMIN_ROLE_IDS holder | t.01 |
| dec.2026-11-02.no-member-records | decisions | changes | named the tenant-wide ids | t.04 |
| screen.playbooks-list-screen.new-playbook | screens/part-2-playbooks.md | changes | said "a workspace Admin role" | t.04 |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:data/members.ts | yes | `LEGAL_ROLE_IDS` and `ADMIN_ROLE_IDS` held `66f6619ee1b7374cd11869e1` and `69d62dc61f85b1915f7de6fd`; `canEmail`, `isLegalUser`, `asksAboutWordTags` read them |
| fe:data/playbookAccess.ts | yes | `mayCreatePlaybook` = `isLegalUser` |
| fe:data/chatShare.ts | yes | `CHAT_ROLES` Admin is `6ae5d9479bb47a32e2e92165`, an app role |
| fe:data/signedInUser.ts | yes | `roleIds` come from /api/user-context `user.roleIds` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix the two Admin ids were tenant-wide UAT roles, taken from what UAT user 51870 held on Nov 1. | legal-email.create.r.who-may | fe:data/members.ts "export const ADMIN_ROLE_IDS" (pre-fix) | no |
| t.02 | Now both sets hold the app's own Admin role `6ae5d9479bb47a32e2e92165` and Teams by Roles Admin `6ae6e7c19bb47a32e2e9219a`. | legal-email.create.r.who-may | fe:data/members.ts "Admin (the app's Admin role)" | yes |
| t.03 | The Teams by Roles Admin alone now counts as legal for New Playbook and Clone, which it did not before. | obj-lb-playbook.create.r.only-the-legal-team-creates | fe:data/playbookAccess.ts "isLegalUser(me.roleIds)" | yes (as the PM's 1:1 swap says) |
| t.04 | The book named the tenant-wide ids (dec.2026-11-02.no-member-records) and "a workspace Admin role" (screen rows). | dec.2026-11-02.no-member-records | prd/decisions/dec.2026-11-02.no-member-records.md | fixed in this slice |

## 5. Hidden links
The server automations (Legal Email | Create, Legal Document | SharePoint, Playbook | Create, Get
Request (gated), Word Comments, Refresh Summary, Delete Permanent) check the same ids on orbit and
still hold the old ones (backend/docs/automations). Not changed here: backend work.

## 6. Book and code disagree
Code error with a book echo: the code took the wrong ids, and the book copied them. Both fixed.

## 7. Already true?
No. t.01 is the bug; t.02 closes it on the screen.

## 8. Open points
See questions.md: the chat-sharing Admin overlap and the server's old ids.
