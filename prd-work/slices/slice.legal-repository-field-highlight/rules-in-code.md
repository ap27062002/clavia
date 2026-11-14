# Rules in code: highlighting a custom field's source passage

| code | what it does | source |
|---|---|---|
| app/src/lib/textHighlight.ts:56-80, 99-129 `findSentenceAcrossSpans`, `applyHighlightToContainer` | finds the field's own source sentence across a rendered file's text (tolerant of whitespace, case and dash-glyph differences) and wraps the matched characters in a `<mark>`, scrolling it into view | legal-repository-field.r.a-click-highlights-the-source-passage |
| app/src/components/FileViewer.tsx:282-347 `PdfView`'s page-search effect | searches each PDF page's own text content, one page at a time, jumping to the first page the target is found on (a 150-page file's other pages are read through pdf.js's text content, not the DOM) | legal-repository-field.r.a-click-highlights-the-source-passage |
| app/src/clavia/repository/RepositoryDocumentPage.tsx:466-467 `hlField`, `highlightText = hlField?.highlight ? hlField.sourceSentence : ''` | only the clicked custom field's own passage is ever passed to the viewer, and only while the server still says the edited value is close enough to the source (`highlight`); a Document Field never sets `hlKey`, so it highlights nothing | legal-repository-field.r.an-edited-value-highlights-only-while-close, screen.repository-details.custom-field |
