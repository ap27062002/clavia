---
slice: slice.lb-1779-new-upload-line-no-word-files
kind: decision-review
round: 1
reviewer: lb-build
judged: n/a: questions.md says "None: no one-way doors" and the slice has no decision page of its own; the line's words are carried by the book row screen.templates-list.new-upload
status: done
date: 2026-12-02
---

# Decision review, round 1: slice.lb-1779-new-upload-line-no-word-files

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

This slice asks the person nothing and makes no decision page: the line's words are already decided by
the book row screen.templates-list.new-upload, whose source is the PM's answer
pm:request-2026-11-26-templates.md "Upload one or more of your existing templates." The one answer the
slice settles is the row's line losing " as Word files", and it is two-way: nothing is stored, nothing
is deleted, no run or queue holds anyone, nothing is sent, no money moves, no law or privacy duty is
touched and no person's right or role changes. `blind_doors.py` wrote 0 copies because the slice has no
decision page of its own.

## Two-way choices the build made where the book is silent
| choice | what the build did | source |
|---|---|---|
| none | the book row decides the words, and the build copied them letter for letter; the prototype keeps its own longer line | book:screens/part-3-templates.md "Upload templates, with the line Upload one or more of your existing templates." |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| screen.templates-list.new-upload's line (not this slice's own outcome; read by hand) | no: the change is one string on a client menu row | no: a menu holds nobody part way, and the new line shows on the next open | no: nothing is removed | no: nothing is sent | no: nothing is charged | no: nothing personal is read, kept or shown | no: the row's who-sees-it cell (Legal roles only) is unchanged |

Result: all seven tests say no, so the change is two-way and no person's answer is owed.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | none | unclear | proto:prototype/src/modules.js "Upload one or more of your existing templates as Word files." — the prototype keeps the longer line, so the app's menu and the prototype differ in words after this change. Allowed: the book decides behaviour and words of a control (prototype.md), and the book's decided row screen.templates-list.new-upload says the shorter line, which is why the prototype is not copied here. Recorded so the next reader of the prototype sees the difference is deliberate. | no | open |

## Pre-mortems
It is 3 months later and the line is wrong again. The likely reason: someone re-copies the prototype's
row (prototype/src/modules.js) into the app, since it is the design source for this menu's look. Guard:
the QA case qa.ui.template-upload.list-new-template-upload-item-words checks the line's exact words, and
the book row screen.templates-list.new-upload carries their source, so a re-copy fails the case and the
book's own check names the row. yes.
