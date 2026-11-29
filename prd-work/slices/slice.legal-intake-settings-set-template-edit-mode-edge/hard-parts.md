---
id: hard-parts.slice.legal-intake-settings-set-template-edit-mode-edge
kind: hard-parts
slice: slice.legal-intake-settings-set-template-edit-mode-edge
change: chg.2026-11-30.legal-intake-settings-set-template-edit-mode-edge
status: draft
---

# Hard parts: slice.legal-intake-settings-set-template-edit-mode-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-9-settings/legal-intake-settings/set-template-edit-mode.md | n/a: read in place, written after the build | 4 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 5 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.people-part-way-at-the-switch | People already in Word or typing in Clavia at the switch keep what was saved, and an open Word session goes on. | Two editors can write one template at once until the old sessions close; the in-memory build only proves nothing is lost. | book.1; code.1 | see legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched; proof: a switch keeps the draft and the open Word session | kept |
| hp.sharepoint-drop | A dropped SharePoint connection keeps the setting as Word but treats every template as Clavia. | Two values (setting and connection) decide one mode; both readers must use the one helper. | book.2; code.2 | see legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint; proof: a drop counts as Clavia and the mode comes back with the connection | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.3 | see legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | hp.people-part-way-at-the-switch, hp.sharepoint-drop |
| scale | does not apply: one template at a time |
