---
slice: slice.lb-2136-versions-rows-date-only
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2136
made_at: 2026-12-03T12:05:00Z
status: draft
slice_kind: bug
---

# Today: a Versions row adds "by Clavia" and "in use" after the date

The code was read on origin/main 6863cc440, before the fix (quotes checked with `--inventory` of that copy, so the
`fe` root is the old `app/src`).

## 1. The ask
> Versions rows read only "vN · DD Mon YYYY", no "by Clavia", no "in use"

(Atlas LB-2136, Vinay Khatri, 3 Dec 2026; decided as dec.2026-12-03.a-versions-row-says-no-by-clavia.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template-version.r.the-words-for-a-clavia-version.lb-2136 | rule-differs | legal-template-version.r.the-words-for-a-clavia-version | a Versions row reads "v6 · 27 Nov 2026 · by Clavia" for a version Clavia saved, and adds "in use" after the version in use |
| rule-differs:screen.template-page.version-item.lb-2136 | rule-differs | screen.template-page.version-item | the same words on the Versions row control |

Seeds given to find_touched.py: --gaps (legal-template-version.r.the-words-for-a-clavia-version, screen.template-page.version-item).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-version | part-3-templates/legal-template-version/00-about.md | reads | the thing whose versions the row lists; no field changes | n/a: thing only |
| legal-template-version.r.the-words-for-a-clavia-version | part-3-templates/legal-template-version/00-about.md | changes | the row's words lose "by Clavia" and "in use"; the band keeps its words | t.01; t.02; t.03 |
| screen.template-page.version-item | screens/part-3-templates.md | changes | the control's words end at the date | t.01; t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/page/versions/versionsEntries.tsx | n/a | n/a | yes | added by reader: builds each Versions row's words, for the store and for Read versions |
| fe:clavia/templates/page/versions/VersionBand.tsx | n/a | n/a | yes | added by reader: the band's words over a version on show; not changed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A version Clavia saved gets "by Clavia" after its date on its Versions row. | legal-template-version.r.the-words-for-a-clavia-version | fe:clavia/templates/page/versions/versionsEntries.tsx "if (v.madeBy === 'clavia') parts.push('by Clavia')" | no |
| t.02 | The version in use gets "in use" after its date on its Versions row. | screen.template-page.version-item | fe:clavia/templates/page/versions/versionsEntries.tsx "if (v.number === inUse) parts.push('in use')" | no |
| t.03 | The band over a version Clavia saved that is not published reads "saved by Clavia, not published". | legal-template-version.r.the-words-for-a-clavia-version | fe:clavia/templates/page/versions/VersionBand.tsx "saved by Clavia, not published" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json paths (0); the row's words are made on screen from madeBy and the version number, nothing stored | 0 |
| used-by | grep versionRowWords and serverRowWords in fe: only versionsEntries.tsx and its tests | 0 |
| history | the change writes no history row; a screen's words only | 0 |
| timer | none: no job reads the row's words | 0 |
| shared-code | VerRow and versionRowWords serve both the store list and Read versions, in the same file | 0 |
| copy | grep "by Clavia" in fe: only versionsEntries.tsx builds it for a row; the band has its own words | 0 |

### Found
None: no hidden link carries the row's words.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template-version.r.the-words-for-a-clavia-version | a Clavia version's row reads its number and date only, "v6 · 27 Nov 2026" | adds " · by Clavia" | wrong-fact |
| d.02 | t.02 | screen.template-page.version-item | no words follow the date, no "in use" | adds " · in use" on the version in use | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02: the row still adds "by Clavia" and "in use". t.03: the band already says what the book keeps.

## 8. Open points for decide-cases
None: the decision dec.2026-12-03.a-versions-row-says-no-by-clavia settles the row's words; no one-way door.
