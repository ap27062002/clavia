---
slice: slice.request-docs-long-title-ellipsis
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1412
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: a long document title runs out of its row on the Documents tab

The code was read on origin/main (dbbc6c6fb). The bug was seen by the automated QA run against QA.

## 1. The ask
> A long document title runs out of its row over the version tag and the ⋯ button. The switcher list ends in … but shows no full name on hover.

(Atlas LB-1412, from the automated QA run of 2026-11-28, case qa.ui.intake-documents.long-content-long-title-in-rows-and-switcher.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.long-title-ellipsis | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | a long title runs out of its row; the switcher has no hover name |

Seeds: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | seed: its proof proof.a-long-nda-in-the-view-and-the-panel says "the title ends in an ellipsis with the full 200 characters on hover" | t.01, t.02 |
| screen.request-page.tab-documents | screens/part-4-requests.md | reads | the Documents tab whose rows hold the title | t.01 |
| feat.intake-documents.scope.edit-in-place | part-4-requests/feature-intake-documents.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | main | main | yes | DocRow draws the title in .rqp-pc-n inside .rqp-person-t (which already has title={titleOf(d)}); the 'doc' switcher is a ListFrom of shortTitle names |
| fe:clavia/shared/Menus.tsx | main | main | yes | ListFrom draws each row's name in .mx-rqf-pick-n (ellipsis) with no title attribute |
| fe:clavia/clavia.css | main | main | yes | .rqp-dc .rqp-pc-n sets only a font size; .rqp-dc-ver, .rqp-dc-dots and .rqp-dc-cmt are flex: none |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The row title wraps and clips nothing: an unbroken long title runs past the row over the version tag and ⋯. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/clavia.css ".rqp-dc .rqp-pc-n { font-size: 13.5px; }" | no |
| t.02 | The switcher's names end in … but no row has a title, so the whole name is not on hover. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/Menus.tsx "<span className=\"mx-rqf-pick-n\">{r.name}</span>" | no |

## 5. Bug class
Code error: the book is right. The row title now ends in … on one line (min-width 0, overflow hidden, nowrap, ellipsis), and ListRow takes an optional title, which the document switcher fills with the whole title.
