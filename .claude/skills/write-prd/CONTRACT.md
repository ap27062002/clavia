# write-prd: the contract between its parts

Four people build this skill at the same time. Each owns one folder. These are the only shapes they share. Do not change a shape here without saying so in your summary.

## Folders and owners
| Folder | Owner | What it holds |
|---|---|---|
| `book/templates/` | book builder | one template per page type |
| `book/scripts/` | book builder | `check.py`, `build.py`, shared parsing, tests |
| `readers/` | reader builder | code readers, once per tech stack |
| `SKILL.md`, `agents/` | skill writer | the skill's steps, agent cards, thinking examples |
| `eval/` | eval builder | blind eval: tasks, keys, prompts, scoring |
| `STRUCTURE.md` | nobody edits | the agreed structure |

## Reference material (read, do not copy blindly)
- The sample book in `book/scripts/fixtures/sample-book/` passes every check. Copy its shapes.
- The skill must work for ANY enterprise app. No real app names in templates, scripts, or prompts. Examples use the sample app Taskboard.

## Commands (exact)
- `python3 <plugin>/skills/write-prd/book/scripts/build.py <book>` writes `answers/`, `generated/`, `00-contents.md`, and the built blocks inside pages. Never touches hand-written text.
- `python3 <plugin>/skills/write-prd/book/scripts/check.py <book> [--inventory <inventory.json>] [--done]` prints one line per check: `<CHECK-ID> <block|report> <count> <first 5 failing ids>`. Exit code 1 if any blocking count is above 0.
- While writing one page: `python3 <plugin>/skills/write-prd/book/scripts/check.py <book> --changed <path>` (or `--changed-since <git ref>`) narrows the report to the changed pages and the pages that link to or from them, in seconds instead of minutes. `--only <ids>` runs only those checks (plus any check whose shared data they read). Neither flag changes the plain command above; run that one, with no flags, before you call the book done or merge.
- **Old faults from a new or stricter check:** `check.py <book> --write-known <ids>` writes what those checks fail on now to `<book>/known-faults.json`. Those items then print as `<CHECK-ID> known <count>` and do not block. Any other item still blocks, so the list stops old faults and never new ones. Later writes only drop fixed items, and refuse to add a new one. Write it only in a full run, and only when a person agrees in a PR that the listed items are work for later. Each listed item should also become a work row.
- `python3 <plugin>/skills/write-prd/book/scripts/test_checks.py` plants one fault per blocking check in a temp copy of `book/scripts/fixtures/sample-book/` and fails unless every check fires.
- `python3 <plugin>/skills/write-prd/readers/<stack>/read.py <source-root> --out <dir>` writes `<dir>/inventory.json`.

## inventory.json (made by readers, read by check.py and by the writing agents)
```json
{
  "stack": "unifyapps",
  "made_at": "2026-10-18T10:00:00Z",
  "sources": [{"root": "<backend>", "kind": "backend"}, {"root": "<frontend>/src", "kind": "frontend"}],
  "things": [
    {"id": "task-label", "table": "tb_task_label", "source": "path:line \"short quote\""}
  ],
  "actions": [
    {"id": "task-label.add", "thing": "task-label", "verb": "create",
     "started_from": [{"kind": "screen", "ref": "screen.task-editor.add-content", "source": "path:line \"quote\""},
                      {"kind": "automation", "ref": "<automation name or id>", "source": "path:line \"quote\""}]}
  ],
  "screen_controls": [
    {"id": "screen.task-editor.add-content", "label": "Add Label", "calls": "<callable or automation>", "source": "path:line \"quote\""}
  ],
  "automations": [
    {"id": "<id>", "name": "<name>", "version": 37, "writes": ["tb_task_label"], "reads": ["..."], "source": "path"}
  ],
  "kinds": [
    {"list": "flow-step", "value": "send-email", "source": "path:line \"quote\""}
  ],
  "json_id_paths": [
    {"holder": "rule-tree", "path": "leaves[].label_type_id", "points_to": "label-type", "source": "path:line \"quote\""}
  ]
}
```
Rules: each `sources[].root` is relative to the folder inventory.json is in (`readers/roots.py`). Ids use the scheme in STRUCTURE.md. For each automation, only the highest saved version counts. Every row has a source with a short exact quote.

