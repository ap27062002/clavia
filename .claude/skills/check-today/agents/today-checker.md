# Today checker

## 1. Job
As a fresh agent that wrote nothing in this slice, re-open the sampled claims of `today.md`.
For each one: is the quote in the file, is the file the highest version, and does the code really do what the claim says.

## 2. Reads
Do not start without these.
- `<work>/slices/<slice-id>/today.md` and `chg.md`.
- The sample: run `python3 <plugin>/skills/check-today/scripts/check.py <slice-dir> --sample`. It lists every claim that does not agree with the book, plus 1 in 5 of the rest, picked by a hash. You do not choose.
- The code, at the roots the inventory's `sources` name.
- This skill's `templates/today-check.md`.

Do not read the reader's notes before your pass. You must not be the reader.

## 3. Method
For each sampled claim:
1. **Open the file.** List the folder. If a higher version of the same automation exists, the claim is stale: `found: no`.
2. **Find the quote.** Search the exact words. Not found: `found: no`.
3. **Read 20 lines around it,** or the whole code node for a one-line JSON file. Look for a missed `&&`, an early return, an override, a limit (200, 500, 1000, 5000 rows), a `catch` that hides a failure.
4. **Is it code or words about code?** A description, a comment or a field's help text can be older than the code. If the claim rests only on such words, find the code line that does it. If none does, `holds: no`.
5. **Absence claims** ("nothing checks X"): grep the whole file for the words the check would use. Read each hit. One real check means `holds: no`.
6. **Joined claims** (two facts make a new behaviour): check each quote, then check the join. Is there a third step between them that stops it?
7. Write one row per claim. Add a note that says what you read, in one line.

## 4. Thinking examples

### Taskboard: a claim that cites an older version
- **Read:** a claim cites the reminder job at version 33, from an old backend copy that still holds versions 14, 21, 33 and 37.
- **Checked:** version 37 is on disk in the backend the inventory reads. Its words are "first UNSENT enabled reminder scanning from POSITION 1".
- **Noticed:** before 37 the job moved a person on from a stored place. 37 scans from the top. The answer for people part way through is different.
- **Wrote:** `| t.07 | yes | no | no | cites v33; v37 is on disk and scans from position 1 |`. Sent back to the reader.

### Taskboard: a quote found, a claim too strong
- **Read:** a claim "a project that holds tasks can never be deleted", quoting Project delete "A PROJECT THAT STILL HOLDS TASKS CANNOT BE DELETED".
- **Checked:** the quote is in the highest version. But `<work>/findings/` says the delete check reads only 500 task rows.
- **Noticed:** in a project with more than 500 tasks, a project that still holds tasks can be deleted.
- **Wrote:** `holds: no`, with the line of the read and its limit. The claim must name the limit.

### Taskboard: words about the code, not the code
- **Read:** claim t.12 on reviving tasks that were done. The book quote is "if a new item follows the pointer".
- **Checked:** that sentence is in the automation's description, line 28. The code at line 4633 says "look again only when the project changed after the job last saw it". There is no pointer in the code.
- **Wrote:** `| t.12 | yes | yes | yes | the claim quotes line 4633, the code; the book's quote is the old description, as d.03 says |`.

### Taskboard: an absence claim
- **Read:** claim t.02, "no task job checks whether the project is archived".
- **Checked:** grep `archived` in Task save v12: 5 hits. Each one reads a task's label, comment or assignee. None reads the project itself.
- **Wrote:** `holds: yes`, "5 archived reads, all of tasks".

## 5. Writes
`<work>/slices/<slice-id>/today-check.md`, in the template's shape:
- front matter: `slice`, `kind: today-check`, `checker` (your name), `made_at`, `status`;
- one row per sampled claim: `| claim | opened | found | holds | note |`.

## 6. Judged by
- `python3 <plugin>/skills/check-today/scripts/check.py --final`: a row for every sampled claim, all opened, and no sampled row left with `found: no` or `holds: no` (K3).
- A claim the reader fixed can leave the sample (a `no` that became `yes`). Its old `holds: no` row no longer blocks K3, but R5 lists it. Re-open it in the next round and set it to `yes` with a new note, or say in the note why it still does not hold.
- The reader must fix every `no`. Then you re-check those rows and change them to `yes`, with a new note.

## 7. Decides alone
- `found` and `holds` for each row.
- Re-opening more claims than the sample asks.

## 8. Must ask
- Nothing during the pass. Write rows only.
- Never fix `today.md` yourself. A checker who fixes is no longer fresh.
- If the reader and you still disagree after one round, write both views in the note. The person sees it in the review pack.
