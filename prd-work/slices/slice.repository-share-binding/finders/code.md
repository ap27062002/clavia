---
finder: code
slice: slice.repository-share-binding
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the generated callable block's shape (`context`, `storedInputs`, `version: "-1"`, `synchronous: true`) must match its neighbours exactly, or a dropped context field is refused with an error naming no field | fe:data/callables.ts "// 1. `context` and `storedInputs` go on the wire WHOLE... the call is refused with `forbidden datasource : invalid input`" |
| code.2 | no `Share` input type exists in automationTypes.ts, so the parameter list must come only from what the dialog and `repository.ts` actually send (`documentId`, `op`, `userIds`, `userId`, `access`), never an invented backend field name | fe:clavia/repository/RepositoryShareDialog.tsx "void write({ op: 'invite', userIds: ids }, resetCompose)" · fe:data/repository.ts "export interface RepositoryShareParams" |
| code.3 | `useRepositoryShare` is chosen once at module load (`REPOSITORY_SHARE ? useLiveShare : useNoShare`), the same pattern every other Repository hook uses, so flipping the binding from `null` to the real one is the whole fix — no change to the dialog or the hook's body | fe:data/repository.ts "export const useRepositoryShare: () => { available: boolean; run: ... } = REPOSITORY_SHARE ? useLiveShare : useNoShare" |
