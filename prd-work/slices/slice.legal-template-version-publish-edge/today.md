---
slice: slice.legal-template-version-publish-edge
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

# Today: Publish vN puts the latest version in use, making a new number only for changes no version has (edge cases)

## 1. The ask
> Build legal-template-version.publish (LB-1455) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows sit on `slice.legal-template-version-publish` in `prd-work/gaps/gaps.json` with level `edge`; this slice takes those rows.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-version.publish.r.changes-by-hand-after-a-clavia-version | missing-action | legal-template-version.publish.r.changes-by-hand-after-a-clavia-version | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.a-taken-name-is-refused | missing-action | legal-template-version.publish.r.a-taken-name-is-refused | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.an-archived-template-is-not-published | missing-action | legal-template-version.publish.r.an-archived-template-is-not-published | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.two-same-name-publishes-at-once | missing-action | legal-template-version.publish.r.two-same-name-publishes-at-once | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.two-publishes-at-once-make-one-version | missing-action | legal-template-version.publish.r.two-publishes-at-once-make-one-version | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.the-draft-as-it-stands-at-the-press | missing-action | legal-template-version.publish.r.the-draft-as-it-stands-at-the-press | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | missing-action | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.a-lost-answer-looks-again | missing-action | legal-template-version.publish.r.a-lost-answer-looks-again | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |
| missing-action:legal-template-version.publish.r.the-version-and-the-status-land-together | missing-action | legal-template-version.publish.r.the-version-and-the-status-land-together | before this branch: not built (the template page was hidden and had no publish); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-template-version.publish.r.changes-by-hand-after-a-clavia-version, legal-template-version.publish.r.a-taken-name-is-refused, legal-template-version.publish.r.an-archived-template-is-not-published, legal-template-version.publish.r.two-same-name-publishes-at-once, legal-template-version.publish.r.two-publishes-at-once-make-one-version, legal-template-version.publish.r.the-draft-as-it-stands-at-the-press, legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft, legal-template-version.publish.r.a-lost-answer-looks-again, legal-template-version.publish.r.the-version-and-the-status-land-together.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-version.publish.r.changes-by-hand-after-a-clavia-version | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.01 |
| legal-template-version.publish.r.a-taken-name-is-refused | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.02 |
| legal-template-version.publish.r.an-archived-template-is-not-published | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.03 |
| legal-template-version.publish.r.two-same-name-publishes-at-once | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | n/a: shown by the tests in section 4 |
| legal-template-version.publish.r.two-publishes-at-once-make-one-version | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.04 |
| legal-template-version.publish.r.the-draft-as-it-stands-at-the-press | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.05 |
| legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.06 |
| legal-template-version.publish.r.a-lost-answer-looks-again | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.08 |
| legal-template-version.publish.r.the-version-and-the-status-land-together | part-3-templates/legal-template-version/publish.md | reads | the build follows this rule | e.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/publish/PublishBox.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/page/publish/lookAgain.ts | n/a | n/a | yes | screen or helper of this action |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| e.01 | Typing after a version Clavia saved makes the next number. | legal-template-version.publish.r.changes-by-hand-after-a-clavia-version | fe:clavia/templates/api/publish.ts "if (!latest.publishedOn) return !draftIsAsVersion(t, latest)" | yes |
| e.02 | A name another published template has is refused. | legal-template-version.publish.r.a-taken-name-is-refused | fe:clavia/templates/api/publish.ts "if (other) throw new TemplateError('name-taken'" | yes |
| e.03 | An archived template is refused. | legal-template-version.publish.r.an-archived-template-is-not-published | fe:clavia/templates/api/publish.ts "throw new TemplateError('read-only', 'An archived template is not published. Restore it first.'" | yes |
| e.04 | A press with nothing changed since makes nothing and returns the version in use. | legal-template-version.publish.r.two-publishes-at-once-make-one-version | fe:clavia/templates/api/publish.ts "if (nothingToPublish(t)) {" | yes |
| e.05 | The draft is read again inside the one step. | legal-template-version.publish.r.the-draft-as-it-stands-at-the-press | fe:clavia/templates/api/publish.ts "const now = need(id) // the draft as it stands at the press" | yes |
| e.06 | Publish is stopped while anyone has the template open in Word. | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | fe:clavia/templates/api/publish.ts "const inWord = t.editorFile?.openedBy ?? []" | yes |
| e.07 | A failed write puts every row back (version, status, Activity). | legal-template-version.publish.r.the-version-and-the-status-land-together | fe:clavia/templates/api/publish.ts "useTemplateStore.setState(before)" | yes |
| e.08 | A lost answer reads again for up to 30 seconds. | legal-template-version.publish.r.a-lost-answer-looks-again | fe:clavia/templates/page/publish/lookAgain.ts "export const LOOK_FOR_MS = 30_000" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-typing-after-a-clavia-version-makes-the-next-number
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-a-taken-name-is-refused-and-an-archived-name-does-not-count
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-two-same-name-publishes-at-once-only-the-first-lands
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-two-presses-at-once-make-one-version
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-takes-the-draft-as-it-stands-at-the-press
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-an-archived-template-has-no-publish-then-restored-publishes-as-v4
- `app/src/clavia/templates/api/publish.test.ts`: proof.publish-is-stopped-while-someone-is-in-word
- `app/src/clavia/templates/api/publish.test.ts`: publish.r.the-version-and-the-status-land-together
- `app/src/clavia/templates/page/versions/versions.test.ts`: proof.publish-a-lost-answer-looks-again-and-makes-one-version
- `app/src/clavia/templates/page/publish/PublishBox.dom.test.ts`: a taken name shows the refusal in the box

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
- The front end does the rules in memory (e.01, e.02, e.03, e.04, e.05, e.06, e.07, e.08); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for publish replaces the in-memory function. | yes (stored data) | e.01 |
| o.02 | Words when Word editing is still going on: The book says only "tell them that Word editing is still going on"; the build says who has it open and to publish once Word is closed. | no | n/a: a code note, publish.ts: "PM: the exact words; the book says only" |
