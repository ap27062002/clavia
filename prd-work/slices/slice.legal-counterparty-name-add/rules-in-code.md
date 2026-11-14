# Rules in code: adding a new counterparty name

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223 `CounterpartyField`'s `commit()` | the typed name is trimmed before it is compared or sent; an all-space type-in commits nothing (`if (!trimmed \|\| trimmed === value) return`) | legal-counterparty-name.add.r.spaces-around-a-name |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223, 253-267 `commit()`, the dropdown's own `shown` list | a typed name that exactly matches a stored one (by the server's own search) is offered as that stored row, so picking it saves the stored spelling rather than adding a near-duplicate; a name not offered is sent as a new one for the Update automation's own `legal-counterparty-name.add` to store | legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored, legal-counterparty-name.add.r.a-new-name-is-stored-as-saved |
