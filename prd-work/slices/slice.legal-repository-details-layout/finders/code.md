---
finder: code
slice: slice.legal-repository-details-layout
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The page's Escape handler is a single global `keydown` listener that calls `navigate(back)` unless `e.defaultPrevented` is already true. There is no other mechanism on the page (no "open thing" state, no capture-phase check) that decides whether something should be closed first. The rule's "close the nearest open thing first" promise (book.1) is, in code, nothing more than this one flag: every future control this page gets (Document Field dropdowns, calendars, the switcher, the custom-text/date boxes) must call `preventDefault()` on its own Escape handler, or this listener fires first and the person is sent back to the list instead of having their popover closed. | fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" |
| code.2 | `back` is built as `` `/repository${from}` `` from `location.state.from`, and both the Back link and the Escape handler call plain `navigate(back)` — an ordinary route push. The list screen (`RepositoryListScreen.tsx`) reads its filters, search, sort and grouping straight from the URL, so those come back correctly, but it re-mounts and re-reads its scroll-batches from the start (`mergeBatches`, `revealBy`-style paging) on every mount; nothing in either file saves or restores a scroll offset. A person who opened a document 60 rows down the list lands back at the top of the list. | fe:clavia/repository/RepositoryDocumentPage.tsx "const back = `/repository${from}`" |
| code.3 | `BackLink` (shared/DetailPage.tsx) and the page's own Escape handler both call `navigate()` with no `ref`, no `focus()` call and no `aria-live` message. Whatever element last had focus before the navigate (the Back button, or nothing if Escape was used) is simply gone from the DOM on the next render; the browser is left to pick a default focus target (usually `<body>`), so a keyboard user's place on the page is lost. | fe:clavia/shared/DetailPage.tsx "navigate(to)" |

No scale limit worth a row was found in these two files (see finders/scale.md); findings and reference evidence, if any, live in their own files.
