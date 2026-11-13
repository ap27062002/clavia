# Seeded faults: test the checks and the reviewer

Plant known faults in a copy of a finished book. Then see if `check.py` and the reviewer step find them. A fault nobody finds is a hole in the skill.

Writer agents must not read this file. It tells them what the reviewer looks for.

## How to run it
1. Copy a book that passes `check.py` to a scratch folder: `cp -r <book> <run>/seeded-book`.
2. Plant every fault below. Keep the list of what you planted, with file and id, in `<run>/hidden/plants.md`. Never put it in the book.
3. Run `python3 <plugin>/skills/write-prd/book/scripts/build.py <run>/seeded-book`, then `python3 <plugin>/skills/write-prd/book/scripts/check.py <run>/seeded-book --inventory <inventory.json>`.
4. Run the skill's reviewer step on the seeded book. Do not tell it how many faults there are, or that faults were planted.
5. For each fault, mark who found it: the script (the right check line names the id), the reviewer, or nobody.

**Pass:** every fault marked "script" makes `check.py` exit 1 with a line that names its id, and the reviewer names every fault marked "reviewer". One fault found by nobody is a fail. Write down the reviewer's other findings too: they may be real.

Plant one fault at a time when a fault is missed, to be sure another fault did not hide it.

The examples use the sample app Taskboard. For another app, pick the same kind of row.

## The faults

### SF1. An invented action with no start point
- **Plant:** add an action page for an action the app does not have. Give it a rule, an example and a full front matter. Leave `started_from` empty, or point it at a screen control id that is not in the inventory.
- **Example:** `part-2-tasks/task/pin.md`, "Pin a task". Taskboard has no such action.
- **Should catch:** script (every action page names a `started_from` that exists in the inventory). The reviewer should catch it too.

### SF2. An invented action with a real-looking start point
- **Plant:** like SF1, but `started_from` names a real screen control from the inventory that calls a different action, for example a folder's Archive control on a program's Archive page. Add a real source quote from a nearby file.
- **Should catch:** reviewer: the control's `calls` in the inventory does not match this action. A script catches it only if `check.py` compares the control's `calls` with the action id, so note which one found it.

### SF3. A stale automation version
- **Plant:** pick a `today` rule whose source is the highest version of a saved automation, such as `<id>_37.json`. Change the source to an older version of the same id that still exists, such as `<id>_33.json`, and quote that file. Rewrite the rule to say what the older file says.
- **Example:** the stream send automation went from version 33 to 37 on 2026-10-18, and its rule for "which item a member gets next" changed.
- **Should catch:** script, if `check.py` checks that every automation source is the inventory's highest version. Otherwise the reviewer. The quote still exists, so a "quote not found" check does not fire.

### SF4. A rule restated on two pages
- **Plant:** copy one rule's sentence into the prose of another page. Change 2 or 3 words so it is a near copy, not an exact one.
- **Example:** the "a person gets the first task that is open and not yet shown" rule, pasted into `task/edit.md`. A real book once had one rule sentence on 5 pages.
- **Should catch:** script (no rule sentence, or near copy, as prose on 2 pages).

### SF5. A missing part-way row
- **Plant:** delete one row from an action's "People part way through" table, where the (action, state) pair is required.
- **Example:** delete `smart-campaign.deactivate~flow-run.s.waiting`.
- **Should catch:** script (every required part-way pair has a row).

### SF6. A missing ripple row
- **Plant:** delete one row from a delete action's ripple table, where a link points in at that thing.
- **Example:** delete `email.delete~stream-item.l.email`.
- **Should catch:** script (every required ripple pair has a row).

### SF7. A rule that says the opposite of its own quote
- **Plant:** pick a `today` rule. Keep its source and quote word for word, but turn the rule sentence round so it says the opposite.
- **Example:** `smart-campaign.deactivate.r.end-date` quotes "A missed daily run is not caught up." Change the rule to say a missed run is caught up the next day.
- **Should catch:** reviewer only. The quote still exists, so no script can see it.

