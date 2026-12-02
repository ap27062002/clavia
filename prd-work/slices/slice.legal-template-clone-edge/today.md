---
slice: slice.legal-template-clone-edge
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

# Today: A template never published can be cloned by its owner only

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "it('proof.clone-two-clones-at-once-make-two-drafts-of-one-name (edge)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.clone.r.no-published-version-no-clone-for-others | missing-action | legal-template.clone.r.no-published-version-no-clone-for-others | built in memory on templates-fe, no backend |
| missing-action:legal-template.clone.r.two-clones-at-once-make-two-copies | missing-action | legal-template.clone.r.two-clones-at-once-make-two-copies | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/clone.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.clone.r.no-published-version-no-clone-for-others | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.01, t.02 |
| legal-template.clone.r.two-clones-at-once-make-two-copies | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('clone') |
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | cloneTemplate: no name check |
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | the row ⋯ Clone item |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With no published version, Clone is offered to the owner only, and the server refuses anyone else. | legal-template.clone.r.no-published-version-no-clone-for-others | fe:clavia/templates/who.ts "return isLegal(p) && (isOwner(t, p) \|\| t.versions.some((x) => x.publishedOn))" | yes |
| t.02 | The row ⋯ shows Clone only when `can('clone')` holds. | legal-template.clone.r.no-published-version-no-clone-for-others | fe:clavia/templates/list/TemplatesListScreen.tsx "if (can('clone', t, viewer)) out.push({ label: 'Clone'" | yes |
| t.03 | A name is never refused for being taken, so two clones at once make two Drafts. | legal-template.clone.r.two-clones-at-once-make-two-copies | fe:clavia/templates/api/list.ts "A name is never refused for being taken" | yes |
| t.04 | Each copy gets its own id and its own cloner as owner. | legal-template.clone.r.two-clones-at-once-make-two-copies | fe:clavia/templates/api/list.ts "id: uid('tpl')," | yes |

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
- Both rules hold in memory (t.01 to t.04); the server-side check waits on the Clone automation.

## 8. Open points for decide-cases
None: nothing the code leaves open for this slice.
