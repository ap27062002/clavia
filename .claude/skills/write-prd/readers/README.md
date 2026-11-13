# Readers

A reader reads one app's code and writes `inventory.json`.
The writing agents and `check.py` trust that file for what exists.
So a reader lists only what the code shows. It never guesses an action.

There is one reader per tech stack:

| Folder | Stack |
|---|---|
| `unifyapps/` | Backend saved as UnifyApps entities (automations, objects). Frontend in React + TypeScript. |
| `frames/` | No code yet. Design frames: a Figma REST export, or a by-eye file an agent wrote from PNG images. |

## Run one

```
python3 <plugin>/skills/write-prd/readers/<stack>/read.py <source-root> --out <dir> [--config <file>] [--previous <inventory.json>]
```

Pass `--previous` with the inventory the book was written from.
Then a control id that named one control there is never given to another control.
A control whose id changed lists its earlier ids in `old_ids`.

The reader looks for its settings in `--config`, then `<dir>/config.json`.
Each stack has a `config.example.json`. Copy it and fill it in.
App names, table prefixes and folder names go in the config, never in the code.

Example, for the sample app Taskboard. `<backend>` is `folders.backend` in `product-book.json`:

```
python3 <plugin>/skills/write-prd/readers/unifyapps/read.py <backend> --out <work>/taskboard-read
```

It prints the count of each section, then three kinds of gap.

`unifyapps/fixtures/taskboard/` is a small Taskboard app in the shape Code Builder writes: a backend
folder, and `app/src` with `callables.ts`, `bindings.ts`, one wrapper per automation and shared components.
`unifyapps/test_read.py` reads it.

## What a reader must write

The shape is in `CONTRACT.md`. On top of it:

- **Every row has a `source`**: `<alias>:<path> "<quote>"`.
  The alias names a root in `sources`. The quote is an exact piece of that line, with no `"` in it.
  `<plugin>/skills/write-prd/book/scripts/parse.py` reads this shape and nothing else.
- **Every `sources[].root` is relative to the folder `inventory.json` is in**, never an absolute path.
  An absolute path breaks once its worktree is removed. Call `roots.relative_roots(inv, out_dir)` (`readers/roots.py`) just before you write the file.
  A step that reads a root calls `roots.find_root(root, inventory folder)`. It also finds an old absolute root again, under `git rev-parse --show-toplevel`.
- **Ids follow `<plugin>/skills/write-prd/book/scripts/ids.py`.** Thing ids may not start with a reserved word (`kind`, `screen`, ...).
  Action words may not start with a part word (`f`, `s`, `keep`, ...).
- **Same input, same output.** Sort every list. Two runs differ only in `made_at`.
  The integrator compares two runs to find what changed.
- **Only the highest saved version** of anything that has versions.
- **An action exists only if a writer exists, or a read-only unit that someone calls.** Here, a writer is an automation that writes a table, or one job of it.
  A record the frontend writes itself, with no automation, is a writer too (see `record_write` below).
  A button labelled "Archive" that calls an update is a screen control on the update action. It is not an archive action.
  A unit that writes nothing, itself or through calls, gets one row when another unit or a control a person uses calls it. Many callers can depend on what it does with an empty input, so that needs a page. With no known caller it gets no row. A screen that calls it as it opens is not a known caller, and neither is a control that also writes (its reads are on the way to the write).

## Keys the UnifyApps reader adds

These are extra. A tool that does not know them can skip them.

