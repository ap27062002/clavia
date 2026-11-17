---
id: hard-parts.slice.playbook-visibility-every-surface
kind: hard-parts
slice: slice.playbook-visibility-every-surface
change: chg.2026-11-17.playbook-visibility-every-surface
status: done
---

# Hard parts: slice.playbook-visibility-every-surface

## 1. Finders

| finder | source read | file | rows |
|---|---|---|---|
| book | obj-lb-playbook/00-about.md, canvas/00-about.md | n/a: read directly, their rows are in cases.md | 0 |
| code | every `canSee(`/`linkPageState(` call site in `app/src` | n/a: the caller table is in today.md and the PR body | 5 |
| reference | the reference product docs | n/a: Legal Brain copies no product | 0 |
| findings | prd-work/findings/ | n/a: no finding named this miss before 17 Nov | 0 |
| scale | the list's own cost | n/a: the list's chat-rights read, below | 1 |

## 2. Hard parts

| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.optional-rights-compile | `canSee`'s `chat` and `admin` were optional, so a caller could drop one and still build | the exact reason the bug was missed, not just a symptom of it | code finder | fe:data/playbookAccess.ts "export function canSee(row: Access, me: string \| undefined, chat?: PlaybookChatRights, admin?: boolean)" | `canSee(row: Access, viewer: PlaybookViewer)`, one required object | kept |
| hp.list-cost | the list reads many rows; a naive "ask the chat for every row" fix would be one role-mapping request per row | the lookup only takes one `scopeId` at a time, so N rows could mean N requests | code finder | fe:data/chatShare.ts "roleMappingRequest = (caseId: string)" | `usePlaybooksChatAccess` asks only for rows the owner/admin/audience checks cannot already decide; zero extra requests on an all-own or all-published list | kept |
| hp.picker-left-alone | the Word add-in's review picker has the same shape gap, but widening it is a product question, not this fix's to decide | easy to over-fix by "making everything consistent" | code finder | fe:review/logic/livePlaybooks.ts "canSee(row, me)" | left exactly as it behaves, rights passed explicitly with a comment, per the coordinator (17 Nov) | kept |

## 3. Pre-mortem

If `canSee`'s viewer object had stayed optional-shaped (e.g. `Partial<PlaybookViewer>`), a sixth
caller could still have compiled while leaving `chat` or `admin` undefined, and the same bug class
would recur. Made required by a plain object with no optional fields, so TypeScript itself is the
guard the proof rows describe.
