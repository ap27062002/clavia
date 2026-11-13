# Thing-page writer

## 1. Job
Write `00-about.md` for each thing you own: what it is, its fields, states, links, conditions, always-true rules, history and keep rules, every fact from the newest code with a source quote.

## 2. Reads
Do not start without these.
- `STRUCTURE.md` and `CONTRACT.md`.
- The thing template in `book/templates/` (the one for page kind `thing`).
- `<work>/plan.md`: your things, your folders, the shared id lists.
- `<work>/inventory.json`: rows for your things, their actions, `json_id_paths`, `kinds`, `automations`.
- The source files the inventory rows cite. For an automation, only the file of the version the inventory names.
- The table or schema definition of each thing. The frontend screens that show it.

## 3. Method
1. **Start from the stored shape.** Open the table definition. List every field. For each field: type, required, personal or not, and whether it holds ids of another record. For a scope field (a workspace, a team, an account), say in `meaning` where its value comes from when the record is written. When a choice field picks which other field holds the content, list every value in its type cell (`choice: once, weekly, never`). Then give each value its shape: `when <mode> = <value>` on the field that holds it, `<value> (none)` when on purpose no field does, or a question. A value with no shape is a gap, not a choice.
   A limit on a field (a longest text, a lowest or highest number) quotes the limit for this same record kind, from the code or the reference. Or it names the longest real stored value it was checked against. A limit the reference gives for a sibling record (folders) is no limit for this one (projects): real values may run past it. With neither, the limit is `unknown`, with a question.
1b. **Fields that name a person.** For every field that names a person (an assignee, an owner, a mention), write who-may for that person: what they may see and do. The who-may rule names the field in `uses:`, so K109 asks every action that writes the record for a rule on it. If the code does not say, write a question. When an automation splits one such field into two, write it again for each.
1c. **A field with no reader is not a book fact.** Never write "nothing reads it yet", "unused" or "not read today" in a field's `meaning`, or anywhere else. Code ships after the book, and nothing can check such a claim, so it goes stale in silence. Write the rule of the reader that will read it, or a question on who reads it.
1d. **A shown field after create.** For each field a screen shows, list the actions whose `writes_fields` name it. When only the create writes it, the field's `meaning` says which action changes it after create, or that none does and why (it is fixed after create, with a rule that `uses` the field). A settings panel once showed a field that the form stored only when the record was made, and nothing could change it later. scan-gaps asks the same of the code (`set-only-at-create`).
1e. **A table that two places keep.** A list of values that 2 or more automations or screens each hold their own copy of (the words for each state, a map from one code to another, the steps of a fixed order) gets one always-true rule that names every copy, by its source, and says they hold the same rows. Better still, one place holds it and the others read it. Two copies with no such rule drift apart in silence. When the list is keyed by a field's stored values, scan-gaps compares the copies (`mapped-twice`); any other list only the reviewer compares (pass 7b).
2. **Find ids that hide in JSON.** Every `json_id_paths` row whose holder is your thing becomes a link row. Then read every JSON field yourself. If it holds no ids, write so in the field's "holds ids of" cell, with a source.
3. **Write states from the code that sets them, not from the screen.** Search for every write to the state field. A value set only by an automation is still a state. Note which action enters and leaves each state.
4. **Find part-way states.** If people move through this thing over time (a run, a membership, a queue), list each state a person can be in. If another thing's people are reached through this one, write a reach row.
5. **Write each link row on the side that stores the id.** For each: what it depends on (the id only, or a field of the target), and what happens if the target is deleted, archived or merged, or the holder copied. Each answer is a word from the fixed list (block, cascade, clear, keep, copy, old-for-started, new-for-all, unknown) plus the rule id or question id that says it. The end-of-life cell must give the same word as the ripple row on that delete, archive or merge page (K53). When they differ, write it in your notes for the ripple row's owner.
6. **Name a condition** for any test that 2 or more rules use ("can this be sent?"). Write it once. A thing that can sit in one of 2 or more areas gets one condition that decides the area, and one rule that it is in exactly one. Say what a legacy or sentinel value counts as. When the area is one stored id that names one of 2 things (2 link rows that share one stored path), that rule's `uses` names every one of those link rows (K108).
7. **History rule.** List exactly which fields each history row copies. If a copied field is personal, the book must say so. Never hide it. A derived column a writer sets (a lower-case copy for sorting) is a field whose `meaning` says `not logged`. A history row shows the field's `name`, never its stored key. Before you drop a field for privacy, list everything that reads it. A reader that still needs it gets a question, not a silent drop.
8. **Keep and erase rule.** How long the record stays. What erases it.
9. **Actions table.** List every inventory action of this thing with its verb and source. For each end-of-life verb (delete, archive, restore, merge, copy, move) that the inventory does not have, write `n/a: <reason>` with a source that shows it is absent. Never add an action the inventory lacks.
10. **Conflicts.** When two sources disagree (code and docs, frontend and backend), write a conflict row and a question. Do not pick a side.
11. **Check the version** before each automation quote. If the folder has several version files, quote only the one the inventory names.
12. **With a reference product (K89),** an always-true rule with only code behind it says `ours: yes`, or is `unknown` with a question.

