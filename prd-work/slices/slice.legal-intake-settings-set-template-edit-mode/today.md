---
slice: slice.legal-intake-settings-set-template-edit-mode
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

# Today: Settings › Templates: a Legal Admin picks Edit in Word or Edit in Clavia for every template

## 1. The ask
> Build legal-intake-settings.set-template-edit-mode (LB-1450) on branch templates-fe, the front end first with an in-memory backend.

Its gap rows are the `slice.legal-intake-settings-set-template-edit-mode` rows of level main in `prd-work/gaps/gaps.json`.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-intake-settings.set-template-edit-mode | missing-action | legal-intake-settings.set-template-edit-mode | before this branch: not built (the template page was hidden and had no set-template-edit-mode); now built in memory, see section 4 |

Seeds given to find_touched.py: legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode, legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | t.03, t.05 |
| legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin | part-9-settings/legal-intake-settings/set-template-edit-mode.md | reads | the build follows this rule | t.01, t.02, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | the in-memory API |
| fe:clavia/templates/settings/TemplateEditModeSection.tsx | n/a | n/a | yes | screen or helper of this action |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A Legal Admin's pick is checked by who may before anything is written. | legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin | fe:clavia/templates/who.ts "if (action === 'set-template-edit-mode') return isLegalAdmin(p)" | yes |
| t.02 | The API refuses a pick from anyone else. | legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin | fe:clavia/templates/api/publish.ts "allow('set-template-edit-mode')" | yes |
| t.03 | One value is written for every template; the mode already set writes nothing. | legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | fe:clavia/templates/api/publish.ts "if ((s.templateEditMode || 'clavia') !== mode) useTemplateStore.setState" | yes |
| t.04 | Everyone who is not a Legal Admin sees both choices disabled. | legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin | fe:clavia/templates/settings/TemplateEditModeSection.tsx "const off = !admin || noSharePoint" | yes |
| t.05 | The section is drawn on the General tab of Settings, not on a Templates tab. | legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | fe:clavia/settings/SettingsTabs.tsx "<TemplateEditModeSection />" | no |

There is no backend yet: `api/publish.ts` writes the zustand store `data/templateStore.ts` in the browser, so nothing is saved on a server and a reload starts from the seed.

Tests on this branch for this slice (`bunx vitest run` of api/publish.test.ts, page/publish, page/versions, page/details: 4 files, 63 tests passed on 2026-11-30):

- `app/src/clavia/templates/api/publish.test.ts`: proof.settings-a-legal-admin-picks-word-and-every-template-follows
- `app/src/clavia/templates/api/publish.test.ts`: proof.settings-only-a-legal-admin-sets-the-mode
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-intake-settings.set-template-edit-mode.x.a-lawyer-sees-it-greyed
- `app/src/clavia/templates/page/details/details.dom.test.ts`: legal-intake-settings.set-template-edit-mode.x.ana-picks-word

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
| d.01 | t.05 | legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | see the rule | The section is drawn on the General tab of Settings, not on a Templates tab. | wrong-fact |

## 7. Already true?
Answer: part
- The front end does the rules in memory (t.01, t.02, t.03, t.04, t.05); nothing is saved on a server (no backend automation yet).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real backend automation for setTemplateEditMode replaces the in-memory function. | yes (stored data) | t.01 |
| o.02 | Where the section sits: The book says Settings › Templates; today's Settings has no Templates tab, so the section was put on General. | no | n/a: a code note, TemplateEditModeSection.tsx: "PM: its own Templates tab, as the book's" |
