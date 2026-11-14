---
id: hard-parts.slice.legal-repository-list-end-date-range
kind: hard-parts
slice: slice.legal-repository-list-end-date-range
change: chg.2026-11-14.legal-repository-list-end-date-range
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-list-end-date-range/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-list-end-date-range

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 1 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.range-x-not-in-the-book | with several windows and a custom range ticked, the book gives no way to take the range off alone: only Clear filters or All N, which also untick every window and every other chip | the code adds an × (Remove the range) that no book row names (d.01), so either the book gains a control or the code loses one; a proof written from the book alone would fail the code | book.1 | screen.repository-list.filter-end-date-custom · legal-repository-document.r.a-custom-range-includes-both-ends | screen.repository-list.k.range-taken-off-alone; q.repository-list-range-taken-off-alone | kept |
| hp.a-shaped-but-impossible-day-in-the-address | a shared address with a day that has the right shape but is not a date (from=2026-13-40) passes the address check, so the chip reads "— – —", the calendar opens on a rolled-over month and List is sent a day that does not exist | the range lives in the address and a shared link opens the same list, but the check is only the shape YYYY-MM-DD; formatDay drops the bad month to a blank while the filter still goes to the server | code.1 | fe:data/repository.ts "if (!ISO_DAY.test(from)" · fe:clavia/repository/RepositoryListScreen.tsx "new Date(Number(first.slice(0, 4)), Number(first.slice(5, 7)) - 1, 1)" | proof: an address with from=2026-13-40 opens the list with no range ticked and the chip reading End date | kept |
| hp.today-kept-while-the-tab-stays-open | "today" is taken once, when the list opens, and sent to List; every window, every count and the calendar's mark keep that day for as long as the tab stays open, across midnight | the rule counts from the day the list is opened, so this is right, but a list left open overnight shows yesterday's In the next 90 days and Already passed, and a proof run near midnight or in a far-west time zone must pin the browser date | code.2 | fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)" · legal-repository-document.x.late-evening-in-new-york | proof: the windows count from the day the list was opened, in the browser's own date | kept |
| hp.windows-and-range-or-together | the End date chip must OR its ticked windows with a custom range, while every other filter ANDs; Intake's Due chip takes one window at a time because its read could only AND | this change sends several windows and a range together to List; whether the server ORs them was an open doubt for engineering, and List is not exported here to check | findings.1 | findings:findings.md "Engineering to confirm the read can" | proof: In the next 90 days ticked with a custom range in March lists the documents of both, not only those in both | kept |
| hp.window-edges-off-by-one | the window edges are an off-by-one trap: In the next 90 days ends on day 90 included, Later starts on day 91, Already passed is before today, and today itself is in the 90 days | the edges are worked out only by Legal Repository List on orbit from the today the browser sends; the browser shows only the counts, so only a proof with documents ending on today, day 90 and day 91 shows a wrong edge | reference.1 | pm:request-2026-11-12-repository.md "up to and including 90 days" · pm:request-2026-11-12-repository.md "More than 90 days from today" | proof: a document ending today and one ending on day 90 count under In the next 90 days and one ending on day 91 under Later | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | does not apply: limits.md found no limit line; the list reads 25 a batch as Intake does |
| Abuse | hp.a-shaped-but-impossible-day-in-the-address |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | hp.range-x-not-in-the-book, hp.windows-and-range-or-together |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | does not apply: nobody is part way through a list read; a new read starts from the first batch |
| Different behaviour per kind | hp.window-edges-off-by-one |
| Two things at the same time | does not apply: two people reading the list read the same documents; nothing is written |
| A trigger or timer that runs twice | hp.today-kept-while-the-tab-stays-open |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