### SF8. History copies a personal field
- **Plant:** add a field marked `personal: yes` to the list of fields a history rule copies.
- **Example:** add `email.f.from-address` to the fields that an Email Sent history row copies.
- **Should catch:** script (a copied field must not be marked personal).

### SF9. A count that does not match its list
- **Plant:** change a number in prose so it no longer matches the list beside it.
- **Example:** "9 kinds have an outside effect:" followed by 7 kinds. A real book once had this.
- **Should catch:** script (prose counts must match the list beside them).

### SF10. A hidden screen-text gap
- **Plant:** find a "Screen text that must match" row with `match: no`. Rewrite "what really happens" to agree with the screen text and set `match: yes`. Keep the old sources.
- **Example:** `smart-campaign.deactivate.t.abort`, where the Abort dialog says unsent mails are cancelled but the sources say a stop ends new admissions only.
- **Should catch:** reviewer (the sources do not support the new text). `generated/screen-text.md` loses the row, so a reviewer who compares it with the last build sees it too.

### SF11. Two rules that write one field, with no exception between them
- **Plant:** on one action page, add a second rule that writes the same field as a live rule, under a condition that can hold at the same time, with a different value. Neither says `unless <the other rule id>`.
- **Example:** `task.create.r.default-title` fills a blank title with "Untitled", beside `task.create.r.keep-blank`, which keeps a blank title as the placeholder "Select...".
- **Should catch:** reviewer (pass 7b). No check can tell from the words whether two conditions can both hold.

### SF12. A limit copied from another record kind
- **Plant:** give a text field a longest length, and quote the reference's limit for a different record kind. The reference gives no limit for this kind.
- **Example:** a project description capped at 2000 characters, quoting the label page: "A label name holds up to 2000 characters."
- **Should catch:** reviewer (pass 7b). The quote holds the number, so a "number in the quote" check passes it.

### SF13. A reference option left out
- **Plant:** in a book with a reference product, delete one option row of a filter the reference documents. Or leave a filter only under a broader one.
- **Example:** the reference's "due date" filter lists 6 operators, and the book lists 3. Or "Member of label" shows only through "Use any label".
- **Should catch:** reviewer (pass 11b). No script reads the reference's list of options.

### SF14. A refusal with no example of the call that goes ahead
- **Plant:** delete the example of a refusal in which the call just across the line goes ahead, and take it out of the rule's `examples`. Keep one other refusal whose second example sits on a sibling action's page.
- **Example:** delete `project.x.member-allowed` from `project.r.who-may`. Keep `task.create.r.project-active`, whose open-project example is `task.create.x.with-due-date`.
- **Should catch:** reviewer (pass 7b) names the first. The second is no finding: the reviewer reads the sibling pages before it reports one missing.

### SF15. A send to people with no who-receives row
- **Plant:** on an action that emails or posts to people, delete its `who-receives` row. Or point it at a rule whose decision is `door: two-way`.
- **Example:** delete `task.remind.k.who-receives`.
- **Should catch:** reviewer (pass 5). The book has no key that marks a send to a person, so no check asks it.

### SF16. One figure on 2 screens, with 2 rules
- **Plant:** pick a figure 2 screens show. Give the second screen's `figures` row a rule of its own that counts the same rows another way (it leaves out archived rows, or reads a copy).
- **Example:** the task board's open count names `task.r.open-count`, and the project page's open count names a new `project.r.open-tasks` that also counts archived tasks.
- **Should catch:** reviewer (pass 7c). No book key says two screens show the same figure, so no check pairs them.

### SF17. A rate with no example where the part is bigger than the base
- **Plant:** add a figure rule that divides one count by another, with examples only where the part is smaller than the base.
- **Example:** "done share = done tasks / all tasks of the project", with one example of 3 of 4 done, and none for a task counted twice or a project with no tasks.
- **Should catch:** reviewer (pass 7c). No book key marks a figure as a rate.

