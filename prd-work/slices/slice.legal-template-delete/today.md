---
slice: slice.legal-template-delete
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (templates-next-step, Opus 5.5)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

# Today: The owner or a Legal Admin can delete a template, with Undo

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "describe('delete (slice.legal-template-delete)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.delete | missing-action | legal-template.delete | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/delete.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.delete.r.who-may | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.01 |
| legal-template.delete.r.asks-first | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.02 |
| legal-template.delete.r.the-template-goes-and-undo-shows | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.03, t.04 |
| legal-template.delete.r.what-a-delete-takes | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.05, t.06, t.08 |
| legal-template.delete.r.a-deleted-template-is-offered-nowhere | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.07 |
| legal-template.delete.r.drafted-documents-are-not-changed | part-3-templates/legal-template/delete.md | reads | the rule the build follows | n/a: proof only |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | deleteTemplate, undoDelete, finishDelete, runSteps |
| fe:clavia/templates/list/DeleteDialog.tsx | n/a | n/a | yes | the Delete dialog and DeleteDialogHost |
| fe:clavia/templates/list/statusActions.tsx | n/a | n/a | yes | afterDelete: the toast, Undo, the final delete |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('delete'), isOffered |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner or a Legal Admin may delete, in any status. | legal-template.delete.r.who-may | fe:clavia/templates/who.ts "case 'delete':" | yes |
| t.02 | The dialog is titled "Delete “<name>”?" with the book's line, Cancel and a dangerous Delete. | legal-template.delete.r.asks-first | fe:clavia/templates/list/DeleteDialog.tsx "It is removed from Templates for everyone. Documents already drafted from it are not changed." | yes |
| t.03 | Delete marks the template deleted at once, so it leaves every list. | legal-template.delete.r.the-template-goes-and-undo-shows | fe:clavia/templates/api/list.ts "store().update(id, { deleted: { at: nowIso(), by: store().me, statusBefore: t.status } })" | yes |
| t.04 | The screen says "<name> deleted." with Undo for 10 seconds; Undo puts it back highlighted. | legal-template.delete.r.the-template-goes-and-undo-shows | fe:clavia/templates/list/statusActions.tsx "toast(`${nameOf(t)} deleted.`, {" | yes |
| t.05 | When the message goes without Undo, finishDelete erases suggestions, threads, Activity and the template; the chat is not touched. | legal-template.delete.r.what-a-delete-takes | fe:clavia/templates/api/list.ts "const STEPS: DeleteStep[] = ['word-file', 'suggestions', 'comments', 'activity', 'template']" | yes |
| t.06 | unproven: the Word file step does nothing in memory. | legal-template.delete.r.what-a-delete-takes | fe:clavia/templates/api/list.ts "// word-file: the file in the library folder goes, and any open session with it (no Word in memory)" | not-in-book |
| t.07 | A deleted template is never offered: Use Template and Intake read only templates that are Published and not deleted. | legal-template.delete.r.a-deleted-template-is-offered-nowhere | fe:clavia/templates/who.ts "export const isOffered = (t: Template) => t.status === 'published' && !t.deleted" | yes |
| t.08 | The final delete runs from the toast's close in the browser, not on a server timer. | legal-template.delete.r.what-a-delete-takes | fe:clavia/templates/list/statusActions.tsx "void finishDelete(t.id).catch(() => undefined)" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the Template type in fe:clavia/data/templates.ts (sharedWith, versions, editorFile) | 0 |
| used-by | grep for the api function names under app/src/clavia | 0 |
| history | logActivity calls in the slice's api functions | 0 |
| timer | setTimeout and toast durations in api/list.ts and list/statusActions.tsx | 0 |
| shared-code | who.ts and api/_shared.ts | 0 |
| copy | structuredClone in the slice's api functions | 0 |

### Found
None: the in-memory store holds no ids inside stored data for this slice beyond the template's own fields.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.08 | legal-template.delete.r.what-a-delete-takes | the template goes for good once the message goes without Undo | the final step is started by the browser; a tab closed within the 10 seconds leaves it marked deleted and never erased (in memory only) | missing-in-book |

## 7. Already true?
Answer: part
- The rules hold in memory (t.01 to t.07); the final delete must run on the server (t.08) and erase the Word file (t.06).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real final delete must start on the server when Undo time passes, not from the screen. | yes | t.08 |
