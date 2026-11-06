---
finder: scale
slice: slice.legal-document-open-in-editor
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The request page's documents come from `Legal Intake \| List Documents (gated)`, whose fetch reads one page of 100 `legal_document` rows, offset 0, oldest id first. It ignores the `limit` and `offset` its own decide step works out, and the browser sends only `request_id`. On a request with more than 100 documents that are not removed, the newest ones never reach the page, so their `editorFile.behind` and their Word session never reach the band. The browser's `DOCUMENT_LIMIT` of 50 only feeds `hasMore`, and RequestPage never reads it, so nothing on screen says rows are missing. | The band is drawn only from the rows this one read brings, and the document most likely to be open in Word is a new one, which is exactly what an oldest-first cap of 100 drops. The change adds no second read of `editorFile`. | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json "The request's documents that are not removed, oldest first"; be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json "\"limit\": 100,"; fe:data/intakeRecords.ts "const DOCUMENT_LIMIT = 50"; fe:data/intakeRecords.ts "sort: [{ field: 'id', order: 'ASC' }]" |
| scale.2 | The stored `editorFile.behind` that a second viewer depends on is written by the SharePoint sync (`F('behind', merged ? mg.inStep != true : false)`), and the Editor Sync timer calls that sync for at most 50 documents per run. It reads at most 20 pages of 500 documents per run, and above 10,000 documents it reads one window of pages that rotates with the clock. With more than 50 sessions to sync, or more than 10,000 documents, a document's sync waits for later runs. Until then its `behind` flag stays out of date: no band for a viewer who did not make the edit, even though the page has words Word lacks. Its `reclaimedAt` close also waits, so `liveEditorFile` stays true and a band that was set keeps showing after everyone has closed Word. | Only the browser that saved, or the person who pressed Open in Word, learns "behind" without the stored flag (`knowWordBehind` is page state). Every other legal viewer sees the band only through the timer-written row, so the band is correct only as far as the timer keeps up. | be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json "Pick live sessions, oldest sync first, at most 50"; be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json "long PAGE = 500L, CAP = 20L"; be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "behind when the page kept words the Word file"; fe:clavia/intake/RequestPage.tsx "const [wordBehindKnown, setWordBehindKnown] = useState" |

Not kept: `Legal Document | SharePoint` op sync reads 500 `legal_comment` threads (`n_list`), and `Legal Document | Add` reads 100 recent `legal_activity` Word edit lines. Both are comment and history reads, and neither decides `editorFile.behind` or the band. The other 85 rows in limits.md are reads a touched action does not run, or reads of other objects, and they bear nothing on this band.
