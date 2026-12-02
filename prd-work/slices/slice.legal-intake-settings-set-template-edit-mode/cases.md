---
id: cases.legal-intake-settings-set-template-edit-mode
kind: cases
slice: slice.legal-intake-settings-set-template-edit-mode
change: chg.2026-11-30.legal-intake-settings-set-template-edit-mode
status: draft
---

# Cases: slice.legal-intake-settings-set-template-edit-mode

## 1. What changes
Settings › Templates: a Legal Admin picks Edit in Word or Edit in Clavia for every template, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode | legal-intake-settings | update | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
None: nobody is part way through this action.

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: the book names no history row for a mode change.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode.k.happy | other | legal-intake-settings | save at once, for every template | keep | one column written | none | two-way | see legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode |
| legal-intake-settings.set-template-edit-mode.k.not-allowed | other | actor.legal-admin | greyed; server refuses | block | only a Legal Admin | none | two-way | see legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin |
| legal-intake-settings.set-template-edit-mode.k.not-found | other | none | n/a | keep | n/a: one company settings row always exists | none | two-way | see legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode |
| legal-intake-settings.set-template-edit-mode.k.bad-input | other | none | two values only | block | the screen offers two values; the type allows only word or clavia | none | two-way | see legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode |
| legal-intake-settings.set-template-edit-mode.k.screen | other | screen | picked, greyed, error line | keep | normal, greyed, error and no-SharePoint states drawn | none | two-way | fe:clavia/templates/settings/TemplateEditModeSection.tsx "const off = !admin || noSharePoint" |

## 8. Questions
- q.tpl-edit-mode-own-settings-tab: The book says Settings › Templates; today's Settings has no Templates tab, so the section was put on General. (two-way; see questions.md)
