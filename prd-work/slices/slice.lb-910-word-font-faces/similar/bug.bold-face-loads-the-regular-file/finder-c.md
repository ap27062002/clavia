---
slice: slice.lb-910-word-font-faces
bug: bug.bold-face-loads-the-regular-file
finder: finder-c
angle: by step kind, and by proof
kind_of_miss: a font registered for one face (bold or italic) names a local font by its family name, so a machine that has that font loads the regular file for every face
---

| place | why it may be the same miss |
|---|---|
| legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | the file made with the latest words is drawn by the same Word view (frameFonts.ts faces), so bold and italic draw plain where Calibri or Cambria is installed |
| legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn | same drawing step as the view rule; the rule and its proof check that comments are absent, not the weight of the words drawn |
| legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view | same drawn view; its proof row only reads words and absent controls, never the face |
| legal-document.edit-in-place.r.tracked-changes-shown-to-everyone | marks are drawn as bold, italic, struck or underlined runs in the same view; a wrong face shows in the marks too |
| legal-document.edit-in-place.r.the-word-view-draws-moved-words | moved words are drawn by the same view; no proof row in prd/proofs.md names this rule |
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | page header and footer text uses the file's own font and faces in the same frame; no proof row names this rule |
| legal-document.edit-in-place.r.the-word-view-draws-no-empty-page | drawn pages follow the same view; no proof row names this rule, so nothing checks how its text is drawn |
| legal-document.edit-in-place.r.paragraphs-and-headings-only | the kept editor's look says "bold, italics" in the file's look; docxRuns.ts calls addWordFonts (FontFace on the page), the second place the same local() names sit (editor is off, DOCUMENT_EDITING) |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | same editor look (docxRuns.ts, addWordFonts); the rule says nothing about font faces, the book is silent |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | the chat's request-document panel loads the same DocxView and render.ts; a second screen that draws a Word file |
| legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one | a draft version opened after signing "previews as before", the same Word view; no proof row names this rule |
| legal-document.accept-reject-change.r.show-clean-copy | draws the document with no marks from the same view; a bold or italic run draws plain on a machine with the font |
| legal-document.edit-in-place.r.compare-with-edits | Compare takes the version as it stands, with its edits; the result is a Word file and, if it is drawn anywhere, it is drawn by the same faces (maybe) |
| legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is | the repository page's right pane draws a .docx with DocxPreview and docxFonts.ts addWordFonts, the FontFace copy of the same local() names; the rule promises "every page, font, size" |
| legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | step makes a Word file from the latest edits; if it writes font names for faces (not @font-face), a bold run may pick a family by name only (maybe, book silent on fonts) |
| obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version | finish review makes the .docx sent out; it picks a font for each run by name (maybe, book silent on fonts) |
| legal-email.create.r.any-version-may-be-attached | an attached version's Word file; where a preview of the attachment draws it, it uses the same faces (maybe, book silent on a preview) |
| proof.v2-shows-bens-change-and-takes-no-typing | the proof of legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file reads words and absent controls, never a bold heading, and does not say which machine runs it (a machine without Calibri or Cambria loads Carlito and Caladea and passes) |
| proof.a-long-nda-in-the-view-and-the-panel | the same rule's second proof; it reads page count and first heading text only, so a regular-weight heading passes |
| proof.the-chat-panel-shows-the-nda-read-only | proof of the chat panel rule; checks read-only and Word's changes, not the weight of drawn words, and no machine with the real font is named |
| proof.sam-and-priya-see-bens-change-on-v1-and-v2 | proof of tracked-changes-shown-to-everyone; reads marks, not the face of the words, on whatever machine runs it |
| proof.no-selection-or-highlight-on-v2 | proof of the no-highlight rule, same drawn view; it never reads a font face |
| proof.repository-details-viewer-shows-signed-file-as-is | proof of the repository viewer rule; its test file is a scan (page images), so it never draws a text font from a .docx |
