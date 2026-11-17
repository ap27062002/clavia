---
slice: slice.lb-910-word-font-faces
bug: bug.bold-face-loads-the-regular-file
finder: finder-b
angle: by screen
kind_of_miss: a font registered for one face (bold or italic) names a local font by its family name, so a machine that has that font loads the regular file for every face
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.version-docx | The version pane draws the Word file in a sandboxed frame; fe:clavia/shared/docxView/frameFonts.ts builds one @font-face per face with the stand-in as data URI (the bug's own place; now routed through localFaceSrc). Check every face of both families, bold-italic included, on a machine that has Calibri and Cambria. |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | The rule that says each version is shown as its Word file; the proof for it ran only on a Mac without Calibri or Cambria, so bold and italic on a machine with the font was never drawn. Same unproved case for any family frameFonts adds later. |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | The panel beside a chat uses VersionDocxView, so the same frameFonts faces. A bold title drawn plain would show here too; no proof row names a machine that has the font. |
| screen.request-document-artifact.show-changes | The request-document artifact (VersionDocxView) draws tracked changes and comparisons in the same frame fonts; a comparison (legal-document.r.a-comparison-is-born-as-tracked-changes) has bold and italic marks that the regular file would flatten. |
| legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one | A draft version previewed under the signed banner is drawn by the same Word view; the same face-per-file fault applies on a machine with Calibri. |
| legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is | Says "every page, font, size" exactly, read only. A Word file there is drawn by DocxPreview, which registers faces globally in fe:clavia/shared/docxFonts.ts (FACES, FontFace with localFaceSrc). That is a second copy of the face list from frameFonts.ts, so it can drift: a fix to one list not made in the other. Also the file's own embedded @font-face is kept by fe:clavia/shared/docxView/drawInPage.ts "FONT_FACE_RULE" when cssValueKept; an embedded src with local("Family") would repeat the fault. |
| screen.thread-screen.more-view-files | The sent-files viewer opens a Word file through MediaViewer then FileViewer's DocxView (fe:components/FileViewer.tsx "drawDocxInPage"), which registers no stand-in faces itself and relies on the page-wide faces from addWordFonts having run earlier (only DocxPreview calls it). Different path, same family-name font question; the book states nothing about fonts for a sent file. |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | The typed-into page (kept editor, DOCUMENT_EDITING on) reads bold and italic from the drawn run via docxRuns.ts and calls addWordFonts; weight is read as computed fontWeight, so a plain-drawn bold run still reads as bold, but the page drawn in the file's look would show it plain on a machine with the font. The rule says "fonts stay out" and is silent on faces. |
