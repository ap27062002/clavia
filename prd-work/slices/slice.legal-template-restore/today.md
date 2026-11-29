---
slice: slice.legal-template-restore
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

# Today: An archived template can be restored, and always comes back a draft

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "describe('restore (slice.legal-template-restore)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.restore | missing-action | legal-template.restore | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/restore.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.restore.r.who-may | part-3-templates/legal-template/restore.md | reads | the rule the build follows | t.01, t.06 |
| legal-template.restore.r.restore-always-comes-back-as-a-draft | part-3-templates/legal-template/restore.md | reads | the rule the build follows | t.02, t.03, t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | restoreTemplate |
| fe:clavia/templates/list/statusActions.tsx | n/a | n/a | yes | restore(), statusPick, statusEntries |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('restore'), isOffered |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner or a Legal Admin may restore, checked before the status. | legal-template.restore.r.who-may | fe:clavia/templates/api/list.ts "if (!mayManage(t, viewerNow().person)) throw new TemplateError('not-allowed'" | yes |
| t.02 | Restore sets Draft whatever the status before the archive. | legal-template.restore.r.restore-always-comes-back-as-a-draft | fe:clavia/templates/api/list.ts "store().update(id, { status: 'draft' })" | yes |
| t.03 | Restore writes the "restored" Activity line and moves Last updated. | legal-template.restore.r.restore-always-comes-back-as-a-draft | fe:clavia/templates/api/list.ts "logActivity(id, 'restored')" | yes |
| t.04 | The screen says "<name> is restored as a draft." with no Undo. | legal-template.restore.r.restore-always-comes-back-as-a-draft | fe:clavia/templates/list/statusActions.tsx "if (restored) toast(`${nameOf(t)} is restored as a draft.`)" | yes |
| t.05 | A restored Draft is offered nowhere until published. | legal-template.restore.r.restore-always-comes-back-as-a-draft | fe:clavia/templates/who.ts "export const isOffered = (t: Template) => t.status === 'published' && !t.deleted" | yes |
| t.06 | Restore is in the row ⋯, Name ▾ and the Status cell (Archived to Draft). | legal-template.restore.r.who-may | fe:clavia/templates/list/statusActions.tsx "if (from === 'archived' && to === 'draft') return { run: 'restore' }" | yes |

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
None: the code does what the book says for this slice (no backend yet).

## 7. Already true?
Answer: part
- Both rules hold in memory (t.01 to t.06); nothing is stored until the Restore automation exists.

## 8. Open points for decide-cases
None: nothing the code leaves open for this slice.
