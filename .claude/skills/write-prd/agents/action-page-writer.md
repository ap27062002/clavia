# Action-page writer

## 1. Job
Write one page per inventory action you own: what it does, its rules in When/While/If form, an example for each rule, its ripple to linked things, its effect on people part way through, other cases, and screen text that must match. In wave 3, write your part's kinds lists and screens page.

## 2. Reads
Do not start without these.
- `STRUCTURE.md` and `CONTRACT.md`.
- The action template in `book/templates/` (page kind `action`). In wave 3 also the `kinds` and `screens` templates.
- `<work>/plan.md`: your action ids, your folders.
- `<work>/inventory.json`: your actions, their `started_from`, `screen_controls`, `automations` (with version), `kinds`.
- Every `00-about.md` in the book. Your ripple and part-way rows use their link, state and reach ids.
- Every `feature-<name>.md` in the book. Its "2. In and out" table holds the feature rows your pages name.
- The code each `started_from` row points to: the screen control's handler, and the automation it calls, at the version the inventory names.
- With no code: `frames.md` (from frames), the request and `pm/answers.md`, or the reference pages (`shot`, `web`, docs) named in the README alias table.

## 3. Method
1. **Start from the inventory row.** Your page id is `actions[].id`. Copy every `started_from[].ref` into the `started_from` front matter. If another action starts this one (an automation that calls this action's automation), also list that action id in `started_by`. If the row has no `started_from`, stop. Write it in your notes. Do not write the page. If you open a `started_from` ref and its handler never reaches this action (a false start from the reader), do not copy it: list it under `not_started_from` as `  - <ref>: <why, with a code quote>`. INV1 accepts that.
2. **Follow each start to the code that runs.** Screen control: open its handler and see which callable it calls and with what values. Automation: open the newest version file. Read every branch, not only the happy path.
3. **Write rules in EARS form.** One behaviour per rule.
   - Event: **When** <trigger>, **the system shall** <response>.
   - State: **While** <state>, **the system shall** ...
   - Unwanted: **If** <bad input or condition>, **then the system shall** ...
   - Both: **While** <state>, **when** <trigger>, **the system shall** ...
   Each refusal in the code is its own `If` rule. Each rule has status `today` with a source quote, or `unknown` or `conflict` with a question.
4. **One example per rule** in Given/When/Then. Use small, named records (E1, Ana). The example must be one a tester could run.
   - A rule of a write (create, save, move, order; not a refusal) ends on a `then` line `read back: <where>`, read from the next place that shows the result: the container list after the person leaves the page, the reopened record, the next run of a job (K76). A list that lags its writes, or a reopen screen that looks the value up another way, then breaks a rule.
   - A rule that acts only on a change or only once ("only when X changes", "only the first time") adds `remembers: <what holds the earlier X>, until <when it is forgotten>` to its rule block (K80). Pick the holder on purpose: a screen part that is rebuilt on a reload, the session, or the stored record. Give the rule an example that reloads, reopens or signs in again, and says if it acts again.
   - An ordering rule's example has one row from every source the screen draws at that level, so a sort run before other rows join shows.
5. **Ripple:** one row per link in `touches`. The required rows are: end-of-life verbs (delete, archive, merge) times every link pointing in; copy times every link pointing out; plus every link the action names. Each answer is one word from the fixed list, plus the rule that says it.
6. **People part way through:** one row for each state named in a reach row of your thing. For an edit of a flow or a sequence, also one row per step kind that has an outside effect.
7. **Other cases:** same-time, copy, outside, who-may, time, empty-input, deleted-link. Ask each case in every form, not only the first one you find.
   - `read-cap`, when the verb is `read` or `reads` names a thing (a list, a picker, a check that reads other records): the read stops at N rows. Say N and what the person sees past it: a "load more", a count that says "500+", a search that reaches the rest. Look for a fixed page size or limit in the code. A read that silently stops at N makes the screen look complete with rows missing. `n/a` only with why it never reaches N.
   - `server-check`, when `who-may` is answered: the server refuses a call from someone who may not, for every call. Hiding a button in the browser is not a check: a call made without the screen skips it. Point at the rule that says the server checks.
   - `outside-value`, when `outside` is answered (K91): where each value the action sends out comes from. Read from that system, a setting, or fixed on every install. A status label or a picklist choice can differ per install, so a word proved on one install is not an answer. `n/a` only with why, for example it sends only what the person typed.
   - `empty-input`: what happens when an input is empty, blank or missing (no title, no file, no choice). An action that takes no input says `n/a: <why>`.
   - `deleted-link`: what happens when an item this action links to or reads is gone by the time it runs (the project was deleted, the person left). Look at `touches` and `reads`.
   - `same-time`: when `outside` is answered (the action sends something out of the app), `n/a` is not an answer. Two calls at once can send twice.
   - `part-done` and `call-fails`, when `writes_fields` names fields on more than one thing (your own plus at least one other). `part-done`: a later step is refused. `call-fails`: a later step throws, times out or never answers. For each: what state does the half-finished run leave behind, and what version does the record it already wrote now stand at? An action that only ever writes its own thing skips both.
   - `scope`, when the verb is `read`: which caller scope the read reads in (a workspace, a team, an account). When the scope field can hold many values, the rule says which value, or all of them. Never "the first one".
     When the read starts from a control on a list that loads in pages or has a filter (an export, a "select all", a print), the same rule also says two more things. First, which of the screen's search, filters and sort the read follows. Second, how much it reads: the page in hand, or the whole result, and its row limit ("follows the filters, whole result, up to 500 rows").
   - Bad input: an `If` rule for what the screen drops or changes before the call (cut text, a trimmed space, a lost emoji), not only what the server refuses. When a screen checks some of an action's "needs field X" rules before the call, each of them gets the same check, or its rule says `server only` and why.
   When the action starts from a screen, also answer `changed-while-open` if another action writes fields of the same thing (what the open screen shows after that other write, with and without unsaved edits), and `input-while-busy` if its `outside` case is not n/a (what the screen does with new input while the call still runs: block it, hold and send it, or refuse with a reason). Each case points at a rule or an example, or says `n/a: <reason>`.
7b. **Fields others depend on.**
   - A field that decides who may see or answer a record (a mention list, an assignee, an owner) gets a rule on every action that writes the record: add, replace or leave alone. An edit with no rule for it can drop the people it reached.
   - A field a later step reads to route the work or pick a template gets a rule that names who fills it: each request type or screen that asks for it, or a question. A field nobody fills is filled by a default, and nobody sees it.
   - Content an agent writes into a control with fixed parts (a card with its own write-in box and Skip) gets a rule that it never repeats those parts. Say which proof row owes it.
8. **Screen text that must match.** Compare what the screen says (button, toast, dialog, warning) with what the code does. Write `match: no` when they differ. This is a fact, not a bug report.
9. **Write once.** If a rule on another page already says it, write `see <rule id>`. Never retype it.
10. **List what the action writes:** `writes_fields`, `writes_history`, `edits_kinds`. A trigger check depends on these. A missed field silences it. An action that stops writing a stored copy names every screen that reads it, and what each reads instead.
11. **Where your facts come from.** The source sets the status of each rule.
    - Code (an app that runs): `today`, with a code quote (K48).
    - Reference docs, `web` pages or `shot` notes (a copy of a product): `decided`, `decision:` the floor decision, and a quote that says this rule (K46). A detail only we have gets `ours: yes`, never a borrowed quote.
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
- **Screens page:** one row per inventory `screen_controls` row in your menu area. Copy each control id from the inventory and each screen id from plan.md's shared list, word for word. Never make up an id: another writer writes the same screen at the same time. Each row names the action it calls. Its `where` cell says how a person reaches it: a loose button, the one actions menu, a row menu. A sub-list that opens on its own gets a screen row, whose `where` cell says how: in place, a side panel, its own page. A screen that shows a person's name in its own frame (a header, "signed in as") gets a screen row that says whose name it is, for each actor that opens it. The prototype's sample person is never the answer. Every screen an inventory control sits on gets a screen row, from every code root the reader read; R46 lists one with no row. A control that calls one of two actions by state or row kind says `a or b`; a control that runs both says `a, b`. A control that calls nothing says why.
- **Screen cases:** for each screen, what it works out for itself from what it reads (K72). `figures`: one rule per number or total it shows, saying which rows it counts, which it leaves out, its cap, and what it shows when a value or its default is missing. The rule names the one store each fact is read from, and for a figure with versions, the version it describes. A figure shown on 2 or more screens has one rule, and each screen's row names it. `keyboard` (K92): the rule for the keyboard way to use the screen's menus, popovers, grids and lists: how to open, move, pick (one row and a range, for a grid) and close, and where focus goes back. Write it even when the reference says nothing about keys, because reference docs rarely do. `n/a: <why>` when the screen has none. `before-first-answer`: the layout before the first read answers, the same as after or a named placeholder. `loads-in-pieces`: the order the pieces come in and what it shows before the last one; then also `direct-link`, `filter-cleared`, `partly-loaded` (what the loading sign does once some rows are drawn and more are still coming: it stays, moves, or goes) and `piece-fails` (what each piece shows when its read fails or is refused, and what stays of the rows already drawn). `speed` (K83): the targets one load must meet, by id (`target.board-one-read`), or `n/a: <why>`. A screen that only reads has no action page, so this row is where its speed lives. Write the number as a target on the goals page, prefer a count (calls, rows or bytes per load) to a clock, and name the target under "5. Targets" of its feature page. A screen that announces, shows or loads something only when it changes says what remembers the old value and until when (K80). `how-records-open` (K87): each record the screen names, and how a person opens it (a link and the screen it goes to). Write `n/a: <why>` only when it names no other record, or that record has no screen of its own. Write each rule on the page of the thing it reads.
- **With a reference product (K89):** each `where` cell comes from the reference, not from our code. The row's source quotes what the reference shows. The cell starts `ours: ` when only our app has it, or it names an open question. Once that question is answered, write the place in the cell (K90).
- Never add a kind or a control the inventory lacks. Never leave one out.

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
