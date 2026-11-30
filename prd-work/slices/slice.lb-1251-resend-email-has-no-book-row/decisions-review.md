---
slice: slice.lb-1251-resend-email-has-no-book-row
kind: decision-review
round: 1
reviewer: build-decision-review-lb1251
judged: n/a: no question in this slice's questions.md and no decision page of the slice's own; the choice is carried by a book decision with no slice key (dec.2026-11-30.the-check-your-email-card-names-its-resend-control)
status: done
date: 2026-11-30
---

# Decision review, round 1: slice.lb-1251-resend-email-has-no-book-row

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

This slice asks the person nothing: questions.md says "None: no one-way doors", and the one choice it
settles is carried by a book decision written for engineering's own answer
(dec.2026-11-30.the-check-your-email-card-names-its-resend-control, door: two-way, decided_by:
engineering). That page sits in prd/decisions/ with no `slice:` key and `answers: []`, so it is not read
as this slice's own outcome and blind_doors.py wrote 0 copies; its door is the book's to check (check.py
K84/R16/R18), and it was read by hand here instead.

The choice, re-read: the Check your email card keeps its own control for a second mail and the book gains
the row it was owed. Is it two-way? Nothing is stored, nothing is deleted, no run or queue holds anyone,
the same mail reaches the same address the card's first press already reached, no money moves, no law or
privacy duty is touched, and no right of any person changes. Yes, two-way: it is a wording decision about
a control that already exists, and either pick is undone by a code change with no loss (a pointer from one
row to another, and three `k.` rows in cases.md).

## Two-way choices the build made where the book is silent
| choice | what the build did | source |
|---|---|---|
| whether a second press should wait before it asks again | nothing was built; the row names only what the control does today, and the wait is left for the PM as the LB-779 finding asked | findings:before-2026-11-15.md "whether it should wait before resending as the platform's page does" |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-30.the-check-your-email-card-names-its-resend-control (not a slice outcome; read by hand) | no: it stores nothing, and the row it adds is a pointer | no: a person with the card open gets the row on the next load; no run or queue holds them | no: nothing is removed | no: the control's own label reads Resend email, and what it asks for is the mail the card's own Send Reset Link already asked for, to the same username; it starts nothing new for anybody | no: nothing is charged | no: the same mail to the same address; nothing new is read, kept or shown | no: the same people reach the same card, and no right changes |

Result: all seven tests say no, so two-way is right, and the book's decision already answers the
`Resend email` and `permissions` door words in its own door_tests lines.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | none | unclear | book:screens/part-1-chat.md "One hundred and thirty-five rows: 129 this part's own, and 6 `other part:` rows" — the page's stated count was already stale before this change (the table held 164 physical rows then) and the new row makes it 165. A reader who trusts the sentence gets the wrong number, and this slice's own row is the 165th. Not this slice's to fix: the count has been wrong since the last composer change, and rewriting it needs the row-by-row recount find_touched.py does not give. Listed, so the next page touch takes it. | no | open |

## Pre-mortems
It is 3 months later and the new row is wrong. The likely reason: the control was taken off the card by a
later change, or the platform's own page stopped offering a second ask, and the row still says it mails
again. Guard: the row quotes the code's own label (`fe:routes/ForgotPassword.tsx "Resend email"`) and its
handler, so any change to either makes check.py's K24 warn on a quote that is gone, as it did for the two
rows of LB-779. yes.
