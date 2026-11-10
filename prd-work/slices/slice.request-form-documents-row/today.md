---
slice: slice.request-form-documents-row
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb566
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
---

# Today: the New Request form's Documents row after a document is listed

The code below is `main` before this PR (origin/main). The book rows are the ones this PR writes.

## 1. The ask
> On adding multiple documents, the screen breaks, not allowing me to scroll down.

> The line after Documents should not be there - 'Starts from their paper · our template goes in with it'

> After adding documents, the UI still shows 'Add a template' and 'Their paper', whereas as per the design there should be just a small '+ Add' button at the bottom left below all the documents.

> Please see the attached video, as I am not able to upload documents natively.

(Hitansh Chandra, QA, on LB-566, LB-567, LB-572 and LB-574; saved word for word in
`prd-work/pm/request-2026-11-11-lb-566-manual-intake-form.md`. LB-570 is not in this slice: the PM kept .docx only.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-form.add-more.once-a-document-is-listed | rule-differs | screen.request-form.add-more | the two tiles stay under the list, and a line beside Documents says whose paper it starts from |
| rule-differs:screen.request-form.pick-templates.stays-on-screen | rule-differs | screen.request-form.pick-templates | the picker moves down with each tick and can run off the bottom of the window |
| rule-differs:screen.request-form.upload-their-paper.picked-again | rule-differs | screen.request-form.upload-their-paper | the same file on a later form is never listed, with no message |

Seeds: screen.request-form.pick-templates, screen.request-form.upload-their-paper, screen.request-form.add-more, screen.request-form.add-template, screen.request-form.add-their-paper.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-form.pick-templates | screens/part-4-requests.md | changes | seed: the tile, and where its picker opens | t.01, t.03 |
| screen.request-form.upload-their-paper | screens/part-4-requests.md | changes | seed: the tile, and a file picked again | t.04, t.05 |
| screen.request-form.add-more | screens/part-4-requests.md | changes | seed: what stands in place of the tiles | t.01, t.02 |
| screen.request-form.add-template | screens/part-4-requests.md | changes | seed: the menu's first item | t.06 |
| screen.request-form.add-their-paper | screens/part-4-requests.md | changes | seed: the menu's second item | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | the form: the tiles, the list, the picker and the file input |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | yes | `paperOf`, the value Submit sends, and `paperSay`, the line beside Documents |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the other intake upload surface: it removes each file from the uploader once added |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | the popover menus; none opened left-aligned from a button inside a dialog with icons and words |
| fe:data/intakeActions.ts | n/a | n/a | yes | `useIntakeUpload`, over the SDK's `useUppy` |
| fe:data/docxOnly.ts | n/a | n/a | yes | the .docx test every picker uses; not changed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The two tiles are always drawn under the list; the first only changes its words once a template is chosen. | screen.request-form.add-more | fe:clavia/intake/RequestForm.tsx "{tpls.length ? 'Add a template' : 'Our templates'}" | no |
| t.02 | A line beside the Documents label says whose paper the request starts from. | screen.request-form.add-more | fe:clavia/intake/RequestForm.tsx "const says = paperSay({ templates: picked.length, theirFiles: files.length })" | no |
| t.03 | The picker is placed under its control on every render, with no flip above. | screen.request-form.pick-templates | fe:clavia/intake/RequestForm.tsx "left: box.left, top: r.bottom + 6, zIndex: 300" | no |
| t.04 | The form takes a file out of the uploader only when its X is pressed, never when the form closes. | screen.request-form.upload-their-paper | fe:clavia/intake/RequestForm.tsx "x: () => (upload.removeFile(f.id), setFiles((x)" | no |
| t.05 | The Their paper tile opens the browser's file chooser; there is no menu item for it. | screen.request-form.add-their-paper | fe:clavia/intake/RequestForm.tsx "onClick={() => fileIn.current?.click()}" | no |
| t.06 | The template tile opens the picker; there is no menu item for it. | screen.request-form.add-template | fe:clavia/intake/RequestForm.tsx "onClick={(e) => setPicker(e.currentTarget)}" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the form's choices are held in the browser until Submit; nothing about this row is stored | 0 |
| used-by | grep for paperSay, useIntakeUpload and mx-rqf-list in app/src | 1 |
| history | the Documents row writes nothing until Submit, which is not changed | 0 |
| timer | none | 0 |
| shared-code | the uploader is one instance for the whole app, shared by every surface through useUppy | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | RequestPage | useIntakeUpload | intakeActions.ts | nothing: the request page has its own referenceId and already removes its files | screen.request-form.upload-their-paper | fe:clavia/intake/RequestPage.tsx "const upload = useIntakeUpload('intake-request-page-documents')" |
| h.02 | shared-code | RequestForm | the app-wide uploader | intakeActions.ts | a file left in it makes the same file resolve as nothing new; the SDK's clearFiles would also cancel other surfaces' uploads, so each file is removed by id | screen.request-form.upload-their-paper | fe:data/intakeActions.ts "return useUppy({" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.request-form.add-more | before: nothing about the row once a document is listed; now a small Add stands in place of the tiles | the tiles stay | wrong-fact |
| d.02 | t.02 | screen.request-form.add-more | before: no row for the line; now the label says only Documents | the line is drawn | wrong-fact |
| d.03 | t.03 | screen.request-form.pick-templates | before: only that it opens the picker; now it stays on the screen | it follows the control down | wrong-fact |
| d.04 | t.04 | screen.request-form.upload-their-paper | before: only that it opens the chooser; now a file can be picked again on the next form | the file stays in the uploader | wrong-fact |
| d.05 | t.05 | screen.request-form.add-their-paper | a menu item under Add | no such item | wrong-fact |
| d.06 | t.06 | screen.request-form.add-template | a menu item under Add | no such item | wrong-fact |

## 7. Already true?
Answer: no
- None of t.01, t.02, t.03, t.04, t.05 or t.06 matches the rows this PR writes (d.01 to d.06). `paperOf`, the value Submit sends, stays as it is.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open for this slice. Whether Documents takes a dropped file (LB-574) and whether Their paper's words change (LB-570) are left out of it, and go to QA and the PM.
