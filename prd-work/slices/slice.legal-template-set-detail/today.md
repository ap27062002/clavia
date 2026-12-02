---
slice: slice.legal-template-set-detail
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

# Today: Change a template's Type, Jurisdiction or Language in Details

## 1. The ask
> Build legal-template.set-detail (LB-1460) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows are the `slice.legal-template-set-detail` rows of level main in `prd-work/gaps/gaps.json`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.set-detail | missing-action | legal-template.set-detail | before this branch: not built (the template page was hidden and had no set-detail); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template.set-detail.r.who-may, legal-template.set-detail.r.details-work-in-word-mode, legal-template.set-detail.r.the-type-list-is-the-contract-types, legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions, legal-template.set-detail.r.the-language-list, legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity, legal-template.set-detail.r.an-editors-change-goes-into-the-draft.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.set-detail.r.who-may | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | t.02 |
| legal-template.set-detail.r.details-work-in-word-mode | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | t.01 |
| legal-template.set-detail.r.the-type-list-is-the-contract-types | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | t.03 |
| legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | t.06 |
| legal-template.set-detail.r.the-language-list | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | n/a: shown by the tests in section 4 |
| legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | t.04, t.05 |
| legal-template.set-detail.r.an-editors-change-goes-into-the-draft | part-3-templates/legal-template/set-detail.md | reads | the build follows this rule | n/a: shown by the tests in section 4 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/details/DetailsTab.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/details/SearchPick.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/details/lists.ts | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Owner, Legal Admins and Editors may change a detail, in Word mode too. | legal-template.set-detail.r.details-work-in-word-mode | fe:clavia/templates/who.ts "// Details and rename work in Word mode too" | yes |
| t.02 | The API refuses anyone else. | legal-template.set-detail.r.who-may | fe:clavia/templates/api/publish.ts "allow('set-detail', t)" | yes |
| t.03 | Only a listed value is taken. | legal-template.set-detail.r.the-type-list-is-the-contract-types | fe:clavia/templates/api/publish.ts "const listed = key === 'type' ? CONTRACT_TYPES.some((x) => x.value === value)" | yes |
| t.04 | A pick saves at once and writes the "changed" Activity line. | legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | fe:clavia/templates/api/publish.ts "store().log({ id: uid('a'), templateId: id, kind: 'detail-changed'" | yes |
| t.05 | The Details tab saves on pick, with no Save button. | legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | fe:clavia/templates/page/details/DetailsTab.tsx "void setDetail(t.id, k, v).catch(" | yes |
| t.06 | The jurisdiction and language lists are the build's own. | legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions | fe:clavia/templates/page/details/lists.ts "// PM: the book names no exact list" | not-in-book |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-jurisdiction-is-picked-from-a-searchable-list-with-flags-and-saves-at-once
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-type-offers-the-contract-types-and-language-the-languages-searchable
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-template.set-detail.x.lena-reads-details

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
| d.01 | t.06 | legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions | nothing | The jurisdiction and language lists are the build's own. | missing-in-book |

## 7. Already true?
Answer: part
- The front end does the rules in memory (t.01, t.02, t.03, t.04, t.05, t.06); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for setDetail replaces the in-memory function. | yes (stored data) | t.01 |
| o.02 | The jurisdiction and language lists: The book asks for searchable lists (with flags and regions for jurisdictions) but names no exact list; the build has its own. | no | n/a: a code note, lists.ts: "PM: the book names no exact list" |
