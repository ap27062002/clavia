---
slice: slice.legal-document-people-marks-red-green
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-people-marks-colour
made_at: 2026-11-12T10:30:00Z
status: draft
slice_kind: feature
skill_version: git:none files:e3b0c442
---

# Today: people's tracked changes are one blue

Read on origin/main. `clavia.css` draws a person's tracked insertion blue, underlined on a light blue ground, and a
person's deletion blue and struck through; Clavia's marks are green and red. A comparison's differences on QA are
written as people's marks (LB-581, RQ-1553), so they showed blue. The PM answered on 12 Nov that people's marks are
red and green like Clavia's.

## 1. The ask
> merge it and then right a small note of how the people tracked changes are shown now

(Vinay Khatri, 12 Nov 2026, after Apoorva Ankit approved on a call; prd-work/pm/request-2026-11-12-people-marks-red-green.md.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.track-changes.r.every-edit-is-marked.colour | rule-differs | legal-document.track-changes.r.every-edit-is-marked | people's marks in one blue |

Seeds given to find_touched.py: legal-document.track-changes.r.every-edit-is-marked.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.track-changes.r.every-edit-is-marked | legal-document/track-changes.md | changes | seed and gap row: green inserted, red deleted | t.01, t.02 |
| screen.request-page.live-doc-track-changes | screens/part-4-requests.md | changes | the toggle's row names the colours | t.01 |
| feat.intake-documents.scope.track-changes | feature-intake-documents.md | changes | the scope row names the colours | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | n/a | n/a | yes | `.rqp-live ins.tc`, `del.tc` (the page) and `.rqp-tc-text` (Show changes) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A person's inserted words are green and underlined on a light green ground; deleted words are red and struck through, on the page and in Show changes. | legal-document.track-changes.r.every-edit-is-marked | fe:clavia/clavia.css ".rqp-live del.tc { color: #B4483C;" | yes |
| t.02 | Track changes off and the clean copy still hide people's marks; Clavia's still show. | legal-document.track-changes.r.every-edit-is-marked | fe:clavia/clavia.css ".rqp-live.is-people-plain del.tc:not([data-kind=\"clavia\"]) { display: none; }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored: colours only | 0 |
| used-by | grep for ins.tc, del.tc and rqp-tc-text in app/src: clavia.css only; the Word add-in has its own sheet | 1 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | none | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main people's marks were blue. Checked on localhost: person insertion rgb(31,110,70) on rgb(232,242,236),
  person deletion rgb(180,72,60) struck through; with Track changes off the person deletion is hidden and the insertion
  plain; Clavia's unchanged in every mode.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.
