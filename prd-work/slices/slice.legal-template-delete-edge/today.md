---
slice: slice.legal-template-delete-edge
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

# Today: A delete that stops part way is tried again, or the template returns

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.delete.r.a-delete-that-stops-part-way | missing-action | legal-template.delete.r.a-delete-that-stops-part-way | built in memory on templates-fe, no backend |
| missing-action:legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | missing-action | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/delete.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.delete.r.a-delete-that-stops-part-way | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.01, t.02, t.03, t.04 |
| legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | part-3-templates/legal-template/delete.md | reads | the rule the build follows | t.05, t.06, t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | finishDelete, runSteps, DELETE_RETRY_MS, takeDeleteNotices, setDeleteFault |
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | need(): the not-found refusal |
| fe:clavia/templates/api/word.ts | n/a | n/a | yes | refusalWords: maps the refusal to the book's words |
| fe:clavia/templates/page/PageShell.tsx | n/a | n/a | yes | the page on a gone template |
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | the came-back notice |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A failed step is retried by itself after 1, 3 and 6 more minutes (3 tries over 10 minutes). | legal-template.delete.r.a-delete-that-stops-part-way | fe:clavia/templates/api/list.ts "export const DELETE_RETRY_MS = [60_000, 180_000, 360_000]" | yes |
| t.02 | Steps already done are not run again. | legal-template.delete.r.a-delete-that-stops-part-way | fe:clavia/templates/api/list.ts "if (done.has(step)) continue" | yes |
| t.03 | When it still cannot finish, the template comes back and the deleter gets a notice. | legal-template.delete.r.a-delete-that-stops-part-way | fe:clavia/templates/api/list.ts "notices.push({ templateId: id, name, userId: deleter })" | yes |
| t.04 | The notice is said on the Templates list the next time the deleter opens it. | legal-template.delete.r.a-delete-that-stops-part-way | fe:clavia/templates/list/TemplatesListScreen.tsx "could not be fully deleted, so it is back. Delete it again." | yes |
| t.05 | Every call on a deleted template is refused as not found and changes nothing. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/_shared.ts "const t = store().templates.find((x) => x.id === id && !x.deleted)" | yes |
| t.06 | The refusal's words are "This template was deleted.", not the book's "This template has been deleted."; only Word, Download and the Edit with Chat panel map them to the book's words. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/_shared.ts "throw new TemplateError('not-found', 'This template was deleted.'" | no |
| t.07 | The template page on a gone template goes back to the list instead of showing the words with the way back. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/page/PageShell.tsx "if (!t \|\| !ctx) return <Navigate to="/templates" replace />" | no |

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
| d.01 | t.06 | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | the page shows "This template has been deleted." | the shared refusal says "This template was deleted." (only word.ts and EditWithChatPanel use the book's words) | wrong-fact |
| d.02 | t.07 | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | the page shows the words with the way back to the list | PageShell redirects to /templates (marked TODO(shell)) | wrong-fact |

## 7. Already true?
Answer: part
- The retry and come-back hold in memory (t.01 to t.05); the refusal words and the template page do not match the book (t.06, t.07).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Code fix owed (foundation files _shared.ts and PageShell.tsx): show "This template has been deleted." with the way back. | no | t.06, t.07 |
| o.02 | The retries run on browser timers; the automation must own them so a closed tab still retries. | no | t.01 |
