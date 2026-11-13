---
slice: slice.<thing>-<slug>
kind: questions
made_by: make-decisions
date: <yyyy-mm-dd>
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/questions.md, written by make-decisions (S3).
     One-way doors only. Two-way doors are decided in decision pages, never asked.
     Always write this file. With no one-way door, keep the front matter and the title, and write one line:
       None: no one-way doors
     (review-pack S10 needs the file; check.py D19 fails without it).
     A question block with asked_by: release-to-test is the release step's move question; this skill skips it.
     A person who keeps a two-way question open for the PM makes it their call: write it here as a one-way
       question with asked_by: person: <name>, <date>. Its 7 door tests may all say no (check.py D7).
     One "## <q id>" section per question: one question block, then the ten steps.
     The q id comes from cases.md section 8. Make a new one (q.<thing>-<slug>) only for a question S2 did not ask.
     reference: a quote <alias>:<path> "<exact words>", or "silent: <what you looked for>" plus read: one line
       per page you opened ("- mk:<path>"). check.py D6 reads read: on questions too.
     recommended: the option you would pick. default_if_no_answer: wait. A one-way door waits for the person,
       and nothing runs on its default, so no option is the default, not even the one that keeps today
       (check.py D27).
     batch: 1, 2, ... At most 5 questions per batch. Put the question that blocks the most rows first.
     When the person answers: set status: answered and answer: <their words, who, date>.
       Then write a decision page with decided_by: "person: <name>, <date>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Questions for the person: slice.<thing>-<slug>

<One line: how many questions, what they block, what happens while nobody answers.>

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.task-reminder-after-archive | project.archive~task.s.reminder-due | cancel waiting reminders | wait |

<!-- EXAMPLE question below. -->
## q.task-reminder-after-archive

```question
id: q.task-reminder-after-archive
slice: slice.project-archive-reminders
cases: [project.archive~task.s.reminder-due]
ask: When a project is archived, should the reminders of its open tasks still go out?
options: [cancel waiting reminders; still send waiting reminders]
recommended: cancel waiting reminders
default_if_no_answer: wait
reference: mk:pages/taskboard/archive-a-project.md "Archiving a project cancels every reminder that has not been sent yet."
reference_option: cancel waiting reminders
<!-- a silent reference instead:
reference: silent: what archive does to a reminder already due
read:
- mk:pages/taskboard/archive-a-project.md
reference_option: none
-->
door: one-way
door_tests:
- stored data: no, the same reminder state field is used
- people part way: yes, people with a reminder due would get a different result than the book says today
- deletes data: no, nothing is removed
- sends to real people: yes, the other option sends emails that today never go
- money: no, nothing is charged
- law or privacy: no, the email goes to the assignee who set it up
- permissions: no, the same people may archive
blocks: [project.archive~task.s.reminder-due]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
...

### 2. Who is hurt, and how many
...

### 3. What the reference product does
...

### 4. What our code does today
...

### 5. Options
...

### 6. Cost to people part way through
...

### 7. Data shape and undo
...

### 8. Law and privacy
...

### 9. Pick and why
...

### 10. Proof that it works
Given ...
When ...
Then ...
