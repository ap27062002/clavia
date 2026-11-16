---
slice: slice.repository-share-binding
kind: today
from: gaps
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: lb-864-share-binding
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: the Repository's Share dialog says "Share is not connected yet." (Atlas LB-864)

Read on branch fix/lb-864-share-binding, off `origin/main` (commit fd0900d5). Backend dev Pranshu,
on LB-864: "Add the Share binding to callables.ts with the data source id
e_6af9fb9a557699707ff640b5, so the dialog stops saying 'Share is not connected yet.'" Automation:
`Legal Repository | Share` (6af9b6f1a8d78841dab06c2b), ops read, invite, remove, access.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| marked-not-built:legal-repository-document.share.repository-share-binding | marked-not-built | legal-repository-document.share | the dialog, row menu and every pure rule were already built, but `REPOSITORY_SHARE` was hand-set to `null`, so the dialog always said "Share is not connected yet." |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.share | part-6-vault/legal-repository-document/share.md | reads | the action this binding turns on; the dialog, Invite, Remove access and General access are already coded against it | t.01 |
| feat.repository-list.scope.share | part-6-vault/feature page | reads | the home feature of Share | t.01 |

No book row is added, changed or removed: this is a code-only connect of an already-decided
action to the data source its owning automation now has. The `ours: no-code-yet` marker on
`legal-repository-document.share` is for the book's own PR to update (out of scope here; this
worktree's `prd/` carries no copy of that page yet, and this PR does not touch `prd/`).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | fd0900d5 | this PR | yes | `REPOSITORY_SHARE: CallableBinding \| null = null`, with a comment saying Share "has NO data source on the app's global page yet"; `useRepositoryShare` picks `useLiveShare` only when this is non-null, else `useNoShare`, whose `run` always answers `{ ok: false, error: 'Share is not connected yet.' }` |
| fe:data/callables.ts | fd0900d5 | fd0900d5 | yes | every other Repository callable (`LEGAL_REPOSITORY_LIST`, `_GET`, `_UPDATE`, `_DOWNLOAD`, `_DELETE`) already has a generated `>>> callable <<<` block at `context.resourceVersion` 3233; Share had none |
| fe:clavia/repository/RepositoryShareDialog.tsx | fd0900d5 | fd0900d5 | yes | calls `run({ documentId, op: 'read' })` on open, and `run({ ...p, documentId })` for invite/remove/access; sends only `documentId`, `op`, `userIds`, `userId`, `access` — no field the binding does not already declare |
| fe:data/automationTypes.ts | fd0900d5 | fd0900d5 | yes | no `Share`-named input type exists; the dialog's own `RepositoryShareParams` (repository.ts) is the only declared shape of what Share sends, so this PR invents no backend field beyond those names |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `REPOSITORY_SHARE` was `null`, so `useRepositoryShare` ran `useNoShare`, and the dialog read and every write (`run(...)`) answered the stand-in refusal instead of reaching the automation | legal-repository-document.share | fe:data/repository.ts "export const REPOSITORY_SHARE: CallableBinding \| null = null" | no |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | `grep -rln "REPOSITORY_SHARE\|useRepositoryShare\|LEGAL_REPOSITORY_SHARE" app/src`: repository.ts, callables.ts, RepositoryShareDialog.tsx | 1 caller, the one this fix turns on |
| json | Share writes `shared_with` and `general_access` on the document itself (server-side); no client-stored JSON shape changes | 0 |
| history | Share writes no history row (legal-repository-document.share, "Sharing writes no history row") | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
No. The book already describes Share in full (marked `ours: no-code-yet` until its data source
existed); the code already implements every pure rule the dialog follows. The only gap is the
wiring: the binding the data source now has was never added to `callables.ts`, and `REPOSITORY_SHARE`
was never pointed at it.

## 7. Already true?
No. Every call through `useRepositoryShare` reached `useNoShare` and answered the stand-in refusal,
whatever the person's role.

## 8. Open points for decide-cases
None: 1 confirmed gap row, normal severity, no open PM question, this change note names no field or
thing id (it only connects an existing binding), and no automation this slice changes has more than
1 caller in the inventory (`size.json`: short).

## Why the book let it through
Not a book miss. The book correctly marked the action `ours: no-code-yet` while its data source did
not exist; once the backend made the data source, connecting it is a plain follow-up with no new
rule to write.

## 16 Nov: the data source did not exist

On QA and on Orbit the app answers `forbidden datasource: not found` for
e_6af9fb9a557699707ff640b5, and the app's global page lists no Share data source. A code app's
data sources are made only by Code Builder (`create_code_app_data_sources`), which refuses while
`app/src/data/callables.ts` on main already binds automation 6af9b6f1a8d78841dab06c2b. So the
hand-written binding is taken out first, Code Builder makes the data source, and its generated
binding goes back in.

Code Builder made the data source e_6afabf7cb60d057e62769193 on the Orbit app's global page
(16 Nov), and its generated binding is what callables.ts now holds.
