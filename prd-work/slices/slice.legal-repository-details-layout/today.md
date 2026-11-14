---
slice: slice.legal-repository-details-layout
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-755
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: Legal users can close a document's details and get the list back

**Full line** (`size_slice.py`: 5 held rows, 4 confirmed + 1 dropped, over the short-path max of 3). S1 only (this file); S2-S5 have not run. No one-way door is expected (see §8), but two open engineering questions (routing/addressing, server-side read gating) sit under this slice and should be raised before `plan-tasks`.

## 1. The ask
| gap id | kind | book id | status |
|---|---|---|---|
| missing-screen-control:screen.repository-details.back | missing-screen-control | screen.repository-details.back | confirmed |
| missing-screen-control:screen.repository-details.divider | missing-screen-control | screen.repository-details.divider | confirmed |
| missing-screen-control:screen.repository-details.close | missing-screen-control | screen.repository-details.close | confirmed |
| missing-screen-control:screen.repository-details.escape | missing-screen-control | screen.repository-details.escape | confirmed |
| rule-differs:screen.repository-details.where-actions-sit | rule-differs | screen.repository-details.where-actions-sit | **dropped** — not held by this ticket |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.repository-details.scope.layout | part-6-vault/feature-repository-details.md | changes | the feature row | t.01-t.04 |
| screen.repository-details.back / .divider / .close / .escape | screens/part-6-vault.md | changes | the four held controls | t.01-t.04 |
| legal-repository-document.r.the-details-page-opens-in-place | part-6-vault/legal-repository-document/00-about.md | reads | the list's filters/search/sort/group are kept across open/back | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | has Back (via `BackLink`) and Escape already wired to `navigate(back)`, where `back` rides the list's own address in navigation state |
| fe:clavia/shared/DetailPage.tsx | n/a | n/a | yes | exports `BackLink`, already used here; the generic `DetailPage` wrapper's shape (name/description row) does not match the Document Fields layout, so only `BackLink` is reused |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Back and Escape both navigate to `/repository${from}`, where `from` is the list's own search-state string passed through router navigation state — the list reopens with its filters, search, grouping and sort as they were. | screen.repository-details.back | fe:clavia/repository/RepositoryDocumentPage.tsx "const back = \`/repository${from}\`" · "navigate(back)" | yes |
| t.02 | Escape today does only one thing (go back); it does not yet close an open menu, editor or calendar first, because none of those exist yet on the placeholder page. | screen.repository-details.escape | fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' \&\& !e.defaultPrevented) navigate(back)" | no — matches the rule only because nothing else is open yet; the full behaviour (close the nearest open thing first) is this ticket's build, once the field rows/popovers from LB-745/749/750/752/753/756 exist |
| t.03 | No two-pane layout, divider or Close (×) control exist: the page is a single column with a title and a placeholder line. | screen.repository-details.divider, screen.repository-details.close | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file, 40 lines) | no — the ticket's own work |
| t.04 | The page is mounted at `/repository/:id` with no server-side role check visible in this file; the Get automation itself does gate on the legal role (see `n_roles`/`n_gate` in the Get/Update automations' node lists), so the read is checked at the server even though the page component shows no client-side gate. | legal-repository-document.r.every-call-is-checked-at-the-server | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json nodes `n_roles`, `n_gate`, `n_gateQ` | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -rn "RepositoryDocumentPage" app/src | mounted once, in the router config for `/repository/:id` |
| history | grep -n "history\|activity" app/src/clavia/repository | 0 — the layout itself writes no history row |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none — `screen.repository-details.where-actions-sit` is `status: dropped`, not a disagreement the code must resolve; see §8)

## 7. Already true?
Answer: part
- Back/Escape's navigation-state round trip (t.01) already matches the book. The two-pane layout, divider, Close control, and the fuller Escape precedence (close nearest open thing first) are this ticket's build (t.02, t.03). Server-side gating (t.04) is already true at the automation level; whether the page itself also needs a client-side route guard is the open question in §8.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | q.legal-repository-document-its-own-address (LB-688, open): whether `/repository/:id` is shareable/bookmarkable and what a deleted document's address shows | no | t.01 |
| o.02 | q.legal-repository-document-reads-are-gated (LB-689, open): the Get/Update automations already gate by role server-side (t.04); whether the page itself also needs a client-side redirect for a non-Legal user is still open | no | t.04 |
| o.03 | `screen.repository-details.where-actions-sit` is `status: dropped` — worth confirming during `decide-cases` whether it was dropped as a duplicate of another confirmed row, or is genuinely still unresolved, per the research brief's flag | no | n/a |
