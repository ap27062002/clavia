# Rules in code: terminating a document, and Undo

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:116-156, 560 `StatusField`, `onPickTerminated={() => void run('terminated', 'terminated')}` | picking Terminated from the Status menu saves the document as terminated that day through the Update `terminated` op | legal-repository-document.set-terminated.r.terminated-ends-it-that-day, screen.repository-details.status |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:129-137, 561 the Undo button, `onUndo={() => void run('terminated', '')}` | Undo clears the terminated date through the same op, so the document reads as it did before Terminated | legal-repository-document.set-terminated.r.undo-clears-the-date |
