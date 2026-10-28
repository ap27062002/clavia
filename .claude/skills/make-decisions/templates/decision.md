---
id: dec.<yyyy-mm-dd>.<slug>
kind: decision
title: <The choice, as a plain sentence>
status: agreed
---
<!-- TEMPLATE for <book>/decisions/dec.<yyyy-mm-dd>.<slug>.md, written by make-decisions (S3).
     It is the book's decision page (write-prd book/templates/decision.md) with more keys and the ten steps.
     Only a two-way door is decided by the agent. A one-way door is written here only after the person
     answered it in questions.md (decided_by: "person: <name>, <date>"), or when a standing answer settles it
     exactly (decided_by: "person: standing answer <n>", standing: [<n>]).
     slice: and answers: are required. write-proofs (S4) finds the slice's decisions by them and writes a proof
       for each. answers: names the q. id(s) from cases.md or questions.md that this page settles.
     reference: a quote from the reference product docs, <alias>:<path>:<line> "<exact words>",
       or "silent: <what you looked for>" plus read: one line per page you opened.
     reference_option: the option that does what the reference product does ("none" when silent).
     differs_from_reference: needed only when chosen is not reference_option. The reference is the floor.
     door_tests: one line per test, "yes" or "no" and a reason. Compare with what the book's rules say today.
       Any "yes" makes the door one-way.
       A pick whose changes: name a field or thing also answers "- permanent: yes|no, <reason>": can that stored
       shape change later on this platform? A "no" cites platform.permanent in product-book.json. Unanswered
       is one-way (check.py D7).
     topic_words: optional; more words for the reference page search.
     changes: the ids the pick changes. A pick that keeps today: changes: [] and keeps_today: <why> (check.py D26).
       A pick that names nothing it changes lands nowhere: no later step builds it.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <The choice, as a plain sentence>

## 1. Question
<The question from cases.md section 8, as the person would read it.>

## 2. Choice

<!-- row_answer: the book's answer word (block, cascade, clear, keep, copy, old-for-started, new-for-all) each row
     in cases: gets. One word for every row, or [<row id>: <word>; <row id>: <word>]. name_decisions.py writes it
     into cases.md when the row says unknown; check.py D20 blocks a decided row still unknown.
     rule_text: the new sentence of each rule in changes:, one line per rule: "- <rule id>: <sentence>", or
     "- <rule id> · <title>: <sentence>" for a new rule or a new title. name_decisions.py writes it into chg.md
     section 3 as "#### <id> · <title>" with the sentence on the next line; check.py D21 blocks a changed rule without it.
     The page may name the slice id, hp. ids from hard-parts.md and q. ids from cases.md; the book check accepts them here. -->
<!-- EXAMPLE block below. Its id must equal the page id. -->
```decision
id: dec.<yyyy-mm-dd>.<slug>
slice: slice.project-archive-reminders
question: Should the archive dialog say how many waiting reminders it will cancel?
options: [say the number of reminders it cancels; keep the dialog as it is]
chosen: say the number of reminders it cancels
reason: the reference product shows the number, and today the dialog hides a cancel the user cannot undo
door: two-way
decided_by: make-decisions agent
date: <yyyy-mm-dd>
answers: [q.project-archive-dialog]
cases: [project.archive.t.confirm]
changes: [project.archive.t.confirm, project.archive.r.stop-reminders]
row_answer: keep
rule_text:
- project.archive.r.stop-reminders: **When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, and the archive dialog shall say how many it cancels.
reference: mk:pages/taskboard/archive-a-project.md:9 "The archive dialog lists how many reminders will be cancelled."
reference_option: say the number of reminders it cancels
door_tests:
- stored data: no, the dialog reads a count; nothing new is stored
- people part way: no, reminders are cancelled exactly as the rule says today
- deletes data: no, nothing is removed
- sends to real people: no, the same reminders go and stop as today
- money: no, nothing is charged
- law or privacy: no, the dialog shows a count, no personal data
- permissions: no, the same people may archive
may_change_if: users say the number slows them down
```

## 3. Why

### 1. Restate the case
<One trigger, one actor, one result. Name the case rows and hard parts.>

### 2. Who is hurt, and how many
<Each kind of person or record hurt, with a number or a count from the book or the tenant.>

### 3. What the reference product does
<The quote, and what it means for this case. Or: silent, the pages read, and why none covers it.>

### 4. What our code does today
<A book rule id with status today, or a code quote alias:path:line "quote".>

### 5. Options
<At least 2. One is the reference product's way. Say what each option means for the user.>

### 6. Cost to people part way through
<For each part-way state the case touches: what that person gets under each option.>

### 7. Data shape and undo
<What is stored under each option. Can we go back without losing data? One-way or two-way door.>

### 8. Law and privacy
<GDPR, CAN-SPAM, Gmail and Yahoo one-click unsubscribe, or a duty id. Or n/a: <reason>.>

### 9. Pick and why
<The pick, the reason in one or two sentences, and a pre-mortem: "it failed 3 months later because ...".>

### 10. Proof that it works
Given <records in a known state>
When <the trigger>
Then <the result anyone can see>
