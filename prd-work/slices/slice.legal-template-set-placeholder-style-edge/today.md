---
slice: slice.legal-template-set-placeholder-style-edge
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

# Today: Choose how a template's placeholders look (edge rules)

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

Ticket LB-1467. Built on branch `templates-fe` (PR #971), area C of `app/src/clavia/templates/OWNERS.md`. There is no backend: `api/editor.ts` writes the zustand store `data/templateStore.ts` in the browser, and nothing is saved past a reload. Every api function below is owed as a real automation.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style | missing-action | legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft | missing-action | legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | missing-action | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | built in memory on templates-fe; see section 4 |
| missing-action:legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | missing-action | legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | built in memory on templates-fe; see section 4 |

Seeds given to find_touched.py: legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style, legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft, legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat (not run: the slice was written after the build).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft | part-3-templates/legal-template/set-placeholder-style.md | changes | An Editor's style pick goes into the draft | n/a: no code line of its own; covered by the shared checks |
| legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | part-3-templates/legal-template/set-placeholder-style.md | changes | In Word mode the style changes only through the chat | t.04 |
| legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style | part-3-templates/legal-template/set-placeholder-style.md | changes | A read-only template keeps its style | n/a: no code line of its own; covered by the shared checks |
| legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | part-3-templates/legal-template/set-placeholder-style.md | changes | An open Word file, and two picks at once | t.03 |
| legal-template.r.the-server-checks-every-action | part-3-templates/legal-template/00-about.md | reads | every api call checks who may | t.05, t.06, t.07, t.08, t.09, t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | who may |
| fe:clavia/templates/api/editor.ts | n/a | n/a | yes | the api function |
| fe:clavia/templates/page/placeholders/PlaceholderStylePicker.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | the api refuses unless can(set-placeholder-style) holds | legal-template.set-placeholder-style.r.who-may | fe:clavia/templates/api/editor.ts "allow('set-placeholder-style', t)" | yes |
| t.02 | picking the style already set writes nothing | none | fe:clavia/templates/api/editor.ts "if (t.placeholderStyle === style) return" | not-in-book |
| t.03 | two picks: the later write stays | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | fe:clavia/templates/api/editor.ts "Two picks at once: the later stays." | yes |
| t.04 | the picker is read only when can(set-placeholder-style) is false (Word mode, read only, Commenter) | legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | fe:clavia/templates/page/placeholders/PlaceholderStylePicker.tsx "const may = can('set-placeholder-style')" | yes |
| t.05 | the server half: every api function calls allow(), which refuses with a reason when can() is false | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "if (t && isReadOnly(t)) throw new TemplateError('read-only'" | yes |
| t.06 | content actions are refused in Word mode for everyone; the refusal words name Word and the chat | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "return change && !word" | yes |
| t.07 | the Word-mode refusal says where the change can be made instead | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "Templates are edited in Word. Open it in Word, or ask Clavia in the chat." | yes |
| t.08 | read only is an Archived template or an older version on show | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "t.status === 'archived' || viewingOlder" | yes |
| t.09 | may change is the owner, a Legal Admin or an Editor; a Commenter is not | legal-template.r.the-server-checks-every-action | fe:clavia/templates/who.ts "isOwner(t, p) || isLegalAdmin(p) || shareRoleOf(t, p) === 'editor'" | yes |
| t.10 | every change moves Last updated | legal-template.r.the-server-checks-every-action | fe:clavia/templates/api/_shared.ts "export const touch = (id: string) => store().update(id, { lastUpdated: nowIso() })" | yes |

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
| d.01 | t.02 | none | nothing | picking the style already set writes nothing | missing-in-book |

## 7. Already true?
Answer: part
- The front end does every rule of this slice in memory (t.01, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10). No backend automation exists, so nothing is saved for real.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for this action: one save of the template row (fields and paragraphs together), the server check of who may, Word mode and read only. | yes: stored data shape | t.01, t.02 |
