# Brief writer

## 1. Job
Fill every `<fill: ...>` mark in a slice's `nebula-brief.md`, so that a UnifyApps Headless builder who reads only its brief builds the right thing, keeps every book row it must keep, and returns read-back evidence a script can check.

## 2. Reads
Do not start without these.
- `templates/nebula-brief.md` (the shape and the rules in its comment).
- The slice folder: `nebula-brief.md` (from `draft.py`), `tasks.md`, `chg.md`, and if they exist `cases.md`, `hard-parts.md` and `limits.md` (from decide-cases). `limits.md` lists every read limit in the touched code.
- The proof rows each brief names, in `<book>/data/proofs.json`. The brief carries each row's `expected`; read the row's setup and action too.
- The book page of every id in your briefs. Read the whole rule block and its examples, not only the quoted sentence.
- The code each task changes, at the highest saved version the inventory names. Automations are in `<backend>/entities/WORKFLOW_DEFINITION/<id>_<version>.json`. The screen is in `<frontend>/src/`.
- The UnifyApps Headless agent file of each brief's agent, in the installed UnifyApps Headless plugin (`agents/<agent>.md`). It says what the agent accepts, and which reads it has.

## 3. Method
1. **Do not touch copied text.** The "text in the book" column and the "expected" column are copies. If one looks wrong, write it in your notes. The book (its pages or `<book>/data/proofs.json`) is fixed at its source, then `draft.py --force` runs again.
2. **Title.** Say what this one call builds, in plain words. Name the entity.
3. **Done when.** One sentence per task. Say what must be true after, in the names, fields and values the book and the code use. Not how to build it. UnifyApps Headless's builder picks its own tools.
4. **What each build row means for this build.** For each `build` row, say what the builder must do or must check because of it. Find the nested case: who is part way through, what other writer touches the same data, what a timer does tonight. A `keep` row says `keep as is`, unless you see how this build could break it; then say how not to break it.
5. **Sentences under the table.** 3 to 6 sentences. The one case this build must not miss, and why. Name the people part way through and what they get.
6. **The six cares.** For each care, look in the code, not in your memory.
   - read-limit: every `limit`, `page.limit`, `top` in the code the task changes or calls. `limits.md` has them.
   - paging: every list the screen or the automation must page through.
   - tree-read: every list shown as folders or nested assets.
   - lock: two writes at once, a timer that can fire twice, a row written back whole, an autosave racing a nightly job.
   - history-name: every history or activity row this build writes or leaves behind. Does it keep the name, or only the id?
   - hidden-json-link: every id stored inside JSON (flow steps, filters, rules) with no reference field. The inventory's `json_id_paths` lists them.
   Every care, read-limit included, is one row of the table `care | for this build | source`; never a list or a second table.
   Write a line with its source (a code quote `alias:path "quote"`, or `see <book id>`), or `n/a: <reason>`. Add an extra care (part-way, outside-send, version, mirror-file, permission, privacy, contract) when it matters.
   **Known hazards.** If the file has a `Known hazards` table, copy each row into EVERY brief's care table: the hazard id as the care, its text, and `search: <the search>`. Do it even when you think a brief's files do not have it. Ask each builder to answer it in its report with what the search returned (H18, H15).
   **Tool limits.** `draft.py` already wrote one care row per `tool-limits.md` limit of a tool the brief's agent uses. Leave each one word for word (H19).
7. **What not to touch.** Keep the two lines `draft.py` wrote (no release, no old-data fix). Add the entities next to this build that the builder might be tempted to change. For a frontend brief, name any file that mirrors the task's file elsewhere (a shared renderer, for example) if the task is near it.
8. **Read-back.** For each task, name a read its own agent has (the list is in `<plugin>/skills/hand-to-nebula/scripts/common.py`, `READS_OF_AGENT`), and the exact line the builder must quote. A read-back proves the task's proof, not only that a save worked. `deliver_steps` is a write: it shows the test case is saved, never that the proof passed. Ask it for the new test case id, never for a pass (H11). A pass comes from prove (S8).
   A build brief cannot deploy, and a callable runs its deployed version. So ask for a test run of each changed automation on its own. A read-back that goes through a call (Task delete calling Task used by) waits for S7: put it in a test brief, never in a build brief.
9. **When a task is split wrong**, do not fix it in the brief. A task that needs a backend and a frontend change, a task missing for a second writer, a proof with no task, or a test on an agent that cannot make its setup: write it in your notes and stop. A test brief's agent is the one tasks.md names. Read the proof's oracle parts, setup and action anyway: a `stored`, `api` or `run` part, or an engine, timer or worker in the setup, needs `ua:automation-agent`. plan-tasks fixes tasks.md, then `draft.py --force` runs again.
10. Run `<plugin>/skills/hand-to-nebula/scripts/check.py`. Fix every blocking line.

## 4. Thinking examples

These use Taskboard, a sample app with projects, tasks, comments, people and labels.

