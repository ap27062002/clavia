---
slice: slice.legal-repository-field-highlight
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-754
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: Clicking a custom field shows where its value was read in the file

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-screen-control:screen.repository-details.custom-field | missing-screen-control | screen.repository-details.custom-field |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.repository-details.scope.highlight | part-6-vault/feature-repository-details.md | changes | the feature row this control belongs to | t.01 |
| legal-repository-field.r.an-edited-value-highlights-only-while-close | part-6-vault/legal-repository-field/00-about.md | changes | decided: "the passage while the value stays close to what was read, nothing once it changes a lot" | t.01, t.02 |
| screen.repository-details.custom-field | screens/part-6-vault.md | changes | view-only; highlights where the value was read from | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json (Get) | v8 | v8 | yes | `n_plan`'s per-field `highlight: closeTo(x.value, x.read)` |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no custom fields section, so no highlight rendering yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Get automation already computes "close" per field server-side, as a boolean on each field of `fields[]`; the UI does not compute it. | legal-repository-field.r.an-edited-value-highlights-only-while-close | be:...6af6f0d72b51f02afcc908f1_8.json "highlight: closeTo(x.value, x.read)" | yes |
| t.02 | "Close" is not a fixed 70% similarity figure (the open question's wording); the actual formula is: equal once case/spaces are normalised, OR one string contains the other, OR a Levenshtein edit distance of at most `max(2, 20% of the longer string's length)`. | legal-repository-field.r.an-edited-value-highlights-only-while-close | be:...6af6f0d72b51f02afcc908f1_8.json "def closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y \|\| (x && y && (x.contains(y) \|\| y.contains(x) \|\| lev(x, y) <= Math.max(2, (int) (Math.max(x.length(), y.length()) * 0.2)))) }" | yes (replaces the open question's recommended "70%" guess with the real, already-shipped formula) |
| t.03 | No rendering exists: the custom fields section, the click-to-highlight behaviour, and the scroll-to-source-passage inside the file viewer are all unbuilt. | screen.repository-details.custom-field | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "highlight" app/src/data/repository.ts | the `fields[]` type already carries `highlight: boolean` in `RepositoryGetAnswer`/`RepositoryField`; nothing reads it in a component yet |
| copy | prototype/src/repository.js `highlight()` (line 670) | client-side mirror: toggles `.is-hl`, finds `.rp-src[data-k="<key>"]` only `if (near(f.value, f.read))` — the same two-sided (client near-check + server highlight flag) pattern the real build should follow, per the research brief |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none — the backend already implements the rule; the open question is about the exact threshold number stated in the book, not about a disagreement between book and code)

## 7. Already true?
Answer: part
- Backend (t.01-t.02): yes, deployed, with a known (not merely recommended) formula. UI (t.03): no — the ticket's build; `FileViewer.tsx` does not yet expose per-sentence anchors, so locating and scrolling to the source passage inside a real PDF/docx render is more work than the prototype's HTML-clause mock (flagged to engineering per the research brief, not a one-way door).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | q.legal-repository-field-how-close-an-edit-is (LB-695, open): the book states a recommended "70%" default, but the shipped formula is edit-distance based, not a percentage; worth confirming with the PM that the shipped formula (not the 70% figure) is the intended rule, since the number in the open question no longer matches the code | no | t.02 |