| Section | Key | Meaning |
|---|---|---|
| `sources` | `alias` | the prefix that sources use for this root (`be`, `fe`) |
| `things` | `defined: false` | an automation uses the table, but no saved object definition was found |
| `actions` | `automation`, `automation_name`, `version` | the automation that does the write, and its highest saved version |
| `actions` | `job`, `job_input` | for a many-job automation: the job (`rename`) and the input that picks it (`action`) |
| `actions` | `writes`, `writes_through_calls` | tables it writes itself, and tables the automations it calls write |
| `actions` | `only_reads: true` | the automation writes nothing, and another automation or a control calls it (verb `read`, one row for all its jobs). `check.py` report line R40 names it until it has a page or a not-written row |
| `gaps` | `called_reads_with_no_thing` | an automation that writes nothing and is called, but reads no table of the app, so no thing can hold its row. R40 names it. A not-written row uses its automation id |
| `actions` | `job_default: true` | the job a many-job automation does when its job input is left out (job `""`) |
| `actions[].started_from` | `kind: timer`, `kind: api`, `name`, `how` | started by a schedule, or by an outside API call; `name` is the calling automation's name; `how` says when the job is passed in a variable or the automation comes from a list of ids |
| `things` | `stored_as: json:<table>.<field>` | a thing kept as a JSON list inside another table (config `json_things`) |
| `screen_controls` | `screen`, `event`, `calls_name`, `job`, `also_calls`, `actions`, `not_matched` | where the control is, the automation it calls and which job, other calls it makes, the inventory actions it starts, and calls that match no action |
| `actions` | `record_write`, `record_write_in` | a record the frontend writes itself through a storage binding, with no automation: the storage op (`create_record`, `update_record_by_id`, `delete_record_by_id`) and the function the write is in (`useAddComment`). `automation`, `automation_name` and `version` are `null`. The id takes the function's words without the table's: `useAddComment` on `tb_comment` is `comment.add`. A write straight in a component takes the op's verb and the component's name: `comment.create-in-comment-box`. So a new file that writes the same record never moves an id |
| `screen_controls` | `calls: record <op> <table>` | the control writes that record itself; `calls_name` is the function the write is in |
| `screen_controls` | `drawn_in` | a control one of our own components draws, whose work the screen that mounts the component hands in as a prop. The row is on the mount's screen, its `source` is the mount, and `drawn_in` is the line that draws the control. Each screen that mounts the component gets its own row |
| `automations` | `trigger`, `calls` | how it starts, and the automations it calls |
| `kinds` | `id`, `from` | the book id `kind.<list>.<value>`, and where the list was found |
| `json_id_paths` | `field`, `from_help` | the top field, and `true` when the path was read from the field's help text, not its schema |
| `json_id_paths` | `points_to: a\|b` | the id names one of several things (a code map, or a sibling `type` field, says which) |
| `json_id_paths` | `target_source`, `target_from`, `points_into`, `own_handle` | where the target was read; the item list the id points into; `true` when the id is the item's own handle |
| `screen_controls` | `event: load`, `event: action` | a start when a screen opens (an effect or a query); a named entry of an action map handed to a menu |
| `kinds` | `code` | the number a code table maps the value to (`"trigger:opens_email": 10`) |
| `kinds` | `from: code list <name> in <automation>` | a value only a list in automation code has, added to the frontend list it matches (most values shared) |
| `json_id_paths` | `points_to_list` | the targets of `points_to: a\|b`, as a list |
| `json_id_paths` | `from_code`, `kinds` | `true` when the path was read from an automation's map of item kind to id keys (`callWebhook: ['webhookId']`), because the JSON field declares no keys; `kinds` lists the item kinds that hold the id |
| `screen_controls` | `event: auto` | a start no person clicks: a hook runs it (`useAutosave({ save })`, a keyboard shortcut). An effect whose writes all run from a `setTimeout` is labelled `Autosave`, from a `setInterval` `Timer`, from a ⌘S key listener `Keyboard save` (other keys: `Keyboard shortcut`) |
| `screen_controls` | `old_ids` | with `--previous`: the ids this control had before (same file, line and event; else same file, event and label) |
| `gaps` | `control_ids_kept_apart` | with `--previous`: controls that got the next free number because their id named another control before |
| `json_id_paths` | `by_kind` | the target for each item kind, when the target depends on the kind (config `json_kind_maps`): `steps[].choices[].value` holds a static list id in an Add to List step and a comment id in a Comment step. `points_to` joins the targets that are things |
| `screen_controls` | `browser_only`, `browser_work` | a labelled click whose handler calls no automation but works in the browser (`download`, `copy`, `print`); `calls` is `none: browser only` and `actions` is empty. `gaps.browser_only_controls` lists them |
| `json_id_paths` | `field_source`, `moved_out` | config `json_kind_maps` `also_in`: a free JSON field the code says holds the same rules (a report's `dynamic_list`), and the code line that says so; config `moved_out`: a list whose ids the save moves to a field of their own on some tables (`crm_project_id`), left out of `by_kind` there, with its source |
| `gaps` | `json_ids_outside` | ids kept in another system (config `outside_id_words`, like `crmProjectId`): not links between things here, so not in `json_id_paths` |
| `gaps` | `screens_not_read` | the screens this reader did not read: `no frontend root`, or each saved page file of a no-code app (`be:entities/e_interface/<id>_<n>.json`, config `backend.no_code_pages_dir`). Its actions may start on those screens. A screen with no control and no text in the inventory counts as not read, so INV1 then takes the book's own control rows on it as starts, R49 lists them, R48 skips them, and scan-gaps makes no stale-code row from `actions_with_no_start` for an action the book starts there. A book row on a screen the reader did read must still match the code |
| top level | `gaps` | what the reader saw but could not place. Not facts about the app. `frontend_ids_with_no_automation` rows give the id, the binding name, a source, and the controls that call it |

## Frames (no code yet)

For a new app, the only source may be its design.
The frames reader turns design frames into the same `inventory.json`.

```
python3 <plugin>/skills/write-prd/readers/frames/read.py <frames-dir> --out <dir> [--config <file>]
```

It reads every `*.json` file under `<frames-dir>`, sub folders too.
It writes `frames.md` (one line per screen, control and screen text) and `inventory.json`.
Every source points at a line of `frames.md`: `fig:frames.md "<the whole line>"`.

**Get the frames out of Figma.** Save the file as JSON with the REST API:

```
curl -H "X-Figma-Token: $TOKEN" https://api.figma.com/v1/files/<key> > frames/<key>.json
```

`/v1/files/<key>/nodes?ids=...` works too. So does the Figma connection's output, saved in that same shape.
The json file name is the file key, unless the config `file_key` says another.

**When the Figma connection is down.** Export each frame as a PNG.
An agent looks at each image and writes the by-eye shape:

```json
{"read_by": "eye", "file": "email-list", "frames": [{"id": "img-01", "name": "Email list", "image": "email-list.png",
  "nodes": [{"id": "img-01.1", "type": "button", "text": "Delete", "goes_to": "img-02"}]}]}
```

Node types: button, link, menu-item, tab, toggle, checkbox, input, select, text.
Every row from it is marked `read_by: eye`, and `gaps.read_by_eye` lists its screens.
The reviewer checks every eye-read control against its image. All of them, not 1 in 10.
A by-eye file written from a request in words (write-prd Way 2, item 4b) has no `image`: the reviewer checks every control against the request's own lines instead.

**A frame shows what a screen offers, not what happens.**
A button labelled "Delete project" says a person can ask for a delete. It does not say what the delete does.
So the reader guesses things and actions from words, and marks each guess:

- A frame's thing comes from config `frame_things`, else from its name ("Project list" -> project, `guessed: true`).
- A label that starts with a verb word starts an action ("Duplicate" -> `email.copy`). Other labels with a prototype link only open a screen.
- Every behaviour rule stays `unknown` until the PM answers.

Extra keys: `inputs` (each file and how it was read), `screens`, `screen_texts`,
and on controls `type`, `screen`, `frame`, `node`, `read_by`, `opens`.
Gaps: `controls_no_action`, `things_guessed`, `frames_no_thing`, `read_by_eye`, `files_skipped`.

## Add a reader for another stack

1. Make `readers/<stack>/read.py`. Python 3 standard library only. Node is fine if you reuse a stable script.
2. Take `<source-root> --out <dir> [--config <file>]`. Write `<dir>/inventory.json`.
3. Put every app-specific word in a config file. Write `config.example.json` beside the reader.
4. Fill the six sections. Map your stack's words to them:
   - **things**: stored tables (a Prisma model, a Django model, a SQL table).
   - **actions**: each server entry point that writes a table (a route, a mutation, a job), and each that only reads and that other code or a control calls (`only_reads: true`). Name it `<thing>.<verb-words>`.
   - **started_from**: the screen controls that call it, the other server code that calls it, and its timers.
   - **screen_controls**: buttons, menu items and row actions, with the call each makes.
   - **automations**: the server units, with what each reads and writes. Leave it empty if the stack has none.
   - **kinds**: closed lists from union types, enums and registries.
   - **json_id_paths**: ids stored inside JSON fields.
5. Check it on a real app:
   - every `source` resolves (the file exists, the quote is on that line);
   - every id passes `<plugin>/skills/write-prd/book/scripts/ids.py`;
   - two runs give the same file;
   - pick 10 rows at random and read each one against the code by hand.
6. Add a row for the stack to the table at the top of this file.

## How the UnifyApps reader finds things

Plain words, so the next reader can borrow what works.

- **Backend.** Each entity file is `<id>_<version>.json`. Only the highest version is read.
  Storage nodes give the tables an automation reads and writes. Call nodes give who calls whom.
- **Jobs.** When an automation takes an `action` input, the reader collects the values its code compares that input to.
  It also reads the lists in its refusal message ("must be one of a, b or c") and its description ("action is a | b").
  Each job that writes becomes an action. A job that only reads (`list`, `archive_check`) does not.
- **Frontend.** A string that is a known automation id marks a call.
  A generated binding (`export const MOVE_TASK = { automationId: "...", storedInputs: {...} }`) holds the id.
  A wrapper that sends `{ ...MOVE_TASK.storedInputs, parameters }` reaches it through the spread.
  From each control's handler, the reader follows names to where they are declared.
  That means local functions, hook results, members of returned objects, imports, and one prop up to the parent.
- **Records the frontend writes.** A storage binding is a value whose `resourceName` is a storage write
  (`storage_by_unifyapps_create_record`, the same names the backend's storage nodes use).
  A write function reaches one, itself or through another write function (`useCreateRecord`).
  A call of a write function that is handed a table is a record write: `useCreateRecord(ENTITY.comment)`.
  The table is a literal, a constant, or a member of a constant object (`ENTITY.comment: 'tb_comment'`).
  A write function handed only a variable is plumbing: the call further out that hands the table is the write.
  A write function that hands back an object (`return { rows, refetch, create }`) writes only through the parts
  that reach a storage write. So the write is a use of such a part: `tasks.create(...)` after
  `const tasks = useRecords(ENTITY.task)`, or `create(...)` after `const { create } = useRecords(...)`.
  A screen that uses only `rows` and `refetch` writes nothing.
  Each record write is an action, and the controls that reach it start it, like an automation call.
- **Shared components.** A control a component draws, whose handler only passes a prop on
  (`onClick={() => onRemove(task.id)}`), shows on every screen that mounts the component.
  Each mount gets its own row, on the mount's screen, with the mount's handler and the words the component draws.
  A component is not a screen, so the component's own row is dropped. There is no limit on the number of mounts.
  It stops at a call that is handed the id. Past that point is request plumbing.
  A literal like `action: 'rename'` on the way says which job the control asks for.
- **Jobs passed in a variable.** `call('create_type')` or `run(action)` count as a guess: kept only when the automation has that job. A verb map `WRITERS[action]` keeps the entry whose key matches a sure job word met further out.
- **Starts with no click.** Effects and query hooks are followed. A hook's start is shown where a screen uses the hook ("On load").
  A start made by a timer or a key listener is labelled for it ("Autosave", "Timer", "Keyboard save").
- **Jobs picked by a flag.** `action: isNew ? 'create' : 'update'`, or a helper handed to the call that builds such an object (`run(listWrite({ isNew }))`), gives both jobs.
- **Literals handed to a function.** `update(id, { kind: "move" })` makes `if (op.kind === "archive")` and the other side of `op.kind === "unarchive" ? a : b` dead inside `update`.
- **Not calls.** A value only compared (`TREE.automationId !== ''`), a value read off a write's answer (`res.a ?? res.b`, or a ternary of awaited calls), and a set of functions only handed over to be kept (`connect({ create, clone })`) do not start anything.
- **Helpers and stores.** A function handed to a helper (`statusItems(u, set)`), a value typed with an interface (`remote!.createReport()` with `const remote: ReportRemote = {...}`), and members read off members (`ab.write.discard()`) are followed.
- **Automations called from a list.** A call whose automation id is a variable reaches every automation id written in the caller's own file.
- **Default jobs.** When the job input is optional and the automation says what leaving it out does, or another automation calls it without one, that default job is its own action.
- **Kinds.** String unions and enums, picked in the config or found by name.
  Also pick lists on saved objects, and the `const` values that tell one-of shapes apart.
- **JSON ids.** Nested schema fields named `*_id` or `*_ids`, and ids named in a field's help text.
  An id name no table fits takes the table that same-named fields point at with a foreign key (`newOwnerId` -> `owner_id` -> sales person).
  An id whose first word names another system (config `outside_id_words`) is not a link here.
- **JSON ids picked by kind.** Config `json_kind_maps` names code that says which id an item kind holds.
  An exported map (`CHOICE_SPEC = { addToList: { key: "staticListId" } }`) gives the target of a step choice's value per step kind.
  Calls that pair a key with a named list (`spec("K-42", ..., lookup("webhook"))`) give the target of each rule constraint's values, in every table whose schema has that free object (`constraints`).
  The path ends at the key (`rule_tree.children[].constraints.K-42`), the part a link row's `stored at` names; the ids are in that key's `values` list.
- **Values handed in.** A literal handed to a function holds in all of it, closures too, and goes on when the function hands the name to another call.
  `const lifecycle = useLifecycle({ kind: "static" })` then `lifecycle.archive` reads the hook with kind = static.
  A map of functions handed to a function (`runLifecycle(action, kind, id, runners)`) is followed only into the members that function still calls for those values.
  A test on a known value picks one side: `kind: row.type === "Static" ? "static" : "dynamic"`, `const isStatic = row.type === "Static"`.
- **View facts.** Config `frontend.view_facts` states a value a view can rely on when its parent picks it from row data (the dynamic list editor never shows a static list). Each entry gives `file`, `component`, `facts` and a `why`.

## Known limits of the UnifyApps reader

- A call made through a store or a registry that is filled at run time is not followed.
  Its action shows up with no screen start.
- An editor that saves on every change credits each field with every write the editor page makes.
- A job picked by a variable, not a literal, is matched by the control's label. If that fails, the control lists it under `not_matched`.
- Branches are not run. A handler that can do two jobs (move, or unarchive when the folder is archived) is credited with both.
- A start on page load is credited to the screen that uses the hook, one or two hooks up.
- Ids inside JSON that no schema or help text names are not found (for example, ids only inside automation code), unless a code map or `json_kind_maps` names them.
- A row value that picks a view (`if (row.type === "static") return <StaticView/>`) is not followed. Without a `view_facts` entry, the other view's controls keep both kinds.
- A named list whose name is not a table (`page`, `segment`, `any_list`) gives no `json_kind_maps` row.
- A control a component draws and wires itself (its handler calls a hook, not a prop) does the same work everywhere. It has one row, on the component, however many screens show the component.
- A record write is found only through a call that hands the table to a write function. A storage request built by hand in a component, with the table written into it, is not found.
- A write function that does several storage ops (one hook for create, update and delete) credits each of its calls with all of them.
- The answer of a write function that hands back an object is followed only in the function that calls it,
  when it is kept in a name or taken apart there. Handed on as a prop or returned, a write through it is not found.
- Two hooks of the same name in two files that write one table clash. The second, by file path, gets `-2`.
  A record write whose id an automation's action already has always takes the `-2`, so the automation's id stays.
- A no-code app's pages (`entities/e_interface`) are not read. Their controls do not show, so their actions have no screen start.
  `gaps.screens_not_read` names each page file, so no check blames the book for it. Reading them needs a real saved page file to plant from.
