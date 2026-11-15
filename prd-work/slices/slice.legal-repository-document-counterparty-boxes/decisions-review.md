---
slice: slice.legal-repository-document-counterparty-boxes
kind: decision-review
round: 1
reviewer: the LB-864 build agent, reading dec.2026-11-15.counterparty-is-free-text-on-each-document
---

# Decision review: slice.legal-repository-document-counterparty-boxes

This slice makes no new decision. It builds rows that dec.2026-11-15.counterparty-is-free-text-on-each-document (Hitansh Chandra, 2026-11-15) decided. The review checks that the build keeps each decided outcome.

| outcome | kept by the build | evidence |
|---|---|---|
| Free text on each document, no list | yes | fe:clavia/repository/RepositoryCounterparties.tsx "return [...names, next]" |
| Like custom text: box with Cancel and Save | yes | fe:clavia/repository/RepositoryCounterparties.tsx "onSave={(v) => onSave(replaceName(names, i, v))}" |
| The list may end up empty | yes | fe:clavia/repository/RepositoryCounterparties.tsx "return names.filter((_, j) => j !== i)" |
| First name +N in the list cell | yes | fe:data/repository.ts "export function counterpartyCell(names: readonly string[]): string {" |
