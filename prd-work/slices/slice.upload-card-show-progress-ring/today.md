---
slice: slice.upload-card-show-progress-ring
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1400
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
---

# Today: Show progress on the upload card shows no focus ring

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> A lawyer using only keys on the upload card cannot see when Show progress has focus.

(Atlas LB-1400, from the automated QA run of 2026-11-28, case qa.ui.repository-add.card-keys-and-focus-after-hide.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.show-progress-ring | rule-differs | legal-repository-document.r.the-keys-the-request-does-not-give | Show progress takes focus with no ring, only a darker colour |

Seeds: legal-repository-document.r.the-keys-the-request-does-not-give (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | part-6-vault/legal-repository-document/00-about.md | reads | seed: the Repository's controls are used from the keyboard | t.01 |
| screen.repository-upload-progress.show-progress | screens/part-6-vault.md | reads | the Show progress link on the running card | t.01 |
| screen.repository-upload-progress.hide | screens/part-6-vault.md | reads | the ×; its Enter is not changed (dec.2026-11-19.focus-after-the-card-hides, legal-repository-import.r.hiding-the-card) | t.02 |
| feat.repository-add.scope.upload-files | part-6-vault | reads | the action's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/UploadCornerCard.tsx | main | main | yes | the running card: × (rp-up-x), Cancel (pb-btn rp-up-btn), Show progress (rp-up-link) |
| fe:clavia/repository/repository.css | main | main | yes | the card's styles; the × has a focus ring, Show progress has outline 0 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Show progress in focus by keys draws no ring: outline 0, no box-shadow, only the text colour darkens. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/repository/repository.css ".rp-up-link:hover, .rp-up-link:focus-visible { color: var(--text); text-decoration-color: var(--text); outline: 0; }" | no |
| t.02 | The × in focus draws a 2px ring in the focus colour; Enter on it hides the card and puts focus on the heading. | legal-repository-import.r.hiding-the-card | fe:clavia/repository/repository.css ".rp-up-x:hover, .rp-up-x:focus-visible { color: var(--text); outline: 0; box-shadow: 0 0 0 2px var(--focus, #3B6FD8); }" | yes |

## 5. Bug class
Code error: the book is right. CSS only: `.rp-up-link:focus-visible` now draws a 2px outline in the same focus colour
the card's × uses (`var(--focus, #3B6FD8)`), offset 2px, as the Repository's other text links do (`.rp-note-link`).
Hover is unchanged. No book row names a ring's look, so no book row changes.
