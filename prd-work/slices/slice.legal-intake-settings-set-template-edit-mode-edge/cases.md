---
id: cases.legal-intake-settings-set-template-edit-mode-edge
kind: cases
slice: slice.legal-intake-settings-set-template-edit-mode-edge
change: chg.2026-11-30.legal-intake-settings-set-template-edit-mode-edge
status: draft
---

# Cases: slice.legal-intake-settings-set-template-edit-mode-edge

## 1. What changes
Settings › Templates: a Legal Admin picks Edit in Word or Edit in Clavia for every template, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode | legal-intake-settings | update | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode~legal-template.f.editor-file | part-way | legal-template.f.editor-file | the Word session goes on; Clavia typing turns read only | old-for-started | what was saved stays; new edits follow the new mode | none | one-way | see legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: the book names no history row for a mode change.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode.k.empty-input | other | none | empty column counts as Clavia | keep | Edit in Clavia shows picked | none | two-way | see legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it |
| legal-intake-settings.set-template-edit-mode.k.two-at-once | other | none | the later pick is kept | keep | last write wins | none | two-way | see legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save |
| legal-intake-settings.set-template-edit-mode.k.half-done | other | none | a failed save keeps the set mode | keep | "The setting was not saved." | none | two-way | see legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save |
| legal-intake-settings.set-template-edit-mode.k.linked-gone | other | SharePoint connection | Word greyed; a drop counts as Clavia | block | Word mode needs the connection | none | two-way | see legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint |

## 8. Questions
None: no questions open for this slice.
