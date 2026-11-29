---
slice: slice.legal-template-version-open-publish-box-edge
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

# Today: The Publish button reads the template's state and opens a box that says what publishing will do (edge cases)

## 1. The ask
> Build legal-template-version.open-publish-box (LB-1453) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows sit on `slice.legal-template-version-open-publish-box` in `prd-work/gaps/gaps.json` with level `edge`; this slice takes those rows.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | missing-action | legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | before this branch: not built (the template page was hidden and had no open-publish-box); now built in memory, see section 4 |
| missing-action:legal-template-version.open-publish-box.r.the-words-for-a-restored-draft | missing-action | legal-template-version.open-publish-box.r.the-words-for-a-restored-draft | before this branch: not built (the template page was hidden and had no open-publish-box); now built in memory, see section 4 |
| missing-action:legal-template-version.open-publish-box.r.one-suggestion-waiting-words | missing-action | legal-template-version.open-publish-box.r.one-suggestion-waiting-words | before this branch: not built (the template page was hidden and had no open-publish-box); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish, legal-template-version.open-publish-box.r.the-words-for-a-restored-draft, legal-template-version.open-publish-box.r.one-suggestion-waiting-words.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | e.01, e.02 |
| legal-template-version.open-publish-box.r.the-words-for-a-restored-draft | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | e.04 |
| legal-template-version.open-publish-box.r.one-suggestion-waiting-words | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | e.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/header/PublishButton.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/publish/PublishBox.tsx | n/a | n/a | yes | screen or helper of this action |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| e.01 | A template that is not Published reads the never-published state, so a Draft brought back from the archive reads Publish. | legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | fe:clavia/templates/api/publish.ts "if (t.status !== 'published' || !publishedVersion(t)) return 'never'" | yes |
| e.02 | A Draft brought back from the archive counts as ahead, so the box offers Publish vN. | legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | fe:clavia/templates/api/publish.ts "return t.status !== 'published' || t.lastUpdated > latest.publishedOn" | yes |
| e.03 | One waiting suggestion gets the singular line. | legal-template-version.open-publish-box.r.one-suggestion-waiting-words | fe:clavia/templates/api/publish.ts "n === 1 ? '1 suggested change is still waiting." | yes |
| e.04 | A restored Draft gets the first-time box words. | legal-template-version.open-publish-box.r.the-words-for-a-restored-draft | fe:clavia/templates/api/publish.ts "// never published, and a Draft brought back from the archive" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-one-suggestion-waiting-says-one
- `app/src/clavia/templates/api/publish.test.ts`: open-publish-box.r.the-words-for-a-restored-draft
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-an-archived-template-has-no-publish-then-restored-publishes-as-v4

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
| o.01 | The real backend automation for openPublishBox replaces the in-memory function. | yes (stored data) | e.01 |
| o.02 | Version row for a restored Draft: Details' Version row reads vN for a Draft brought back from the archive; the book's legal-template.r.the-version-detail does not name this case. | no | n/a: a code note, publish.ts: "PM: a Draft brought back from the archive is in use nowhere" |
