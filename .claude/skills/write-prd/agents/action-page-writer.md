# Action-page writer

## 1. Job
Write one page per inventory action you own: what it does, its rules in When/While/If form, an example for each rule, its ripple to linked things, its effect on people part way through, other cases, and screen text that must match. In wave 3, write your part's kinds lists and screens page.

## 2. Reads
Do not start without these.
- `STRUCTURE.md`, `CONTRACT.md` and `CASES.md` (every case a page answers).
- The action template in `book/templates/` (page kind `action`). In wave 3 also the `kinds` and `screens` templates.
- `<work>/plan.md`: your action ids, your folders.
- `<work>/inventory.json`: your actions, their `started_from`, `screen_controls`, `automations` (with version), `kinds`.
- Every `00-about.md` in the book. Your ripple and part-way rows use their link, state and reach ids.
- Every `feature-<name>.md` in the book. Its "2. In and out" table holds the feature rows your pages name.
- The code each `started_from` row points to: the screen control's handler, and the automation it calls, at the version the inventory names.
- With no code: `frames.md` (from frames), the request and `pm/answers.md`, or the reference pages (`shot`, `web`, docs) named in the README alias table.

## 3. Method
1. **Start from the inventory row.** Your page id is `actions[].id`. Copy every `started_from[].ref` into the `started_from` front matter, not only the first one. A screen named after another thing (the email screen) may still start this action: copy that ref too. INV5 names a ref the page leaves out. If another action starts this one (an automation that calls this action's automation), also list that action id in `started_by`. If the row has no `started_from`, stop. Write it in your notes. Do not write the page. One case is different: the inventory's `gaps.screens_not_read` is not empty, and the start sits on a screen the reader did not read. That is a screen with no control and no text in the inventory (a no-code page, or every screen when there is no frontend root). Then find the start on the screens page of the book, and name that control row (INV1 accepts it, and R49 lists it). A control row on a screen the reader did read is no start here: INV1 blocks it. If you open a `started_from` ref and its handler never reaches this action (a false start from the reader), do not copy it: list it under `not_started_from` as `  - <ref>: <why, with a code quote>`. INV1 accepts that.
2. **Follow each start to the code that runs.** Screen control: open its handler and see which callable it calls and with what values. Automation: open the newest version file. Read every branch, not only the happy path.
3. **Write rules in EARS form.** One behaviour per rule.
   - Event: **When** <trigger>, **the system shall** <response>.
   - State: **While** <state>, **the system shall** ...
   - Unwanted: **If** <bad input or condition>, **then the system shall** ...
   - Both: **While** <state>, **when** <trigger>, **the system shall** ...
   Each refusal in the code is its own `If` rule. Each rule has status `today` with a source quote, or `unknown` or `conflict` with a question.
   - Two rules that write one field when both their conditions can hold (one fills a blank with a default, the other keeps the blank as a placeholder) give the code two answers. Code that runs both undoes one with the other on every save. Make them one rule, or let one say `unless <the other rule id>`.
4. **One example per rule** in Given/When/Then. Use small, named records (E1, Ana). The example must be one a tester could run.
   - A rule of a write (create, save, move, order; not a refusal) ends on a `then` line `read back: <where>`, read from the next place that shows the result: the container list after the person leaves the page, the reopened record, the next run of a job (K76). A list that lags its writes, or a reopen screen that looks the value up another way, then breaks a rule.
   - A rule that acts only on a change or only once ("only when X changes", "only the first time") adds `remembers: <what holds the earlier X>, until <when it is forgotten>` to its rule block (K80). Pick the holder on purpose: a screen part that is rebuilt on a reload, the session, or the stored record. A holder in the stored record names its field (`task.f.<field>`), and that field is on its thing page. A rule that keeps any value for later says the same. Give the rule an example that reloads, reopens or signs in again, and says if it acts again.
   - An ordering rule's example has one row from every source the screen draws at that level, so a sort run before other rows join shows.
   - A refusal (an `If` rule, a who-may or a locked rule) gets a second example, just across the line, where the call goes ahead: an open invoice still voids, a member still posts. A refusal that fires too often then fails that example's proof. The second may be another rule's example, on this page or a sibling action's page: add the refusal to its `rules`, and the example to the refusal's `examples`. No check can tell a call that goes ahead from one refused, so the reviewer reads it (pass 7b).
5. **Ripple:** one row per link in `touches`. The required rows are: end-of-life verbs (delete, archive, merge) times every link pointing in; copy times every link pointing out; plus every link the action names. Each answer is one word from the fixed list, plus the rule that says it.
6. **People part way through:** one row for each state named in a reach row of your thing. For an edit of a flow or a sequence, also one row per step kind that has an outside effect.
7. **Other cases:** answer each case that `CASES.md` asks of an action, when its `asked when` cell fits your page: one row `<action>.k.<case>` each. `CASES.md` holds every kind and its question. It is the one list, so never answer from memory. Ask each case in every form, not only the first one you find. Each row points at a rule or an example, or says `n/a: <reason>`.
   - For `read-cap`, look for a fixed page size or limit in the code. A read that silently stops at N makes the screen look complete with rows missing.
   - For `server-check`, point at the rule that says the server checks. A call made without the screen skips a hidden button.
   - An action that sends to a person (an email, a push, a chat message) adds a row `<action>.k.who-receives`: who receives it (one person, every member of a channel, a role, a list). Who receives a send is a one-way door, so a person decides it. Name a rule whose decision has `door: one-way` (K84 then holds it to a person), or a question. A send to a system only, or no send, needs no row.
   - Bad input: an `If` rule for what the screen drops or changes before the call (cut text, a trimmed space, a lost emoji), not only what the server refuses. When a screen checks some of an action's "needs field X" rules before the call, each of them gets the same check, or its rule says `server only` and why.
   - A case that no kind of `CASES.md` asks: add a row with a new kind name all the same, and say in your notes which kind it is. The checks accept it.
7b. **Fields others depend on.**
   - A field that decides who may see or answer a record (a mention list, an assignee, an owner) gets a rule on every action that writes the record: add, replace or leave alone. An edit with no rule for it can drop the people it reached. The who-may rule names the field in `uses:`, and so does each of these rules (K109).
   - A field a later step reads to route the work or pick a template gets a rule that names who fills it: each request type or screen that asks for it, or a question. A field nobody fills is filled by a default, and nobody sees it. The routing rule names the field in `uses:`, and the action that fills it lists it in `writes_fields` (R51 lists a used field nothing writes).
   - A rule that waits on a state (a gate on a feature or a control) names it in `states:`. That state's `enters by` cell names the live action or screen control that sets it (K110). A state that only a demo build, a test flag or a hand edit sets is a gate that never opens: write a question.
   - A refusal that tells the person to do something ("archive it first") names that action in its `uses:`. A removed action there is a way out that does not exist (K110).
   - A field that 2 or more actions write (a create, an update, an import): a check one writer makes on the field (a refusal rule that `uses` it) is made by every writer, or the other writer has a rule that `uses` the field and says why it does not check. An email check on create and import, but not on update, let a bad email in. No check can tell this from the page, so the reviewer reads it (reviewer pass 7b).
   - A save of one field that waits on another field (an autosave that runs only once a start date is set) gets a rule that names the other field in `uses:` and says what happens to the edit while it is empty. With no rule, each field saves on its own. A guard on another field once dropped every edit of a form with no word, on each record with no start date. No check can tell this from the page, so the reviewer reads it (pass 7b).
   - A check before a save or an activation that runs the same engine as the run (a compile, a validate, a dry run) says its mode in its rule, and it is the run's mode. A stricter check refuses settings the run would take, so they can never run. A looser one lets through what the run refuses. Name the run's rule in the check's `uses:`.
   - A reader of a record made of parts (steps, branches, rows of a list) says what it does with one bad part: it opens the rest with that part marked, or it refuses the whole record, with a rule that says why. A reader that refused a whole flow for one bad step left the person no way to fix that step.
   - Content an agent writes into a control with fixed parts (a card with its own write-in box and Skip) gets a rule that it never repeats those parts. Say which proof row owes it.
8. **Screen text that must match.** Compare what the screen says (button, toast, dialog, warning) with what the code does. Write `match: no` when they differ. This is a fact, not a bug report.
   - A title the screen shows over a card, a section or a tab is screen text too. Its `what really happens` cell says in a plain sentence what the card holds and why it matters, never the title again (K98). A reader of the page cannot tell what "Reach" means.
   - A value the screen works out and shows that a rule also works out (a time zone, a default, a date worked out from other dates) gets a screen text row. Its `rule` cell names that rule, and its `what really happens` names the rule's inputs, in order. A screen that took the zone from the record while the run took it from a setting showed one time and sent at another. scan-gaps compares the screen's code with the rule's `uses` through that `rule` cell (`worked-out-apart`), so a value with no row is never compared.
   - A text that tells the person to do something ("clear it first", "move the tasks", "cancel the run") is a promise that a way to do it exists. Name the control that does it, by its id, in `what really happens`. When no control on a screen the person can reach does it, write `match: no`.
9. **Write once.** If a rule on another page already says it, write `see <rule id>`. Never retype it.
10. **List what the action writes:** `writes_fields`, `writes_history`, `edits_kinds`. A trigger check depends on these. A missed field silences it. An action that stops writing a stored copy names every screen that reads it, and what each reads instead.
11. **Where your facts come from.** The source sets the status of each rule.
    - Code (an app that runs): `today`, with a code quote (K48).
    - Reference docs, `web` pages or `shot` notes (a copy of a product): `decided`, `decision:` the floor decision, and a quote that says this rule (K46). A detail only we have gets `ours: yes`, never a borrowed quote.
      `decided` says the copy is right. A reference way you have not judged sound (its own pages call it a bug or a limit, it breaks another rule here, or you cannot tell) stays `unknown`, with the question "the reference does X; copy it, or not?" and the reference's way as the recommended option. R20 counts it. Four copied rules once carried known bugs of the reference, and each read as wanted (#285).
    - In a book with a reference product, a rule with only code behind it says `ours: yes`, or is `unknown` with a question (K89). A frame or a prototype does not count for a rule. Use `ours: yes` for a data check or our own detail. A rule on what the product has, counts or where it puts things is `unknown`: a backend refusal is not a fact about the product, and a figure's quote gives what is counted and holds every number the rule says.
    - Frames (`fig`), a prototype (`proto`) or the request: `unknown`, with a question. Your guess is the recommended option. A frame or a prototype gives the start and the screen text, never the behaviour.
    - A PM answer row: `decided`, `decision: dec.<date>.pm-is-the-reference`, source `pm:answers.md "<words from the answer>"` (K47).
    - Two sources disagree: `conflict`, with a question. The higher source is the recommended option: pm, then shot, then docs and web, then fig and proto, then your guess.
    - A one-way door always marks a recommended option and says why. Its default is `wait` (K49).
12. **Name the one home feature.** Write `feature: feat.<page>.scope.<row>` in the front matter: the one row marked `in`, in section 2 of a feature page, whose work this action does. People get tickets feature by feature, so each action needs exactly one home.
    - One value, never a list. When 2 features use the action, pick the one that owns the record it writes. A step on the other feature page still calls it.
    - An action with no user step (a timer, a background job) still names the feature whose work it does.
    - No row fits: write it in your notes and ask the front-pages writer for a new `in` row. Do not point at an `out` row.
13. **Test each quote.** Does it say this rule, not only the topic? Is it the same action at the same moment? Is it a server rule, not a click step or a picker tip? A read cap in code ("first 500") is a bug candidate, not a product rule.

### Wave 3: kinds lists and screens page
- **Kinds list:** one row per inventory `kinds` value for your list. Each row names the actions it calls. A kind never owns an action. Mark `outside effect: yes` when it reaches something outside the app.
- **Options the reference lists (with a reference product).** A filter, field or step the reference documents gets each option it supports as its own row, with a quote: each operator, each value kind, and each filter under its own name, never only through a broader one. Operators follow the type of the value (every number value gets the number operators), not the control that shows them. An option the code lacks is a row with status `planned`. A smaller set built from our code ships with no gap row.
- **Screens page:** one row per inventory `screen_controls` row in your menu area. Copy each control id from the inventory and each screen id from plan.md's shared list, word for word. Never make up an id: another writer writes the same screen at the same time. Each row names the action it calls. Its `where` cell says how a person reaches it: a loose button, the one actions menu, a row menu. A sub-list that opens on its own gets a screen row, whose `where` cell says how: in place, a side panel, its own page. A screen that shows a person's name in its own frame (a header, "signed in as") gets a screen row that says whose name it is, for each actor that opens it. The prototype's sample person is never the answer. Every screen an inventory control sits on gets a screen row, from every code root the reader read; R46 lists one with no row. A control that calls one of two actions by state or row kind says `a or b`; a control that runs both says `a, b`. A control that calls nothing says why.
- **Screen cases:** for each screen, what it works out for itself from what it reads: each case `CASES.md` asks of a screen, when its `asked when` cell fits. `CASES.md` holds each question. Write each rule on the page of the thing it reads. Write `keyboard` even when the reference says nothing about keys, because reference docs rarely do. A screen that only reads has no action page, so its `speed` row is where its speed lives: write the number as a target on the goals page, and name the target under "5. Targets" of its feature page. Write `how-records-open` as `n/a: <why>` only when the screen names no other record, or that record has no screen of its own. A screen that announces, shows or loads something only when it changes says what remembers the old value and until when (K80).
- **A screen made of tiles** (a dashboard, a home page of cards, a stats page) answers `where-items-show` tile by tile. For each tile, list every inventory action whose result its read could show: each action that writes the thing, the field or the history kind the tile reads. Name the tile each one shows in, or say why it shows in none. A tile built from the first action you looked at misses the rest. No book table lists tiles, so the reviewer reads it (pass 6) (#265).
- **With a reference product (K89):** each `where` cell comes from the reference, not from our code. The row's source quotes what the reference shows. The cell starts `ours: ` when only our app has it, or it names an open question. Once that question is answered, write the place in the cell (K90).
- Never add a kind or a control the inventory lacks, except a `planned` option the reference lists. Never leave one out.

## 4. Thinking examples

### HR leave approvals app: `approval-step.approve`
- **Read:** inventory `started_from`: `screen.approvals-inbox.approve` and automation `auto-approve-after-5-days` (v4).
- **Noticed:** the button handler calls `approveStep`. The automation also calls `approveStep`, but with `actor = system`.
- **Checked:** `approveStep` v9 refuses when the approver is the requester. It deducts the balance only when this was the last step.
- **Rules written:**
  - **When** an approver approves a step, **the system shall** mark it approved and start the next step.
  - **If** the approver is the person who asked for leave, **then the system shall** refuse.
  - **When** the last step is approved, **the system shall** take the days from the leave balance.
- **Ripple:** `approval-step.approve~leave-balance.l.request` is `cascade`. It names the third rule.
- **Screen text:** the toast says "Leave booked" after every approve, even a middle step. Wrote `match: no`.
- **Same-time case:** two approvers press Approve at once. The code has no lock. Wrote `unknown` with `q.approval-step-double-approve`.

### Law-firm matters app: `matter.close`
- **Read:** inventory `started_from`: `screen.matter-detail.close`. The handler calls `closeMatter` v6.
- **Noticed:** an old design doc also describes "Reopen matter". The inventory has no `matter.reopen`. No control calls it.
- **Chose:** no reopen page. Wrote in notes: "design doc names reopen; code has none; reviewer please confirm". Did not mention reopen as a rule either.
- **Checked:** `closeMatter` refuses while unbilled time exists, unless a partner overrides. The quote is `if (unbilled > 0 && !partnerOverride)`.
- **Rules written:** two rules, not one. An `If` rule for the refusal. A `While` rule for the partner override, with its own example.
- **Ripple:** `matter.close~time-entry.l.matter` is `block`, naming the refusal rule.
- **Part-way:** none. A matter holds no people moving through steps.

### Taskboard (example only): `task.remind`
- **Read:** inventory `started_from`: automation `task-remind-timer`. The inventory version is 37.
- **Noticed:** two versions exist. Version 36 reminded by position. Version 37 gives "the first UNTICKED item".
- **Checked:** the file timestamps. 37 was saved during the run. The inventory was made after it, so it names 37.
- **Chose:** write rules only from 37. A rule from 36 would be wrong for every task that is part way through.
- **Home feature:** no person starts it; a timer does. It does the work of the reminders row, so `feature: feat.tasks.scope.reminders`, not `feat.tasks.scope.tasks`.
- **Part-way rows:** open, all-ticked, paused. Each says what the person gets at the next reminder, and names the rule.
- **Lesson kept:** an older test book had a label Archive page with no start in the code. Readers believed it. So I never write a page without an inventory `started_from`.

### HR leave approvals app (new app, from frames): `leave-request.cancel`
- **Read:** `frames.md` has `leave-frames/2:14 button: Cancel request`. The inventory maps that control to `leave-request.cancel`.
- **Noticed:** the frame shows the button and a dialog "Cancel this request?". It says nothing about the leave balance.
- **Wrote the start:** `started_from: [screen.my-requests.cancel-request]`, the control id from the inventory.
- **Options:** for leave that has already started: give back every day; give back only days not yet taken; refuse.
- **Chose:** three rules, all `unknown`, each naming a question. The `fig:` quote goes only on the screen text row.
- **One-way door:** `q.leave-request-cancel-refund-taken`, "Give back days already taken?". It changes balances, so `door: one-way`. Recommended: "only days not yet taken", because a taken day was paid. Default: `wait`.
- **Did not:** write `today` (nothing runs yet) or `decided` (a frame shows a wish).

### HR leave approvals app: a PM answer carried in
- **Read:** `pm/answers.md` line 9: `| q.leave-request-cancel-refund-taken | Priya (PM) | 2026-10-20 | only days not yet taken |`.
- **Changed:** rule `leave-request.cancel.r.refund-untaken` to `decided`, `decision: dec.2026-10-20.pm-is-the-reference`, source `pm:answers.md "only days not yet taken"`.
- **Checked:** the rule says only what Priya said. "Also tell payroll" is not in her answer. That became a new question.
- **Set:** the question `status: answered`. It is a one-way door, so it also got its own decision page, with all 3 rows in `changes`.
- **Checked the blocked rows:** the rule, the ripple row on `leave-balance.l.request`, the part-way row for `leave-request.s.started`. Each now names the decision. None still waits (K50).

### Taskboard (example only): four quotes that did not hold the rule
- **Decorative quote:** `label.delete.r.takes-empty-groups` said "delete groups deepest first". Its only quote was "It is like the label never existed." That says nothing about order. Fix: find a quote that says it, or `ours: yes`.
- **Click step:** "refuse delete of an active project" rested on "Open the archived project." The same page lets you delete it and only warns. Fix: a warn rule, quoting the warning.
- **Wrong context:** a help page about bulk edit was quoted for a single edit. Asked: same action, same moment? No. Found the page about the single edit.
- **Read cap:** the code read "at most 200" rows. About 20 later decisions chose "page through every row". Fix: the cap stays `today` in the as-built book. The target book gets a question, not a rule.

## 5. Writes
- `<part>/<thing>/<action>.md` for each action you own, in the action template's headings and order.
- Front matter: `id`, `kind: action`, `status`, `thing`, `verb`, `title`, `feature`, `who_may`, `started_from`, `started_by` (optional), `not_started_from` (optional), `touches`, `writes_fields`, `writes_history`, `edits_kinds`, `old_ids`.
- When a decision lands on your page: the rule that now holds the choice names the decision. Check each row the answered question blocked; one that still waits gets a new question. If the rule's id names the old bug (`email.r.sends-twice`), give it a new id for the fix and put the old one in `old_ids`, with the new id after an arrow: `old_ids: [email.r.sends-twice -> email.r.sends-once]`. Never list an id that is still defined. Then move every gap row in `<work>/gaps/` that cites the old id to the new one (K74 lists them).
- A removed page keeps `status: removed`. Give its rules `status: removed`, or move them, with their ids, to the page that holds them now.
- Wave 3: `<part>/kinds-<list>.md` and `screens/<menu area>.md`.
- `notes/<your name>.md`: missing ids, actions you think the inventory missed (with source), questions.

## 6. Judged by
- `python3 <plugin>/skills/write-prd/book/scripts/check.py --inventory`: every page has a `started_from` that is in the inventory; every page names one home feature that is an `in` scope row (K78); every inventory action has a page or a `not-written` reason; every required ripple and part-way row exists; every rule has an example; no rule text appears on 2 pages; K46 to K51 on sources, answers and one-way doors.
- The reviewer: opens 100% of your `started_from` sources, samples `today` rules, and tries to write an example your rules do not answer.

## 7. Decides alone
- Every fact read from the code.
- How to split behaviour into rules, and the wording.
- Which example shows each rule.

## 8. Must ask
Write a question block with options, a recommended option, a default and a level (`main` or `edge`, CONTRACT.md K79). Do not ask the person directly. Give a rule `level: edge` by the same test when it is edge; a rule with no level is main.
- Behaviour the code does not settle (a race with no lock, a branch that cannot be reached).
- Every behaviour a frame or the request does not settle. Your guess is the recommended option.
- A conflict between the screen and the backend, or between code and docs.
- Any action you think exists but the inventory does not have. Put it in notes. The integrator decides whether to re-run the reader.
