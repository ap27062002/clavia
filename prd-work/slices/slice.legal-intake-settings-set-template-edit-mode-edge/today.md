---
slice: slice.legal-intake-settings-set-template-edit-mode-edge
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

# Today: Settings › Templates: a Legal Admin picks Edit in Word or Edit in Clavia for every template (edge cases)

## 1. The ask
> Build legal-intake-settings.set-template-edit-mode (LB-1451) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows sit on `slice.legal-intake-settings-set-template-edit-mode` in `prd-work/gaps/gaps.json` with level `edge`; this slice takes those rows.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | missing-action | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | before this branch: not built (the template page was hidden and had no set-template-edit-mode); now built in memory, see section 4 |
| missing-action:legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | missing-action | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | before this branch: not built (the template page was hidden and had no set-template-edit-mode); now built in memory, see section 4 |
| missing-action:legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | missing-action | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | before this branch: not built (the template page was hidden and had no set-template-edit-mode); now built in memory, see section 4 |
| missing-action:legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | missing-action | legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | before this branch: not built (the template page was hidden and had no set-template-edit-mode); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | e.01 |
| legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | e.05 |
| legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | e.02, e.03 |
| legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | e.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/page/word/WordModeBanner.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/settings/TemplateEditModeSection.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| e.01 | An empty setting shows Edit in Clavia picked. | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it | fe:clavia/templates/settings/TemplateEditModeSection.tsx "const set: Mode = settings.templateEditMode || 'clavia'" | yes |
| e.02 | Word mode counts only while the setting is word and SharePoint is not down. | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | fe:clavia/templates/who.ts "settings.templateEditMode === 'word' && settings.sharePointConnected !== false" | yes |
| e.03 | A Word pick with no SharePoint connection is refused. | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | fe:clavia/templates/api/publish.ts "throw new TemplateError('not-connected', 'Connect SharePoint first'" | yes |
| e.04 | A failed save shows the set mode again with the book's words. | legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | fe:clavia/templates/settings/TemplateEditModeSection.tsx "'The setting was not saved.'" | yes |
| e.05 | After a switch to Word, the page shows the Word line and the wording turns read only. | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | fe:clavia/templates/page/word/WordModeBanner.tsx "Templates are edited in Word. The wording is read only here" | yes |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.settings-with-no-mode-set-templates-are-edited-in-clavia
- `app/src/clavia/templates/api/publish.test.ts`: proof.settings-word-mode-needs-sharepoint
- `app/src/clavia/templates/api/publish.test.ts`: proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-intake-settings.set-template-edit-mode.x.nobody-set-it

No test yet:
- proof.settings-a-failed-save-keeps-the-mode-and-the-later-pick-wins (no test: the in-memory save never fails except for no SharePoint, and two admins cannot press at once in one browser)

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
- The front end does the rules in memory (e.01, e.02, e.03, e.04, e.05); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for setTemplateEditMode replaces the in-memory function. | yes (stored data) | e.01 |
