---
slice: slice.legal-template-restore-edge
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

# Today: A restore of a template that is not archived changes nothing

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "it('proof.restore-two-at-once-restore-once (edge)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.restore.r.only-an-archived-template-is-restored | missing-action | legal-template.restore.r.only-an-archived-template-is-restored | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/restore.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.restore.r.only-an-archived-template-is-restored | part-3-templates/legal-template/restore.md | reads | the rule the build follows | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | restoreTemplate returns false |
| fe:clavia/templates/list/statusActions.tsx | n/a | n/a | yes | restore(): no message on false |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A restore of a template that is not Archived changes nothing, writes no line and is not an error. | legal-template.restore.r.only-an-archived-template-is-restored | fe:clavia/templates/api/list.ts "if (t.status !== 'archived') {" | yes |
| t.02 | The screen says nothing then; it already shows the template as it is now. | legal-template.restore.r.only-an-archived-template-is-restored | fe:clavia/templates/list/statusActions.tsx "if (restored) toast(" | yes |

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
- The rule holds in memory (t.01, t.02); two people at once on a server need the automation's own status check.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should a restore that found the template already restored say so? The book says change nothing and show it as it is; the build says nothing (a // PM: note). | no | t.02 |
