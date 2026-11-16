---
finder: code
slice: slice.repository-download-group-zip-feedback
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `downloadOne` and `downloadGroup` share the same two-step shape (await `runDownload`, then toast, then save) | the fix must only move `downloadGroup`'s toast earlier, using words the server has not sent yet (the group's own name), without touching `downloadOne`, whose await is fast enough that nothing there is broken | fe:clavia/repository/RepositoryListScreen.tsx "const downloadOne = async (r: RepositoryRow) => {" |
| code.2 | the server's own "Downloading N documents from <group> as one .zip file" names a count (N) that is only known once the .zip is built and filtered server-side | the immediate, "while prepared" message cannot reuse that exact decided text (N is not known yet); it must say enough to be useful ("Downloading <group>.zip") without contradicting the final message once it (silently) replaces nothing, since no second toast is shown | be:legal_repository.py (reference) "message: 'Downloading ' + n + (n == 1 ? ' document' : ' documents') + ' from ' + gname + ' as one .zip file'" |
| code.3 | `groupName` already special-cases a blank or "-" Counterparty as "No counterparty" (LB-848); the immediate toast must reuse that exact function, not re-derive the group's name from `g.value` or `g.name` directly, or a "No counterparty" group's zip toast would say "Downloading -.zip" | fe:clavia/repository/repositoryView.ts "if (groupBy === 'counterparty' && isNoCounterparty(g.name \|\| g.value)) return NO_COUNTERPARTY" |
