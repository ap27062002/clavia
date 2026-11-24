---
slice: slice.deployments-release-gate
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-deployments-release-gate
made_at: 2026-11-24T14:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-24.deployments-release-gate
---

# Today: Deployments shows to every legal admin on every tenant

Read on branch lb-1048 at origin/main 8fb43f53, before any code change.

## 1. The ask
> Harshal Kotti, 2026-11-24 chat, Atlas LB-1048: hide Deployments outside QA until the deploy flow is done. The Deployments item in the account menu shows only when this tenant's intake settings row has `features.deployments === true`; missing, false, loading or a read error hides it. Keep the legal admin condition. Settings and Log Out stay as they are.

| gap id | kind | book id | code does |
|---|---|---|---|

None: no gap row; the request is the way in, and its rows went into the book first through chg.2026-11-24.deployments-release-gate.

Seeds given to find_touched.py: screen.rail.account-deployments, screen.deployments, legal-intake-settings.f.features.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-intake-settings.r.deployments-shows-only-where-switched-on | part-9-settings/legal-intake-settings/00-about.md | changes | added by reader: the rule the menu row follows; today no code reads the switch | t.01, t.04 |
| screen.rail.account-deployments | screens/part-1-chat.md | changes | the row now shows only where the tenant's switch is on; today it shows to every legal admin | t.01, t.02 |
| screen.deployments | screens/part-9-settings.md | changes | it can be opened only from that row, so it is gated with it | t.03 |
| legal-intake-settings.f.features | part-9-settings/legal-intake-settings/00-about.md | changes | the new switch column; nothing in the app reads it today | t.04 |
| legal-intake-settings | part-9-settings/legal-intake-settings/00-about.md | reads | the row keyed `default` the switch lives on, read by the same query the app already makes | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/RailUser.tsx | n/a | n/a | yes | added by reader: builds the account menu; Deployments is added for a legal admin only |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: `useIntakeSettings` reads the settings row keyed `default` |
| fe:data/access.ts | n/a | n/a | yes | added by reader: `parseLegalAccess` reads a settings field as an object or JSON text, the style the new parse follows |
| fe:clavia/settings/deploymentsStore.ts | n/a | n/a | yes | added by reader: the modal's open state; only RailUser opens it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The account menu adds Deployments for any legal admin, on every tenant. | screen.rail.account-deployments | fe:clavia/RailUser.tsx "...(admin ? [{ key: 'deployments', name: 'Deployments', icon: <RocketIcon /> }] : [])" | no |
| t.02 | Settings and Log Out are always in the menu, around Deployments. | screen.rail.account-deployments | fe:clavia/RailUser.tsx "{ key: 'settings', name: 'Settings', icon: <NavIcon name=\"gear\" /> }" | yes |
| t.03 | The Deployments modal is mounted for a legal admin and opened only by the menu row. | screen.deployments | fe:clavia/RailUser.tsx "{admin && <DeploymentsModal />}" | no |
| t.04 | No code reads a `features` field of the settings row. | legal-intake-settings.f.features | fe:data/intakeRecords.ts "export function useIntakeSettings(): UseDataResult<LegalIntakeSettingsRow[]> {" | not-in-book |
| t.05 | The settings row is read once per tenant, keyed `default`, and shared by every reader. | legal-intake-settings | fe:data/intakeRecords.ts "where: [{ property: 'properties.key', filter: { operator: 'EQUAL', value: 'default' } }]," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for `features` in app/src and the settings export: no reader | 0 |
| used-by | grep for useDeploymentsModal and DeploymentsModal: only RailUser.tsx | 0 |
| history | n/a: showing a menu row writes no history | 0 |
| timer | n/a: no timer | 0 |
| shared-code | `useIntakeSettings` is one shared query; adding a reader adds no request | 1 |
| copy | n/a: nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | RailUser.tsx | the settings row read | `legal_intake_settings` row keyed `default` | nothing: the menu joins a query every screen already shares | legal-intake-settings | fe:data/intakeRecords.ts "return useData<LegalIntakeSettingsRow[]>('intake-settings', 'storage', {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-intake-settings.r.deployments-shows-only-where-switched-on | shown only where `features.deployments` is on | shown to every legal admin | wrong-fact |
| d.02 | t.03 | screen.deployments | opened only where the switch is on | opened by any legal admin | wrong-fact |
| d.03 | t.04 | legal-intake-settings.f.features | the switch column, read by the app | nothing reads it | missing-in-book |

## 7. Already true?
Answer: no
- The menu shows Deployments to every legal admin on every tenant (t.01, t.03); nothing reads the switch (t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The switch's value and where it is on were decided by Harshal Kotti (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on); the stored column was added by the lead on QA and orbit. Nothing left for a person. | no | t.04 |
