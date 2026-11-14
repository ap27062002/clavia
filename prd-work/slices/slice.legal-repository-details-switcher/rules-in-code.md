# Rules in code: the document switcher

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:315-408 `DocumentSwitcher` | the document name above the file opens a popover: a search box plus a row list; picking a row navigates to that document's details page in place (`onOpen` → `navigate('/repository/' + row.id, ...)`) | feat.repository-details.scope.switcher, screen.repository-details.k.how-records-open |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:341, app/src/data/repository.ts:769-783 `useRepositorySwitcher`, `REPOSITORY_PAGE_SIZE = 25` | the switcher reads 25 rows at a time (`mode: 'switcher'`, `limit: REPOSITORY_PAGE_SIZE`), narrowed on the server by `search` | screen.repository-details.switcher |
| app/src/data/repository.ts:342-353 `mergeRowsPage` | a later page's rows are appended after the ones already held, each document once (never a second copy of a row already shown) | screen.repository-details.switcher |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:373-392 the switcher's row list, inside `.mx-fpop-sec` | rows sit inside the menu section (not after it), so the "No documents match." note is replaced by the rows once any exist, and only shows when the list is truly empty | screen.repository-details.switcher-item |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:375 `!loadingFirst && !rows.length && <div>No documents match.</div>` | the empty-search message shows only once loading has finished and no row matches | screen.repository-details.switcher-search |
| app/src/clavia/shared/ScrollMore.tsx:38-45, 274-281/394-401 (callsite) `reach="0px"` | the switcher's own scroll-for-more asks for the next page at the very end of its own box, not 800px early (the list's own reach), since it is a small popover, not a full page | screen.repository-details.switcher |
