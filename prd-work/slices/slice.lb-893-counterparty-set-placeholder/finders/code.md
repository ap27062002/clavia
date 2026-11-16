---
slice: slice.lb-893-counterparty-set-placeholder
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/RepositoryCounterparties.tsx | `AddName` takes a new `empty` flag: with no names yet it renders the same `.rqv-none` "Set" placeholder button `FieldText`'s own empty state uses, instead of the "Add counterparty" link; `CounterpartyNames` passes `empty={names.length === 0}` |
| app/src/clavia/repository/RepositoryCounterparties.dom.test.ts | new dom test: an empty, editable Counterparty reads as "Set" with no "Add counterparty" link; clicking it opens the same free-form box and Save adds the first name; once there is one name, "Add counterparty" is back; a Viewer sees plain words with no action either way |

No backend, automation or object change: this is a frontend-only look fix to an already-decided
save path. No `prd/` change: `legal-repository-document.set-counterparty.r.add-counterparty-adds-
a-name` is unchanged in substance (`chg.md`'s proposed wording tweak is staged there, not written
into `prd/` by this PR).
