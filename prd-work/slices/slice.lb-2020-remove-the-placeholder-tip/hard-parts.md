---
id: hard-parts.slice.lb-2020-remove-the-placeholder-tip
kind: hard-parts
slice: slice.lb-2020-remove-the-placeholder-tip
change: chg.2026-12-02.lb-2020-remove-the-placeholder-tip
status: done
---

# Hard parts: slice.lb-2020-remove-the-placeholder-tip

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched controls, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (none; the PM team is the reference) | finders/reference.md | 1 |
| findings | the findings folder | finders/findings.md | 1 |
| scale | read limits in the touched code | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.two-branches | HintStrip draws the tip and the selected field's strip in one component; the tip is the second half of the function | dropping the whole component would take ↑ ↓ and × Done with the tip | code.1 | fe:clavia/templates/page/editor/WordingEditor.tsx "const f = lit ? shown.fields.find((x) => x.key === lit) : undefined" | other.1, other.2 | kept |
| hp.stored-key | the tip's × calls `hideHint(me)` and the component reads `hintHidden(me)` on every render | a leftover call leaves a dead localStorage key and an unused helper | code.2 | fe:clavia/templates/page/editor/WordingEditor.tsx "const me = useSignedInUser().userId" | other.4 | kept |
| hp.editor-ui | editorUi.ts holds hintKey, hintHidden and hideHint beside the store and the save constants | removing the key must leave the store, SAVE_AFTER_MS, UNDO_FOR_MS, savers and flushAll alone | code.3 | fe:clavia/templates/page/editor/editorUi.ts "export const useEditorUi = create<EditorUi>" | other.5 | kept |
| hp.bracket-typing | the bracket typing that makes a placeholder and its field lives in the paragraph's onInput, not in the strip | a reader could take the tip's words for the feature itself and change the typing | code.4 | fe:clavia/templates/page/editor/WordingEditor.tsx "const hit = at && closedBracket(at.before)" | other.3, legal-template-field.add~legal-template.history.field-added | kept |
| hp.word-mode | Word mode passes editable false, and the tip was already hidden there | the change must not alter Word mode's other read-only behaviour | code.5 | fe:clavia/templates/page/editor/WordingEditor.tsx "contentEditable: editable ? ('plaintext-only' as const) : false" | other.6 | kept |
| hp.book-cannot-quote-the-gone-tip | the tip's book rows are marked removed, and a removed rule keeps its old quotes so its history can still be found | a reader could think the removed rows are live again, or could drop the rows and lose the record | book.1 | screen.template-page.hint | other.1 | kept |
| hp.selected-field-stays-in-the-book | the selected field's strip is still decided (legal-template-field.r.a-selected-field-lights-every-place) and shares the hint's old row | taking the whole strip row away in the book would leave the selected field's places with no screen row | book.2 | legal-template-field.r.a-selected-field-lights-every-place | other.2 | kept |
| hp.prototype-keeps-its-own-tip | the prototype (a screens source) draws the same tip | the prototype is the team's to edit; a quote from it says nothing about behaviour (K67) | reference.1 | proto:src/modules.js "anywhere to add a placeholder." | edited by the team in the prototype, not by this ticket | dropped |
| hp.old-findings | prd-work/findings has no open row about the tip | nothing else in the findings asks for this change, so no brother is missed | findings.1 | fe:clavia/templates/page/editor/WordingEditor.tsx "anywhere to add a placeholder." | no finding in prd-work/findings names the tip, so nothing else waits on it | dropped |
| hp.no-read-limit | the tip reads nothing: it draws two words from the page it already holds | no read, paging or list size can make this change slow or wrong | scale.1 | fe:clavia/templates/page/editor/WordingEditor.tsx "const marks = marksOf(shown.placeholderStyle)" | no read limit applies: the strip draws two words the page already holds | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.stored-key, hp.editor-ui: the only stored thing is the person's own browser key |
| Scale and read limits | hp.no-read-limit: the tip reads nothing |
| Abuse | does not apply: nothing new is written, and a person can only change their own browser key |
| Who may do it | does not apply: the tip showed to whoever may see the template, and taking it out needs no new permission |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: the tip linked nothing |
| History that must survive a delete | does not apply: the tip wrote no history row, and the field-added line is untouched |
| People part way through | does not apply: nobody is inside the tip |
| Different behaviour per kind | does not apply: no kind list is read |
| Two things at the same time | does not apply: a strip of words only |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | hp.stored-key: a leftover browser key is left in place, read by nothing |