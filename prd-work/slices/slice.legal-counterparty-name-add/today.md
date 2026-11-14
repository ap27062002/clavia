---
slice: slice.legal-counterparty-name-add
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-747
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: A new counterparty name saved anywhere joins the company list

Read on branch feat/repository-details (worktree wt-details), from the deployed `Legal Repository | Update` automation (`backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, node `n_plan`, case `'counterparty'`) and `app/src/data/repository.ts`.

## 1. The ask
> Gap row of this slice (scan-gaps): `legal-counterparty-name.add` has no action.

| gap id | kind | book id | code does (gap row's own claim) |
|---|---|---|---|
| missing-action:legal-counterparty-name.add | missing-action | legal-counterparty-name.add | "The inventory has no action legal-counterparty-name.add, no automation and no legal_counterparty_name table." |

This claim is now stale: the Update automation already runs this logic as one step of its `counterparty` op (see §4). The inventory scan that wrote gaps.json did not see it because the rule has no action or automation id of its own to be found by — it is folded inside `legal-repository-document.set-counterparty`'s automation, not a separate one.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-counterparty-name | part-6-vault/legal-counterparty-name/00-about.md | reads | the thing the action is on | n/a |
| legal-counterparty-name.add | part-6-vault/legal-counterparty-name/add.md | changes | the gap row's action | t.01, t.02 |
| legal-counterparty-name.add.r.a-new-name-is-stored-as-saved | part-6-vault/legal-counterparty-name/add.md | changes | first non-approximate-match name wins | t.01 |
| legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | part-6-vault/legal-counterparty-name/add.md | changes | exact (case/space-insensitive) match only, never fuzzy, decides "new" | t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Legal Repository \| Update) | v8 | v8 | yes | node `n_plan`'s `case 'counterparty':`, plus `n_names` (fetch stored names) and `n_nameW` (bulk_create_records) |
| fe:data/repository.ts | n/a | n/a | yes | has `REPOSITORY_GET`/`LIST` hooks; no Update binding/hook yet (nothing to read for this slice: it has no screen of its own) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A typed or picked name that exactly matches a stored one (case and spaces aside) takes the stored spelling and writes no new name row; any other typed name is queued as a new row. | legal-counterparty-name.add.r.a-new-name-is-stored-as-saved | be:...6af6f0d8f3a78544d06d12fe_8.json "String exact = asList(v('names')).collect { str(row(it).name) }.find { it && norm(it) == norm(val) }" · "if (!exact) names << nameRow(nm)" | yes |
| t.02 | The match is exact only (`norm` lower-cases and collapses whitespace); the code never uses the fuzzy `nearName`/`matchName` helpers for this write, so a near-but-not-exact name is treated as new. | legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | be:...6af6f0d8f3a78544d06d12fe_8.json "def norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }" | yes |
| t.03 | The new name is written through a separate step, `storage_by_unifyapps_bulk_create_records` on `n_nameW`, titled "A new counterparty name joins the list"; it runs after the document's own write is planned, in the same automation run. | legal-counterparty-name.add | be:...6af6f0d8f3a78544d06d12fe_8.json node `n_nameW` title "A new counterparty name joins the list" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for counterparty in app/src/data/repository.ts | 0 (no UI write path yet; types only) |
| used-by | grep -rn "LEGAL_REPOSITORY_UPDATE" app/src | 1: defined in callables.ts:1159, not yet imported anywhere |
| history | grep -rn "legal_counterparty_name" backend/entities | the object is read (`n_names`) and written (`n_nameW`) only by this automation |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none — the code already matches the book's rules; the gap row's own `code_does` note was stale, see §1)

## 7. Already true?
Answer: part
- The backend rule (t.01-t.03) is already true, deployed, and proven by code read. What is missing is purely the frontend: `app/src/data/repository.ts` has no Update binding/hook yet, so nothing calls `op: 'counterparty'` from the UI (that wiring is LB-749's and LB-755's job, which this slice rides inside, per the book: "This list wont appear anywhere, it would just be in the dropdown of fields" — no screen control of its own).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Two near-same names saved at once (q.legal-counterparty-name-add-two-at-once, LB-667, open): the exact-match read-then-write here is not guarded against a race; recommended default (one wins) not yet confirmed by PM | no | t.01 |
| o.02 | A failed add (q.legal-counterparty-name-add-fails, LB-666, open): `n_nameW`'s `fallbackMode: CONTINUE` means the document's own field still saves even if the name-list write fails; whether that silent partial success is the intended "fails" behaviour is not yet confirmed | no | t.03 |
