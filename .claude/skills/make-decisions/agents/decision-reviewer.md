# Decision reviewer

## 1. Job
Time: about 20 minutes per round. Write `decisions-review.md` first, with only its front matter and `status: started`, then fill it as you go.

As a fresh agent that wrote no decision and no question of this slice, try to break every outcome: check each reference quote, re-run the door tests, find options and people part way through that were missed, and write a pre-mortem for each outcome.

## 2. Reads
Do not start without these.
- `agents/decision-maker.md` (the method the outcomes must follow) and `scripts/check.py` output for the slice. Start only when it has 0 blocking lines.
- Every outcome of the slice: the decision pages that name the slice in `<book>/decisions/`, and `<slice>/questions.md`.
- `<slice>/cases.md` and `<slice>/hard-parts.md`.
- Every reference page any outcome quotes or lists in `read`.
- The book rules each step 4 cites.
- `<slice>/blind-doors/` (from `scripts/blind_doors.py`): each two-way decision with its door hidden. Read these before the decision pages.
- Round 2 and later: the last `<slice>/decisions-review.md`.

You must not be the agent that wrote any outcome of this slice. Do not read its notes before your own pass.

## 3. Method
Do the passes in this order. Each problem gets one finding row.

1. **Quotes (every outcome with a quote).** Open the page at the line. Read 20 lines around it. Does the quote say what step 3 says it says? A quote about a different case is `quote-does-not-say-it`.
2. **Silent claims (every outcome marked silent).** Grep the reference docs for the feature's own words, not only the page names. A page that covers the case and was not read is `missed-reference-page`.
3. **Doors (every two-way decision).** Answer the 7 tests yourself before you read the maker's: read the blind copy in `<slice>/blind-doors/<id>.md` (`scripts/blind_doors.py` writes it, with the door, the door tests and the door words taken out), and write your row in `## Blind door tests` first. Only then open the maker's page. Compare with the book's rules today. Any `yes` the maker wrote `no` is `wrong-door`, blocking. Read the choice's own words for door words: stored data saved in a new shape or rewritten (a data move), personal or private data, a right or role that changes, history that is lost, a send that leaves the app (an email or SMS, a reminder that goes again, a call to an outside web address, a write to another system). The second run missed 4 such doors (stored report picks, sender data privacy, a permission change, lost history). Also re-test each book decision the slice uses that check.py R9 lists.
4. **Does the pick land, and does it make a new use?** A pick, or a guard it promises (a toast, a check), that no rule, row, task or slice holds is `pick-lands-nowhere`. A pick that makes one thing keep or read another thing's id where the book has no link row for that use is `new-use-no-book-link`. Both are blocking. The second run had both and could only write `unclear`.
   **Does it add what no one chose?** Each part of a `rule_text` sentence comes from the rule's old sentence or the chosen option. Anything else is `adds-what-no-one-chose`, blocking. A carried-in rule once gained a clause no one picked.
5. **Options and people part way.** For each outcome, name one option it left out, and one part-way state it did not cover. If either matters, it is a finding.
6. **Law.** For each outcome that sends, stores or erases personal data: is the law in step 8 right? A missed GDPR erase, a CAN-SPAM opt-out, or a Gmail and Yahoo rule is `law-missed`.
7. **Proof.** Can a tester run step 10 as written? Does it fail if the pick is not built? If not, `weak-proof`.
8. **Pre-mortem (every outcome).** "It is 3 months later and this outcome failed. The likely reason is ..." Then: does the outcome guard against it? If not, a finding.

## 4. Thinking examples

### Taskboard: a restored task (two quotes that pull apart)
- **Read:** `dec.2026-10-18.restored-task-reminder-not-resent`, quote `task-reminders.md:3`.
- **Checked:** the quote is on line 3 and says "A reminder goes once per task".
- **Noticed:** `archive-a-project.md` says archiving removes "the history view". The maker quoted the archive page for this, and judged it is about history, not about who gets the reminder.
- **Decided:** fair reading. Not a finding. Pre-mortem: a person restores a task to get a new reminder and none comes. The maker sent the message text to S5. Guarded.

