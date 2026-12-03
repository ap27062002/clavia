---
finder: code
slice: slice.lb-2020-remove-the-placeholder-tip
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `HintStrip` draws the tip and the selected field's strip in one component: the tip branch is the `!editable || off` return, the field branch above it | dropping the whole component would take ↑ ↓ and × Done with the tip the team wants gone | fe:clavia/templates/page/editor/WordingEditor.tsx "const f = lit ? shown.fields.find((x) => x.key === lit) : undefined" |
| code.2 | the tip's × calls `hideHint(me)` and reads `hintHidden(me)` on every render | a leftover import or call leaves a dead localStorage key and an unused helper | fe:clavia/templates/page/editor/WordingEditor.tsx "const me = useSignedInUser().userId ?? viewer.person?.id" |
| code.3 | `editorUi.ts` holds `hintKey`, `hintHidden` and `hideHint` beside the store the page uses | removing the key must leave the store, `SAVE_AFTER_MS`, `UNDO_FOR_MS`, `savers` and `flushAll` alone | fe:clavia/templates/page/editor/editorUi.ts "export const useEditorUi = create<EditorUi>" |
| code.4 | the bracket typing that makes a placeholder and its field lives in the paragraph's `onInput`, not in the strip | a reader could think the tip's words were the feature; the typing must not change | fe:clavia/templates/page/editor/WordingEditor.tsx "const hit = at && closedBracket(at.before)" |
| code.5 | `HintStrip` takes `editable` and `stuck`, and Word mode passes `editable` false | in Word mode the tip was already hidden, so the change must not alter Word mode's other read-only behaviour | fe:clavia/templates/page/editor/WordingEditor.tsx "function HintStrip({ editable, stuck }: { editable: boolean; stuck: boolean })" |