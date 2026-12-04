---
slice: slice.lb-1780-one-day-range
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1780
made_at: 2026-12-02T10:00:00Z
status: draft
slice_kind: bug
---

# Today: a one-day Last updated custom range reads "1–1 Dec"

The code was read on origin/main (a5d6456bd), and the label was run in a vitest run of
`app/src/clavia/templates/list/listModel.test.ts`.

## 1. The ask
> LB-1780: Templates "Last updated" filter chip reads "1–1 Dec" for a one-day custom range. Expected:
> the filter reads "Last updated: 1 Dec" for a custom range whose start and end are the same day.

(Atlas LB-1780, filed 2 Dec 2026 under LB-1587. Its picture was not readable from this sandbox — the
link answers 401 — so the words above are the ticket's title and the expected line the decide step
recorded. The PM answered the ticket's question on 2026-12-02: a one-day range reads its single day.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template.r.the-custom-range-calendar.lb-1780 | rule-differs | legal-template.r.the-custom-range-calendar | the range label joins the two ends, so a one-day custom range reads 1–1 Dec on the chip (Atlas LB-1780) |

Seeds given to find_touched.py: legal-template.r.the-custom-range-calendar (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template | part-3-templates/legal-template/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a chip's words change, and no field, link or state of a template does |
| legal-template.r.the-custom-range-calendar | part-3-templates/legal-template/00-about.md | changes | seed and gap row; the PM answer is carried into its sentence | t.01, t.02 |
| legal-template.x.one-day-range | part-3-templates/legal-template/00-about.md | reads | added by reader: the rule's new example, which states the one-day form; the book change note names it | t.01 |
| legal-review-table.r.last-updated-buckets-and-the-custom-range | part-10-review-tables/legal-review-table/00-about.md | changes | added by reader: it uses this calendar, so the same one-day form holds there; the Review tables list has no code yet | t.01 |
| legal-review-table.x.one-day | part-10-review-tables/legal-review-table/00-about.md | reads | added by reader: the shared rule's new example for the one-day form; the book change note names it | t.01 |
| screen.templates-list.filter-last-updated | screens/part-3-templates.md | reads | added by reader: the chip whose words the change is about; its words stay "Last updated, or the window or range picked (3–17 Nov)" | t.02 |
| screen.templates-range-calendar.apply | screens/part-3-templates.md | reads | added by reader: Apply is what sets the range the chip then reads | t.02 |
| dec.2026-12-02.a-one-day-range-reads-its-day | decisions/dec.2026-12-02.a-one-day-range-reads-its-day.md | reads | added by reader: the decision page the PM answer becomes, which both rules now name; the book change note names it | t.01 |
| proof.list-a-one-day-range-reads-its-day | proofs.md | reads | added by reader: the proof row for the one-day form, added in the same change; the book change note names it | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/listModel.ts | n/a | n/a | yes | `rangeLabel(v)` splits the stored `range:<from>:<to>` and builds the chip's words from the two local days; it is the one place the range's words are made |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The label joins the two ends, so a range whose start and end are the same day read "1–1 Dec" on the chip, in the Last updated menu and on the filter button, and the book named only the two-day form. | legal-template.r.the-custom-range-calendar | fe:clavia/templates/list/listModel.ts "${A.getDate()}–${B.getDate()} ${MONTHS[B.getMonth()]}" | no |
| t.02 | `rangeLabel` is the only maker of the range's words: `choicesFrom` labels the menu row with it and `choiceLabel` (through `filterButtonLabel`) labels the chip and the filter button with it, and the calendar's own line under it comes from RangeCalendar's `line`. | legal-template.r.the-custom-range-calendar | fe:clavia/templates/list/listModel.ts "if (key === 'updated') return isRange(value) ? rangeLabel(value) : value" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the range is kept in the address as `range:<from>:<to>`, read by `fromSearch`/`toSearch`; nothing else stores it | 0 |
| used-by | grep rangeLabel in app/src: the list model's own two call sites and the Repository's own label of the same name | 0 |
| history | a filter's words are not written to any history, audit or activity row | 0 |
| timer | no timer or scheduled job reads a range's words | 0 |
| shared-code | `rangeLabel` in fe:clavia/templates/list/listModel.ts is the Templates list's own; fe:data/repository.ts and fe:clavia/repository/repositoryView.ts hold the Repository's own two-end label, a different rule | 0 |
| copy | a template's Clone copies no filter and no words | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template.r.the-custom-range-calendar | the filter shows a range as "3–17 Nov", and says nothing about a range of one day | the label joins both ends, so a one-day range reads "1–1 Dec" | missing-in-book |

## 7. Already true?
Answer: no
- t.01: the one-day form is not what the code does today.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The Repository's End date chip has its own rule and its own two-end label (legal-repository-document.r.a-custom-range-includes-both-ends, fe:data/repository.ts "rangeLabel"); the PM answer on LB-1780 names the Templates calendar and the Review tables list, not the Repository's, so its one-day form is left as its own rule says and is not changed here | no | t.01 |
