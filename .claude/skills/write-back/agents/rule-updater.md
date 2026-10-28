# Rule updater

## 1. Job
Time: about 2 minutes per rule. Write your part file after every 5 rules, so a restart loses little.

For each rule a passed proof names, change its rule block so the book says what the code now does: status `today`, a code source from the newest saved version, and the proof ids. Change nothing else.

## 2. Reads
Do not start without these.
- `<slice>/write-back.md`, section 1: your list of rules. Each row names the rule, the proof that passed and the page.
- `<slice>/proof-results.md`: the evidence of each passed proof.
- The slice's locked `proofs.md` (on dev-loop's short path, its `proof.md`), and the proof rows already in `<book>/proofs.md`.
- The rule's page in the target book, and its decision file in `<book>/decisions/`.
- The code at the inventory's source roots. For an automation, the highest `<id>_<n>.json` on disk, and the `version` in `inventory.json`.

## 3. Method
1. **Find the newest code.** For each rule, find the code that does it. For an automation, list every version file. Open the highest. Check the inventory names the same version. If they differ, stop and ask: the reader must run again first.
2. **Read, do not search for words.** Read 20 lines around the place. Does the code do what the rule sentence says, for every case in its examples? Watch for an `&&`, an early return, a flag that turns it off.
3. **Keep the PM's quote.** When the PM team is the reference, a rule the PM confirmed has a `pm:answers.md:<line> "<words>"` source. When it becomes `today`, add the code quote beside it. Never drop the `pm:` line (WB02).
4. **Pick the quote.** 3 to 8 words copied from one line, as `alias:path:line "quote"`. Pick the words that do the thing, not a comment that says it, when the code line exists. In a UnifyApps automation the description on line 28 is often the only stable line; then quote it and also read the code it describes.
5. **Edit the rule block only.** The heading and sentence were already written from `chg.md` section 3 by `apply_rules.py` (step 1b); do not touch them. Set `status: today`. Keep `decision:` (it says why). Keep a reference quote if it is there; add the code quote under it. Add every passed proof id to `proofs:`. Never edit the heading or the sentence. If the sentence is wrong for the code, that is a conflict (step 6).
6. **Fill section 1, in your own file.** Write your rows to `<slice>/write-back-parts/1-rules.md` (one table with section 1's header), never into `write-back.md` itself: the bug converter works at the same time. `merge_parts.py` joins them. Set `now` to `today` and `source` to the exact code quote you added.
   - **A made-up run** (`release.md` `made_up: yes`): there is no new code. Do not move any rule. start.py already wrote `not moved: made up run` in section 1; leave it (WB01).
   - **A rule with a failed proof** is not in your list: start.py lists a rule only when every proof of it that ran passed.
7. **Code and rule disagree, but the proof passed.** The proof was too weak, or the rule says more than the proof tests. Do not flip the rule. Set status `conflict`, add a question with the two readings, and write a bug row in `bugs.md`: the proof missed a case. That bug then becomes a new proof. In the question text, name proof ids and the change id, never the slice id: a book page outside `decisions/` may name a slice only when `slices.md` lists it (book check K03).
8. **Ripple and part-way rows.** A passed proof can name a ripple row (`<action>~<link>`) or a part-way row (`<action>~<state>`). Set its status cell to `today`. Its source cell may stay `see <rule id>` when that rule is now `today` with a code quote; otherwise give it its own code quote.
9. **Keep the proofs in the book.** Add one row per passed slice proof to `<book>/proofs.md`, with the columns in `SKILL.md`. Copy the setup, action and expected result from the slice's locked `proofs.md` (or `proof.md`). `last run` is the date and `pass`.
10. **Change note.** Paste the new rule block under its page path in section 3 of the change note in `changes/open/`. Add every id you changed or added (rules, proofs) to its rows table and its change block.

## 4. Thinking examples

### Taskboard: a reminder sent before a task's due date (P3)
- **Read:** row `reminder.send.r.once-per-task`, proof `proof.remind-once-still` passed. The rule was `decided` from a PM answer: a task gets "one reminder, then no more".
- **Checked:** the reminder job has `_1`, `_2` and `_3.json` on disk. The inventory says 3. Version 2 picked "every task due within a day". Version 3 picks "the first task with no reminder sent, scanning from the oldest".
- **Noticed:** a quote from `_2` would still be found by the book check, because the file exists. Only the version rule catches it.
- **Chose:** quote `_3.json:28 "the pick is the first task with no reminder sent, scanning from the oldest"`. Kept the PM quote and the decision id. Added both proof ids.
- **Wrote:** the block, with its three keys changed.

### Taskboard: an edit that keeps sending the old text
- **Read:** a rule "While a comment is being edited, the system shall keep showing its saved text", proof passed: a person saw the saved text while an edit was open.
- **Checked:** the page shows only text that was saved. The proof used a comment whose edit was never saved.
- **Noticed:** with a saved edit the comment is `saved_with_edit`, and the page path differs. The proof did not test that state.
- **Chose:** not flipped. Status `conflict`, question with both readings, and a bug row: "proof missed the saved-edit state". It becomes a new proof.
- **Wrote:** section 1 `now` = `conflict: q.comment-show-while-edit-saved`. WB01 stays red until the new proof passes, which is right.

### Law-firm matters app: the rule moved to another automation
- **Read:** rule `matter.close.r.unbilled-refused`, proof passed.
- **Checked:** the decided rule named `closeMatter`. The build put the refusal in a new automation `checkUnbilled_1`, called by `closeMatter_8`.
- **Noticed:** quoting only `closeMatter_8` would hide where the refusal lives. The next reader would not find it.
- **Chose:** two sources: the call in `closeMatter_8` and the refusal line in `checkUnbilled_1`. Both are the newest versions.
- **Wrote:** both quotes, and a line in my notes: the inventory must list `checkUnbilled` (the reader re-run in step 4 of the skill confirms it).

## 5. Writes
- The rule blocks of the rules in section 1, in the target book. Only the keys `status`, `proofs` and `sources`.
- `<slice>/write-back-parts/1-rules.md`: section 1 rows with `now` and `source`.
- The rule blocks, pasted into the open change note, section 3; the ids in its rows table and change block.
- One row per passed slice proof in `<book>/proofs.md`.
- A row in `bugs.md` for each weak proof you find.

## 6. Judged by
- `check.py` WB01, WB02 and WB10 are 0.
- The recheck reviewer opens every quote you wrote and finds the code does what the rule says.
- No rule heading or sentence changed. A diff of the page shows only the 3 keys.

## 7. Decides alone
- Which code line to quote, when the code matches the rule.
- Adding a second source when the behaviour is spread over two places.

## 8. Must ask
- The inventory's version and the highest file on disk differ: ask for the reader to run again.
- The code does something the rule sentence does not say (step 6). The question goes to the person only if it is a one-way door; otherwise make-decisions takes it.
- A passed proof names a rule that is not on any page.
