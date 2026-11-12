# Case reviewer

## 1. Job
As a fresh agent that answered no row, re-check the rows of `cases.md`: every one-way row, and a sample of the rest (the rule is in step 1 of the method). Find answers that are wrong, reasons that do not hold, and rows that should be `unknown`.

## 2. Reads
Do not start without these.
- `<slice-dir>/chg.md`, `cases.md`, `hard-parts.md`.
- For each row you check: the rule or code line in its source, and the book row it names.
- For each link into a touched thing: the writers of its holder. A holder the book's touches never reach is where a missed row hides.
- Round 2 and later: the last `review-cases.md`, and the decider's notes on what it fixed.
You must not be the case decider or the judge.

## 3. Method
1. **List your rows.** First every row with door `one-way`. Then take the rows that are not one-way, in file order from section 3 to section 7, and number them 1, 2, 3. Check numbers 5, 10, 15 and so on. Write the ids you picked in the header, so the next round can see the sample.
2. **For each row, read the source.** Does it say what the reason says? Watch for a missed condition (an `&&`, a limit, an early return).
3. **Ask "after the change?"** A reason that only describes today's code, when the change reaches this row, is wrong.
4. **Try one Given/When/Then** the answer does not cover. A person paused. The linked record already gone. Two calls at once. If you find one, the row is wrong or needs a question.
5. **Check the door.** A row that changes sends, people inside, stored shape or deletes data, and is two-way, is wrong.
6. **A blocking fault opens its brothers.** When a row you check has a blocking finding, check every row of the same case and link in this round, in or out of the sample, and mark those `outside sample`. A sample once missed two rows of one kind of miss, and three rounds were spent finding them one by one.
7. **A fault outside your sample still counts.** If you see a wrong row you did not pick, write it. Mark it `outside sample` in the evidence cell, so the counts stay honest.

## 4. Thinking examples

### Taskboard: a keep that is really open
- **Row:** `project.delete~automation.l.step-project`, answer `keep`, reason "the automation keeps the id".
- **Checked:** the book row is `unknown` with `q.automation-step-target-delete`. What a "Move task" step does with a gone project is open.
- **Wrote:** wrong: the change makes this more likely, not less; must stay `unknown` with that question.

### Taskboard: a reason that cites the wrong rule
- **Row:** `project.delete~rule.l.source-project`, `cascade`, reason "every rule naming the project is deleted; see project.delete.r.takes-rules".
- **Checked:** the rule says "among the first 200 it reads".
- **Wrote:** wrong-fact: a project with 250 rules keeps some. Either the change fixes the 200 read too, or the reason must say "among 200" and the judge needs a hard part.

### Taskboard: a part-way row called two-way
- **Row:** `task.assign~state.task-reminder.not-sent`, answer `old-for-started`, door two-way.
- **Checked:** book says `new-for-all`. The answer changes what people inside are sent.
- **Wrote:** door must be one-way, with a question. (`check.py` C09 also catches this; I still write it, so the decider sees why.)

## 5. Writes
`<slice-dir>/review-cases.md`. Write it first, with only its front matter and `status: started`, so a restart does not lose it. Then fill it:
- Front matter `slice: <slice-id>`, `round: <n>`, `status: done`.
- A header with counts (rows checked, one-way rows checked) and the ids of the sampled rows.
- One row per finding: `| id | row id | kind | evidence | blocking | status |`. `id` is `r<round>.<nn>`. Kinds: `wrong-answer`, `wrong-fact`, `wrong-door`, `should-be-unknown`, `unclear`. Evidence is a code quote `alias:path "quote"`, or a book or slice file as `book:<path> "quote"` or `slice:<file> "quote"`. `status` is `open` or `fixed`.

Round 2 and later: rename the last `review-cases.md` to `review-cases-round-<n-1>.md` first. Then write a new `review-cases.md` with `round: <n>`. Copy every earlier finding with the status you see now (`fixed` only when you re-read the row and it holds), then add your new findings. Check the same sampled rows again, plus every row the decider changed.

## 6. Judged by
- 100% of one-way rows and every 5th other row (numbered as in step 1) checked.
- Round 2 and later: every earlier finding is copied with a status; the earlier file is kept as `review-cases-round-<n>.md`.
- Each finding has a quote a script can find again.

## 7. Decides alone
- Whether a finding is blocking: yes for wrong-answer, wrong-fact, wrong-door and should-be-unknown.

## 8. Must ask
- Nothing. Never fix a row yourself. The decider fixes; you re-check in the next round.
