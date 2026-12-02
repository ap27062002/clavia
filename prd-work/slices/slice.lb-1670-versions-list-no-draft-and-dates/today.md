---
slice: slice.lb-1670-versions-list-no-draft-and-dates
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb-1670
made_at: 2026-12-02T07:15:00Z
status: draft
slice_kind: bug
---

# Today: Versions ▸ drew a Draft row and every date read D Mon YYYY

Read on origin/main (95b6e3c6f), the ticket's own answer in hand (Vinay Khatri, 2 Dec). The claims
below read the branch after the fix, so their quotes are the code as it now stands; the disagreement
rows name what the code did before it.

## 1. The ask
> Answer (Vinay Khatri, 2 Dec): neither option as written. 1. Order: keep newest first. 2. Draft row:
> do not show the draft in the Versions list. The list holds only published versions. 3. Date: day with
> a leading zero, short month, full year, for example '02 Dec 2026'. 4. Version mark, row height and
> highlight: as the design draws them.

(Atlas LB-1670, comment e_6b0fb2957d3f8f173dc30b18.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template-version.r.how-many-versions-the-list-reads.lb-1670 | rule-differs | legal-template-version.r.how-many-versions-the-list-reads | Versions ▸ drew a Draft row above the versions, though the book now says the list holds only versions (Atlas LB-1670) |
| rule-differs:legal-template-version.r.every-published-version-is-kept-and-opens-read-only.lb-1670 | rule-differs | legal-template-version.r.every-published-version-is-kept-and-opens-read-only | Versions ▸ drew a Draft row above the versions, though the book now says the list holds only versions (Atlas LB-1670) |
| rule-differs:legal-template.r.dates-on-the-template-page.lb-1670 | rule-differs | legal-template.r.dates-on-the-template-page | every date on the template page read D Mon YYYY with no leading zero, though the book now says DD Mon YYYY (Atlas LB-1670) |

Seeds given to find_touched.py: the three rules above.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template | part-3-templates/legal-template/00-about.md | reads | the thing of legal-template.r.dates-on-the-template-page | t.03 |
| legal-template-version | part-3-templates/legal-template-version/00-about.md | reads | the thing of both version rules | t.01, t.02 |
| legal-template-version.r.every-published-version-is-kept-and-opens-read-only | part-3-templates/legal-template-version/00-about.md | changes | the list holds the versions, not the draft | t.01 |
| legal-template-version.r.how-many-versions-the-list-reads | part-3-templates/legal-template-version/00-about.md | changes | every version, newest first, no Draft row | t.01, t.02 |
| legal-template.r.dates-on-the-template-page | part-3-templates/legal-template/00-about.md | changes | every date reads DD Mon YYYY | t.03 |
| dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero | decisions/dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero.md | reads | added by reader: the decision this change carries | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/page/versions/versionsEntries.tsx | n/a | n/a | yes | added by reader: the Versions ▸ list and its rows; draws no Draft row and reads fmtDate for each row |
| fe:clavia/templates/page/details/dates.ts | n/a | n/a | yes | added by reader: fmtDate, the one date formatter the template page uses |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Versions ▸ draws one row per version and no Draft row, on both the page-held list and the server-read one. | legal-template-version.r.how-many-versions-the-list-reads | fe:clavia/templates/page/versions/versionsEntries.tsx "{versions.map((v) => (" | yes |
| t.02 | The versions are listed newest first, each number once, however the pages fell. | legal-template-version.r.how-many-versions-the-list-reads | fe:clavia/templates/page/versions/versionsEntries.tsx ".sort((a, b) => b.n - a.n)" | yes |
| t.03 | Every date on the template page is written by fmtDate as the padded day, the short month and the year. | legal-template.r.dates-on-the-template-page | fe:clavia/templates/page/details/dates.ts "padStart(2, '0')} ${MONTHS[d.getMonth()]}" | yes |
| t.04 | Before this slice the list drew a Draft row above the versions for who sees the draft, and fmtDate wrote the day with no leading zero. | legal-template-version.r.how-many-versions-the-list-reads | fe:clavia/templates/page/versions/versionsEntries.tsx "const draft = maySeeDraft(ctx.t, ctx.viewer.person)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | no JSON store holds the list's rows or a date's shape | 0 |
| used-by | grep of app/src for fmtDate, versionsFor and VerRow: DetailsTab, VersionBand, VersionPicker, versionsEntries and their tests | 0 |
| history | no history row records a row of the list or a date's format | 0 |
| timer | nothing here is timed | 0 |
| shared-code | fmtDate is shared by the Details tab, the band and the list; the change is the one format for all of them | 0 |
| copy | the prototype (proto:src/artifacts.js) draws the same rows with no Draft row; it is a screens source and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template-version.r.how-many-versions-the-list-reads | every version, newest first, no Draft row | before this slice a Draft row was drawn above the versions | wrong-fact |
| d.02 | t.04 | legal-template-version.r.every-published-version-is-kept-and-opens-read-only | the list holds the versions, not the draft | before this slice a Draft row was drawn above the versions | wrong-fact |
| d.03 | t.04 | legal-template.r.dates-on-the-template-page | every date reads DD Mon YYYY | before this slice the day had no leading zero | wrong-fact |

## 7. Already true?
Answer: no
- t.04: the Draft row was drawn and the day had no leading zero, so the code had to follow the rule.
- t.01 and t.03: the branch now draws no Draft row and pads the day, as the book says.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The draft is still reached by Back to latest and by opening the page; nothing else changes for it. | no | t.01 |
