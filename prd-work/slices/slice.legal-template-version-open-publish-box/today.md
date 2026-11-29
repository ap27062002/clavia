---
slice: slice.legal-template-version-open-publish-box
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

# Today: The Publish button reads the template's state and opens a box that says what publishing will do

## 1. The ask
> Build legal-template-version.open-publish-box (LB-1452) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows are the `slice.legal-template-version-open-publish-box` rows of level main in `prd-work/gaps/gaps.json`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-version.open-publish-box | missing-action | legal-template-version.open-publish-box | before this branch: not built (the template page was hidden and had no open-publish-box); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-version.open-publish-box.r.the-button-follows-the-state | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | t.02, t.03 |
| legal-template-version.open-publish-box.r.the-box-says-what-publishing-does | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | t.04, t.05 |
| legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | part-3-templates/legal-template-version/open-publish-box.md | reads | the build follows this rule | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/header/PublishButton.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/publish/PublishBox.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner and Legal Admins see the button, never on an Archived template. | legal-template-version.publish.r.who-may | fe:clavia/templates/who.ts "return mayManage(t, p) && t.status !== 'archived'" | yes |
| t.02 | The button reads Published when nothing changed since, else Publish. | legal-template-version.open-publish-box.r.the-button-follows-the-state | fe:clavia/templates/page/header/PublishButton.tsx "{state === 'published' ? 'Published' : 'Publish'}" | yes |
| t.03 | Each state has its hover words. | legal-template-version.open-publish-box.r.the-button-follows-the-state | fe:clavia/templates/api/publish.ts "if (s === 'never') return 'Publish this template so people can create documents from it'" | yes |
| t.04 | A press only opens the box. | legal-template-version.open-publish-box.r.the-box-says-what-publishing-does | fe:clavia/templates/page/header/PublishButton.tsx "onClick={(e) => setAt(at ? null : e.currentTarget)}" | yes |
| t.05 | The box is drawn from what the page already read; opening it makes no call. | legal-template-version.open-publish-box.r.the-box-says-what-publishing-does | fe:clavia/templates/page/publish/PublishBox.tsx "const box = publishBoxOf(t, suggestions)" | yes |
| t.06 | Waiting suggestions are counted for the warning line. | legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | fe:clavia/templates/api/publish.ts "export const waitingOn = (id: string, suggestions: TemplateSuggestion[]) =>" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-typing-saves-no-version-and-cancel-changes-nothing
- `app/src/clavia/templates/page/publish/PublishBox.dom.test.ts`: legal-template-version.open-publish-box.x.nothing-to-publish
- `app/src/clavia/templates/page/publish/PublishBox.dom.test.ts`: Cancel closes the box and changes nothing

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
| o.01 | The real backend automation for openPublishBox replaces the in-memory function. | yes (stored data) | t.01 |
