---
slice: slice.lb-910-word-font-faces
kind: bugs
skill_version: git:746d10f0 files:882d9a07
---

# Bugs: slice.lb-910-word-font-faces

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.bold-face-loads-the-regular-file | S1 | On a machine that has Calibri or Cambria (the Windows VDI), the Mutual NDA's Heading1 and Heading2 titles, bold by their style, drew at regular weight in the request page's Word view: every bold and italic @font-face asked for local("Calibri") or local("Cambria") first, which is the regular file | request | code | book is right: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; missed by prove [browser check]: the proof and browser checks of the Word view ran only on a Mac without Calibri or Cambria, where local() matches nothing and the Carlito and Caladea bold files load, so the wrong-file case never drew | n/a | todo.726867 |
