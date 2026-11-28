---
finder: code
slice: slice.lb-1398-the-zip-says-how-many
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the early toast is replaced in place only while it is still on screen: sonner keeps a toast about 4 s by default, and the .zip is built on the server first | when the .zip takes longer than the toast's life, toast(..., { id }) shows a new toast instead of updating the first; a proof that waits for the count must not ask for the very same element, only for the words | fe:clavia/repository/RepositoryListScreen.tsx "const said = toast(`Downloading ${groupName(group, g)}.zip`)" |
| code.2 | the server's message names the group by the List's own group name (or the raw value, or "Documents"), while the header and the browser's fallback use groupName, which turns a blank or "-" counterparty into "No counterparty" | the answer's message wins over the fallback, so for the No counterparty group the toast may name "-" where the header says "No counterparty"; the book's <group> is the header's name | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json "String gname = str(asList(lst.groups)" · fe:clavia/repository/repositoryView.ts "if (groupBy === 'counterparty' && isNoCounterparty(g.name || g.value)) return NO_COUNTERPARTY" |
| code.3 | the fallback words built in the browser must be the automation's words exactly, singular "document" for one | an older automation copy with no message falls back to the browser's words; a wording drift between the two would show two texts for one rule | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json "(n == 1 ? ' document' : ' documents')" |
| code.4 | a refusal must take the early message away, or "Downloading <group>.zip" sits beside "Nothing to download yet." as if a .zip were coming | the early toast is shown before the call (LB-883), so the refusal branch now has a toast of its own to clear | fe:clavia/repository/RepositoryListScreen.tsx "toast.dismiss(said)" |
| code.5 | the case this came from is a collapsed group: the request sends the group's value, filters and search, never the rows on screen, so collapsed and open give the same .zip and the same count | a proof on a collapsed group passes only on the count, which the screen did not show before; the rows themselves were never the bug | fe:clavia/repository/RepositoryListScreen.tsx "op: 'group', groupBy: group, group: g.value, filters, search: query" |
