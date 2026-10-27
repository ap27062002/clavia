<!-- TEMPLATE for one question block that release-to-test appends to <slice>/questions.md
     before a real data move on a shared tenant. It is a book question block, one-way door.
     The ask must give the dry run count, the rows left and why, and the tenant.
     options: run the move, or do not move. default_if_no_answer is always "do not move".
     asked_by: release-to-test, so make-decisions knows this block is not its own (it has no 10 steps).
     When the person answers: status: answered, answer: <their words> - <name> (<role>), <date>.
     An agent never writes the answer. Lines below are an EXAMPLE (a projects-and-tasks app). -->

## q.task-event-copy-old-names

```question
id: q.task-event-copy-old-names
slice: slice.task-event-label-name
cases: [task-event.f.label-name]
ask: Copy today's label name onto 1,180 old removal events on the shared test tenant? 20 more name a label that is gone and stay empty.
options: [run the move; do not move]
recommended: run the move
default_if_no_answer: do not move
door: one-way
door_tests:
- stored data: yes, 1,180 history rows change; the undo clears them by the saved ids
- people part way: no, nobody moves through steps on these rows
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no, a label name is not personal
- permissions: no
asked_by: release-to-test
blocks: [task:copy-name-to-old-events]
who: product owner
status: open
answer: none
```
