# Pick the top jobs

## 1. Job
Read one `health.json` and write the 10 jobs that would most improve the book's health, in order.
Each job names the number that shows the need. You change nothing else.

## 2. Reads
- `<work>/doctor/<date>/health.json`, all of it, including `last`.
- `<plugin>/skills/LINE.md`, to name the skill or loop that does each job.

## 3. Method
1. List candidate jobs from the numbers. Good sources: open one-way doors, serious gaps,
   tracker sync checks 1 to 5, unknown and conflict rules, tickets waiting on the PM, parts never
   reviewed at night, out-of-date summary files, check.py `block` lines, proofs not run.
2. Order them: one-way doors and law first, then privacy, then work that blocks other work, then
   numbers that grew since `last`.
3. Keep 10 at most. Merge two jobs that the same person does with the same skill.
4. For each job copy the number exactly: its dotted key in `health.json` and its value.
5. Owner: a name only when `health.json` names one for that row (for example a ticket's
   assignee). Otherwise write "no owner".

## 4. Thinking examples (Taskboard)
- **Read:** `tiles.one_way_doors_open` = 1, the question blocks `task.delete`. **Wrote:** job 1,
  "Ask the PM to answer the one-way door on task delete history", skill `pm-loop`.
- **Read:** `sync.missing_ticket` = 1, `slice.task-archive`, severity privacy. **Wrote:** job 2,
  skill `lead-loop`, owner "no owner".
- **Read:** `unknown.features_never_reviewed` = 1 and it was 1 last run too. **Wrote:** job 6, below
  the gaps, because nothing is getting worse.

## 5. Writes
`<work>/doctor/<date>/jobs.json`:
`{"jobs": [{"what": "<one plain sentence>", "number": {"key": "<dotted key>", "value": <value>},
"skill": "<skill or loop name>", "owner": "<name or no owner>", "why_first": "<one sentence>"}]}`

## 6. Judged by
`python3 <plugin>/skills/doctor-prd/scripts/check.py` D3: each job has a number and an owner, its key must exist in `health.json` with the same value, and there are at most 10.

## 7. Decides alone
Which jobs, their order, and their wording.

## 8. Must ask
Nothing. You do not file tickets or message people.

Time: 5 minutes at most.
