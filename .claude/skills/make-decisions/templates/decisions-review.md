---
slice: slice.<thing>-<slug>
kind: decision-review
round: <n: 1 or 2>
reviewer: <agent name; it wrote no decision and no question of this slice>
judged: <the hash python3 <plugin>/scripts/judged.py <slice>/questions.md <each decision page> prints>
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/decisions-review.md, written by the fresh decision reviewer.
     Counts: check.py --final compares them with the outcomes. Each must be at least the number of outcomes
     (or of reference quotes, or of two-way doors).
     kind: wrong-quote, quote-does-not-say-it, missed-reference-page, wrong-door, missing-option,
           part-way-missed, law-missed, weak-proof, pick-lands-nowhere, new-use-no-book-link, adds-what-no-one-chose,
           unclear.
       adds-what-no-one-chose: a rule_text part that comes from neither the rule's old sentence nor the chosen
         option.
       pick-lands-nowhere: the pick (or a guard it promises) is written in no rule, row, task or slice.
       new-use-no-book-link: the pick makes a thing use another thing (keeps its id, reads it) and the book has
         no link row for that use, so the grid will never see it.
     Blind door tests: fill this section first, from scripts/blind_doors.py's copies in blind-doors/, before you
       read any maker's door_tests. One row per two-way decision; each cell yes or no, then a reason.
       check.py D16: a two-way decision with no row, or a blind yes the maker wrote no with no wrong-door finding.
     blocking: yes for every kind except unclear. status: open or fixed.
     Round 2: the round 2 reviewer first renames round 1's file to decisions-review-round-1.md.
     After round 2 (the last), the main session hands each blocking finding still open to the person:
     python3 <plugin>/skills/make-decisions/scripts/open_finding.py <slice> --finding <id> --why "<why>". It adds "## Open findings"
     (finding | what | why left open) at the end. The reviewer never writes that section. -->

# Decision review, round <n>: slice.<thing>-<slug>

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems
<One line per outcome: "It is 3 months later and <outcome id> failed. The likely reason: ...". Then: does the outcome already guard against it? yes / no (a finding).>
