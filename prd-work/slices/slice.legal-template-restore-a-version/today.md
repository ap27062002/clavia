---
slice: slice.legal-template-restore-a-version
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

# Today: Restore this version writes an older version's wording and fields into the draft

## 1. The ask
> Build legal-template.restore-a-version (LB-1472) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows are the `slice.legal-template-restore-a-version` rows of level main in `prd-work/gaps/gaps.json`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.restore-a-version | missing-action | legal-template.restore-a-version | before this branch: not built (the template page was hidden and had no restore-a-version); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.restore-a-version.r.who-may | part-3-templates/legal-template/restore-a-version.md | reads | the build follows this rule | t.01, t.02 |
| legal-template.restore-a-version.r.writes-the-version-into-the-draft | part-3-templates/legal-template/restore-a-version.md | reads | the build follows this rule | t.03, t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/versions/VersionBand.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/versions/versionsEntries.tsx | n/a | n/a | yes | screen or helper of this action |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The band shows Restore this version only to who may. | legal-template.restore-a-version.r.who-may | fe:clavia/templates/page/versions/VersionBand.tsx "const mayRestore = can('restore-a-version', t, viewer)" | yes |
| t.02 | The API refuses anyone else. | legal-template.restore-a-version.r.who-may | fe:clavia/templates/api/publish.ts "allow('restore-a-version', t)" | yes |
| t.03 | The version's wording replaces the draft's; no version is saved. | legal-template.restore-a-version.r.writes-the-version-into-the-draft | fe:clavia/templates/api/publish.ts "x.blocks = structuredClone(v.blocks)" | yes |
| t.04 | An Activity line is written. | legal-template.restore-a-version.r.writes-the-version-into-the-draft | fe:clavia/templates/api/publish.ts "kind: 'version-restored'" | yes |
| t.05 | The page says the version is restored and shows the draft again. | legal-template.restore-a-version.r.writes-the-version-into-the-draft | fe:clavia/templates/page/versions/VersionBand.tsx "toast(`v${viewing.number} is restored into the draft.`)" | yes |
| t.06 | A version that is not there is refused with its own words (book silent). | none | fe:clavia/templates/api/publish.ts "throw new TemplateError('not-found', `v${number} is not there any more.`)" | not-in-book |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing
- `app/src/clavia/templates/api/publish.test.ts`: restore-a-version.r.writes-the-version-into-the-draft: the details are not written back
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses
- `app/src/clavia/templates/page/versions/versions.test.ts`: proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing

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
| d.01 | t.06 | none | nothing | A version that is not there is refused with its own words (book silent). | missing-in-book |

## 7. Already true?
Answer: part
- The front end does the rules in memory (t.01, t.02, t.03, t.04, t.05, t.06); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for restoreAVersion replaces the in-memory function. | yes (stored data) | t.01 |
