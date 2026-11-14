# Rules in code: setting a document's Renewal

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:51-55, 573 `RENEWAL_OPTIONS`, `FieldPicker`'s `onPick={(v) => void run('renewal', v)}` | picking Auto, Manual or None saves it as the document's Renewal through the Update `renewal` op | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, screen.repository-details.renewal |
