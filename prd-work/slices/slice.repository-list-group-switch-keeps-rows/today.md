---
slice: slice.repository-list-group-switch-keeps-rows
kind: today
from: gaps
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: lb-881-group-loading
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: Group by blanks the table instead of keeping the rows (Atlas LB-881)

Read on branch fix/lb-881-group-loading, off `origin/main` (commit 0454eecc). Atlas LB-881
(PM Hitansh Chandra, 15 Nov 2026): "Repository → Group → Counterparty (or Type). Blank list: the
table disappears and a spinner shows for about 2–3 seconds before the grouped list appears.
Inconsistent with the rest of the page: sorting and filtering keep the rows on screen while new
data loads (old rows fade), but grouping blanks everything. Expected: keep the current rows
visible (faded, as sorting and filtering do) until the grouped list is ready."

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.group-switch | rule-differs | legal-repository-document.r.the-list-loads-as-the-intake-list-does | a sort, a filter or a search kept the rows (or groups) already on screen, faded, while a new read was out, but switching Group by — into grouping from none, or from one grouping to another — blanked the table and showed the page's own loading state instead |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | reads | the Repository's loading state follows Intake's own, including "keeps what it shows" for every change | t.01 |
| feat.repository-list.scope.same-as-intake | part-6-vault/feature-repository-list.md | reads | the same feature row | t.01 |

No book row is added, changed or removed (`chg.md`'s `changed` list only re-points the rule to
the code that now follows it for this one more case; its words do not change).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/repositoryView.ts | 0454eecc | this PR | yes | `keepHeldGroups`: decided whether a new grouped read keeps the last-shown groups, faded, until it answers |
| fe:clavia/repository/RepositoryListScreen.tsx | 0454eecc | this PR | yes | `ConnectedList`: wires `keepHeldGroups`'s answer into `heldView`, `body`'s `loading`/`shown`, and which content the table draws |
| fe:clavia/repository/repositoryView.test.ts | 0454eecc | this PR | yes | the LB-850 unit tests that named "a new grouping… shows its own state" as the intended behaviour |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `keepHeldGroups` required `s.heldGroup === s.group`, so a new read under the SAME grouping kept the last-shown groups faded (LB-850), but a switch to a DIFFERENT grouping — or into grouping from none at all — always returned `false`; `ConnectedList` then had no held view to show, `waiting` stayed true, and `body` resolved to `'loading'`, unmounting the table for the page's own spinner until the new grouping's groups and first batches answered | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/repositoryView.ts "A new grouping, a refusal or a failure still shows its own state." | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the fix changes nothing stored; only what the list draws while a grouped read is out | 0 |
| used-by | `grep -rn "keepHeldGroups" app/src`: `repositoryView.ts` (defines it), `repositoryView.test.ts` (unit tests), `RepositoryListScreen.tsx` (one call site) | 1 caller, this fix's own target |
| history | a loading state writes no history row | 0 |
| timer | none | 0 |
| shared-code | `keepHeldGroups`/`groupsLoading`/`firstScreenReady` are Repository-only (not shared with `IntakeListScreen.tsx`, which has no grouping) | 0 other callers |
| copy | n/a: no prototype quote names a loading shape for Group by | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
Yes, t.01: code error, the book is right. The book already says the Repository list follows the
Intake list's own loading behaviour (legal-repository-document.r.the-list-loads-as-the-intake-list-does),
and LB-850 already decided that a new read keeps what is on screen, faded, rather than blanking it.
`keepHeldGroups` carved one specific change — the grouping itself — out of that rule by name, in
its own doc comment ("A new grouping… still shows its own state"), with no book row giving
grouping a different loading behaviour from a sort, a filter or a search. The code disagreed with
itself, not just with the book.

## 7. Already true?
Answer: no. A sort, a filter and a search already kept the groups (or rows) held and faded
(LB-850); only a changed Group by did not.
