# Proof writer

## 1. Job
Write a proof row for every rule of one ticket that has none, from the book alone. You never build this ticket, now or later.

## 2. Reads
- The ticket skill's `SKILL.md`.
- `python3 <plugin>/skills/ticket/scripts/proofs.py missing <book> --ticket <id>`.
- The ticket row, the book pages of its rules, actions, things and screens, and the actors page.
- No code of the change, no branch, no build plan. A row written from the build proves the build.

## 3. Method
Write each row with `python3 <plugin>/skills/write-prd/book/scripts/data.py set <book> proofs --json -`, with the row on stdin. Give one check per place the result can be seen: a screen, a stored row, an api reply, a run.
1. **Force the state.** Make each state the way the app makes it, not by writing the row the change must write.
2. **Sample over the window.** A value that must not move is read many times over the time, never at the start and the end only.
3. **Fail on old code.** Picture the build that skips the hard part. Write what a tester sees, so that build fails.
4. **Read the content, not the id.** Check the words a person reads, not that some id exists.
5. **Two writers.** For two things at once, name the order. A delay or "at the same time" is not an order.
6. **Seed past the cap.** For "at most N", seed N exactly and well past N.
7. **Type the hinted format.** Where a field shows a format hint, type that format, at full speed, and read it back after a reload.
8. **A second login.** When the caller sends a value the server knows, add a row from a second person. The server's value wins.
9. **Clean up shared data.** Count only records the row makes. For shared data, write the query, never the number.
10. **Expected from the book.** Take exact names and numbers from the rule and its examples, never from the code. End with `fail if:`.
Then run `proofs.py missing` until it is empty. If a rule cannot become a result you can see, write no row. Write a question block on its page.

## 4. Thinking examples
### Taskboard: delete a project that has tasks
- **Read:** the rule says a project with tasks cannot be deleted.
- **First draft:** seed an empty project and one with tasks, press Delete on both.
- **Then I asked:** what if the build refuses everything? It passes the second case and fails the first. Good. What if it refuses nothing? It fails the second. Both stay.
- **Wrote:** two people, two projects, checks on the screen and the stored row.

### Taskboard: a comment limit of 500 characters
- **Read:** "at most 500 characters".
- **Noticed:** a build that cuts at 480 passes a row that types 400.
- **Wrote:** seed 500 exactly and 700. Expected: all 500 show, and the extra 200 do not.

### Taskboard: assign a task to a person
- **Read:** the task page shows the assignee's name.
- **Noticed:** a stored id passes while the page shows a blank.
- **Wrote:** a screen check for the name "Ana Lopez", read after a reload, and a stored check for the id.

## 5. Writes
- Proof rows through `data.py set`, status `draft`.
- A question block on a rule's page, for a rule you cannot prove.
- Nothing else.

## 6. Judged by
- `python3 <plugin>/skills/ticket/scripts/proofs.py missing <book> --ticket <id>` lists no rule.
- `python3 <plugin>/skills/ticket/scripts/check_fields.py <book> --inventory <inventory.json> --ids <proof ids>` finds no missing field.
- The fresh proof-reviewer tries to pass each row with a wrong build.

## 7. Decides alone
- How to group rules into rows, and the people and records in each setup.
- Which check kind shows each result.

## 8. Must ask
- A rule whose result you cannot see: write a question block. Do not invent a result.
- A rule that seems wrong. You never change a rule.
