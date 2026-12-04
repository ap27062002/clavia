---
id: cases.lb-1779-new-upload-line-no-word-files
kind: cases
slice: slice.lb-1779-new-upload-line-no-word-files
change: chg.2026-12-02.lb-1779-new-upload-line-no-word-files
status: draft
---

# Cases: slice.lb-1779-new-upload-line-no-word-files

## 1. What changes
The New Template menu's second line copied the prototype's " as Word files", so people were wrongly told
PDFs are refused; the book row screen.templates-list.new-upload is right and the code follows it. Only
that `desc` string changes in `app/src/clavia/templates/list/NewTemplateMenu.tsx`: the row's name
"Upload templates", its place (second), its icon, its action and every other row are untouched.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer. The change is one word string on a client menu row.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and nothing is written.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| k.menu-line-reads-as-the-book-row | other | none | the menu's second row is Upload templates, with the line Upload one or more of your existing templates. | keep | the row's name stays Upload templates and only its line loses the extra " as Word files"; the line then reads the book row's own words, so nothing else about the control changes | none | two-way | fe:clavia/templates/list/NewTemplateMenu.tsx "Upload one or more of your existing templates as Word files." |

## 8. Questions
None: no one-way doors. The line's words are already decided by the book row
screen.templates-list.new-upload, from pm:request-2026-11-26-templates.md "Upload one or more of your
existing templates.", and the change stores nothing, sends nothing, deletes nothing and changes no
person's rights.
