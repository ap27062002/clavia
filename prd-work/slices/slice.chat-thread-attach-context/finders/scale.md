---
finder: scale
slice: slice.chat-thread-attach-context
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

limits.md has 25 rows, all "not shown", and none is reached from attach-context: the clavia.css rows are positions, fe:data/bindings.ts pageInput is not called by the picker (it reads through listParams in data/repository.ts), and the legal_template workflows are not in the chat box's path. The rows below come from the numbers in the slice's own new code, each traced from the Add menu.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The Repository picker reads at most 200 documents, so past 200 a group heading takes only the documents read and the counts are wrong | pages stop at the cap; the tab counts and each heading's count and "select every document" work on the 200 read, so a counterparty with 15 documents, 6 of them past the cap, shows 9 and its heading ticks 9 as "whole" | fe:clavia/chat/repositoryPickerModel.ts "export const READ_CAP = 200" · fe:clavia/chat/repositoryPickerModel.ts "if (rows.length >= cap) return" · fe:clavia/chat/RepositoryPicker.tsx "useMemo(() => tabCounts(baseRows), [baseRows])" |
| scale.2 | Past the cap a search goes to the server for one page only, so it shows at most 25 matches | the server search asks offset 0 with the List page size and is never paged, so a word matching 40 documents lists 25 with nothing saying more exist | fe:clavia/chat/RepositoryPicker.tsx "needsServer ? readParams(asked, today) : null" · fe:data/repository.ts "export const REPOSITORY_PAGE_SIZE = 25" |
| scale.3 | A search typed before all eight pages are in says nothing matches for a document on a later page | pages are read one after another; while one is still out the join reports not truncated, so the search stays local to what arrived and shows the no-match words rather than a wait | fe:clavia/chat/repositoryPickerModel.ts "if (!page) return { rows, next: null," · fe:clavia/chat/RepositoryPicker.tsx "setMounted(joined.next + 1)" · fe:clavia/chat/repositoryPickerModel.ts "Nothing in the Repository matches" |
| scale.4 | The 30-file cap is shared by every origin, and a group bigger than the slots left is refused whole | the picker's limit is the box's slots left; a heading whose group would pass it changes nothing and toasts, so a counterparty's whole file cannot be taken in part from its heading | fe:clavia/chat/Composer.tsx "{cp && repoOpen && <RepositoryPicker maximumCount={files.slotsLeft}" · fe:clavia/chat/repositoryPickerModel.ts "next.size > maximumCount) return { selected," · fe:data/composerAttachments.ts "export const MAX_FILES = 30" |
| scale.5 | Up to 30 Repository documents are asked for all at once, and one over 50 MB, or a scanned image over 7 MB, is refused only after its download | every ticked document is a Download callable plus a fetch, all started together, before the upload checks any size; 30 at once is 30 automation runs and 30 file transfers from one click, and a signed scan saved as a picture meets the 7 MB picture limit after it has been fetched | fe:clavia/chat/Composer.tsx "const tries = await Promise.allSettled(" · fe:clavia/chat/Composer.tsx "rows.map(async (r) => {" · fe:data/composerAttachments.ts "export const MAX_FILE_MB = 50" · fe:data/composerAttachments.ts "export const MAX_IMAGE_MB = 7" |
| scale.6 | The 50 MB, 7 MB and 30-file figures are the code's own, while the book holds the ceiling open | the decision wants a ceiling with no figure and q.chat-composer-load-in-numbers is open for engineering; up to 30 files of 50 MB, 1.5 GB a message, go up at pick and are kept 15 days with no book number to size the store against | fe:data/composerAttachments.ts "export const MAX_FILES = 30" · q.chat-composer-load-in-numbers · dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling |
