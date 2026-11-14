# Rules in code: setting a document's Type

| code | what it does | source |
|---|---|---|
| app/src/data/repository.ts:34-44, 56 `REPOSITORY_TYPES` (8 entries), `TYPE_LABEL`; RepositoryDocumentPage.tsx:56 `TYPE_OPTIONS` | the Type menu offers exactly the 8 stored types, each with its label, in the same fixed order every time | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, screen.repository-details.type |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:554 `FieldPicker`'s `onPick={(v) => void run('type', v)}` | picking a type saves it as the document's Type through the Update `type` op | legal-repository-document.set-type.r.a-picked-type-is-saved |
