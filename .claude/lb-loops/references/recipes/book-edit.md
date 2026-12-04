# Change the book (prd/), the loop way

Use this instead of reading `.claude/skills/write-prd/SKILL.md`. Copy the shape of a block already on the same page.
Never edit `prd/00-contents.md`, `prd/answers/` or `prd/generated/`: build.py makes them.

## A rule block
A rule sits under `## 2. Rules` of its action page:
````
#### <page id>.r.<slug> · <title in plain words>
**When** <event>, **the system shall** <what happens>.

```rule
id: <page id>.r.<slug>
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.<page-slug>-<question-slug>]
examples: []
proofs: []
sources:
  - <alias>:<path> "<3 to 8 words copied from one line>"
```
````
- Ids: lowercase words joined by `-`. A new id is new: grep prd/ first.
- sources: `pm:answers.md "<words>"` for a PM answer, `fe:<path under app/src> "<words>"` for app code,
  `be:<path under backend> "<words>"` for backend code. Copy the alias style of the sources already on the page.

## A question block
Under `## 8. Open questions` of the same page:
````
```question
id: q.<page-slug>-<question-slug>
blocks: [<the rule id>]
ask: <one plain question>
options: [<the recommended way> (recommended); <the other way>]
recommended: <the recommended way>
default_if_no_answer: wait
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
````
door is `one-way` for stored data shape, messages to real people, people part way through, deletes, money, law, privacy, permissions.

## Case 1. Ask the PM (missing-from-prd)
1. Add the rule block with `status: unknown`, `decision: none`, its question in `questions:`.
2. Add the question block. The ticket's way is recommended.

## Case 2. A person decided (the decision has "decided: <person> <date>" or "eng: <person> <date>")
1. Copy the newest file in `prd/decisions/` to `prd/decisions/dec.<yyyy-mm-dd>.<slug>.md`. Change every field:
   id, title, question, options, chosen (their words), reason (the ticket key and their words), door, `decided_by: <person>`,
   date, `answers: []`, `changes: [<each rule id it changes>]`. Section 3 "Why": two plain sentences.
2. In each rule it changes: write the new sentence, then in its block `status: decided`, `decision: <the dec id>`.
3. Never do this for a rule whose decision is not named in the task or a comment. That is case 1.

## Case 3. A rule that is not decided (status today, decision none)
Change only its `sources:` lines. Changing what it says needs case 1 or case 2.

## The judge (every case)
1. `python3 .claude/skills/write-prd/book/scripts/build.py prd`
2. `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`
3. It must show 0 blocking. It names the check and the line: fix that one thing, run both again. After 5 rounds: stop with its message.
