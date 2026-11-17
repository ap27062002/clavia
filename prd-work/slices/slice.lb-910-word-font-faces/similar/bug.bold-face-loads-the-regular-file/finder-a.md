---
slice: slice.lb-910-word-font-faces
bug: bug.bold-face-loads-the-regular-file
finder: finder-a
angle: by code
kind_of_miss: a font registered for one face (bold or italic) names a local font by its family name, so a machine that has that font loads the regular file for every face
---

Kind of miss in my words: a stand-in font is registered once per face, but each face's local() source names the family, and local() finds one file, the regular one, so bold and italic draw plain where the real font is installed.

I grepped app/src and app/index.html for local(, new FontFace, @font-face, document.fonts, @fontsource, majorFont and minorFont, and family-only font choices. The only place that registers faces with local() is the pair below, and both now go through fe:clavia/shared/wordFontFaces.ts. I list the sites that register faces, and the ones that draw a Word file with no face of their own.

| place | why it may be the same miss |
|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/frameFonts.ts "src:${localFaceSrc(family, weight, style)},url(${data}) format(\"woff2\")": the frame's Calibri and Cambria faces, the site of the reported bug; read it for the same family-name local() on any face |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | fe:clavia/shared/docxView/frameFonts.ts "const FACES: Face[]": the chat's request-document panel loads the same DocxView and the same frame faces, so a bold face wrong there is wrong in the panel too |
| legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format | fe:clavia/shared/docxFonts.ts "new FontFace(family, `${localFaceSrc(family, weight, style)}, url(${url}) format(\"woff2\")`, { weight, style })": the page-level Calibri and Cambria faces for the repository page's DocxPreview, the second site of the same registration |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/intake/docxRuns.ts "addWordFonts()": the look read for the kept editor uses the page faces of docxFonts.ts, so a regular file loaded for a bold run changes the measured look (editor is off, DOCUMENT_EDITING) |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/wordFontFaces.ts "[`${family} ${full}`, `${family}-${full.replace(' ', '')}`]": the one list of local names; a name that matches no installed file (for example "Calibri-BoldItalic" against an installed PostScript name) falls through to the Carlito or Caladea file, and a name that matches the wrong file repeats the bug; the list is built from rules and checked only by a unit test, never against a real installed font |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/frameFonts.ts "if (/calibri/i.test(html)) used.add('Calibri')": only Calibri and Cambria have faces; any other family a file names (Aptos, Times New Roman, Arial) is drawn by the machine's family-name lookup with no face of ours, so a bold or italic of a font with a one-file regular face is chosen by family name only |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | fe:components/FileViewer.tsx "docx-preview parses the OOXML and reproduces Word's layout into the host element": the chat file viewer draws a .docx with drawDocxInPage and adds no Word font, so it never registers faces; kept in case a stand-in is added here later and copies the family-only local() |