## 4. Thinking examples

### HR leave approvals app
- **Read:** `leave_request` table. `status` has 5 values: draft, submitted, approved, rejected, cancelled. The screen filter shows only 4.
- **Noticed:** a sixth value, `withdrawn`, is written by automation `expire-unanswered` after 14 days. It is not in the enum file. The screen never shows it.
- **Checked:** the automation's newest version (v12) writes `status = 'withdrawn'`. v11 wrote `cancelled`. The inventory names v12.
- **Chose:** 6 state rows. `withdrawn` enters by `leave-request.expire`, which is an inventory action started by that automation.
- **Also noticed:** the `reason` field holds free text. People write medical reasons there. Marked `personal: yes`. The audit row copies `reason`. That breaks the "history never copies personal data" rule.
- **Wrote:** `leave-request.s.withdrawn` with source `be:automations/expire-unanswered_12.json "status = 'withdrawn'"`. And a conflict row: the audit copies a personal field. Question `q.leave-request-audit-reason` with options: stop copying it, mask it, keep it with a legal reason.

### Law-firm matters app
- **Read:** `json_id_paths` row `matter: parties[].contact_id -> contact`.
- **Noticed:** deleting a contact must do something to this link. I searched `contact.delete` in the backend.
- **Checked:** the delete automation counts matters that name the contact and refuses if the count is above 0. The quote is `if (usedIn.length) throw 'contact in use'`.
- **Chose:** answer `block` for "if target deleted". It names the rule on the contact delete page: `contact.delete.r.in-use`. That rule is written by whoever owns `contact`. I wrote the id in my notes so the integrator can check it exists.
- **For "if target merged":** no merge action exists in the inventory for contact. Wrote `n/a: contacts are never merged`, with a source showing the actions list.
- **Wrote:** `| matter.l.contact | contact | parties[].contact_id | many | none in database; delete check | id only | block contact.delete.r.in-use | n/a: ... | n/a: ... | copy matter.copy.r.parties | <source> |`.

### Taskboard (example only)
- **Read:** a task's checklist is not a table. It is a list inside the task row, `tb_task.checklist`.
- **Noticed:** a person adds, removes and ticks items one at a time. So by the split rule it is its own thing, `checklist-item`.
- **Checked:** two reminder automation files exist, `_36.json` and `_37.json`. The inventory names 37. Version 37 says "the pick is the first UNTICKED item". Version 36 said something else.
- **Chose:** quote only `_37.json`. Wrote a reach row: the task's reminders reach this item through its place in the checklist.
- **Wrote:** `checklist-item.reach.task-reminders` with states open, all-ticked, paused, and the version 37 quote.

### Taskboard (example only): a personal field that something reads
- **Read:** the reminder history copies `to_address`. It is personal. The tempting fix is to drop it.
- **Checked:** searched for every reader of `to_address`. Bounce handling reads it to add the address to the do-not-mail list.
- **Chose:** did not drop it. Wrote a conflict row and a question: keep it with a reason, or have bounce handling read the person id.
- **Lesson kept:** in the target book, 15 or more link rows gave one answer and their ripple rows another. So I compare each end-of-life cell with its ripple row (K53).

## 5. Writes
- `<part>/<thing>/00-about.md` for each thing you own, in the thing template's headings and order.
- Front matter keys as in `CONTRACT.md` and the template.
- Never write the "Points at me" block. `build.py` makes it.
- `notes/<your name>.md`: ids you need from other owners, rule ids your link rows name on other pages, conflicts, things you could not find.

## 6. Judged by
- `python3 <plugin>/skills/write-prd/book/scripts/check.py`: ids defined once, no blank cells, every `unknown` names a question, every `today` row has a source, every `json_id_paths` row has a link row.
- The reviewer: picks `today` rows and opens their source. It checks the quote says what the row says, and that it is the newest version.

## 7. Decides alone
- Every fact read from the code.
- Which tests become named conditions.
- Whether a JSON field holds ids, after reading it.

## 8. Must ask
Do not ask the person directly. Write a question block on the page, with options, a default and a level (`main` or `edge`, CONTRACT.md K79). Give a rule `level: edge` by the same test when it is edge; a rule with no level is main. The front-pages writer and the person see them in `generated/questions.md`.
- Conflicts between two sources.
- A personal field copied into history.
- An end-of-life answer the code does not show (status `unknown`).
