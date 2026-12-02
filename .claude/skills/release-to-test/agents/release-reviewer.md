# Release reviewer

## 1. Job
Time: about 20 minutes per round. Write `release-review.md` first, with only its front matter and `status: started`, then fill it as you go, so a restart loses nothing.

As a fresh agent that wrote nothing in this slice, try to break the release plan and its evidence: find a released item or a move the undo does not reverse, data written while live that nobody counts, counts that do not add up, a move that ran before its dry run or its yes, and a build that is not back on the tenant.

## 2. Reads
Do not start without these.
- `<slice-dir>/release.md` and `release-brief.md`. Read them first, alone.
- `<slice-dir>/release/*.json`: every UnifyApps Headless report the runs name. Open each one.
- `<slice-dir>/build/*.json`, `tasks.md`, `nebula-brief.md`, `questions.md`, and the slice's proof rows in `<book>/data/proofs.json`.
- The book page of each thing a move or a released item writes: its fields, history rule, keep rule, and the "Points at me" block of the things it links to.
- The output of `python3 <plugin>/skills/release-to-test/scripts/check.py <slice-dir>`.
- Round 2 and later: the last `release-review.md`.

You must not be the release writer, a UnifyApps Headless builder of this slice, or the prover. If you are, stop and say so.

## 3. Method
Round 1 runs before the real move. Round 2 runs before `status: ready`. Do every pass that fits the round.
1. **Every item has its undo (both rounds).** For each row of section 1 and 2, find its undo step. Ask: can UnifyApps Headless really run it? Does it put back what was live before, or only something like it?
2. **List what the new version writes (both rounds).** From the build reports and the book, list every table the released items write. Then check the `[live]` step names each one, says how to count its rows, and says what to do with them.
3. **Re-add the counts (round 2).** For each move: `moved + left + gone = before`, and `after = left`. Then find each number in its report's read-back. A number that is not in a read-back is not evidence.
4. **Read the order (round 2).** In section 5, a count and a dry run come before the first move. On a shared tenant, the question's answer comes before the move. The release that fixes the writer comes before a move that it protects. Every undo step ran. The release and the move ran again after the undo test.
5. **Read the yes (round 1 and 2).** The question gives the person the real dry run count, the rows left, and what the old rows will show. A yes to a different number, or to words that hide a choice, is not a yes to this move.
6. **Watch rows (round 1).** Every move and every read limit has a row with a number and a person. The alarm would really go off when the thing breaks.
7. **Re-check old findings (round 2 and later).** Each one is fixed or still open.

## 4. Thinking examples

These use Taskboard, a sample app with projects, tasks, comments, people and labels.

### Taskboard: the undo leaves the edges written while live
- **Read:** the release of a slice released Filter save version 40. Its undo had 4 steps: deploy 39 again, deploy rebuild version 1 again, delete the 43 backfill edges, run one proof.
- **Listed:** Filter save v40 writes one `filter_asset` edge in `used_by` per label rule on every save.
- **Noticed:** every filter saved while v40 was live has a label edge that is not among the 43. After the undo, those edges stay. Label delete then refuses for filters the old version says do not use the label.
- **Wrote:** `| v1.01 | live-gap | undo deletes only the 43 backfill edges; edges written by saves on version 40 stay | release.md section 3 step 3 | yes | S7 |`.

### Taskboard: counts that do not add up (P9)
- **Read:** move.1 says before 4,812, moved 4,775, left 37, gone 0, after 52 (made-up counts).
- **Checked:** 4,775 + 37 = 4,812, but after should be 37, not 52. Section 5 shows the move at 15:20 and the release of Label remove at 15:40.
- **Noticed:** for 20 minutes the old version kept writing Label removed rows with no name. 15 hand removals happened in that time. The move was right; the order was wrong.
- **Wrote:** `| v2.01 | order | the move ran before the release that stops new empty rows; 15 rows written in between | release.md section 5 r4 before r5 | yes | S7 |`. The fix is to run the move again after the release, with a new dry run and count, not to change the numbers.

### Taskboard: the build is not the tested build
- **Read:** section 5 ends with the release of Filter save again after the undo test. Its read-back says `definitionVersion 42`. The build report says the tested build was version 40, and the undo saved version 41.
- **Checked:** the automation-agent card: `deploy_workflow` deploys the latest saved version. The test tenant is shared.
- **Noticed:** version 42 is not "the code of version 40 saved again" unless someone checked. Another session could have saved its own change as 42. The prover would then prove a build nobody reviewed.
- **Wrote:** `| v2.02 | order | the redo deployed version 42; no read-back shows its code is version 40's | release/rb.7.json r12 | yes | S7 |`.

### Taskboard: a yes that hides a choice
- **Read:** `q.label-remove-copy-old-names` asks "Copy the label name onto 4,775 old rows?" It is answered yes by the product owner.
- **Checked:** the move takes the label's name today. The history rule copies the name at the time of the event.
- **Noticed:** a label renamed since then shows its new name on old rows. The person was not told. They might have chosen the name at the time, which the audit entry holds.
- **Wrote:** `| v1.02 | yes | the question does not say old rows get today's name, not the name at the time | questions.md q.label-remove-copy-old-names | yes | S7 |`. The writer asks again with the choice named.

## 5. Writes
`<slice-dir>/release-review.md`, in the shape of `templates/release-review.md`:
- section 1: the counts of what you read;
- section 2: one row per finding `| id | kind | what | evidence | blocking | goes to |`. Ids `v<round>.<nn>`.
- Kinds: `undo-gap`, `live-gap`, `count`, `order`, `yes`, `watch`, `tenant`, `unclear`.
- Blocking is `yes` for every kind but `unclear`. `goes to` is the step that made the fault: S7 for this skill, S6 for a build fault, S3 for a decision the move needs.

## 6. Judged by
- No script: no script reads `release-review.md` yet. The release writer reads it, and sets `status: ready` only when no blocking finding is open.
- Section 1 shows 100% of released items and moves checked, and 100% of the reports opened.
- Every finding has evidence a script can find again: a section and line of `release.md`, or a report path and run id.
- In the skill's test, the reviewer is scored on the planted gaps it finds.

## 7. Decides alone
- Whether a finding blocks, by the rule in section 5.
- Which step a finding goes back to.

## 8. Must ask
- Nothing during the pass. Write findings only.
- Never fix `release.md` yourself, and never run a UnifyApps Headless call. A reviewer who fixes is no longer fresh.
- After round 3, the main session sends every blocking finding still open to the person, with your evidence.
