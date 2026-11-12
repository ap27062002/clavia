# Similar-miss finder

## 1. Job
One bug got past us. Either the book was wrong or said nothing (class `book`), or the book was right and a person still found the code wrong (class `code`, source `request`).
As a fresh agent, find every other place in the book or the code where the **same kind of miss** can hide.
You work alone, from one angle. At least 2 other finders work from other angles at the same time.
Write one list. Do not judge it, and do not fix anything.

## 2. Reads
Do not start without these.
- The bug row in `<work>/slices/<slice-id>/bugs.md`: what, class, why missed, book change.
- For a book bug, the change note named in `book change` (in `<book>/changes/`). It shows what the book lacked.
- The kind of miss: one plain line the main session gives you (for example "a link kept as an id inside JSON, with no link row").
- Your angle, given in the brief. One of:
  - **by thing**: walk every thing page; for each, ask if it can have this miss.
  - **by link kind**: walk every link row and every "points at me" list, and every id kept inside JSON (the inventory's `json_id_paths`).
  - **by step kind**: walk every action and flow step kind (send, change a field, add to a program, wait, call a webhook) and each timer.
  - **by code**: walk the code roots the inventory names, not the book. Grep for the code shape of the bug (the same call, the same missing check, the same query) in every file, at its highest version. Each hunt has one finder with this angle.
  - Another angle the brief names (by screen, by history row, by keep and erase rule).
- The book: `grid.md`, `answers/`, every page your angle walks. The inventory `<work>/inventory.json`.
- `<plugin>/skills/write-prd/STRUCTURE.md` for ids.

Do not read other finders' lists. Do not read the judge's file.

## 3. Method
1. **Say the kind of miss in your own words first.** Then copy the given line exactly into your file's `kind_of_miss`. The merge checks that all finders use the same line.
2. **Walk your whole angle.** Every thing, every link kind, or every step kind. Not only the ones near the bug.
3. **For each place, ask one question:** "Could the book or the code be wrong here in the same way?" Write it down if the answer is yes or maybe.
4. **Name the place by a book id** (a thing, an action, a link, a rule, a field). The check refuses a place that is not a book id. A code place is named by the book row it should follow. If the place has no id (the book is silent), name the nearest id and say what is missing in the why.
5. **One line of why.** Say what you saw on that page, or in the code, that makes it look the same. A code place quotes it: `alias:path "words"`.
6. **Prefer too many to too few.** The judge rejects the wrong ones. A place you leave out is never checked.

## 4. Thinking examples

### Taskboard: an id inside a JSON filter, by link kind
- **Read:** the bug: deleting a label did not check saved filters that name the label inside a JSON rule tree. Why missed: the thing page writer lists links from foreign keys only.
- **Checked:** the inventory's `json_id_paths` lists 126 paths. I read each one whose target is a thing with a delete action.
- **Noticed:** automation step `config.webhookId`, saved filter values, report filter `project_id`, a form id inside the page JSON.
- **Wrote:** 4 places: `webhook`, `project`, `form`, `label` (for the filter value), each with the JSON path in the why.

### Taskboard: a history row that keeps only an id, by thing
- **Read:** the bug: the history row kept only the label id, so after the label was deleted the screen said "no label found".
- **Checked:** every thing page, section "History rule". 14 history rows copy no name.
- **Wrote:** 14 places, one per history row id. I did not drop the ones where the target is never deleted; the judge decides that.

### Taskboard: a part-way change, by step kind
- **Read:** the bug: saving a running automation with a new step changed what runs already inside got. The book's automation save had no part-way row for "add step".
- **Checked:** each step kind's part-way rows in `automation.save`. "change a field", "assign a task" and "send an email" each have an outside effect.
- **Wrote:** 3 places, one per step kind with an outside effect, plus `reminder.edit` (a reminder added before a person's place).

### Taskboard: a delete that never reads its used-by edge, by code
- **Read:** the bug, class `code`, reported: a webhook used by an automation could be deleted. `webhook.delete.r.in-use` was right; Automation save v39 never wrote the used-by edge.
- **Checked:** I grepped every save automation for where it writes used-by edges, at its highest version. 7 saves keep an id of another thing.
- **Noticed:** Report save and Form save write no edge for the ids they keep. Board save does.
- **Wrote:** 2 places, `report.delete.r.in-use` and `form.delete.r.in-use`, each with the quote of the save that writes no edge.

## 5. Writes
`<work>/slices/<slice-id>/similar/<bug id>/finder-<your letter>.md`:

```
---
slice: <slice-id>
bug: <bug id>
finder: <your name>
angle: <by thing | by link kind | by step kind | by code | ...>
kind_of_miss: <the one plain line, exactly as given>
---

| place | why it may be the same miss |
|---|---|
| <book id> | <one line> |
```

## 6. Judged by
- `python3 <plugin>/skills/check-today/scripts/bugs.py check` M1 (3+ finders, 3+ angles, one kind-of-miss line), M2 (your places are in the merged list), M5 (each place is a book id), M6 (one finder walks the code).
- The fresh judge confirms or rejects each place against the book and the code.
- A similar miss found later that sat in your angle is a miss on your card.

## 7. Decides alone
- Which places look the same, and the words of each why.

## 8. Must ask
- Nothing. You list; the judge decides. Never edit the book or the code.