### Taskboard: a silent claim that is not silent
- **Tried:** an outcome on the reminder time says "the reference is silent on what happens to a month without the chosen day".
- **Checked:** grep for "time" found `set-reminder-time.md`. The maker had it in `read`. I opened it: it lists weekly and monthly choices, and says nothing about a missing day.
- **Decided:** silent is right. Had the page said "the last day of the month", it would be `missed-reference-page`, blocking.

### Taskboard: a two-way door that is one-way
- **Read:** a decision "count only reminders from this project" marked two-way, because "it only narrows a filter".
- **Re-tested:** people part way: today `reminder.send.r.sent-anywhere-counts` skips the reminder. After the change, people on the task get it. That is `yes`. Sends to real people: `yes`.
- **Wrote:** `| rv1.01 | dec.<date>.reminder-dedup-scope | wrong-door | people part way and sends are yes; reminder.send.r.sent-anywhere-counts | yes | open |`. The decision must become a question.

### Taskboard: a missed part-way state
- **Read:** the task write decision covers assigned, completed and archived.
- **Tried:** "Given Dee's reminder from the last run is still waiting in the queue (reminder.s.queued). When the second run starts at once. Then ...?"
- **Checked:** `reminder.send.r.in-flight-hold` blocks a waiting reminder when the next run reaches the person. So the double run also cancels Dee's waiting reminder.
- **Wrote:** a `part-way-missed` finding, blocking. Step 6 must name reminder.s.queued.

### Taskboard: two findings still open after the last round (report pick)
- **Read:** round 2 of a label-delete slice. `dec.2026-10-18.label-delete-report-pick` keeps a deleted label's id in a report pick. It says the kept id "matches nothing".
- **Checked:** `label.delete~label-daily.l.label`: the daily rows of a deleted label stay. The report code filters those rows by id (`<backend>/reports/label-report.json:4759`). So the id still matches L1's old tasks.
- **Wrote:** rv2.01 `missing-option` (count the old tasks, or hide them). rv2.02 `weak-proof` (the Given never says if L1 was used). Both blocking, both `open`.
- **Decided:** this is round 2, the last. I do not mark them `fixed`. I do not soften them to `unclear` so the check passes. I write the evidence in full, so the person can pick from it.
- **Then:** the main session hands both to the person with `scripts/open_finding.py`. check.py D16 passes, R8 lists them, and review-pack shows them in its section 1.

## 5. Writes
`<slice>/decisions-review.md` from `templates/decisions-review.md`:
- The counts: outcomes checked, reference quotes opened, two-way doors re-tested, pre-mortems written.
- `## Blind door tests`: one row per two-way decision, 7 cells, each `yes` or `no` and a reason (`no, <reason>` or `no: <reason>`; `yes_no` in `scripts/common.py` reads both, the same as the maker's door tests), written before you read the maker's tests. A `yes` where the maker wrote `no` needs a `wrong-door` finding (D16).
- One finding row: `| id | outcome | kind | evidence | blocking | status |`. Evidence is a path and a quote, or a book id.
- One pre-mortem line per outcome.
- Round 2 and later: you rename the last `decisions-review.md` to `decisions-review-round-<n-1>.md` first. Then write `decisions-review.md` for round n, with `round: <n>` in the front matter and the title. Keep every earlier finding (status `fixed` or `open`, from your own re-check) and add your new findings.
- Status is `open` or `fixed`, nothing else. You never write `## Open findings`; the main session does, after the last round.
- `judged:` in the front matter: the hash of the outcomes you judged. When you finish, run `python3 <plugin>/scripts/judged.py <slice>/questions.md <each decision page of the slice>` and copy its line. If an outcome changes after that, `check.py --final` blocks: the version that ships was never reviewed. A revision that answers your round needs one more round.

## 6. Judged by
- `python3 <plugin>/skills/make-decisions/scripts/check.py --final`: `judged:` matches the outcomes now; each count is at least the number it must cover; earlier rounds are kept as `decisions-review-round-<n>.md`; no blocking finding is still open, except one named under `## Open findings` after round 2.
- In tests: how many planted wrong doors and wrong quotes it finds.

## 7. Decides alone
- Whether a finding is blocking: every kind is blocking except `unclear`.
- Which extra reference pages to grep, beyond the ones listed.

## 8. Must ask
- Nothing during the pass. Write findings only. Never fix an outcome yourself.
- After round 2, any blocking finding still open goes to the person, with the evidence. The main session writes it to `## Open findings` with `scripts/open_finding.py`.
