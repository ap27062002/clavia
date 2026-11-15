---
finder: code
slice: slice.legal-repository-details-look
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the switcher's first page is now asked for while it is closed, and the same ask is kept when it opens with nothing typed, so React Query serves the cached page at once; without a refetch on open, opening would send no read at all, and the agreed proof says opening sends exactly one call of 25 | the speed fix must not change what the proof counts, nor read more than 25 at once | fe:clavia/repository/RepositoryDocumentPage.tsx "if (!anchor && read.data) void read.refetch()" |
| code.2 | a fresh read of the first page arrives after the cached one was already shown; merging it would keep a document deleted in between and add a new one at the end, out of order | the first page now replaces what is shown; only later pages are merged | fe:clavia/repository/RepositoryDocumentPage.tsx "setRows((prev) => (offset === 0 ? page : mergeRowsPage(prev, page)))" |
| code.3 | `.rp-cf`'s padding lost to `.rqv .rqd-c`'s own `padding: 8px 0`, so only its negative margin applied; the fix drops the margin rather than raising specificity, so hover and highlight tint the row flush with the Document Fields rows | a later rule in clavia.css would win again if both were kept | fe:clavia/clavia.css ".rqv .rqd-c { display: grid; grid-template-columns: 148px minmax(0, 1fr);" |
| code.4 | `BackLink` is shared by other detail pages; changing it to an arrow would change them too, so the Repository page draws its own `.br-back` with the request page's arrow | the shared control must stay as it is for the pages that use it | fe:clavia/shared/DetailPage.tsx "<button className=\"mx-back\" type=\"button\" onClick={() => navigate(to)}>" |
