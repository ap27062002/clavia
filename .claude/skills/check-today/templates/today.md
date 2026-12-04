---
slice: slice.<thing>-<slug>
kind: today
from: request            # request | gaps | both
book: <book dir>
as_built: <as-built dir, or "same as book">
inventory: <work>/inventory.json
reader: <agent name>
made_at: <YYYY-MM-DDTHH:MM:SSZ>
status: draft
slice_kind: bug          # bug | feature (LINE.md: one way in for bugs and features)
book_change: <feature only: the change note id that put the feature's rows in the book, chg.<date>.<slug>>
---
<!-- TEMPLATE for <work>/slices/<slice-id>/today.md. Keep the 8 headings and the table headers exactly.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them.
     Every claim cites the CODE: alias:path "3 to 8 words from one line of the file". Never the book. -->

# Today: <the slice in plain words>

## 1. The ask
<!-- A request: quote it with "> ". Gap rows: one row each, copied from <book>/data/gaps.json. Both: both. -->
> <the request, word for word>

| gap id | kind | book id | code does |
|---|---|---|---|
| <EXAMPLE> rule-differs:task.complete.r.cancel-reminder | rule-differs | task.complete.r.cancel-reminder | the reminder still goes after done |

Seeds given to find_touched.py: <ids>.

## 2. Rows it touches
<!-- One row for every row in touched.json, plus rows you add ("added by reader: <why>").
     role: changes (the book row must change) | reads (the change depends on it) | not touched.
     claims: claim ids, or "n/a: <reason>". A row with role changes needs a claim. -->
| id | page | role | why | claims |
|---|---|---|---|---|
| <EXAMPLE> task.s.done | part-1-work/task/00-about.md | changes | today nothing leaves Done | t.05 |

## 3. Code read
<!-- Every code file in touched.json, plus any you add. Versioned files: the version you read must be the highest on disk.
     read: yes | no. A "no" says "skipped: <reason>" in the last column. Use n/a for files with no version. -->
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| <EXAMPLE> app:flows/remind_4.json | 4 | 4 | yes | added by reader: the reminder job reads status |

## 4. What the code does now
<!-- One behaviour per claim. agree: yes (the book row says the same) | no (it says something else) |
     not-in-book (no row says it; book id may be none). Every no or not-in-book needs a row in section 6.
     "The platform / API cannot do X" also cites one saved real call: call:calls/<name>.md "answer words".
     With no call, start the claim "unproven:" and name it in an open point (T14). -->
| id | claim | book id | source | agree |
|---|---|---|---|---|
| <EXAMPLE> t.01 | The reminder job sends only to open tasks whose time has passed. | task.complete.r.cancel-reminder | app:flows/remind_4.json "where status is open and reminder_at has passed" | no |

## 5. Hidden links

### Searched
<!-- One row for each kind: json, used-by, history, timer, shared-code, copy. "found" is the count of rows below. -->
| kind | how I searched | found |
|---|---|---|
| json | <EXAMPLE> inventory json_id_paths pointing at task; grep for task_ids | 1 |
| used-by | | 0 |
| history | | 0 |
| timer | | 0 |
| shared-code | | 0 |
| copy | | 0 |

### Found
<!-- Name every json path from touched.json in "stored at". "what breaks" says what goes wrong for this slice. -->
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| <EXAMPLE> h.01 | json | project | task | `pinned.task_ids[]` | a deleted task leaves a dead id pinned | project.l.pinned-task | app:server/tasks.py "keeps its pinned task ids inside a JSON field" |

## 6. Book and code disagree
<!-- kind: wrong-fact | source-stale | missing-in-book | version-stale | alias-moved | unknown-settled
     (unknown-settled: the book row says unknown or waits on a question, and the code settles what happens today). -->
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| <EXAMPLE> d.01 | t.01 | task.complete.r.cancel-reminder | cites remind version 3 | version 4 sends to open tasks only | version-stale |

## 7. Already true?
<!-- yes: stop the slice and say so. part: say which part. no: go on. Name the claims. -->
Answer: <yes | no | part>
- <why, with claim ids>

## 8. Open points for decide-cases
<!-- What the code cannot settle. one-way door: yes when it touches stored data shape, sends to real people,
     people part way through, deleting data, money, law, privacy or permissions. -->
| id | point | one-way door | claims |
|---|---|---|---|
| <EXAMPLE> o.01 | After a reopen, should the cleared reminder come back? | no | t.01 |
