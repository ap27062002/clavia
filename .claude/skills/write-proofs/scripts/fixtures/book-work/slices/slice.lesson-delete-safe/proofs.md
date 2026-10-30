---
id: proofs.lesson-delete-safe
kind: proofs
slice: slice.lesson-delete-safe
change: chg.2026-01-09.lesson-delete-safe
written_by: proof-writer-1
reviewed_by: proof-reviewer-1
status: draft
---

# Proofs: slice.lesson-delete-safe

## 1. Proofs
| id | rule | kind | oracle | setup | action | expected | rows | decisions | covers | states | json path | actor | fails today | book |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| proof.lesson-delete-refused-by-quiz-rule | lesson.delete.r.in-use-refused | new | screen, stored | lesson L2 "Fractions" exists; quiz Q1 is saved from the quiz editor with one rule "finish Fractions first", so rules[0].lesson_id is L2 | actor.admin Mia opens the lesson list, presses Delete on "Fractions" and confirms | screen: the dialog says "Can't delete Fractions. Quiz Q1 needs it."; stored: the lesson table still has 1 row with id L2, and Q1 still has rules[0].lesson_id = L2; fail if: Fractions is gone from the list, or the lesson row count for L2 is 0 | lesson.delete~quiz.l.lesson, hp.quiz-rule-hidden | dec.2026-01-10.lesson-delete-blocks-quiz | ripple, hidden-link, refusal, hard-part | none | rules[].lesson_id | actor.admin | yes | after-write-back |
| proof.lesson-delete-keeps-history-name | progress-event.r.keeps-title | ripple | screen, stored | lesson L3 "Decimals" exists and no quiz names it; learner Ana finished Decimals on 2026-01-05, so she has 1 progress row for L3 | actor.admin Mia deletes Decimals from the lesson list | screen: Ana's progress page still shows the line "Finished Decimals, 5 Jan 2026"; stored: Ana's progress row for L3 still has title "Decimals"; fail if: the line shows "Lesson not found", a blank name or the raw id L3, or Ana has 0 progress rows for L3 | lesson.delete~progress-event.l.lesson, lesson.delete~progress-event.history.steps | none | history | none | none | actor.admin | no | yes |
| proof.lesson-delete-mid-course-learner | enrolment.r.place-moves-on | ripple | stored, screen | course C1 holds lessons L4, L5, L6 in that order, and no quiz names L5; learner Bo is mid-course on L5; learner Cy is mid-course on L6 | actor.admin Mia deletes L5 from the lesson list | stored: Bo's enrolment has current_lesson_id = L6, and Cy's still has L6; screen: Bo's course page shows L6 as "Up next"; fail if: Bo's current lesson is still L5 or is L4, or Cy's current lesson changed | lesson.delete~enrolment.s.mid-course | none | part-way | enrolment.s.mid-course | none | actor.admin | no | yes |
| proof.lesson-delete-unused-goes | lesson.delete.r.removes-lesson | new | screen, stored | lesson L7 "Spare" exists, no quiz names it, nobody has finished it | actor.admin Mia deletes Spare from the lesson list and confirms, opens course C1, then goes back to the lesson list with no reload | screen: back on the lesson list, it no longer shows "Spare"; stored: the lesson table has 0 rows with id L7; fail if: Spare is still in the list, or the lesson table has 1 row with id L7 | none | none | rule, read-back | none | none | actor.admin | no | yes |

## 2. Lock
None: not locked yet.

## 3. Changed after lock
None: no proof changed after the lock.

## 4. Rows with no proof
| id | reason |
|---|---|
| lesson.delete.k.copy | n/a: a deleted lesson cannot be copied |

## 5. Waiting proofs
| id | rule | kind | oracle | setup | action | expected | rows | decisions | covers | states | json path | actor | fails today | book | waits on |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| proof.lesson-delete-while-learning | lesson.delete.r.removes-lesson | new | screen | learner Dee has lesson L8 open in her browser | actor.admin Mia deletes L8 while Dee is still on it | screen: under "they finish it", Dee finishes L8 and then sees the next lesson; under "they are sent to the next lesson at once", Dee is on the next lesson; fail if: Dee sees an error page | lesson.delete.k.same-time | none | other-case, part-way | enrolment.s.mid-course | none | actor.admin | unknown | no | q.lesson-delete-while-learning |

## 6. Open findings
None: no open review findings.
