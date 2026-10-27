---
id: bugs.<slice slug>
slice: slice.<thing>-<slug>
---
<!-- TEMPLATE for <work>/slices/<slice-id>/bugs.md. Not written by write-back: every line skill
     adds one row here the moment it finds a bug during the slice (a wrong build, a missed case, a check
     that should have caught it). write-back reads it.
     The shape has one home: BUGS_HEADER in <plugin>/skills/check-today/scripts/bugs.py. Its checks B2 to B7 and M1 to M5
     run at S1 (--stage start) and again in write-back (WB11, --stage closed).

     id: bug.<slug>, plain words, used once.
     step: the step that found it (S1 ... S8, or the skill name).
     source: alias:path:line "quote", a proof id, or "request".
     A proof that failed in proof-results.md is a bug too. Its fail row names it: "bug: bug.<slug>: <what>".
     If prove did not add that bug here, the bug converter adds it (step S8), so it has a class (WB12).

     No bug is fixed before we know why the book missed it.
     class (B3): code or book.
       code = the book is right and the code is wrong.
       book = the book is wrong or says nothing.
     why missed:
       code bug (B4): "book is right: <book id>". That row is the rule the proof must prove.
       book bug (B5): "write-prd <card | Way n step m | check id>: <why, 4+ words>".
                      The write-prd step, card or check that should have caught it.
     book change (B6): book bug only. The change note (chg.<date>.<slug>) that fixed the book first,
                       through write-prd. It must exist in <book>/changes/. Code bug: n/a.
     stop repeat (B7): book bug only. What stops the miss coming back: a todo.<n> in
                       <work>/notes/skills-todo.md, or a proof.<id> in <book>/proofs.md. Code bug: n/a.

     A book bug also starts a hunt for similar misses (M1 to M5):
       at least 3 fresh finders, each from its own angle, write similar/<bug id>/finder-<x>.md;
       python3 <plugin>/skills/check-today/scripts/bugs.py merge <slice-dir> --bug <bug id> joins them into
       similar/<bug id>/similar-misses.md; a fresh judge confirms or rejects each place, with evidence.
       Each confirmed place becomes a book change (or a q.<id>), a gap row (or "gap: none: <why>"),
       and a proof or todo. The slice is not done until no row is open (M4).

     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Bugs found during <slice id>

<!-- EXAMPLE ROWS below: one code bug, one book bug. -->
| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.remind-retry-twice | S8 | a failed send was retried a minute later and a second reminder went out | app:server/reminders.py:10 "mail.send(task.assignee_email" | code | book is right: task.remind.r.send-once | n/a | n/a |
| bug.label-delete-leaves-tag | S1 | deleting a label left its id in each task's tags list | request | book | write-prd thing-page-writer: it wrote the tags link with no rule for an id kept in a list | chg.2026-01-22.label-delete-untag | todo.4 |
