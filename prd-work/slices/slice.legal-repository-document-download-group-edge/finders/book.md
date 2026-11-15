---
finder: book
slice: slice.legal-repository-document-download-group-edge
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A different, open question actually blocks the rule this change wires through, though that rule's own page says it has none open | `today.md` section 8 and `legal-repository-document.download-group.r.files-in-the-zip-are-named-apart`'s own front matter (`questions: []`, `status: decided`) say this rule has no open question, but `q.legal-repository-document-several-counterparty-names-zip-names` (status `open`, filed on `set-counterparty.md`) lists `blocks: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]`: for a document with several Counterparty names, which Counterparty group's .zip does it land in, and is its file name touched? Until that is answered, the recommended default has such a document land in every one of its Counterparty groups' .zips, a case the worked example (two Acme NDAs, one counterparty each) never covers, so reachability does not make the naming rule fully decided for a multi-counterparty document. | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart · q.legal-repository-document-several-counterparty-names-zip-names |
