---
id: cases.<slug>
kind: cases
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
status: draft
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/cases.md. list_rows.py writes it; agents fill it.
     Sections 3 to 7 use one table header. A section with no rows has one line "None: <reason>".
     answer: block, cascade, clear, keep, copy, old-for-started, new-for-all, unknown.
     unknown needs a question id. Any other answer needs a reason.
     question: none, or one or more q. ids split by "; " when the row waits on more than one answer.
     door: one-way or two-way. A one-way row always names a question.
     source: a code quote (alias:path:line "quote"), or "see <id>" with an id the book or this file has.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Cases: slice.<thing>-<slug>

## 1. What changes
<Two sentences: what the change does, in plain words, from chg.md.>

## 2. Actions the change touches
<!-- EXAMPLE ROW below. in book: yes, or no for an action the change adds. -->
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| label.delete | label | delete | chg names label.delete.r.untag | yes |

## 3. Ripple rows
<!-- EXAMPLE ROW below. row kind: ripple, end-of-life, copy, field-link. -->
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| label.delete~task.l.labels | end-of-life | task.l.labels | clear | block | a label on an open task must not vanish from the task | none | two-way | see label.delete.r.untag |

## 4. Part-way rows
<!-- EXAMPLE ROW below. -->
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | keep | old-for-started | people who set a reminder before the archive still get it | q.task-reminder-after-archive | one-way | see project.archive~task.s.reminder-due |

## 5. Step kind rows
None: <reason>

## 6. History rows
<!-- EXAMPLE ROW below. row kind: fires-again (id <action>.k.fires-again) or history (id <action>~<history id>). -->
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| task.complete~task.history.events | history | task.history.events | copies task.f.title; personal none | copy | the title stays readable after the task is deleted | none | two-way | see task.history.events |

## 7. Other rows
<!-- Rows the hard-part judge adds: a same-time case, a timer, a new link. row kind: other. -->
None: no other rows yet.

## 8. Questions
<!-- One question block per question, in the book's shape. id: q.<thing>-<slug>. -->
None: no questions yet.
