---
slice: slice.lb-882-repository-error-state-wording
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb882
made_at: 2026-11-16T13:35:00Z
status: draft
slice_kind: bug
---

# Today: the Repository list's error state echoed the server's own generic refusal text, with no useful second line

The code was read on branch fix/lb-882-error-state-wording, merge base origin/main (HEAD
53faf232: "LB-864: a running upload's card comes back after a reload, and a refused upload shows
the upload in the way (#697)").

## 1. The ask
> Atlas LB-882 (Hitansh Chandra): Repository → when the list fails to load. The title says "The
> Repository could not be loaded" and the line under it says "The Repository could not be read."
> Expected: a useful second line, e.g. title "Couldn't load the Repository", line "Check your
> connection and try again. If it keeps happening, contact your admin.", with Retry as today.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:screen.repository-list.k.error.useful-line | missing-screen-control | legal-repository-document.r.nothing-matches-says-why (nearest live rule; no rule names this screen's error-state wording) | the error state's second line was `first?.reason`, which is only ever `parseListAnswer`'s own generic refusal fallback ("The Repository could not be read.") — never a real, distinct reason from the server — so it read as a technical restatement of the title rather than something useful to do about it (Atlas LB-882) |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.nothing-matches-says-why | part-6-vault/legal-repository-document/00-about.md | reads | nearest live rule on this screen's non-happy states; does not itself cover the error state (it is about an empty RESULT, not a failed READ) | n/a: read for context, not changed |
| proof.repository-a-failed-read-and-a-re-sort | proofs.md | reads | its "fail if" list requires an error line, never an empty-list message, but names no exact wording — so this fix's new copy still satisfies it | t.01, t.02 |
| feat.repository-list.scope.table | part-6-vault/feature-repository-list.md | reads | "one row per signed document ... a row menu with View details, Share, Download and Delete" — the In/out row whose screen this error state belongs to | n/a: scope only |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | yes | the `'error'` case of `shownBody` rendered `title="The Repository could not be loaded"` and `line={first?.reason \|\| 'Try again in a moment.'}`; now a fixed, friendly `title`/`line` pair, with Retry unchanged |
| fe:data/repository.ts | yes, unchanged | `parseListAnswer`'s `refusalOf(out, 'The Repository could not be read.')` is the generic fallback `first.reason` always held pre-fix (the server never gives Repository List a more specific error today); unchanged by this fix — the screen no longer reads this field for its error line at all |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix, a failed list read showed "The Repository could not be loaded" / "The Repository could not be read." — the second line a direct echo of `data/repository.ts`'s own internal refusal-fallback string, telling the person nothing they could act on. | legal-repository-document.r.nothing-matches-says-why (nearest rule; the error state itself has none) | fe:clavia/repository/RepositoryListScreen.tsx "line={first?.reason \|\| 'Try again in a moment.'}" (pre-fix) | no |
| t.02 | Now it shows "Couldn't load the Repository" / "Check your connection and try again. If it keeps happening, contact your admin.", with the same Retry action, calling `list.retry` exactly as before. | — (new copy, decided by the ticket's own words) | fe:clavia/repository/RepositoryListScreen.tsx "title=\"Couldn't load the Repository\"" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for every reader of the `'error'` branch of `shownBody` | 1 (this screen only) |

### Found
None: the error copy is local JSX, not stored or read anywhere else.

## 6. Book and code disagree
No book row names the Repository list's error-state wording at all (only
`legal-repository-document.r.nothing-matches-says-why`, which is about an empty RESULT, not a
failed read, and the one proof that touches a failed read,
`proof.repository-a-failed-read-and-a-re-sort`, requires only that it reads as an error, with no
exact words). This ticket's own words are the decision (`dec.`-level, two-way: UI copy, no stored
shape, no message to a real person, no money, law or privacy) — the book is missing this row,
not wrong. Carried into the book as a new rule (see "Found or missed" in the PR): a screen case
`screen.repository-list.k.error` (or a new rule under `legal-repository-document`) saying a
failed read shows a plain line on what to do, with Retry, the ticket's words as its source.

## 7. Already true?
Answer: no — t.01 shows the gap was real (the old line was the server's own technical fallback
text, unhelpful); t.02 shows the fix on this branch closes it, proven by the new DOM test
(`RepositoryListScreen.errorState.dom.test.ts`), which fails against `origin/main`'s unmodified
`RepositoryListScreen.tsx` and passes with this branch's.

## 8. Open points for decide-cases
None: no stored shape, no ripple, no part-way case, no message to a real person — a plain two-way
UI-copy change, decided already by the ticket's own words; `decide-cases`/`make-decisions` are
not run for this short-path slice (dev-loop SKILL.md).
