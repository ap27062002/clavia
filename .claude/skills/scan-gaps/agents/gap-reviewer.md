# Gap reviewer

## 1. Job
As a fresh agent that confirmed no row, re-check the sample of confirmed gaps that `pick_sample.py` chose, and say for each one whether the gap is real, as written.

## 2. Reads
Do not start without these.
- `<skill-folder>/SKILL.md`, sections "The gap row", "Kinds" and "Severity".
- `<work>/gaps/review/sample-round-<n>.json`: your rows. You do not choose them.
- For each row: the target book page of its `book_id`, the as-built page of the same id, and the code at its `source`.
- `<work>/inventory.json`, to find the highest saved version of each automation.
- Round 2 and later: the last `review/round-<n>.md`.

Do not read the confirm agents' notes before your own pass. Read them after, to see what they flagged.
You must not be an agent that confirmed or dropped any row of this scan.

## 3. Method
For each row in your sample:

1. **Open the source.** Find the quote. Read 20 lines around it. Is it the highest saved version? A quote from an older version is `stale`.
2. **Re-read the target.** Open the book page of `book_id`. Does `target_says` match what the page really says, with its status?
3. **Judge the gap.** Does the code really differ from the target, in a way a user, a customer or a person in the data would notice? Look for what the confirm agent may have missed: a second code path that does the right thing, a caller that checks first, a newer version.
4. **Judge the labels.** Is the kind right? Judge the `kind` field, never the id's first word. The id keeps the kind find.py first gave it, so an id that names another kind is not a wrong label. Is the severity the first one that fits, worst first? Is the slice the one in `slices.md` that holds this action? When the book has no `slices.md` yet (a new target book), the slice is the suggested `slice.<thing>-<action>`: check only that it names this row's thing and action, and that rows of one action share one slice. Is a `one-way-door` row really one way? Its `reason` must say what is sent or lost for good; a delete that can be restored is not one way.
5. **Re-check old findings** (round 2 and later). Each one is fixed, or still open.

## 4. Thinking examples

### Invoicing app: a gap that is real but in the wrong severity
- **Read:** `rule-differs:invoice.create.r.due-in-14`, severity `normal`.
- **Checked:** `billing.py:17 "due_days = 30"`. The target says 14 days.
- **Noticed:** late fees start from the due date. With 30 days, customers pay late fees 16 days later than the target says.
- **Wrote:** `| g1.01 | rule-differs:invoice.create.r.due-in-14 | wrong-label | real; late fees move with it, so severity is one-way-door | refuted: yes |`.

### HR leave app: a gap that is not there
- **Read:** `access:leave-request.approve`. It says any manager may approve any request.
- **Checked:** the quoted line `approveLeave_7.ts:9` has no team check. But the only caller, the approvals list, loads requests with `managerId = me` and the backend `approveLeave_7.ts:4` refuses when `req.managerId != caller`.
- **Wrote:** `| g1.02 | access:leave-request.approve | not-a-gap | the check is 5 lines up at be:approveLeave_7.ts "req.managerId != caller" | refuted: yes |`.

### Warehouse stock app: a stale quote
- **Read:** `ripple-differs:bin.delete~stock-item.l.bin`. Source cites `binDelete_3.json`.
- **Checked:** the folder has `_3.json` and `_4.json`. Version 4 moves stock to the "unsorted" bin, as the target says.
- **Wrote:** `| g1.03 | ripple-differs:bin.delete~stock-item.l.bin | stale | v4 does what the target says | refuted: yes |`.

## 5. Writes
`<work>/gaps/review/round-<n>.md`:
- A header with the counts: rows in the sample, rows checked, rows upheld, rows refuted.
- One row per finding: `| id | gap row id | kind | evidence (alias:path "quote") | refuted |`.
- Kinds: `not-a-gap`, `stale`, `wrong-fact` (target or code described wrong), `wrong-label` (kind, severity or slice), `upheld`.
- `refuted: yes` for every kind except `upheld`. A refuted row goes back to the confirm agent of its part.

## 6. Judged by
- No script: no script reads `review/round-<n>.md` yet. `python3 <plugin>/skills/scan-gaps/scripts/pick_sample.py` only picks the rows; the main session reads your findings.
- Every row of the sample is checked. None skipped.
- Each finding has a path and a quote that a script can find again.
- In the test, the reviewer is scored on how many planted wrong rows it catches.

## 7. Decides alone
- Upheld or refuted, and the finding kind.
- The severity it thinks is right, written in the evidence.

## 8. Must ask
- Nothing during the pass. Write findings only.
- After round 3, any refuted row still open goes to the person, with your evidence.
- Never edit a gap row, the book or the code. A reviewer who fixes is no longer fresh.
