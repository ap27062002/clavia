---
finder: code
slice: slice.lb-893-one-counterparty-name
status: done
---

# Hard parts found by reading: code

Read on origin/main by the book-and-slice worker (not a separate finder agent: the worker could not
start one; the build's review should read these rows again).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the empty Set sits inside the .rp-cpns column, while End date's Set sits straight in the value cell | the column is a flex box with align-items flex-start and the cell cuts a .mx-st-text button with "…", so the Set button gets a narrower box than End date's and the word is cut; the empty state must be drawn outside the column, or the column must not shrink it, and the width must be measured against End date's, not eyeballed | fe:clavia/repository/repository.css "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" |
| code.2 | taking Add counterparty away must not take away a name a document already holds | the names are saved as the whole list through op counterparties; dropping AddName must keep every NameLine and its ×, and the × of a second name must still save the list without it | fe:clavia/repository/RepositoryDocumentPage.tsx "op: 'counterparties', value: '', names" |
| code.3 | a Viewer's empty Counterparty reads "—", not "Set" | the read-only branch is separate and must stay as it is; only the Editor's empty state reads Set | fe:clavia/repository/RepositoryCounterparties.tsx "a Viewer: plain words, no box, no ×, no Add counterparty" |
| code.4 | addName and the rp-cpn-add style may be left with no caller | once Add counterparty is gone, addName and .rp-cpn-add have no use in the app; leave no dead export or style behind, and keep any test that imports addName in step | fe:clavia/repository/RepositoryCounterparties.tsx "export function addName(names: readonly string[], next: string): string[] {" |
