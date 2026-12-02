---
slice: slice.lb-1779-new-upload-line-no-word-files
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1779
made_at: 2026-12-02T06:50:00Z
status: draft
slice_kind: bug
---

# Today: the New Template menu's second line still says the upload is Word files only

The code was read on origin/main 95b6e3c6f, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.templates-list.new-upload.lb-1779 | rule-differs | screen.templates-list.new-upload | the menu's second row's line reads "Upload one or more of your existing templates as Word files.", so a person is told PDFs are refused (Atlas LB-1779) |
| rule-differs:feat.template-upload.scope.dialog.lb-1779 | rule-differs | feat.template-upload.scope.dialog | the way into the Upload Templates dialog (which takes PDF, DOC and DOCX) is described as taking Word files only (Atlas LB-1779) |

Seeds given to find_touched.py: screen.templates-list.new-upload, feat.template-upload.scope.dialog.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.templates-list.new-upload | screens/part-3-templates.md | changes | seed; the book's words are kept and the code follows them: the row's line drops " as Word files"; why: d.01, t.01, rule-differs:screen.templates-list.new-upload.lb-1779 | t.01 |
| feat.template-upload.scope.dialog | part-3-templates/feature-template-upload.md | reads | seed; the reason the shortened line is right, not a row whose text changes: this row already says the dialog takes PDF, DOC and DOCX, so nothing about it changes | n/a: only the reason the line is right; its text does not change |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/NewTemplateMenu.tsx | main | main | yes | added by reader: the New Template menu's three rows and their words; the second row's line is the one this slice changes |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The New Template menu's second row is named "Upload templates" and its line reads "Upload one or more of your existing templates as Word files." | screen.templates-list.new-upload | fe:clavia/templates/list/NewTemplateMenu.tsx "Upload one or more of your existing templates as Word files." | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at screen.templates-list or feat.template-upload: none; grep of the be entities for the menu's words | 0 |
| used-by | grep app/src for "existing templates" and for the menu's row keys: only the menu itself draws them | 0 |
| history | the menu writes nothing, so no history row names its words | 0 |
| timer | no scheduled job reads or writes a screen's words | 0 |
| shared-code | WaysMenu (clavia/shared/Menus.tsx) draws the rows but takes every name and line from its caller, so each caller's words are its own; grep "pb-ways" finds no other holder of this line | 0 |
| copy | the prototype keeps its own copy of the three lines (prototype/src/modules.js); it carries no app data and the book decides the app's words | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.templates-list.new-upload | "Upload templates, with the line Upload one or more of your existing templates." | the line reads "Upload one or more of your existing templates as Word files." | wrong-fact |

## 7. Already true?
Answer: no
- t.01: the row's name is right and its line is not: it still ends "as Word files", where the book row screen.templates-list.new-upload decides the shorter line.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
