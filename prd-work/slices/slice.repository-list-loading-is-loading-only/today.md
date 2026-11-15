---
slice: slice.repository-list-loading-is-loading-only
kind: today
from: gaps
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: lb-880-repo-list-chip-loading
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: Repository filter menus show "Loading…" beside a fake answer (Atlas LB-880)

Read on branch fix/lb-880-filter-menus-loading, off `origin/main` (commit 2375de84). Atlas LB-880
(PM Hitansh Chandra, urgent): "Filter menus opened while the page loads show 'Loading…' and
'Nothing matches' together, or counts of 0 (Repository)." Repro: Repository list, open a filter in
the first second after the page opens.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.chip-loading | rule-differs | legal-repository-document.r.the-list-loads-as-the-intake-list-does | the Counterparty, Type, Status and Source chips showed "Loading…" and "Nothing matches" at once; the End date menu showed every window with a 0 count; "All" read 0 before its first answer ever came back |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | reads | the Repository's loading and error states follow Intake's own | t.01, t.02, t.03 |
| feat.repository-list.scope.same-as-intake | part-6-vault/feature-repository-list.md | reads | the same feature row, "the loading and error states, as the Intake list does" | t.01, t.02, t.03 |
| legal-repository-document.r.all-n-clears-filters-only | part-6-vault/legal-repository-document/00-about.md | reads | what "All N" shows; it names the count, not when it shows no number yet | t.03 |

No book row is added, changed or removed (`chg.md`'s `changed` list only re-points the rule to
the code that now follows it; its words do not change).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/Menus.tsx | 2375de84 | this PR | yes | `FilterPop`: the note shown in place of a chip's options |
| fe:clavia/repository/RepositoryListScreen.tsx | 2375de84 | this PR | yes | the five chips, the `EndDateMenu`, and "All N" |
| fe:clavia/clavia.css | 2375de84 | this PR | yes | `.mx-fpop-secs:not(:has(.mx-fpop-sec))::after { content: 'Nothing matches'; ... }` |
| fe:clavia/intake/IntakeListScreen.tsx | 2375de84 | 2375de84 | yes | the reference: `Count` never blanks and is drawn faint (`is-reading`), and its own `FilterPop` note (`'Loading people…'`) is the shape this fix now matches |
| fe:clavia/repository/RepositoryDocumentPage.tsx | 2375de84 | 2375de84 | yes | the switcher's own `.mx-fpop-secs` already wraps its "Loading…" note in `.mx-fpop-sec`, so it never hit this bug; this fix brings `FilterPop` in line with that existing, working pattern |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `FilterPop`'s loading note sat directly inside `.mx-fpop-secs`, not wrapped in `.mx-fpop-sec`, so the CSS pseudo-element `.mx-fpop-secs:not(:has(.mx-fpop-sec))::after` (content "Nothing matches") drew at the same time as the note. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/shared/Menus.tsx "<div className=\"mx-ap-none\">{note}</div>" | no |
| t.02 | `EndDateMenu` had no loading state: it always rendered `END_WINDOWS` with `countOf(w)`, which reads `facets` (`[]` before the first answer), so every window showed 0 until the real facets arrived. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "const countOf = (w: EndWindow) => facets.find((f) => f.value === w)?.count ?? 0" | no |
| t.03 | "All"'s count rendered `{allN ?? 0}`: before the very first answer had ever come back, `allN` is `undefined`, so the chip showed a real "0" (faint, but still 0), not a numberless loading state. | legal-repository-document.r.all-n-clears-filters-only | fe:clavia/repository/RepositoryListScreen.tsx "{allN ?? 0}" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the fix changes nothing stored; only what three menus and one count draw while a read is out | 0 |
| used-by | `grep -rn "mx-fpop-secs" app/src` (besides `clavia.css`): `RepositoryListScreen.tsx` (the Group menu and the End date list view, both static lists that always have a `.mx-fpop-sec` child, so the pseudo-element never fired there) and `RepositoryDocumentPage.tsx` (the switcher, already wraps its note in `.mx-fpop-sec`) | 2 other callers, neither affected; see "Already true?" |
| history | a look at a loading state writes no history row | 0 |
| timer | none | 0 |
| shared-code | `FilterPop` (`Menus.tsx`) is called by `RepositoryListScreen.tsx` only (`grep -rln "FilterPop" app/src`: `IntakeListScreen.tsx` and `RepositoryListScreen.tsx`); Intake's own use passes `note` only for `assignees`/`submitters` while `people.loading`, so Intake hit the same wrapping gap in theory, but its `people` read is normally already back by the time a person opens that chip (no ticket reported it there) | 1 other caller (IntakeListScreen.tsx), not regressed: the fix only adds a wrapper `div`, so Intake's own "Loading people…" note now also stops hitting the same pseudo-element — a second, unreported instance of the same bug, fixed for free |
| copy | n/a: no prototype quote names a loading shape for these controls | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
Yes, t.01, t.02 and t.03: code error, the book is right. The book already says the list's loading
and error states follow Intake's own (legal-repository-document.r.the-list-loads-as-the-intake-list-does),
and Intake's own chip count (`IntakeListScreen.tsx`'s `Count`) never shows a bare, unmarked 0 drawn
over another "nothing" state — its 0 is always faint (`is-reading`) and never beside a conflicting
empty-state string. The three places read a loading answer as if it were a real one.

## 7. Already true?
Answer: no for all three. The Group menu and the End date menu's own "Custom range" section
(both static, always `.mx-fpop-sec`-wrapped) and the details page's switcher note (already
wrapped) were already right; this fix brings the three loading places that were not.

## 8. Open points for decide-cases
None: 1 confirmed gap row, normal severity, no open PM question, the change note's own text hits
no door word and the `changed` list names no field or thing id, and no automation changes
(`size.json`: short).

## Why the book let it through
Code error. The rule is right; no proof row checks a chip menu, the End date menu or "All"
mid-read, only once each has its real answer, so `write-proofs` let this through. Skills-todo:
write-proofs should add a "mid-read" row for every control whose loading state is said to follow
another screen's.
