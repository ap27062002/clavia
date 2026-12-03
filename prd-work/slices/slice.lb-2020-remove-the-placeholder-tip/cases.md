---
id: cases.lb-2020-remove-the-placeholder-tip
kind: cases
slice: slice.lb-2020-remove-the-placeholder-tip
change: chg.2026-12-02.lb-2020-remove-the-placeholder-tip
status: done
---

# Cases: slice.lb-2020-remove-the-placeholder-tip

## 1. What changes
The strip above the wording (`HintStrip` in `fe:clavia/templates/page/editor/WordingEditor.tsx`) loses
its tip branch, and `fe:clavia/templates/page/editor/editorUi.ts` loses `hintHidden`/`hideHint` and the
`clavia.templates.hintOff` key. The selected-field strip in the same component stays, and so does the
typing that turns a bracketed name into a placeholder and its field. In the book the tip's two screen
rows, its screen-text row and the rule that hides it are marked removed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-field.add | legal-template-field | create | chg names legal-template-field.add.t.hint | yes |

## 3. Ripple rows
None: no touched action has a link to answer. The tip linked nothing and stored nothing.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach. Nobody is inside the tip; a
person who pressed × before keeps a browser key nothing reads.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.add~legal-template.history.field-added | history | legal-template.history.field-added | copies legal-template-field.f.name; personal none | keep | typed bracket names still make a field and still write one field-added line, exactly as today; the tip and its × never wrote a history row, so nothing here changes | none | two-way | fe:clavia/templates/api/editor.ts "logActivity(id, 'field-added', { value: name })" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| other.1 | other | n/a: the strip above the wording | an editable page showed the tip above the wording | new-for-all | an editable page shows no strip at all when no field is selected: the tip is gone, and the field strip has no field to show (screen.template-page.hint, removed) | none | two-way | fe:clavia/templates/page/editor/WordingEditor.tsx "if (!editable" |
| other.2 | other | legal-template-field.r.a-selected-field-lights-every-place | a selected field lights every place, and the strip reads how many | keep | a field selected in the Fields tab still shows "[Name] is used in N places" with k of N, and ↑ ↓ and × Done still work | none | two-way | fe:clavia/templates/page/editor/WordingEditor.tsx "const f = lit ? shown.fields.find((x) => x.key === lit) : undefined" |
| other.3 | other | legal-template-field.add | typing a name in brackets makes the placeholder and its field | keep | a name typed in brackets in the wording still makes its placeholder and field, as before | none | two-way | fe:clavia/templates/page/editor/WordingEditor.tsx "const hit = at && closedBracket(at.before)" |
| other.4 | other | n/a: the person's own browser key | nothing kept the tip off for a person on their record | old-for-started | a person who pressed × before this change opens a template page: no tip, and the leftover `clavia.templates.hintOff.<user>` key in their browser is read by nothing | none | two-way | fe:clavia/templates/page/editor/editorUi.ts "localStorage.getItem(hintKey(userId)) === '1'" |
| other.5 | other | n/a: the editor's own store | the store holds the current place, the rename box, tracking and the flash | keep | unchanged: `useEditorUi` and its save and undo constants (SAVE_AFTER_MS, UNDO_FOR_MS), savers and flushAll stay | none | two-way | fe:clavia/templates/page/editor/editorUi.ts "export const useEditorUi = create<EditorUi>" |
| other.6 | other | legal-template.r.in-word-mode-the-content-is-read-only-in-clavia | in Word mode the content is read only for everyone | keep | in Word mode there is no tip, and the page stays read only as it was | none | two-way | fe:clavia/templates/page/editor/WordingEditor.tsx "contentEditable: editable ? ('plaintext-only' as const) : false" |

## 8. Questions
None: no one-way doors. The change stores nothing, sends nothing, deletes no record and changes no
permission; the only stored value it stops writing is the person's own browser key, which no record
holds.