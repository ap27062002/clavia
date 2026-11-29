---
slice: slice.legal-template-version-publish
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

# Today: Publish vN puts the latest version in use, making a new number only for changes no version has

## 1. The ask
> Build legal-template-version.publish (LB-1454) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows are the `slice.legal-template-version-publish` rows of level main in `prd-work/gaps/gaps.json`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-version.publish | missing-action | legal-template-version.publish | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-version.publish.r.who-may | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | t.01 |
| legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | t.02, t.03, t.05, t.06 |
| legal-template-version.publish.r.only-accepted-wording-is-published | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/publish/PublishBox.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/publish/lookAgain.ts | n/a | n/a | yes | screen or helper of this action |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner and Legal Admins may publish. | legal-template-version.publish.r.who-may | fe:clavia/templates/api/publish.ts "allow('publish', t)" | yes |
| t.02 | A draft ahead of every version makes the next number. | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | fe:clavia/templates/api/publish.ts "version = { number: (latest?.number ?? 0) + 1, madeBy: 'publish'" | yes |
| t.03 | A version Clavia saved is put in use as it stands, with no new number. | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | fe:clavia/templates/api/publish.ts "version = { ...latest!, publishedBy: me, publishedOn: at }" | yes |
| t.04 | Only the draft's own wording is copied; waiting suggestions are not in it. | legal-template-version.publish.r.only-accepted-wording-is-published | fe:clavia/templates/api/publish.ts "blocks: structuredClone(now.blocks)" | yes |
| t.05 | One Activity line is written. | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | fe:clavia/templates/api/publish.ts "store().log({ id: uid('a'), templateId: id, kind: 'published'" | yes |
| t.06 | The box says the version is published. | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | fe:clavia/templates/page/publish/PublishBox.tsx "toast(`v${v.number} is published.`)" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-puts-clavias-v3-in-use-with-no-new-number
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish
- `app/src/clavia/templates/api/publish.test.ts`: a first publish sets the template Published and writes one line
- `app/src/clavia/templates/page/publish/PublishBox.dom.test.ts`: Publish v5 puts v5 in use and closes

No test yet:
- proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it (no test by that name; the unnamed first-publish test covers the template side, not Intake offering it)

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
- The front end does the rules in memory (t.01, t.02, t.03, t.04, t.05, t.06); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for publish replaces the in-memory function. | yes (stored data) | t.01 |
