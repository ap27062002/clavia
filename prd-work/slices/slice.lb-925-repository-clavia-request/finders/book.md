---
finder: book
slice: slice.lb-925-repository-clavia-request
status: done
---
# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | legal-repository-document.add writes legal-repository-document.f.request (holds ids of legal-repository-document.l.request) but its `touches:` lists only legal-repository-document.l.envelope, so the add's grid and answers page draw no ripple or linked-thing-gone row for the request link | the only ripple the book writes for l.request is the cascade on the request's side (legal-request.delete); the add side never asks what to store when the request is already gone or not found when the document lands, so a build from the add page alone has no rule for it | legal-repository-document.add |
| book.2 | the add rule and the read rule each bundle the request with the certificate, so neither rule can pass whole in this slice, which builds the request half only | legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate stores both 'once', and legal-repository-document.r.the-read-says-what-the-request-is also returns 'whether the document has a certificate'; a proof or write-back that marks either rule done after this slice claims the certificate half too | legal-repository-document.r.the-read-says-what-the-request-is |
| book.3 | the cascade that should remove a Repository document when its request is deleted finds the document by envelope and document ids, not by the new f.request, and is not built on QA, so the 'request gone' read answer (requestExists false) is reachable on QA for a document whose request was deleted | legal-repository-document.r.the-read-says-what-the-request-is relies on legal-request.delete.r.also-deletes-the-repository-copy to explain a gone request; until that runs, a deleted request leaves a live Clavia document showing — exactly like a pre-19-Nov document, and the book has no rule that tells the two apart | legal-request.delete.r.also-deletes-the-repository-copy |
