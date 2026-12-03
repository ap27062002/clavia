---
id: tasks.lb-2020-remove-the-placeholder-tip
kind: tasks
slice: slice.lb-2020-remove-the-placeholder-tip
change: chg.2026-12-02.lb-2020-remove-the-placeholder-tip
planned_by: lb-build
status: draft
---

# Tasks: slice.lb-2020-remove-the-placeholder-tip

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.placeholders | the touched action's feature page |
| depth | n/a | no rule is added or changed; one is taken out |
| rows to cover | 1 | legal-template-field.add.r.a-closing-bracket-makes-the-placeholder (kept, now followed) |
| rows that need no build | 4 | the book rows this slice marks removed: screen.template-page.hint, screen.template-page.hint-close, legal-template-field.add.t.hint, legal-template.r.the-hint-hides-for-good-for-that-person (section 4) |
| rows to build | 1 | the code change below |
| proofs | 0 | the tip's proof row proof.template-page-the-hint-hides-for-good-for-that-person is taken out with it; no proof row names the tip that stays |
| build items | 1 | section 2 |
| layers | 1 | ui |
| data moves | 0 | nothing stored changes; only the person's own browser key stops being read |

## 2. Build items
One frontend item, task.1. No backend, object or automation changes: the tip was drawn in the browser
and its choice was kept in the browser.

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task.1 | `HintStrip` in WordingEditor.tsx loses its tip branch (the words "Type [Field name] anywhere to add a placeholder." and the × that calls `hideHint`); editorUi.ts loses `hintKey`, `hintHidden` and `hideHint`; the selected-field strip and the bracket typing stay | frontend | fe:clavia/templates/page/editor/WordingEditor.tsx | legal-template-field.add.r.a-closing-bracket-makes-the-placeholder | none: no proof row names this change (the tip's own row is removed) | none | ui | none: built by hand in app/ | n/a | none |

## 4. Rows that need no build
- screen.template-page.hint and screen.template-page.hint-close: marked removed, because the tip they
  named is gone; the code stops drawing them (task.1).
- legal-template-field.add.t.hint: marked removed, because the words it named are gone; the bracket
  typing it pointed at is unchanged (task.1 keeps it).
- legal-template.r.the-hint-hides-for-good-for-that-person: marked removed, because the choice it
  described is never written again; `hideHint` goes in task.1.

## 5. Read limits
None relevant: the strip draws two words from the page it already holds.

## 6. Notes for the person
A person who pressed × before still has `clavia.templates.hintOff.<user>` in their browser. Nothing
reads it after this change and nothing needs to delete it; it is the person's own browser storage, not
a record of theirs.