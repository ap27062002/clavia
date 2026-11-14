---
slice: slice.legal-repository-document-set-counterparty
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-749
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-document-set-counterparty
---

# Today: Legal users can change a Repository document's counterparty

## 1. The ask
| gap id | kind | book id | code does (gap row's own claim) |
|---|---|---|---|
| missing-action:legal-repository-document.set-counterparty | missing-action | legal-repository-document.set-counterparty | "The inventory has no action ..., no automation and no legal_repository_document table." (stale — see §4) |
| missing-screen-control:screen.repository-details.counterparty | missing-screen-control | screen.repository-details.counterparty | the Counterparty value + chevron control does not exist on the placeholder page |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-counterparty | part-6-vault/legal-repository-document/set-counterparty.md | changes | the gap row's action | t.01, t.02, t.03 |
| legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty | part-6-vault/legal-repository-document/set-counterparty.md | changes | decided | t.01 |
| legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | part-6-vault/legal-repository-document/set-counterparty.md | changes | hands off to legal-counterparty-name.add (LB-747) | t.01 |
| screen.repository-details.counterparty | screens/part-6-vault.md | changes | the value + chevron control, a popover with search | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'counterparty'`; `n_docW` writes `properties.counterpartyName` and `properties.lastUpdated` in one call |
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json (List, mode: names) | v8 | v8 | partly | typed in repository.ts as `RepositoryNamesParams`; no hook built on it yet |
| fe:data/repository.ts | n/a | n/a | yes | `RepositoryNamesParams` type exists (lines ~125); no `useRepositoryNames` hook; no Update hook |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | placeholder page, no Document Fields section at all |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Saving a counterparty sets `counterpartyName` and `lastUpdated` in one `storage_by_unifyapps_update_records` call (`n_docW`); no-op if the value is unchanged. | legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty | be:...6af6f0d8f3a78544d06d12fe_8.json "if (nm == str(d.counterpartyName)) return out(ok: true, document: view(d, today))" · "set('counterpartyName', nm)" | yes |
| t.02 | Every saved name, picked or typed, that is not an exact (case/space-insensitive) match of a stored one is queued to join the counterparty-name list in the same automation run (LB-747's logic). | legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | be:...6af6f0d8f3a78544d06d12fe_8.json "if (!exact) names << nameRow(nm)" | yes |
| t.03 | A blank typed value is refused with "Enter a counterparty name." before anything is written. | legal-repository-document.set-counterparty | be:...6af6f0d8f3a78544d06d12fe_8.json "if (!val) return out(error: 'Enter a counterparty name.')" | yes |
| t.04 | No UI exists yet: `RepositoryDocumentPage.tsx` has no Document Fields section, no Counterparty row, and `repository.ts` exposes no Update binding or `useRepositoryNames` hook to drive a popover. | screen.repository-details.counterparty | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file, 40 lines) | no — this is the gap the ticket builds |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -rn "counterpartyName" app/src | 0 (not read anywhere in the frontend yet — only in the Get answer's type, `RepositoryDocument.counterparty`) |
| json | grep -n "RepositoryNamesParams\|useRepositoryNames" app/src/data/repository.ts | type exists, no hook |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none — the backend already matches; the UI side is simply not built, which is the ticket's own work, not a disagreement)

## 7. Already true?
Answer: part
- Backend (t.01-t.03): yes, already true and deployed. UI (t.04): no — building the Counterparty row, the popover (via the List automation's `mode: 'names'`, 25-at-a-time, matching the switcher's pattern), and the Update hook in `repository.ts` is this ticket's work.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How many names the dropdown reads at a time (q.legal-repository-document-counterparty-dropdown-read-cap, LB-681, open); recommended default is 25-at-a-time server search, matching the switcher (LB-757) | no | t.04 |
