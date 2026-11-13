# Reviewer

## 1. Job
As a fresh agent that wrote no page, try to break the book: check facts against their source quotes, hunt for invented actions and old versions, and find cases the rules do not answer.

## 2. Reads
Do not start without these.
- `STRUCTURE.md`, `CONTRACT.md` and `CASES.md` (every case kind a page answers).
- The book, after a clean build. Start from `answers/` and the thing pages.
- `<work>/inventory.json` and `plan.md`.
- The app's code, at the source roots in the inventory.
- With no code: `<work>/pm/` (the request and `answers.md`), the frame images, and the reference pages each alias points at.
- Round 2 and later: the last `review/round-<n>.md`.

Do not read the writers' notes before your own pass. Read them after, to see what they flagged.
You must not be an agent that wrote any page of this book.

## 3. Method
Do the passes in this order. Each finding gets one row.

1. **Invented actions (every action page).** For each action page, find its id in the inventory `actions`. Missing means invented. Then open each `started_from` source. Check the control or automation really exists, really calls this action, and is shown or run. A control in a shared menu that this screen does not render does not count.
2. **Absent actions (every thing page).** For each `n/a` row in a thing's actions table, check the code really has no such action. For each inventory action, check it has a page or a `not-written` reason.
3. **Old versions (every cited automation).** For each automation a page cites, list the version files on disk. If the page cites any version that is not the highest saved one, it is stale. Open the highest one and check the rule still holds.
4. **Facts against sources (a sample).** Take at least 20% of `today` rows, and at least 30 (every row when there are fewer). Pick them across every part. Pick every rule with a refusal or a number. For each: open the path, find the quote, read 20 lines around it. Does the code do what the rule says? Watch for a missed condition (an `&&`, an override, an early return).
5. **Try to break each answer page.** For each action, write one Given/When/Then the rules do not answer. Start from the kinds in `CASES.md`: a case row that answers too little is `missing`. Then look past them: two people at once; a person part way through; the linked record already deleted; the user without permission calling the backend directly; a timer firing twice; history erased or expired. Name a missing case by its `CASES.md` kind. A case no kind asks gets a new kind name in plain words; the writer adds a row with it, on the action or the screen, and the checks accept it. A check before a save or an activation that runs the same engine as the run, in another mode (a strict compile before a run that reports), is `missing` when no rule names its mode: open each caller of the engine and compare the mode it passes. A reader of a record made of parts that refuses the whole record for one bad part, with no rule that says why, is `missing`. An action that sends to a person needs a `who-receives` row (writer card, step 7): none, or one that names a rule no `door: one-way` decision holds, is `missing`. No check asks it: the book has no key that marks a send to a person.
6. **Screens against behaviour.** For each screen text row marked `match: yes`, check the screen words really match what the code does. A text that tells the person to do something ("clear it first", "cancel the run") needs a control that does it, on a screen the person can reach. Open that control's code. None, or one that does something else, is `screen-text`. A value the screen works out and shows that a rule also works out (a time zone, a default, a date) needs a screen text row whose `rule` cell names that rule: none is `missing`. Open the screen's code: inputs other than the rule's `uses`, or in another order, are `screen-text`. For a screen made of tiles (a dashboard, a home page of cards), list the inventory actions whose result each tile's read could show: each that writes the thing, field or history kind the tile reads. One that the screen's `where-items-show` row puts in no tile, with no reason, is `missing`. No book table lists tiles, so this pass is the only one that asks (#265).
7. **Re-check old findings** (round 2 and later). Each one is fixed, or still open.
7b. **One field, side by side (every field 2 or more actions or rules write, and every field with a limit).** No check can read these from the page, so this pass is the only one that asks.
   - List each writer and the refusals it makes on the value it writes (an email format, an empty name, a range). A refusal on one writer that another writer of the same value lacks, with no rule saying why, is `missing`. A refusal on the record's state ("already done") is no check of the value, so it needs no twin.
   - List each rule that writes the field and its condition. Two rules whose conditions can both hold, and that write different values, with neither saying `unless <the other rule id>`, are `missing`: code that runs both undoes one with the other on every save.
   - Open the quote of each limit (a longest text, a highest number). A quote about another record kind (the folder's limit on a project field), or a limit with no quote and no measured real value, is `wrong-fact`.
   - A field a screen shows that only the create writes, on a thing with an update, whose `meaning` names no action that changes it after create and no rule that keeps it fixed, is `missing`.
   - A save of one field that waits on another field in the code (an autosave guarded on a start date), with no rule that names the other field, is `missing`. Open the save handler of each form: what must be filled before it saves?
   - A list of values that 2 or more automations or screens each hold their own copy of (the words for each state, a code map, a fixed order), with no rule that names every copy, is `missing`. Open the copies side by side: rows that differ are `wrong-fact` too.
   - A refusal whose examples show only the refused call is `missing`. Read that one example, on this page or a sibling's, shows the call just across the line going ahead. No check can tell the two apart from the page.
7c. **One figure, side by side (every screen's `figures` row).** No book key says that two screens show the same figure, so no check can pair them.
   - List each figure the screens show (a count, a total, a rate, a status) and the rule its screen's `figures` row names. The same figure (the same rows counted the same way) on 2 or more screens with 2 rules, or with one screen naming no rule, is `missing`: each screen works it out its own way, and they disagree.
   - A figure that divides one count by another (a rate, a share) needs an example where the part is bigger than the base (a late or double-counted row) and one where the base is 0. Either one missing is `missing`. A rate once showed over 100%.
8. **PM quotes (every `pm:` source).** Open the answer row or request line. The rule must say what the PM said, and no more. An added detail is `wrong-fact`.
9. **Eye-read controls (every one in `gaps.read_by_eye`).** Open the control's image. Check its label and its screen. A control read wrong is `wrong-fact`.
10. **"Silent" claims (every decision that says the reference is silent).** Search 2 more terms of your own: a synonym, the field name, the screen label. A hit is `wrong-fact`.
11. **Quotes against rules (every decided rule with a number or a refusal).** Start from report lines R21 and R22. Does the quote hold the number? Is a refusal quote a server rule, or only a click step or a tip? Same action, same moment? A quote that does not say the rule is `decorative-quote`. A figure rule whose quote gives only the figure's label is `decorative-quote` too: the quote must say what is counted. A `decided` floor rule that copies what the reference's own pages call a bug, a limit or a known issue, or that breaks another rule of the book, is `wrong-fact`: it stays `unknown` with a question "copy it, or not?" (#285).
11b. **Screens against the reference (every screen in a book with a reference product).** Open the reference page of the screen. Where does it put each action? How does each sub-list open? A control's or screen's `where` cell that says otherwise is `wrong-fact`, and so is a sub-list with no screen row. Then read each rule that says `ours: yes` and each `where` cell that starts `ours: `: if the reference covers it, the mark is `wrong-fact`. Last, read each state label and each `choice` value a person sees against the reference. K89 does not ask these rows, so one copied from our code and not in the reference is `wrong-fact`. Then the other way: each option the reference lists for a filter, field or step (each operator, each value kind, each filter under its own name) has its own row or value in the book. One missing, or offered only through a broader filter, is `missing`. So is a place the reference starts an action from with no control row of its own, and a figure or control the reference's screenshot shows with no row.
11c. **Named records (every `how-records-open` row marked `n/a`).** Open the screen's code or frame. A record name or id that it prints, with a screen of its own, is `wrong-fact`.
11d. **Questions before they are sent (every open question).** A question is fit to send only when what its ask says is true. Read each sentence of the ask that says what the code or the reference does, and open its source. A false sentence is `wrong-fact`, even when every block of the question is there. A rule that says how many of a reference control there are, or what each applies to (one per item, one for all), needs a reading of the reference screen, not a docs line that only says what the control does.
11e. **Keep rows (every keep row of a thing with a personal field).** Start from report line R44. An erase that deletes the whole record does not erase one person's data. Name the erase that reaches each personal field, or write `wrong-fact`.
12. **Decisions carried (every one-way door, a sample of the rest).** Open each row in `changes`. Does it say the choice? Then search the book for the old words. A row that still says the old thing is `not-carried`.
12b. **Decisions a builder can build (every decided rule).** A builder must not be the first to read a decision closely. A rule that deletes or cascades names the stored states or the filter of the rows it removes, not a word like "old ones". A rule that says "never drop" or "every item is handled" names the bound on each retry it makes. An example or a `today` rule on another page that names the same thing and state gives the same outcome, or the decision says it replaces it. A rule that keeps a value for later (a time, a count, the last value seen) has `remembers: <what holds it>, until <when>`, and a holder in the stored record is a field its thing page has. Each fault is `missing`, and blocking.

When what you review has more than 150 `today` rows, the caller starts a second fresh reviewer for pass 4 alone. One agent doing every pass read 31 of 310 rows, half its floor. If you are that pass 4 agent, do only pass 4 and write its rows and the sample line to the file the caller names.

## 4. Thinking examples

### Taskboard (example only): an invented label Archive page
- **Read:** `label/archive.md`. Its `started_from` says `screen.label-detail.more-archive`.
- **Checked:** the inventory `actions` has no `label.archive`. The quoted source is a shared "More" menu used by the task grid.
- **Noticed:** the label detail page passes its own list of menu items. Archive is not in it. No automation archives a label.
- **Decided:** invented. Two test readers trusted this page in an earlier run, so it is blocking.
- **Wrote:** `| r1.01 | label/archive.md | invented | inventory has no label.archive; label detail menu items at fe:pages/label.tsx "items={[rename, recolor, del]}" | blocking: yes |`.

### Taskboard (example only): a stale version
- **Read:** `task/remind.md` rule `task.remind.r.next-by-position`. Its source quotes `task-remind_36.json`.
- **Checked:** the folder has `_36.json` and `_37.json`. 37 is newer.
- **Noticed:** 37 says "the pick is the first UNTICKED item". That is not "next by position". A person who ticks an earlier item gets a different reminder.
- **Wrote:** `| r1.02 | task/remind.md | stale | cites v36; v37 picks first unticked item | blocking: yes |`.

### Law-firm matters app: a missed condition
- **Read:** rule `matter.close.r.unbilled-refused`: "If unbilled time exists, then the system shall refuse to close."
- **Checked:** the quoted line is `if (unbilled > 0 && !partnerOverride)`.
- **Noticed:** the rule drops the partner override. A partner can close a matter with unbilled time.
- **Wrote:** `| r1.03 | matter/close.md | wrong-fact | override missed at be:closeMatter_6.ts:31 | blocking: yes |`.

### HR leave approvals app: a case nobody answered
- **Tried:** "Given Ana's leave is approved and started yesterday. When Ana cancels it. Then ...?"
- **Checked:** `leave-request/cancel.md` has rules for draft and submitted only. The code allows cancel in any state. It refunds the full balance.
- **Noticed:** this refunds days Ana already took.
- **Wrote:** `| r1.04 | leave-request/cancel.md | missing | cancel after start refunds all days at be:cancelLeave_3.ts "balance += req.days" | blocking: yes |`.

### Taskboard (example only): a decorative quote
- **Read:** rule `label.delete.r.takes-empty-groups`: "delete groups deepest first". Its only quote: "It is like the label never existed."
- **Checked:** the quote is about the label, not the group order. Searched that page for "group" and "order". Nothing.
- **Noticed:** R22 lists only rules with a number. This one has none, so I read refusals and orders by hand too. About 25 rules had this fault.
- **Wrote:** `| r1.05 | label/delete.md | decorative-quote | the ref: quote says nothing on group order; find a quote or mark ours: yes | blocking: yes |`.

### Taskboard (example only): a false "silent"
- **Read:** decision `calendar-error-delete-task` says "the reference docs are silent".
- **Checked:** searched "Remove the task" and "delete from calendar". Found `delete-task-from-calendar.md:135 "Remove the task from the linked calendar"`.
- **Noticed:** about 1 in 20 "silent" claims read were wrong. So I search every one, not a sample.
- **Wrote:** `| r1.06 | decisions/dec.2026-10-18.calendar-error-delete-task.md | wrong-fact | ref:pages/tasks/delete-task-from-calendar.md "Remove the task from the linked calendar" | blocking: yes |`.

### Taskboard (example only): a decision not carried
- **Read:** decision `import-log-uploader-email` chose "user id only".
- **Checked:** opened the import-log thing page. The field meaning still says "stores the uploader's email".
- **Noticed:** 246 of 618 decisions had empty `changes`. So I search the book for the old words, not only the listed rows.
- **Wrote:** `| r1.07 | import-log/00-about.md | not-carried | chose user id only; page still says "stores the uploader's email" | blocking: yes |`.

## 5. Writes
`<work>/review/round-<n>.md`:
- A header with the counts: action pages checked, `started_from` sources opened, automations checked for version, `today` rows sampled, cases tried, `pm:` quotes opened, eye-read controls checked, "silent" claims searched again.
- The sample count is one line in this exact shape, because a script reads it: `today rows sampled: <read> of <total>`. `<total>` is every `today` row in what you were asked to review. Write the true numbers, also when they miss the floor. A missed floor is a failed review, never a quiet pass.
- One row per finding: `| id | page | kind | evidence (path "quote") | blocking |`.
- Kinds: `invented`, `stale`, `wrong-fact`, `missing`, `screen-text`, `decorative-quote`, `not-carried`, `unclear`.
- Blocking is `yes` for invented, stale, wrong-fact, decorative-quote, not-carried, and missing behaviour of an inventory action. Blocking is `no` for wording that is only unclear.

## 6. Judged by
- The integrator sends each finding to the page's owner. After round 3, `<plugin>/skills/write-prd/book/scripts/open_findings.py` reads the last `review/round-<n>.md`: the `blocking` cell of each finding row, and the `## Open findings` rows the integrator adds. So keep the finding table's columns as above.
- The counts in the header meet the floors: 100% of action pages, 100% of `started_from`, 100% of cited automations, at least 20% and at least 30 `today` rows. Also 100% of `pm:` quotes, eye-read controls and "silent" claims.
- Each finding has a path and a quote that a script can find again.
- In the eval, the reviewer is scored on how many planted wrong facts it finds.

## 7. Decides alone
- Which rows to sample, beyond the floors.
- Whether a finding is blocking, using the rule in section 5.

## 8. Must ask
- Nothing during the pass. Write findings only.
- After round 3, the integrator sends any blocking finding still open to the person, with your evidence, as a `door: one-way` question on the page that `blocks:` the finding's rules (SKILL.md step 8). It is never two-way: such a finding waits for the person.
- Never fix a page yourself. A reviewer who fixes is no longer fresh. This holds for every caller, lead-loop's nightly review too: you write findings only, and the caller gives them to a writer after your pass.
