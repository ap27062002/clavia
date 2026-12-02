---
slice: slice.legal-template-restore-a-version-edge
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

# Today: Restore this version writes an older version's wording and fields into the draft (edge cases)

## 1. The ask
> Build legal-template.restore-a-version (LB-1473) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows sit on `slice.legal-template-restore-a-version` in `prd-work/gaps/gaps.json` with level `edge`; this slice takes those rows.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.restore-a-version.r.not-on-an-archived-template | missing-action | legal-template.restore-a-version.r.not-on-an-archived-template | before this branch: not built (the template page was hidden and had no restore-a-version); now built in memory, see section 4 |
| missing-action:legal-template.restore-a-version.r.others-at-work-on-the-draft | missing-action | legal-template.restore-a-version.r.others-at-work-on-the-draft | before this branch: not built (the template page was hidden and had no restore-a-version); now built in memory, see section 4 |
| missing-action:legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | missing-action | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | before this branch: not built (the template page was hidden and had no restore-a-version); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template.restore-a-version.r.not-on-an-archived-template, legal-template.restore-a-version.r.others-at-work-on-the-draft, legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.restore-a-version.r.not-on-an-archived-template | part-3-templates/legal-template/restore-a-version.md | reads | the build follows this rule | e.01 |
| legal-template.restore-a-version.r.others-at-work-on-the-draft | part-3-templates/legal-template/restore-a-version.md | reads | the build follows this rule | e.02 |
| legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | part-3-templates/legal-template/restore-a-version.md | reads | the build follows this rule | e.03, e.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/versions/VersionBand.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/versions/versionsEntries.tsx | n/a | n/a | yes | screen or helper of this action |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| e.01 | An archived template takes no restore. | legal-template.restore-a-version.r.not-on-an-archived-template | fe:clavia/templates/api/publish.ts "throw new TemplateError('read-only', 'No version is restored into an archived template.'" | yes |
| e.02 | An open Word file is marked synced with the restored wording; nothing stops the restore. | legal-template.restore-a-version.r.others-at-work-on-the-draft | fe:clavia/templates/api/publish.ts "if (x.editorFile?.openedBy.length) x.editorFile.lastSynced = at" | yes |
| e.03 | A waiting suggestion whose paragraph changes is marked changed since. | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | fe:clavia/templates/api/publish.ts "? { ...g, textChangedSince: true } : g" | yes |
| e.04 | Any failed write puts the draft, suggestions and Activity back. | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | fe:clavia/templates/api/publish.ts "() => new TemplateError('busy', `v${number} was not restored. Try again.`" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: restore-a-version.r.not-on-an-archived-template
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-a-restore-while-someone-is-in-word-syncs-into-the-open-file
- `app/src/clavia/templates/api/publish.test.ts`: proof.tp-a-restore-that-fails-leaves-everything-as-it-was
- `app/src/clavia/templates/api/publish.test.ts`: a waiting suggestion whose paragraph the restore changes is marked as changed since

No test yet:
- proof.tp-a-restore-while-someone-types-in-clavia-shows-the-restored-draft-to-everyone (no test: one browser shares one store, so there is no second person to show it to)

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
| none | none | none | none | none: the build follows the book rows read | none |

## 7. Already true?
Answer: part
- The front end does the rules in memory (e.01, e.02, e.03, e.04); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for restoreAVersion replaces the in-memory function. | yes (stored data) | e.01 |
