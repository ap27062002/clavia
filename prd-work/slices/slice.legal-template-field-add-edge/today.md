---
slice: slice.legal-template-field-add-edge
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

# Today: Add a field by typing a name in brackets, or Create in the field list (edge rules)

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

Ticket LB-1469. Built on branch `templates-fe` (PR #971), area C of `app/src/clavia/templates/OWNERS.md`. There is no backend: `api/editor.ts` writes the zustand store `data/templateStore.ts` in the browser, and nothing is saved past a reload. Every api function below is owed as a real automation.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-field.add.r.empty-brackets-and-two-at-once | missing-action | legal-template-field.add.r.empty-brackets-and-two-at-once | built in memory on templates-fe; see section 4 |
| missing-action:legal-template-field.add.r.escape-keeps-what-was-typed | missing-action | legal-template-field.add.r.escape-keeps-what-was-typed | built in memory on templates-fe; see section 4 |
| missing-action:legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat | missing-action | legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat | built in memory on templates-fe; see section 4 |

Seeds given to find_touched.py: legal-template-field.add.r.empty-brackets-and-two-at-once, legal-template-field.add.r.escape-keeps-what-was-typed, legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat (not run: the slice was written after the build).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-field.add.r.escape-keeps-what-was-typed | part-3-templates/legal-template-field/add.md | changes | Escape in the field list keeps what was typed | t.03 |
| legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat | part-3-templates/legal-template-field/add.md | changes | In Word mode a field is made in Word or by asking Clavia, never from Clavia's wording or field list | t.06 |
| legal-template-field.add.r.empty-brackets-and-two-at-once | part-3-templates/legal-template-field/add.md | changes | Empty brackets, and one name typed by two people at once | t.02, t.04, t.05 |
| legal-template.r.the-server-checks-every-action | part-3-templates/legal-template/00-about.md | reads | every api call checks who may | t.08, t.09, t.10, t.11, t.12, t.13 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | who may |
| fe:clavia/templates/api/editor.ts | n/a | n/a | yes | the api function |
| fe:clavia/templates/page/editor/WordingEditor.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/page/placeholders/chips.ts | n/a | n/a | yes | the screen |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | the api refuses a field add unless can(field-add) holds | legal-template-field.add.r.who-may | fe:clavia/templates/api/editor.ts "allow('field-add', t)" | yes |
| t.02 | a name a field already has places that field again and makes none (one field per name), so two people typing one name make one field | legal-template-field.add.r.empty-brackets-and-two-at-once | fe:clavia/templates/api/editor.ts "const same = fieldNamed(t.fields, name)" | yes |
| t.03 | Escape closes the list and keeps that bracket shut, leaving the words typed | legal-template-field.add.r.escape-keeps-what-was-typed | fe:clavia/templates/page/editor/WordingEditor.tsx "dismissed.current = { node: a.node, start: a.start }" | yes |
| t.04 | empty brackets or only spaces are left as typed | legal-template-field.add.r.empty-brackets-and-two-at-once | fe:clavia/templates/page/placeholders/chips.ts "Empty brackets, or only" | yes |
| t.05 | a blank name sent to the api is refused | legal-template-field.add.r.empty-brackets-and-two-at-once | fe:clavia/templates/api/editor.ts "'legal-template-field.add.r.empty-brackets-and-two-at-once')" | yes |
| t.06 | the list does not open for someone who may not add (Word mode, read only, Commenter) | legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat | fe:clavia/templates/page/editor/WordingEditor.tsx "if (!mayAdd) return closeList()" | yes |
| t.07 | a typed field name longer than 120 characters is not taken as a field (the book sets no longest name) | none | fe:clavia/templates/page/placeholders/chips.ts "const MAX_NAME = 120" | not-in-book |
| t.08 | the server half: every api function calls allow(), which refuses with a reason when can() is false | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "if (t && isReadOnly(t)) throw new TemplateError('read-only'" | yes |
| t.09 | content actions are refused in Word mode for everyone; the refusal words name Word and the chat | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "return change && !word" | yes |
| t.10 | the Word-mode refusal says where the change can be made instead | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "Templates are edited in Word. Open it in Word, or ask Clavia in the chat." | yes |
| t.11 | read only is an Archived template or an older version on show | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "t.status === 'archived' || viewingOlder" | yes |
| t.12 | may change is the owner, a Legal Admin or an Editor; a Commenter is not | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "isOwner(t, p) || isLegalAdmin(p) || shareRoleOf(t, p) === 'editor'" | yes |
| t.13 | every change moves Last updated | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "export const touch = (id: string) => store().update(id, { lastUpdated: nowIso() })" | yes |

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
| d.01 | t.07 | none | nothing | a typed field name longer than 120 characters is not taken as a field (the book sets no longest name) | missing-in-book |

## 7. Already true?
Answer: part
- The front end does every rule of this slice in memory (t.01, t.02, t.03, t.04, t.05, t.06, t.08, t.09, t.10, t.11, t.12, t.13). No backend automation exists, so nothing is saved for real.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for this action: one save of the template row (fields and paragraphs together), the server check of who may, Word mode and read only. | yes: stored data shape | t.01, t.02 |