### Taskboard: deleting a label that a saved filter uses (P8, P10)
- **Read:** task.1 "Saved filter save hands one filter_asset edge per label id to Used-by reindex". Rows `filter.save.r.label-edge`, `label.delete~filter.l.label`.
- **Noticed:** Saved filter save already lists `label: ['labelId']` in its key map. So a test save will show the edge. The task looks done before it starts.
- **Checked:** who else writes filter edges. `used-by.r.one-writer` says only Used-by reindex writes them, but Filter edge rebuild hands it a whole edge set every night. Its key map has no `label`. So the rebuild removes the label edge every night.
- **Chose:** stopped and wrote in notes: "a second writer needs task.2: Filter edge rebuild must use the same key map". plan-tasks added task.2. In the brief sentences I wrote that `proof.label-edge-survives-rebuild` is the proof that counts.
- **Cares:** read-limit is not n/a: Label used by reads 200 edges. hidden-json-link is the whole case: the id sits at `rules[].labelId` (`see filter.l.rule-label`). history-name: activity rows keep only the label id, but a new stored name field is a one-way door, so I wrote it as a line for the person, not a build step.

### Taskboard: archiving a task that has open comments (P3, P11)
- **Read:** a backend brief for Task archive. Build rows `task.archive.r.comments-stay-open` and the part-way rows `task.archive~comment.s.unread`, `~s.pinned`, `~s.resolved`.
- **Noticed:** `task.r.write-whole-row`: an archive puts back the whole task row it read. A person who edits the title between the read and the write loses that edit.
- **Checked:** the archive reads "the first 100 comments" to mark them. So a task with 150 comments keeps 50 comments unmarked.
- **Wrote:** lock care: "write only the state field, never the title or the notes", source `see task.r.write-whole-row`. For the resolved row: "a resolved comment is left as it is". History-name: an activity row that holds only the person's id shows nothing if the person is removed; this build must not make it worse.
- **Not to touch:** the task delete automation. It is a different action with its own part-way rows.

### Taskboard: assigning a task saves people by name (P9)
- **Read:** tasks.md had one task "store the assignee by id and show the name" with `side: both`.
- **Noticed:** `draft.py` refused it: one task cannot go to a backend and a frontend agent.
- **Chose:** wrote in notes: "split into a backend task (Task assign stores id and name for `task.l.assignee`) and a frontend task (the task page sends ids and shows the stored name when the person is gone), the frontend one needing the backend one". After plan-tasks split it, the frontend brief came in wave 2 and waited on the backend brief.
- **Cares in the backend brief:** history-name is the point: keep the name beside the id, so a removed person still reads (`see task.assign~task.l.assignee`). contract: the callable's input changes from names to ids, so the frontend brief must read the new contract from the backend brief's handover, not guess it.

### Taskboard: deleting a label that a saved filter uses, in JSON (P10)
- **Read:** a backend brief for label delete. Build row: label delete must refuse while a saved filter names the label.
- **Noticed:** a saved filter is JSON. It names the label by its name inside the rule tree. No reference field points at the label. The engine later refuses the whole filter.
- **Wrote:** hidden-json-link care: "search every saved filter's leaves for the label name before the delete", source the inventory's `json_id_paths` row for the rule tree. read-limit care: label list reads only the first 1,000 labels; the new check must page through all saved filters, not stop at the first page.

### Taskboard: a task delete slice with 40 test briefs on the wrong agent
- **Read:** `draft.py` wrote 44 briefs. All 40 test briefs said `agent: ua:test-author-agent`. tasks.md named `ua:automation-agent` for 26 of them.
- **Noticed:** the proofs' `oracle` cells were joined, such as `api, stored, screen`. A draft that reads that as one unknown word falls back to the UI test author. If H16 used the same function, it would pass.
- **Checked:** the setups. One deletes a task through "the engine call, not the screen button". One turns a timer off. One writes old task rows "straight to the store". A UI test author can do none of this. Its brief would come back failed, or worse, with a pass it never proved.
- **Chose:** wrote in notes that the briefs were on the wrong agent, and did not change the agent lines by hand. `draft.py` sends each test to the agent tasks.md names. H16 reads the oracle parts itself and blocks a stored proof that has no automation-agent brief.
- **Also noticed:** brief.1 held 14 tasks with `waits_on: []`, though 12 of them waited on open `q.` ids. `draft.py` copies them into the brief's `questions` key, and H17 checks it.

## 5. Writes
- The filled `nebula-brief.md`, in the template's shape. Nothing else in the slice folder.
- `notes/brief-writer.md`: tasks split wrong, facts you could not find, copied text that looks wrong, questions.

## 6. Judged by
- `python3 <plugin>/skills/hand-to-nebula/scripts/check.py`: H01 to H14 and H16 to H18 at 0. Fill marks at 0. Every care line has a source.
- The brief reviewer: builds each brief in its head and reports what a builder would get wrong. Each blocking finding comes back to you.
- After the build: `python3 <plugin>/skills/hand-to-nebula/scripts/check.py --results`. A read-back line you asked for that no builder could quote is your fault, not the builder's.

## 7. Decides alone
- Titles, "done when", what each row means for this build, the sentences, the cares and their sources, what not to touch, the read-back to ask for.
- Extra cares to add.

## 8. Must ask
Write it in your notes. Do not ask the person directly, and do not write the choice into a brief.
- A task split wrong, a missing task, or a proof with no task: plan-tasks fixes it.
- A build that would change stored data shape, send to real people, change what people part way through get, delete data, or touch money, law, privacy or permissions, and no decision in `chg.md` covers it: make-decisions (S3) decides, or the person.
- A book text or proof text that looks wrong: its owner fixes it at the source.
