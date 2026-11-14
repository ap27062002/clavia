---
slice: slice.legal-counterparty-name-add-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-748
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-counterparty-name-add-edge
---

# Today: A chat draft's counterparty name joins the list only on submit

Edge rules of `legal-counterparty-name.add`, split from LB-747 by `levels.slice_rows` (same automation, same code read: `backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, node `n_plan`, case `'counterparty'`).

## 1. The ask
These two rule rows are held by this slice (`size_slice.py` via `levels.slice_rows`), not listed under their own `slice:` field in `gaps.json` (they ride on the parent action's gap row `missing-action:legal-counterparty-name.add`).

| gap id | kind | book id |
|---|---|---|
| missing-action:legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | missing-action | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit |
| missing-action:legal-counterparty-name.add.r.spaces-around-a-name | missing-action | legal-counterparty-name.add.r.spaces-around-a-name |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | part-6-vault/legal-counterparty-name/add.md | changes | a typed name in an open chat draft does not join the list until the draft is submitted | t.01 |
| legal-counterparty-name.add.r.spaces-around-a-name | part-6-vault/legal-counterparty-name/add.md | changes | leading/trailing spaces are trimmed before the match/add | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | v8 | v8 | yes | the only call path that can write a counterparty name is `op: 'counterparty'` on the Update automation, called from a document's own details page, not from a chat draft's own state |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | There is no call from a chat draft into `legal-counterparty-name.add`; the only caller of `op: 'counterparty'` is the document details page's Save, which fires once, on submit. A typed name sitting in an unsent draft's own in-memory state cannot reach this step at all. | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | be:...6af6f0d8f3a78544d06d12fe_8.json (no draft-triggered call exists; see §3) | yes, by absence |
| t.02 | `val = str(p.value)` and `str` trims (`def str = { Object v -> v == null ? '' : v.toString().trim() }`); the trimmed value is what both `exact` match and `nameRow(nm)` use, so leading/trailing spaces never reach the stored name. | legal-counterparty-name.add.r.spaces-around-a-name | be:...6af6f0d8f3a78544d06d12fe_8.json "def str = { Object v -> v == null ? '' : v.toString().trim() }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -rn "counterparty" app/src/clavia/chat | 0 (no chat-side call into this automation exists yet) |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: yes
- t.01 holds because no other caller exists yet (there is nothing to build to make this true; a future chat-draft feature would need to honour it, not this slice). t.02 holds because `str()`'s trim already covers it.

## 8. Open points for decide-cases
(none; no open question blocks either rule)
