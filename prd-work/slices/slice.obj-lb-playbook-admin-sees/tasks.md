---
id: tasks.obj-lb-playbook-admin-sees
kind: tasks
slice: slice.obj-lb-playbook-admin-sees
change: chg.2026-11-15.lb-766-admin-sees-all
planned_by: lb-766-agent
status: done
---

# Tasks: slice.obj-lb-playbook-admin-sees

Written after the build (a small, single-condition code-error fix; the same agent planned and
built it in one pass rather than handing sized tasks to separate builders), to keep the record
LINE.md asks for: every row and proof named by a task.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-list.scope.who-sees-what | gaps.json row's `feature` cell |
| depth | full (size_slice.py said `full`: kind `access`) | size.json |
| rows to cover | 2 (obj-lb-playbook.c.may-see, obj-lb-playbook.r.an-admin-reads-drafts-too) | cases.md, chg.md |
| rows that need no build | 1 (obj-lb-playbook.c.may-edit: stays unchanged by rule) | section 4 |
| rows to build | 2 | chg.md |
| proofs | 0 (none yet in `prd/proofs.md` for this rule; see note below) | prd/proofs.md |
| build items | 4 (canSee, titleMenuItems, 2 call-site + guard updates) | section 2 |
| layers | 1 (frontend only) | section 2 |
| data moves | 0 | section 2 |

Note on proofs: `prd/proofs.md` has no row yet naming
`obj-lb-playbook.r.an-admin-reads-drafts-too`'s plain-words test (its example
`obj-lb-playbook.x.priya-reads-a-draft` has `proof: none`). This slice adds unit-test proof at
the code level (section 4) but a `write-proofs` pass should still add the book-level proof row;
flagged in the PR rather than invented here, since write-proofs runs from the book alone, by an
agent that does not build.

## 2. Build items
| entity | layer | source | inventory id |
|---|---|---|---|
| code: data/playbookAccess.ts `canSee` | frontend | fe:data/playbookAccess.ts "export function canSee(row: Access, me: string" | n/a: frontend helper, no inventory id |
| code: clavia/playbooks/playbookTitleMenu.ts `titleMenuItems` | frontend | fe:clavia/playbooks/playbookTitleMenu.ts "export function titleMenuItems(s: TitleMenuState)" | n/a: frontend helper |
| code: clavia/playbooks/PlaybooksListScreen.tsx (call site) | frontend | fe:clavia/playbooks/PlaybooksListScreen.tsx "canSee(p, me.userId, undefined, admin)" | screen.playbooks-list |
| code: clavia/playbooks/PlaybookChatGate.tsx, clavia/artifact/viewers/PlaybookArtifact.tsx (call sites + archive/restore guards) | frontend | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!(mine \|\| deleter)" | screen.playbook-artifact |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | test | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:canSee-admin-case | `canSee` returns true for an Admin (any status, any audience), right after the owner check | fe | code: data/playbookAccess.ts `canSee` | obj-lb-playbook.c.may-see | none (unit test added; book proof row open, flagged in PR) | none | frontend | ua:code-app-agent | app/src/data/playbookAccess.test.ts | none: O(1) role/team check | none |
| task:title-menu-admin-case | the title menu offers `archive`/`restore` beside `delete` to a non-owner whose `deleter` is true | fe | code: clavia/playbooks/playbookTitleMenu.ts `titleMenuItems` | obj-lb-playbook.r.an-admin-reads-drafts-too | none (unit test added; book proof row open) | task:canSee-admin-case | frontend | ua:code-app-agent | app/src/clavia/playbooks/playbookTitleMenu.test.ts | none | none |
| task:list-and-page-call-sites | the Playbooks list and the playbook page's guard pass `isLegalAdmin(me)` into `canSee`; `restore`/`onArchive` guards allow `mine \|\| deleter` | fe | code: clavia/playbooks/PlaybooksListScreen.tsx, clavia/playbooks/PlaybookChatGate.tsx, clavia/artifact/viewers/PlaybookArtifact.tsx | obj-lb-playbook.c.may-see | none (manual read-through + full vitest/tsc/lint pass; no screen-level proof row yet) | task:canSee-admin-case, task:title-menu-admin-case | frontend | ua:test-author-agent (not run: no Test Studio scenario exists yet for this path; flagged for a later test-author pass) | n/a | none | none |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| obj-lb-playbook.c.may-edit stays `isOwner \|\| chat?.canSend`, unchanged by the Admin case | fe:data/playbookAccess.ts "return isOwner(row, me) \|\| !!chat?.canSend" | any `canEdit` call with an Admin who is not the owner and not a chat editor | app/src/data/playbookAccess.test.ts (`canEdit` tests, unchanged) |
| the row menu (`rowMenuItems`) already offers Delete to `mayDeletePlaybook` (owner or admin); no row-menu change was needed | fe:clavia/playbooks/playbookListRules.ts "mayDeletePlaybook(s.row, s.me) ? (['delete']" | any row an Admin may delete | app/src/clavia/playbooks/playbookListRules.test.ts (unchanged, still passing) |

## 5. Read limits
None: no new list, query or paging; `isLegalAdmin` reads the already-loaded signed-in person,
no new fetch.
