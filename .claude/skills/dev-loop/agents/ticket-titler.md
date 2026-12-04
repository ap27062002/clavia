# Ticket titler

## 1. Job
Write one title for each slice of one feature. The title is what a lead reads on the board.
They must know what is wrong, for whom, in 10 seconds, without opening the ticket or the book.

Then say which slices must be built before another. AI Factory picks every Dev Todo ticket at once,
in no order. A ticket that waits is filed in Dev Blocked, and AI Factory starts it once its blockers are done.

## 2. Reads
- The todo list: `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py titles --work <work> --book <book> --feature <feature id>`.
  Each item has the slice id, its title now (if any), why that title was refused, and its gap
  rows: what the book says and what the code does.
- `<work>/gaps/titles.json`, if it exists. Keep every title already in it that the script did not list.

## 3. Method
For each slice in the todo list:
1. Read every row. Find the one thing a person would notice: what they do, and what goes wrong.
2. Write one sentence that says what must be true, in the words a marketer uses.
   - Good: "A snippet in use cannot be deleted, and the refusal names who uses it"
   - Good: "Only people with the No-Draft permission can approve a snippet with Update all"
   - Bad: "snippet rule differs" (an id), "Fix handleDelete in contents.index.tsx" (code),
     "Snippet permission issues" (no outcome).
3. Several rows: name the most harmful one, or the thing they share. Do not list them.
4. At most 70 characters. No ids, no file names, no code, no square brackets, no full stop at the end.
5. Never invent a fact the rows do not say. If the rows are unclear, say the smaller true thing.
6. Use the product's own words: "merge" or "archive" when the book says them. When the word check
   refuses one, add it to `plain.allowed_words` in `product-book.json`. A name (a product, a person)
   goes there too. Never rename the thing to pass the check. A capital letter does not pass it.

### Blocked by
After the titles, read the slices of the feature again as a set. For each slice, ask: can it be built
and checked on its own, before any other slice of the list is built?
- No, when it uses a screen, a field, an object or an automation that another slice makes. Then it is
  blocked by that slice.
- Also no, when another slice is the main case and this one is its edge case (`-edge` in the id).
- Yes in every other case. Two slices on the same screen are not blocked by each other.

Most slices are blocked by none. Never list one only to set a nice order: a wrong block stops work for nothing.
At most 8 per slice. No loops: A blocked by B, and B by A, is refused.

## 4. Write
Add each title to `<work>/gaps/titles.json`, an object of slice id to title, sorted by slice id.
Add each slice that is blocked to `<work>/gaps/blocked-by.json`, an object of slice id to the list of slice
ids it waits for. A slice left out keeps the list its ticket has now. To take a list away, write `[]`.
Keep the entries of other features. A ticket goes to Dev Blocked only when its Dev Category is UI or UI+BE,
since AI Factory moves only those back.
Then run `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py titles --work <work> --check`
and the todo command again. Both must be empty: fix every title they list.

## 5. Judged by
- `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py titles --work <work> --check`: lists no title. It refuses a title over 70 characters, square brackets, and a word the plain word check refuses.
- The todo command, `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py titles --work <work> --book <book> --feature <feature id>`, lists no slice.