## What check.py must enforce with an inventory (new, on top of the pilot's checks)
- Every action page names at least one `started_from` that exists in the inventory. An action with none fails (the pilot invented a label Archive action).
- Every inventory action has an action page, or a row in `generated/coverage.md` marked `not-written: <reason>`.
- Every inventory `json_id_paths` row has a link row on its holder's thing page.
- Every inventory thing has a folder or a `not-written` reason.

## Page front matter (shared by templates, scripts, and agents)
Every page starts with YAML front matter: `id`, `kind` (front | feature | thing | action | kinds | screens | conventions | decision | slices | proofs | change | journeys), `status` (draft | agreed | removed), plus kind-specific keys as in the pilot (`thing`, `verb`, `title`, `who_may`, `started_from`, `started_by`, `not_started_from`, `touches`, `writes_fields`, `writes_history`, `edits_kinds`, `reads`, `undoes`, `old_ids`).

## Work folder (added by the skill writer)
Each run keeps its working files next to the book, in `<work>/`: `inventory.json`, the plan, notes, check output and review findings. Nothing in it is part of the book. Scripts never read it unless given a path.

## Shapes added by the book builder
- A not-written row lives in a "Not written" table on `part-0-front/features.md`: `inventory id | what | reason`. The build copies it into `generated/coverage.md`.
- `started_from` values on an action page are the inventory's `ref` strings.
- `started_by` on an action page lists the action ids that start it (one automation calling another). K13 counts it as a start. With `--inventory`, a `started_from` automation that is the `automation` of another action with a page counts too.
- A screen control's action cell is one action id, `<a> or <b>` (it calls one of them, by state or row kind), `<a>, <b>` (it runs both), or `no action: <reason>`.
- A thing's actions table may give one verb 2 or more rows, one action each, when those actions share no `started_from`.
- `not_started_from` on an action page drops an inventory start the code does not really make, one indented line each: `  - <ref>: <reason, with the code that shows it>`. INV1 then ignores that ref. Each ref must be in the action's inventory row and have a reason, and may not also be in `started_from`. When every inventory start is dropped, the page's own `started_from` stands (K13 still needs a control, kind, actor or action that starts it).
- A link row may say `to: unknown` when the code does not show the target; the row must name a question. INV3 accepts it only when the inventory's `points_to` is also `unknown`.
- inventory `json_id_paths`: `points_to` may be `a|b` (the book writes one link row per target), and a row with `own_handle: true` is the holder's own key, not a link; INV3 skips it.
- A thing with no links may write `None: <reason>` under "6. Links it stores".
- `proofs.md` has `kind: proofs` and one table `id | proves | setup | action | oracle | status | last run | source` (template `book/templates/proofs.md`, the same as `skills/write-proofs/templates/book-proofs.md`). The column is `proves`, never `proves (row ids)`. Only scripts write its rows (write-proofs `lock.py`, prove).
- A decision page may name ids that live in the slice work folder, not in the book: the slice id, `hp.<slug>` hard parts, `q.<slug>` questions from `cases.md`, other rows `<action>.k.<case>` and history rows `<action>~<history id>`. K03 accepts them when only decision pages name them. K42 allows a sentence repeated across decision pages (each one stands alone), but not between a decision page and another page.
- Built blocks are marked `made by build.py`.
- Check ids: blocking K01-K76, F1-F4, INV1-INV4, D1-D4, J1-J9; report-only R01-R37. Without `--inventory`, INV checks print `skipped`. Without `--done`, D checks print `skipped`.
- F2 blocks a history row that copies a field marked personal, unless a conflict row (or a rule with status `conflict`) on the same page names that history row and an open question. The question names it when its `blocks` lists the history row. Then F2 passes and R14 lists the row, the fields and the question, so the finding shows in every check output. F2 reads 4 places: field ids in `copies fields` (other ids there, like a decision id, are skipped); field ids in `record written`; when `record written` says `itself` (the record is the thing's own row), every personal field of that thing in the `writes_fields` of the actions in its `action` cell; and field ids in the text of a ripple row that speaks of an audit, history, log or activity row.
- A rule block may have `status: removed` (kept for its history). K08 blocks a ripple or part-way row on a live page that names a removed rule.
- K13 and INV1 skip an action page with `status: removed`.
- K44: a `started_from` value shaped like a book id (`screen.`, `timer.`, `<thing>.<action>`) must be defined in the book, or named by the inventory (a control id, an automation id or name, an action's `started_from` ref).
- `old_ids` entries are `<old id>` or `<old id> -> <live id>`. parse.py gives `B["old_ids"]` (old id -> pages) and `B["live_id_of"]` (old id -> live id). Readers that parse the front matter line themselves (dev-loop `check_plan.py`, lead-loop `reconcile.py`) split at `->` too.
- K74: a live id after `->` is defined somewhere, and no row in `<work>/gaps/gaps.json` or `<work>/gaps/done/*.json` has a `book_id` that is an old id. Its item names the page and the live id. scan-gaps G1 names them too.
- K45: an `old_ids` value may never be an id that is still defined. An old id used in a link's end-of-life cell (K08b, K15b) or anywhere else (K03) passes; R15 lists it.
- K26's two cases about a run that stops half way, `part-done` (a later step is refused) and `call-fails` (a later step throws, times out or never answers), are required only of an action whose `writes_fields` names fields on more than one thing (its own, plus at least one other) -- an action that only ever writes its own thing has nothing a half-finished run could split. `touches` is not read for this: a touches id always names the *acting* thing (`<thing>.l.<name>`), never the link's target.
- K26 asks two more cases about a screen that stays open while things change. Both read only the action page's own facts, and only an action whose `started_from` names a `screen.` control is asked. `changed-while-open` (what the open screen shows after another writer changes the record on it, with and without unsaved edits) is required when the action is not a create, writes a field of its own thing, and at least one other action also writes a field of that thing. `input-while-busy` (what the screen does with new input while the call still runs: block it, hold and send it, or refuse with a reason) is required when the action's own `outside` case names a rule, example or question, not n/a. `same-time` is two calls at once in storage; these two are what the person sees.
- K26 asks `scope` of every action whose verb is `read`: which caller scope it reads in (a workspace, a team, an account), and which value when the scope field holds many. `n/a: <reason>` is right only for an app with no scope (one user, one shared list).
  When the read starts from a control on a screen whose `loads-in-pieces` or `filter-cleared` case is answered (not n/a), the scope answer must also name which of the screen's search, filters and sort it follows, or how much it reads (the page in hand, or the whole result up to N rows). K26 reads the answer's rule sentence, example or n/a reason for those words. A question is left to K23.
- K26 refuses `n/a` in `same-time` when the action's `outside` case is answered. A call that leaves the app (an email, a push) can go twice, or be stopped half way, by a second call at once.
- K65: a change note's `changed` ids must already be defined (you cannot change a row that does not exist). Its `added`/`removed` ids are judged together, as one note: if any of them shows progress (an added id now defined, or a removed id now gone), every one of them must, or the note is a half-applied note and blocks. A note with no progress at all -- nothing added yet, nothing removed yet -- is a normal not-started state, not a defect.
- R19 (report): a decision whose `decided_by` says `delegat...` ends with `; step: <recommended | reference | bug fix | safest for people's data | owner rule: <rule>>`.
- K24: a source that resolves inside the book folder fails (`repo:<book>/...`). Every `<alias>:<path>:<line> "<quote>"` anywhere in a hand page (prose, meaning cells, decision text, `mk:` quotes) is checked like a source cell; a quote on another line goes to R02.
- K03 skips email addresses (`ann@acme.com`) and `.md` file names in text.
- Decision `options` split on ` | ` when the list holds it, else on `;`; a separator inside brackets does not split. R18 lists a `chosen` that is not one whole option (a trailing note in brackets may be left off).
- R16 lists decisions with `changes: []`. R17 lists a `changes` row that names another decision and not this one.

## Shapes added by the reader builder
- inventory `kinds`: a row may carry `code`, the number a code table maps the value to (`"trigger:fills_out_form": 2` gives `code: 2`). A row whose `from` starts with `code list` was read from a list in automation code that holds the known list plus this value.
- inventory `json_id_paths`: a row with `points_to: a|b` also carries `points_to_list: ["a", "b"]`, the same targets as a list.
- inventory `json_id_paths`: a field that holds free JSON (no keys declared, like `flow.steps`) gets rows from the code that uses it: `from_code: true`, `kinds: [<item kinds>]`, for example `steps[].config.webhookId` with `kinds: [callWebhook]`.
- inventory `screen_controls`: `event: auto` is a start no person clicks: a hook runs it (autosave, a keyboard shortcut). Its label is `<hook words>: <key>`, like `Autosave: save`. An effect started by a timer or a key listener is labelled `Autosave`, `Timer` or `Keyboard save` (with `: <hook words>` when a hook holds it).
- `read.py --previous <inventory.json>`: a control id from that inventory is never given to a different control. A control whose id changed carries `old_ids: [<earlier ids>]`, the same key action pages use. `gaps.control_ids_kept_apart` lists controls that took the next free number for this reason.

## Shapes added for books with no reference docs (2026-10-19)
- Commands: `python3 <plugin>/skills/write-prd/book/scripts/pm_questions.py <book> --out <work>/pm` writes `questions.md` (rewritten each run) and starts `answers.md` (never overwritten). `python3 <plugin>/skills/write-prd/readers/frames/read.py <frames-dir> --out <dir> [--config <file>]` writes `<dir>/inventory.json` and `<dir>/frames.md`.
- Alias names with a fixed meaning: `pm` (PM answer files), `fig` (`frames.md`), `proto` (a clickable prototype's folder; screens only, like `fig`), `shot` (notes of what was seen in the real product), `web` (saved help pages, URL on line 1). Any other alias is code or reference docs. A `today` row whose sources are all `pm`, `fig`, `proto`, `shot` or `web` fails K48. A `decided` rule whose sources are all `fig` or `proto` fails K67.
- `pm/answers.md` table header: `question | who | date | answer`. One row per answer: a question id of the book, a name, `yyyy-mm-dd`, the answer in plain words. A `pm:` source points at such a row, with its quote inside the answer cell, or at any line of a file whose front matter has `who:` and `date:` (the request). K47 checks both.
- Decision block, optional keys: `reference: [<aliases>]` marks a floor decision (`[mk]`, `[shot, web]`, `[pm]`). Every rule that names it must quote one of those aliases (K46). It needs no `changes`: R16 and D2 skip it. `searched: [<terms or pages>]` lists what was searched when the decision says the reference is silent; K52 wants 2 or more.
- Question block, optional key: `recommended: <one whole option>`. An option that ends with `(recommended)` counts the same. K49 blocks an open one-way door with neither.
- K50 blocks a rule (`unknown` or `conflict`) or a ripple or part-way row (`unknown`) whose questions are all answered. K51 blocks a rule or row that is `decided` while a one-way door it names is open. K53 blocks a ripple row of a delete, archive or merge action whose answer word differs from the first word of the link row's end-of-life cell (an `n/a` cell is skipped).
- `--done` adds D1 (every one-way door is answered, and its `answer` names a decision whose `decided_by` is not `agent ...`, or quotes a `pm:` row), D2 (no decision with empty `changes`, except a `reference:` decision) and D3 (every row in the `pm` alias's answer files names a question that is answered in the book).
- Report lines: R20 rules not yet confirmed (`unknown`, `conflict`, or `decided` under a decision whose `decided_by` starts with `agent`); R21 refusal rules whose every quote is a click step or a screen tip; R22 `decided` rules with a number that none of their quotes holds.
- Action front matter, optional key `ours: no-code-yet`: the code does not have this action yet. INV1 skips such a page when the inventory lacks the action, or its inventory row lists no start. R23 lists every page it skips. A page the inventory gives a start is still checked. K75 blocks a page with the mark that has a rule, ripple or part-way row with `status: today`: the mark says the product cannot do it, and the row says the code does. Take the mark off, or move the row to `unknown` with a question.
- INV1 also passes an action page with no `started_from` whose `started_by` names another action page (as K13 does).
- From review round 3 (2026-10-19), the 4 kinds of miss: K54 every delete, archive or merge action has a ripple row for each link into its thing whose cell is not `n/a`; K55 an `n/a` end-of-life cell is false when the target has that verb's action, or an archived state that a non-delete action enters; K56 a `today` ripple or part-way row names a `decided` rule only when that rule quotes code (an alias that is not `pm`, `fig`, `shot`, `web` or a `reference:` alias); K57 a row or rule that names an answered question names the decision that answers it or is in its `changes` (conflict rows skipped); K58 no text calls an answered question open; K59 an action in a history row that writes an activity or audit row lists the kind in `writes_history`; K60 no rule says `decision: none` while a decision's `changes` names it; K61 no history row, keep row or audit-writing rule keeps a personal value in plain words (a person's name, an email address, an IP address, a user agent, a typed value) unless it says it is masked, dropped or erased, or an open conflict names it; K62 a rule tree or filter list stored on 2 or more things has one personal mark; K63 a keep row never says "nothing erases them" for a thing with a personal field without naming an erase; K64 a keep row that says rows stay forever does not meet a person-delete cascade on its person link. Reports: R24 same answer, other rule; R25 sweep and erase actions with no ripple row for a link into a thing they delete; R26 old-bug words in a decided rule's id, or a title number the sentence lacks; R27 words of an option a decision did not choose, on a page of a thing it changes; R28 things with a personal field and no erase path; R29 screen rows that say match yes on a decided rule that quotes no code; R30 a ripple row whose answer is copy, clear, cascade or block is `decided` with no code quote on the row or its rule, on a page not marked `ours: no-code-yet` (the book said the store changed and nothing had read the store).
- K03 skips `.md` and `.json` file names, and any dotted name the book writes as code somewhere (a right like `asset.write`).
- A decision page's front matter `reference:` counts like the block key (K46 read only the block before).
- Change block, optional key `bug: bug.<slug>`: the line's book bug this change fixes. Any other shape fails K05.
- A rule that holds on every screen (how a date, an empty list, a refusal reason or a deleted linked item is shown) lives on a conventions page, `conventions/<area>.md`, kind `conventions`, id `conv.<area>` (template `book/templates/conventions.md`). Its rules are `conv.<area>.r.<slug>` and its examples `conv.<area>.x.<slug>`; every rule check reads them like any other rule, and K32 lets this page kind hold rules. A screen text row cites such a rule in its `rule` cell. check-today's C9 refuses a change note row that says a rule holds on every screen and is not a `conv.` rule.
- K68: every row that names a rule a decision's `changes` lists is itself in `changes`, or names that decision (a reversed rule must not leave a keep row, state row or ripple row saying the old thing). Case rows only point at a rule and are skipped.
- A lock rule is a rule with `locked` in its `cases`; its examples say `case: locked`. A lock example names the state it refuses in, in its `states` list, and the action it refuses by id: it sits on that action's page, or its `when` line names the action id.
- K69: a lock example that refuses an action in state S, while another state's `enters by` cell says that action enters it from S, is two answers for one move. The cell says "from S" when the part that names the action also names S by its id, or by its label after `from`, `on`, `in` or `while` ("from approved", "on an approved record"). The cell is split into parts at `;`, and at `,` before an id. Refusing an action in the state it enters (already done, done again) is not a clash. A refusal for another reason (bad input, in use) is not a lock rule, so K69 skips it.
- K70: no two states of one thing share one label (the `state` cell, case and spaces ignored). One label for two states lets a screen or a gate that compares the label treat one state as the other.
- K72: every screen on a screens page has a `Screen cases` row for `figures`, `before-first-answer` and `loads-in-pieces`, and, when `loads-in-pieces` is not n/a, for `direct-link` and `filter-cleared`. Each names a rule, an example, a question, or `n/a: <reason>`. The rule lives on the page of the thing the screen reads. A screen's worked-out state (a count, the layout before the first answer, what a page of results shows) had no home, so the gap scan had nothing to compare it with.
- K73: a choice field named in another field's `required` cell (`when <mode> = <value>`) lists its values in its type cell, `choice: a, b, c`. Each value is named by some field's `when`, marked `(none)` when on purpose no field holds content, or covered by an open question that blocks the mode field. Each `when` value is one of the listed values. Other readers see the type as `choice`; the values are in `B["choices"]`.
- K76: every rule of a write on a live action page (a core verb, or domain with `writes_fields`) has an example whose `then` has a line `read back: <the next place that shows the result>`. A refusal is skipped: an `If` rule, a rule whose sentence refuses, or a rule with `who-may` or `locked` in its cases. write-proofs P17 asks the same of the proof.
- K71: every lock example (`case: locked`) lists the state it refuses in, in `states`, and names the action it refuses by id. Without both, K69 has nothing to compare, so a clash written in plain words would pass.
- K62: one stored name (`stored as`) on 2 or more things has the same type, personal mark and 'holds ids of' targets on each, or a conflict row on one of the pages names the field id or the stored name. A json field with one stored name on 2 things always blocks: the shared JSON shape is a thing of its own.
- inventory `screen_texts` (unifyapps reader, frontend.py `texts()`): the words a screen says on its own, one row each: `screen`, `kind` (`toast`, `error`, `message`, `tooltip`, `built`), `text` with every `${expr}` written as `<name>`, `built_from` (those names), `source`. scan-gaps find.py compares them with the book's `.t.` rows: a row the screen repeats with nearly the same words is a `rule-differs` candidate.
- Frames inventory (`stack: "frames"`): `sources[].alias` is `fig`, rooted at the out folder; `inputs` lists each input file with `read_by: figma | eye`; extra sections `screens` and `screen_texts`; controls carry `type`, `screen`, `frame`, `node`, `read_by`, and `calls` is an action id, `opens screen.<id>`, `no action: closes or leaves the screen`, or `unknown`; things carry `guessed`; `gaps` has `controls_no_action`, `things_guessed`, `frames_no_thing`, `read_by_eye`, `files_skipped`. `automations`, `kinds` and `json_id_paths` are empty lists.

## Shapes added for journeys (2026-10-29)
- Action front matter `reads: [<thing ids>]`: the things the action reads to decide, besides its own. `[]` when none. Optional `undoes: <action id>`: the action it takes back; leave the key out when there is none.
- `<book>/journeys.md`, `id: book.journeys`, `kind: journeys` (template `book/templates/journeys.md`). One section per journey: `## journey.<slug> · <title>`, the lines `actor: actor.<who>` and `goal: <one line>`, a table `n | action | who | scene | must be seen | wait`, and an optional `also check: <part-way row ids> (step <n>)` line (K03 checks those ids). The journey writer writes it by hand; a script never picks the steps.
- The words (reader, important reader, build, change, interruption, window) live in `book/scripts/journeys.py`. check.py imports them. `python3 <plugin>/skills/write-prd/book/scripts/journeys.py list <book>` prints each important reader with its build inputs, change inputs and next steps, and the start pairs. `journeys.py check <book>` prints the J lines.
- Blocking: J1 every step names a live action page; J2 every step has a `must be seen` and a `wait` cell; J3 every important reader with a build input and a change input has an interruption (a build input, a change input, then the reader, inside 8 steps); J4 every start pair (X in R's `started_by`) runs X then R back to back in some journey; J5 every `undoes` names an action page; J6 every `reads` entry is a thing; J7 at least one journey runs an action from every part that has action pages (the main flow, end to end); J8 every action with `verb: read` runs in some journey, after one of its inputs when it has any; J9 every live action page runs in at least one journey. Reports: R35 action pages with no `reads` key; R36 important readers with no build input or no change input; R37 the book has no journeys page.
- Scoring: `python3 <plugin>/skills/write-prd/book/scripts/score_journeys.py <book> <bugs.json>` scores journeys.md against known bugs. `bugs.json` is `[{"id", "sequence": [action ids in order], "what", "status"}]`. Rows with `status: Pass` are left out, and one sequence in several rows counts once. A bug is caught when one journey runs all its actions in order (the main number; also counted inside 25 and 8 steps) or in any order. Each number is printed next to two baselines: a walk along the book's feeds (X starts R, or R reads X's thing) and a shuffle of the same steps, both cut to the journeys' lengths.
- **To tighten later:** with no `journeys.md`, J1 to J4 and J7 to J9 find nothing and R37 says so, even with `--done`, so books written before journeys still pass. Once every app's book has journeys, make R37 block under `--done`, and R35 block.
