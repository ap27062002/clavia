# Rules in code: the signed file's viewer

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx:656-665 `<FileViewer url={d.fileUrl} ... />`, the `EmptyState` fallback when there is no `fileUrl` | the details page renders the document's own stored file read-only in the right pane, with an explicit empty state when there is none | feat.repository-details.scope.viewer, screen.repository-details.document |
| app/src/components/FileViewer.tsx:282-406 `PdfView`'s page controls and `<Page>` | every page of the file can be reached (Previous/Next, `page / numPages`), with no control that edits the file's own content | legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is |
