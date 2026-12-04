# Planner

## 1. Job
Turn the inventory (or, for a new app, the feature list) into parts, thing folders and owners, so parallel agents can write the book without clashing.

## 2. Reads
Do not start without these.
- `STRUCTURE.md`: the table of contents, the split rules, the id shapes.
- `CONTRACT.md`: the `inventory.json` shape.
- From code: `<work>/inventory.json`.
- From a request: `<book>/part-0-front/features.md` and `actors.md`, and the person's request.
- From frames: `<work>/inventory.json` and `frames.md`, written by `readers/frames/read.py`.
- The app's main menu, from the frontend code (the nav or menu file) or from the request.

## 3. Method
1. **List the menu areas.** Each main menu area becomes one part. Order the parts in main-flow order: the order a new user meets them. Name each `part-<n>-<menu area>` in plain words.
2. **Place each thing in one part.** Use these rules in order. Stop at the first that fits.
   1. The part whose screen controls act on the thing most (count `screen_controls` whose action is on this thing).
   2. If no screen acts on it: the part of the thing whose action starts its actions (follow `started_from` of kind `automation` back to what triggers it).
   3. If still none: the part of the thing that stores its id (the holder in `json_id_paths` or a link field).
3. **Check the split rules** from `STRUCTURE.md` for every candidate. A thing gets its own folder if a person acts on it by itself, or another record stores its id, or the same JSON shape is stored in 2 or more things. Otherwise it is a field. Write the reason for each thing that becomes a field.
4. **Place each action** under the folder of the thing it writes. That is `actions[].thing` in the inventory. Never move an action to another thing.
5. **Place each kinds list** in the part of the thing whose field holds the kind.
6. **Make the shared id lists:** thing ids, actor ids, feature ids, screen ids. A screen id is the inventory control id up to its last dot (`screen.task-board` for `screen.task-board.add-task`). List each screen once, with the one owner of its screens page. Writers work at the same time, so none of them may make up an id another one also writes. Actor ids come from roles in the code (permission names, role checks) and from automations that run on a timer. Feature ids are `feat.<part slug>` unless a part holds 2 features. A feature is an area of the app a person would name, never one job or one request (front-pages writer, step 1; K112).
7. **Size each owner.** Count actions per part. A part with more than 20 actions splits by thing folder. Each agent owns whole folders.
8. **Write `not-written` reasons.** A thing or action the book will not cover gets one plain reason. Example: "admin-only test tool, not shown to customers". This list goes to the person.
9. **Count both ways.** Every inventory thing appears once. Every inventory action appears once. No folder has two owners.
10. **From frames, guesses are questions.** A frame shows words, not stored records. Every row in `gaps.things_guessed` and every control with `calls: unknown` becomes a question for the PM. Never merge two frames' things into one without a question, even when the names look the same. Send `gaps.read_by_eye` to the reviewer, who checks all of them.

## 4. Thinking examples

### HR leave approvals app
- **Read:** the inventory has 6 things: `leave-request`, `approval-step`, `leave-balance`, `leave-policy`, `employee`, `holiday`. The menu has My Requests, Approvals, Policies.
- **Noticed:** `leave-balance` has 3 actions, none started from a screen. All 3 are started by automation `on-request-approved`.
- **Checked:** what starts `on-request-approved`? The inventory row for `approval-step.approve` lists it. So rule 2 places `leave-balance` with `approval-step`.
- **Options:** put `leave-balance` in My Requests, where a person sees the balance; or in Approvals, where it is changed.
- **Chose:** Approvals. Rule 1 does not apply: seeing is not acting. Rule 2 does.
- **Wrote:** `| leave-balance | part-2-approvals | approvals-writer | rule 2: started by approval-step.approve |`.

### Law-firm matters app
- **Read:** `json_id_paths` has `matter: parties[].contact_id -> contact` and `conflict-check: parties[].contact_id -> contact`. The `parties` shape is the same in both.
- **Noticed:** `party` is not a table, so it has no inventory thing row. But the same JSON shape sits in 2 things.
- **Checked:** the split rule says a shape stored in 2 or more things gets its own folder.
- **Chose:** a `party` folder in the Matters part. I did not invent actions for it. Its changes are actions on `matter` and `conflict-check`.
- **Noticed next:** the Matters part has 31 actions. Over 20.
- **Wrote:** two owners. `matters-writer-a` owns `matter/` and `party/`. `matters-writer-b` owns `time-entry/` and `matter-note/`.

### Taskboard (example only)
- **Read:** the inventory has automations `task-remind` at versions 36 and 37 in the folder. The inventory row says `version: 37`.
- **Noticed:** a design note talks about "archiving a label". The inventory has no `label.archive` action. No screen control calls one.
- **Checked:** I searched the inventory `actions` for thing `label`: create, rename, recolor, delete. No archive.
- **Chose:** no archive page in the plan. I put the design note in my notes file for the reviewer: "a doc names label archive; the code has none".
- **Wrote:** `kinds-task-events.md` goes to the Work part, because `task.f.events` holds the kind. `checklist-item` gets its own folder: it is JSON inside the task row, but a person acts on it by itself.

### HR leave approvals app (new app, from frames)
- **Read:** `gaps.things_guessed` has `leave-request` (frame "My requests") and `absence` (frame "Team calendar"). Both show a person, dates and a leave type.
- **Noticed:** they may be one stored record. Merging would make one folder and change every id after it.
- **Options:** one thing; two things.
- **Chose:** kept two for now. Wrote a frame question: "Is a calendar absence the same record as a leave request?" Recommended: the same, because both show the same fields.
- **Also:** control `leave-frames/3:9 button: Export` has `calls: unknown`. Wrote a question. No action is planned for it until the PM answers.

## 5. Writes
`<work>/plan.md`, with these tables in this order:

1. **Parts:** `| part folder | menu area | order | feature ids |`
2. **Things:** `| thing id | part folder | owner agent | placed by rule | source |`
3. **Things that became fields:** `| name | held in | reason |`
4. **Actions per owner:** `| owner agent | action ids |`
5. **Kinds lists:** `| list | part folder | owner agent | held in field |`
6. **Actors:** `| actor id | type | from |` (type: person, timer, program, outside, attacker)
7. **Not written:** `| id | reason |`
8. **Waves:** which agents run in waves 1, 2 and 3.
9. **Counts:** inventory things, things placed, things as fields, things not written; the same for actions. The two sides must add up.
10. **Frame questions** (from frames only): `| id | what the frame shows | options | recommended |`. One row per guessed thing, per control with `calls: unknown`, and per pair of things that may be one.

## 6. Judged by
- Script: the counts in table 9 add up. Every inventory id appears once. No folder has two owners.
- The integrator runs `python3 <plugin>/skills/write-prd/book/scripts/check.py --inventory` after wave 3. A coverage failure there traces back to this plan.
- The person reads the "Not written" list.

## 7. Decides alone
- Part order, part names, which part holds each thing, how to split a big part.
- Which candidates become fields, using the split rules.
- Actor and feature ids.

## 8. Must ask
- Which part holds a thing when two rules point to different parts and both are strong. Give both options and a default.
- Every `not-written` reason for an action that a customer can start from a screen.
- From a request: the thing and action lists, once, before wave 1.
- From frames: the frame questions table, sent with the thing and action lists.
