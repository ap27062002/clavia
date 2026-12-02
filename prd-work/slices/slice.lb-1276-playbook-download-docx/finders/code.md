---
finder: code
slice: slice.lb-1276-playbook-download-docx
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the file must be a real package Word opens: `[Content_Types].xml`, `_rels/.rels`, `word/document.xml` and `word/styles.xml`, not an HTML string with the WordprocessingML type put on it | a `.docx` is a zip, and Word refuses a package whose content types or relationships are missing; keeping the old HTML body and changing only the type would still be an HTML `.doc` under a `.docx` name | fe:clavia/playbooks/downloadPlaybook.tsx "zip.file('[Content_Types].xml', CONTENT_TYPES)" |
| code.2 | the styles must be declared in `word/styles.xml` and named from `word/document.xml` (`Title`, `Heading1`, `Heading2`), or Word draws every paragraph alike | the title and section headings are only a look if the paragraphs point at styles the package defines | fe:clavia/playbooks/downloadPlaybook.tsx "para((section = c.section || 'General'), 'Heading1')" |
| code.3 | the clause text still comes from the playbook already read: the owner's clause rows, anyone else's stored version snapshot, and "Couldn't download this playbook. Try again." with nothing saved when neither gives anything | a `.docx` build that reads the playbook itself, or one that saves an empty file when the snapshot is unreadable, changes which playbook the file holds, which the row's rule settles | fe:clavia/playbooks/downloadPlaybook.tsx "usePlaybookVersions(mine ? undefined : row.playbook_key)" |
| code.4 | building the zip is now async, so the file is saved from a promise, after `onDone()`: an error inside it is no longer thrown at the click | the previous code made the blob inline; a rejected `generateAsync` would otherwise be an unhandled rejection with no file and no word | fe:clavia/playbooks/downloadPlaybook.tsx "return zip.generateAsync({ type: 'blob', mimeType: PLAYBOOK_DOCX_TYPE })" |
| code.5 | the file's own test asked for the `.doc` name and the `<h1>/<h2>/<h3>` HTML body, so it failed on any real `.docx` until it read the package instead | the test is the only other caller of `playbookAsWord`, and a check that kept the old assertions would hold the old file in place | fe:clavia/playbooks/downloadPlaybook.test.ts "const zip = await JSZip.loadAsync(await blob.arrayBuffer())" |
| code.6 | the template page's own Download (`TemplatePage.toWord`) builds the same HTML `.doc`, and is left as it is | this slice's row is a playbook's; an edit that reached the template's file too is outside the ask and would need that row's own source | fe:clavia/templates/TemplatePage.tsx "a.href = URL.createObjectURL(new Blob(['﻿' + html]" |
