---
finder: code
slice: slice.legal-review-row-add-from-the-repository-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The picker's empty list is one ternary on `docs.length`: the "holds no documents" case and the "nothing matches the filters" case share the one line, so the rule's words must replace only the filters case | a change that swaps the whole string would lose the "The Repository holds no documents yet." state the picker shows for a truly empty Repository | fe:clavia/reviewTables/ReviewTableScreen.tsx "docs.length ? 'No documents match.' : 'The Repository holds no documents yet.'" |
| code.2 | `addRowsFromRepository` returns a bare number, so it cannot say how many ticked ids were left out; its caller's message is built from that one number | the left-out count must travel from the store to the screen without changing what the caller says for a clean add | fe:data/reviewTables.ts "export async function addRowsFromRepository(tableId: string, docIds: string[]): Promise<number>" |
| code.3 | The store skips a ticked id it cannot find with `if (!doc) continue`, inside a loop that also counts `added` | the skipped ids must be counted where they are skipped, not inferred later from `docIds.length - added`, because a duplicate id would be counted twice by the difference | fe:data/reviewTables.ts "if (!doc) continue" |
| code.4 | `addFromRepository` in the screen closes the picker before the await and builds its message from the returned count only | the left-out number must reach the same message path, and the picker must stay closed either way | fe:clavia/reviewTables/ReviewTableScreen.tsx "const added = await addRowsFromRepository(table.id, ids)" |
| code.5 | The picker's `onAdd` hands the screen a bare `string[]` of ticked ids, and the dialog itself owns the `selected` set | the left-out count cannot be computed in the dialog (it does not know what the store holds); it must come back from the add path | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => onAdd([...selected])}" |
