# Rules in code: adding a new counterparty name — edge cases

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223 `commit()` | the typed name is trimmed before being compared to the current value or sent on; an empty or all-space type-in commits nothing, so no blank name is ever added | legal-counterparty-name.add.r.spaces-around-a-name |
