---
id: hard-parts.slice.lb-1779-new-upload-line-no-word-files
kind: hard-parts
slice: slice.lb-1779-new-upload-line-no-word-files
change: chg.2026-12-02.lb-1779-new-upload-line-no-word-files
status: done
---

# Hard parts: slice.lb-1779-new-upload-line-no-word-files

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.the-prototype-words-are-not-the-look | the prototype's copy of the line says "as Word files" while the book row decides the shorter line, so a builder told to match the prototype would keep the wrong words | the whole change is one string, and the prototype is the tempting source for it; the book decides the words and the prototype only the look of the row | book.1 | screen.templates-list.new-upload | k.menu-line-reads-as-the-book-row | kept |
| hp.the-line-must-agree-with-its-dialog | the row opens a dialog that takes PDF as well as Word, so the line and the screen it opens must say the same thing | a line kept as "Word files" contradicts the dialog's own accepted kinds and refuses PDFs to a reader of the menu | book.2, code.3 | feat.template-upload.scope.dialog | k.menu-line-reads-as-the-book-row | kept |
| hp.only-the-line-changes | the row's NAME is read by name elsewhere (a started chat takes the name of its first template and matches the thread title against "Upload templates"), so only `desc` may change | renaming the row would stop an Upload chat being retitled, and the ask drops only " as Word files" from the line | code.1 | fe:clavia/templates/chat/templateChat.ts "(New template" | k.menu-line-reads-as-the-book-row | kept |
| hp.one-home-for-the-line | WaysMenu takes every name and line from its caller, so the line has exactly one home in the app | a second copy left behind would keep telling the wrong words; the grep for "existing templates" finds only the one file | code.2 | fe:clavia/shared/Menus.tsx "export function WaysMenu({" | k.menu-line-reads-as-the-book-row | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the change is one screen string; nothing is stored and no id or value moves |
| Scale and read limits | does not apply: limits.md lists no read limit in the cited file, and no number decides the line |
| Abuse | does not apply: the menu row only opens a dialog; no caller and no input reaches this string, and who may see the button is unchanged |
| Who may do it | does not apply: the row's who-sees-it cell (Legal roles only) is not changed by this slice |
| How it reaches people | hp.the-line-must-agree-with-its-dialog |
| Links to other things | does not apply: the row names no record and stores no id; the only other reader is the chat title, which hp.only-the-line-changes holds off |
| History that must survive a delete | does not apply: the menu writes no history row |
| People part way through | does not apply: a menu row holds nobody part way; the change is seen on the next open |
| Different behaviour per kind | does not apply: one row, one line, one behaviour |
| Two things at the same time | does not apply: the menu only draws; nothing is saved or read back |
| A trigger or timer that runs twice | does not apply: no trigger or timer reads this line |
| Old data and the move to the new rule | hp.the-prototype-words-are-not-the-look; hp.only-the-line-changes; hp.one-home-for-the-line |
