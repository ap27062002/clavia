# Rules in code: setting a document's Counterparty

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223, 551 `CounterpartyField`'s `commit()`, `onPick={(v) => void run('counterparty', v)}` | picking a name (stored or newly typed) saves it as the document's Counterparty through the Update automation's `counterparty` op | legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty, screen.repository-details.counterparty |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223 `commit()` sending any trimmed name not already offered | a name the Update automation stores as new also goes into the shared counterparty-name list (`legal-counterparty-name.add`, run server-side inside the same save) | legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:206, 274-281; app/src/data/repository.ts:30, 789-804 `useRepositoryNames`, `REPOSITORY_PAGE_SIZE = 25`, `ScrollMore` | the dropdown reads stored names 25 at a time (`mode: 'names'`), narrowed on the server by the typed search, and asks for the next page only when scrolled to the box's own end | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time |