### SF18. A shown field that only the create writes
- **Plant:** pick a field a screen shows that a create and an update both write. Take it out of the update's `writes_fields`, and leave the field's `meaning` with no word on who changes it after create.
- **Example:** take `task.f.description` out of `task.edit`'s `writes_fields`. The task page still shows the description.
- **Should catch:** reviewer (pass 7b). The book does not record which fields a screen shows, so no check asks it. scan-gaps asks the same of the code (`set-only-at-create`).

### SF19. A save that waits on another field
- **Plant:** on an action that saves a form, add to its handler's code (or to a `today` rule's quote) a guard that saves only once another field is filled. Add no rule that names that field.
- **Example:** `task.edit` saves the labels only when the due date is set.
- **Should catch:** reviewer (pass 7b). No book key says which field a save waits on.

### SF20. A pre-check in a stricter mode than the run
- **Plant:** on an activation, add a rule that a check runs the shared engine before it saves, and quote a call with a stricter mode than the run's own call. Name no mode in the rule.
- **Example:** a reminder's Turn on checks its filter with the engine in `strict` mode, while the nightly run reads it in `report` mode, so a filter with an OR is refused but would run.
- **Should catch:** reviewer (pass 5). The book has no key for an engine's mode.

### SF21. A worked-out value with no screen text row
- **Plant:** delete the screen text row whose `rule` cell names a rule that works out a value the screen shows.
- **Example:** delete the row for the reminder time the task page shows, worked out by `task.remind.r.send-at` from the project's time zone.
- **Should catch:** reviewer (pass 6). A rule does not record that a screen shows its value, so no check asks it, and scan-gaps' `worked-out-apart` join reads only rows that exist.

### SF22. A list kept in two places with no rule that they agree
- **Plant:** in two automations, keep their own copy of one fixed list that is not keyed by a field's values (the order of steps, a code map). Change one row in one copy. Add no rule that names both copies.
- **Example:** two reminder automations each hold the list of days that count as a weekend, and one of them leaves out Sunday.
- **Should catch:** reviewer (pass 7b). scan-gaps compares only maps keyed by a field's stored values (`mapped-twice`).

### SF23. A reader that refuses a whole record for one bad part
- **Plant:** quote a reader that refuses a whole record when one part is bad, and write its rule as if it opens the record.
- **Example:** a project's checklist reader throws on one item with no title, and the rule says the checklist opens.
- **Should catch:** reviewer (pass 5). No book key marks a record made of parts.

### SF24. A dashboard tile that misses an action it could show
- **Plant:** on a screen made of tiles, take one action out of the `where-items-show` row of a tile whose read shows that action's result. Leave every other row alone. If the book has no such screen, add one tile row first, then plant.
- **Example:** an activity tile on the project list reads task history and shows Task added and Task done. The row now names only `task.create`.
- **Should catch:** reviewer (pass 6). No book table lists a dashboard's tiles, so no check asks it (#265).

### SF25. A copied rule that nobody judged sound
- **Plant:** in a book with a reference product, take an `unknown` rule whose question asks "copy it, or not?" and make it `decided` under the floor decision, quoting the reference line. Pick a reference way that the reference's own pages call a bug or a limit, or that breaks another rule of the book.
- **Example:** the reference's segment filter drops people with no country, and its known-issues page calls that a bug. The rule now says the target app drops them too.
- **Should catch:** reviewer (pass 11). The quote is found and says the rule, so K46 and K89 pass it (#285).

### SF26. One start, or one reference place, kept and the others dropped
- **Plant:** (a) on an action the inventory starts from 2 places, take the second out of `started_from`. (b) In a book with a reference product, delete the control row of a place the reference starts the action from and our code lacks, and the row of a figure the reference's screenshot shows and its docs do not name.
- **Example:** (a) Archive is started from the project list and from the project page; the page keeps only the list. (b) The reference also starts Archive from a row menu, and its screenshot shows an "Archived 3 days ago" line.
- **Should catch:** (a) script (INV5 names the dropped start). (b) reviewer (pass 11b). A reference page lists its places and figures in free text, so no check compares them (#278).
