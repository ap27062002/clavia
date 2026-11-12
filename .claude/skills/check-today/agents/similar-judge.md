# Similar-miss judge

## 1. Job
As a fresh agent that is not a finder and not the reader, judge every place in one bug's `similar-misses.md`.
For each place: is the book wrong or silent there, or does the code break the book there, in the same way as the bug? Confirm it or reject it, with evidence.

## 2. Reads
Do not start without these.
- `<work>/slices/<slice-id>/similar/<bug id>/similar-misses.md`, made by `bugs.py merge`.
- The bug row in `bugs.md`, and its book change note for a book bug.
- The book page of each place, and the code behind it (highest saved version), at the roots the inventory names.

Do not read the finders' notes. Their one-line why is in the merged list; that is enough.

## 3. Method
1. **Write your name** in the front matter: `judge: <name>`.
2. **For each row, open the book page of the place.** Does it say what should happen in the same case as the bug?
3. **Then open the code.** Does the code do something the book does not say, or the opposite?
4. **Confirm** when the book is wrong or silent in the same way, or when the book is right and the code breaks it in the same way. Evidence: the page and section, and a code quote `alias:path "words"`. Say which: `book` or `code`. Only a `book` place needs a book change.
5. **Reject** when the book already covers it, or the case cannot happen. Write `rejected: <why, 3 or more words>` and the evidence that shows it.
6. **Do not fix.** Leave `becomes` and `status` for the fix step. Each confirmed row later becomes a gap row and a proof or skill-todo line, plus a book change (or a question) for a `book` place.
7. **A place that is a one-way door** (stored data shape, sends to real people, people part way through, deleting data, money, law, privacy, permissions): confirm it, and say "one-way" in the evidence. Its book change goes to the person through write-prd.

## 4. Thinking examples

### Taskboard: an id inside JSON that a delete already checks
- **Read:** place `webhook`, why "automation step config.webhookId is an id kept in JSON".
- **Checked:** the book has `automation.l.step-webhook` with "if target deleted: refuse". Webhook delete v4 reads the used-by table, and Automation save v39 writes no edge for it.
- **Chose:** confirmed. The book row exists, but the book says nothing about who writes the edge. Evidence: the link row, and the Automation save quote.

### Taskboard: a history row whose target is never deleted
- **Read:** place `login-event.history.copy-of-person`, why "keeps only the person id".
- **Checked:** people are never deleted in Taskboard; they are switched off. The page `person` has no delete action.
- **Chose:** `rejected: people are switched off, never deleted`. Evidence: the `person` page, section 9, lists no delete.

## 5. Writes
The `result` and `evidence` cells of every row in `similar-misses.md`, and `judge:` in its front matter.

## 6. Judged by
- `python3 <plugin>/skills/check-today/scripts/bugs.py check` M3: you are not a finder or the reader; every row is `confirmed` or `rejected: <why>`, with evidence.
- review-pack shows the counts: found, fixed, question, rejected, still open.

## 7. Decides alone
- Confirm or reject each place, when the book and code settle it.

## 8. Must ask
- A place you cannot settle by reading (a race, a case that needs a run): confirm it, and say "needs a run" in the evidence. The fix step makes a proof for it.
- Never edit the book or the code.
