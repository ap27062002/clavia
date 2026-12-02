---
slice: slice.legal-template-set-detail-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (Opus 5.5 agent)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-template-publish
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Change a template's Type, Jurisdiction or Language in Details (edge cases)

## 1. The ask
> Build legal-template.set-detail (LB-1461) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows sit on `slice.legal-template-set-detail` in `prd-work/gaps/gaps.json` with level `edge`; this slice takes those rows.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.set-detail.r.read-only-details-take-no-change | missing-action | legal-template.set-detail.r.read-only-details-take-no-change | before this branch: not built (the template page was hidden and had no set-detail); now built in memory, see section 4 |
| missing-action:legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | missing-action | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | before this branch: not built (the template page was hidden and had no set-detail); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.set-detail.r.read-only-details-take-no-change | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | e.01, e.02, e.03 |
| legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | e.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/details/DetailsTab.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/details/SearchPick.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/details/lists.ts | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| e.01 | An older version on show shows its own details, read only. | legal-template.set-detail.r.read-only-details-take-no-change | fe:clavia/templates/page/details/DetailsTab.tsx "const d = viewing ? viewing.details : t" | yes |
| e.02 | Archived or an older version on show is read only for who may. | legal-template.set-detail.r.read-only-details-take-no-change | fe:clavia/templates/who.ts "export const isReadOnly = (t: Template, viewingOlder = false) => t.status === 'archived' || viewingOlder" | yes |
| e.03 | The API's refusal knows only Archived: it is never told an older version is on show. | legal-template.set-detail.r.read-only-details-take-no-change | fe:clavia/templates/api/_shared.ts "if (can(action, t, v)) return" | no |
| e.04 | Type can never be cleared. | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | fe:clavia/templates/api/publish.ts "if (key === 'type' && !value) throw new TemplateError('empty', 'A template always has a type.'" | yes |
| e.05 | Picking the value already set writes nothing (book silent). | none | fe:clavia/templates/api/publish.ts "if (t[key] === value) return // PM: picking the value already set saves nothing" | not-in-book |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared
- `app/src/clavia/templates/api/publish.test.ts`: set-detail.r.read-only-details-take-no-change: archived, and an older version on show
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-template.set-detail.x.old-msa-details-are-read-only
- `app/src/clavia/templates/page/details/details.dom.test.ts`: proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | data/templates.ts types: versions[], editorFile, settings | 0 |
| used-by | grep of the API function names across app/src | 0 |
| history | activity kinds written by this action | 0 |
| timer | grep setTimeout/LOOK_ in the slice's files | 0 |
| shared-code | who.ts, _shared.ts | 0 |
| copy | none: the in-memory store holds one copy | 0 |

### Found
None: the in-memory store has no hidden links beyond the template row itself.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | e.03 | legal-template.set-detail.r.read-only-details-take-no-change | see the rule | The API's refusal knows only Archived: it is never told an older version is on show. | wrong-fact |
| d.02 | e.05 | none | nothing | Picking the value already set writes nothing (book silent). | missing-in-book |

## 7. Already true?
Answer: part
- The front end does the rules in memory (e.01, e.02, e.03, e.04, e.05); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for setDetail replaces the in-memory function. | yes (stored data) | e.01 |
