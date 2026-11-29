---
slice: slice.legal-template-update-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

# Today: Type into a template's wording, or rename it (edge rules)

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

Ticket LB-1475. Built on branch `templates-fe` (PR #971), area C of `app/src/clavia/templates/OWNERS.md`. There is no backend: `api/editor.ts` writes the zustand store `data/templateStore.ts` in the browser, and nothing is saved past a reload. Every api function below is owed as a real automation.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.update.r.a-blank-name-puts-the-old-one-back | missing-action | legal-template.update.r.a-blank-name-puts-the-old-one-back | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.a-save-and-its-suggestion-marks-land-together | missing-action | legal-template.update.r.a-save-and-its-suggestion-marks-land-together | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.read-only-takes-no-typing | missing-action | legal-template.update.r.read-only-takes-no-typing | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.renaming-in-word-mode | missing-action | legal-template.update.r.renaming-in-word-mode | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.tracked-changes-in-the-clavia-editor | missing-action | legal-template.update.r.tracked-changes-in-the-clavia-editor | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.two-people-in-one-paragraph | missing-action | legal-template.update.r.two-people-in-one-paragraph | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.when-a-new-name-is-checked | missing-action | legal-template.update.r.when-a-new-name-is-checked | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.update.r.renaming-a-published-template | rule-differs | legal-template.update.r.renaming-a-published-template | built in memory on templates-fe; see section 4 |

Seeds given to find_touched.py: legal-template.update.r.a-blank-name-puts-the-old-one-back, legal-template.update.r.a-save-and-its-suggestion-marks-land-together, legal-template.update.r.read-only-takes-no-typing, legal-template.update.r.renaming-in-word-mode, legal-template.update.r.tracked-changes-in-the-clavia-editor, legal-template.update.r.two-people-in-one-paragraph, legal-template.update.r.when-a-new-name-is-checked, legal-template.update.r.renaming-a-published-template (not run: the slice was written after the build).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.update.r.renaming-in-word-mode | part-3-templates/legal-template/update.md | changes | The name is changed in Clavia in Word mode too | t.09, t.10 |
| legal-template.update.r.tracked-changes-in-the-clavia-editor | part-3-templates/legal-template/update.md | changes | Tracked changes in Clavia's editor | t.04 |
| legal-template.update.r.when-a-new-name-is-checked | part-3-templates/legal-template/update.md | changes | A draft's new name is checked at Publish | n/a: no code line of its own; covered by the shared checks |
| legal-template.update.r.renaming-a-published-template | part-3-templates/legal-template/update.md | changes | A Published template is never renamed to another Published template's name | t.06, t.07, t.08 |
| legal-template.update.r.read-only-takes-no-typing | part-3-templates/legal-template/update.md | changes | A read-only template takes no typing | n/a: no code line of its own; covered by the shared checks |
| legal-template.update.r.a-blank-name-puts-the-old-one-back | part-3-templates/legal-template/update.md | changes | A name left empty puts the old one back | t.05 |
| legal-template.update.r.two-people-in-one-paragraph | part-3-templates/legal-template/update.md | changes | Two people typing in one paragraph | t.03 |
| legal-template.update.r.a-save-and-its-suggestion-marks-land-together | part-3-templates/legal-template/update.md | changes | A save and the marks it puts on waiting suggestions land together | t.02 |
| legal-template.r.the-server-checks-every-action | part-3-templates/legal-template/00-about.md | reads | every api call checks who may | t.11, t.12, t.13, t.14, t.15, t.16 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | who may |
| fe:clavia/templates/api/editor.ts | n/a | n/a | yes | the api function |
| fe:clavia/templates/list/listModel.ts | n/a | n/a | yes | the screen |
| fe:clavia/templates/page/editor/WordingEditor.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | the api refuses typing unless can(update) holds | legal-template.update.r.who-may | fe:clavia/templates/api/editor.ts "allow('update', t)" | yes |
| t.02 | a save marks waiting suggestions on that paragraph "text changed since" in the same write | legal-template.update.r.a-save-and-its-suggestion-marks-land-together | fe:clavia/templates/api/editor.ts "textChangedSince: true" | yes |
| t.03 | a save writes one paragraph by its index in the draft | legal-template.update.r.two-people-in-one-paragraph | fe:clavia/templates/api/editor.ts "const b = t.blocks[index]" | yes |
| t.04 | with Track changes on, a change waits as a suggestion and the draft stays | legal-template.update.r.tracked-changes-in-the-clavia-editor | fe:clavia/templates/page/editor/WordingEditor.tsx "if (change) await createSuggestion(t.id, change)" | yes |
| t.05 | a blank name puts the old one back and saves nothing | legal-template.update.r.a-blank-name-puts-the-old-one-back | fe:clavia/templates/api/editor.ts "if (!next.trim()) return t.name" | yes |
| t.06 | a Published template's new name is checked at once against other Published names | legal-template.update.r.renaming-a-published-template | fe:clavia/templates/api/editor.ts "if (t.status === 'published' && !nameIsFree(next, id))" | yes |
| t.07 | a rename is stored on the template row at once, for a Published template too | legal-template.update.r.renaming-a-published-template | fe:clavia/templates/api/editor.ts "store().update(id, { name: next })" | no |
| t.08 | the list shows the draft name to whoever may see the draft, the published version's name to others | legal-template.update.r.renaming-a-published-template | fe:clavia/templates/list/listModel.ts "const d = !maySeeDraft(t, me) && pub ? { ...pub.details, fields: pub.fields } : { ...t, fields: t.fields }" | no |
| t.09 | the title takes typing only when both rename and update are allowed, so it is read only in Word mode | legal-template.update.r.renaming-in-word-mode | fe:clavia/templates/page/editor/WordingEditor.tsx "const titleEditable = can('rename') && editable" | yes |
| t.10 | Name ▾ → Rename works in Word mode (rename is not content) | legal-template.update.r.renaming-in-word-mode | fe:clavia/templates/who.ts "Details and rename work in Word mode too" | yes |
| t.11 | the server half: every api function calls allow(), which refuses with a reason when can() is false | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "if (t && isReadOnly(t)) throw new TemplateError('read-only'" | yes |
| t.12 | content actions are refused in Word mode for everyone; the refusal words name Word and the chat | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "return change && !word" | yes |
| t.13 | the Word-mode refusal says where the change can be made instead | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "Templates are edited in Word. Open it in Word, or ask Clavia in the chat." | yes |
| t.14 | read only is an Archived template or an older version on show | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "t.status === 'archived' || viewingOlder" | yes |
| t.15 | may change is the owner, a Legal Admin or an Editor; a Commenter is not | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "isOwner(t, p) || isLegalAdmin(p) || shareRoleOf(t, p) === 'editor'" | yes |
| t.16 | every change moves Last updated | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "export const touch = (id: string) => store().update(id, { lastUpdated: nowIso() })" | yes |

`bunx vitest run src/clavia/templates/api/editor.test.ts src/clavia/templates/page/editor/trackChanges.dom.test.ts` ran on 2026-11-30 in this worktree: 2 files, 41 tests passed. That is the in-memory backend only; no proof row is agreed as proven by it.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the stored wording holds blanks as `{{key}}` inside paragraph text (data/templates.ts) | 1 |
| used-by | grep for the api function's name under app/src/clavia | 0 |
| history | logActivity calls in api/editor.ts | 0 |
| timer | SAVE_AFTER_MS, UNDO_FOR_MS in editorUi.ts | 0 |
| shared-code | who.ts, api/_shared.ts | 0 |
| copy | clone copies fields with the template (api/list.ts) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template.f.blocks | legal-template-field.f.key | `blocks[].p` text `{{key}}` | a field gone from the list leaves `{{key}}` in a paragraph unless every paragraph is rewritten in the same save | legal-template.f.field-list | fe:clavia/templates/api/editor.ts "The stored wording names a blank as `{{key}}` (see data/templates.ts); a rename or a style change never" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | legal-template.update.r.renaming-a-published-template | a Published template renamed to a free name goes on being listed and offered under its published version's name until the next Publish | a rename is stored on the template row at once, for a Published template too | wrong-fact |
| d.02 | t.08 | legal-template.update.r.renaming-a-published-template | a Published template renamed to a free name goes on being listed and offered under its published version's name until the next Publish | the list shows the draft name to whoever may see the draft, the published version's name to others | wrong-fact |

## 7. Already true?
Answer: part
- The front end does every rule of this slice in memory (t.01, t.02, t.03, t.04, t.05, t.06, t.09, t.10, t.11, t.12, t.13, t.14, t.15, t.16). No backend automation exists, so nothing is saved for real.
- t.07, t.08: the code differs from the book (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for this action: one save of the template row (fields and paragraphs together), the server check of who may, Word mode and read only. | yes: stored data shape | t.01, t.02 |
| o.02 | Which name the list shows for a Published template renamed in its draft, to people who may see the draft. | no | t.07, t.08 |
