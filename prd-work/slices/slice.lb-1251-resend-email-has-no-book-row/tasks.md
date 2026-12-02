---
id: tasks.lb-1251-resend-email-has-no-book-row
kind: tasks
slice: slice.lb-1251-resend-email-has-no-book-row
change: chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row
planned_by: lb-build
status: draft
---

# Tasks: slice.lb-1251-resend-email-has-no-book-row

Written by hand. `plan-tasks/scripts/start.py` writes nothing for this slice: it stops while no agreed
row of `prd/proofs.md` proves a row the slice touches, and `feat.chat-threads` has no proof row for this
card. The build itself is nothing: the book gains one row and changes one line, and `app/` is untouched,
so every row here needs no build and rides on one test task. Re-run `start.py`, `weigh.py` and `check.py`
once the proofs step writes an agreed row for `screen.forgot-password.resend`.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-threads.scope.the-list | the home feature the gap rows name (the sign-in pages have no feature page of their own) |
| depth | not weighed: written by hand | n/a |
| rows to cover | 3 (by hand: 3 cases.md `k.` rows; no rule, field or link row is touched) | cases.md, chg.md |
| rows that need no build | 3 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 0 | prd/proofs.md holds no row for these ids |
| build items | 0 | section 2 |
| layers | 0 | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | not run | weigh.py |
| first range | not run | size-first.json |

## 2. Build items
None: nothing is built. The change is a book row for a control the code has drawn since before LB-779
(`fe:routes/ForgotPassword.tsx "Resend email"`) and a line on the row that describes the card, so no
object, automation, AI agent, page or stored shape changes.

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-the-card-names-its-control | a screen test opens /forgot-password, sends once, and reads the Check your email card: it finds the control in the line Haven’t received the email?, presses it and sees the same call go again for the same username with the control off while it runs, and sees the card carry 2 controls where the book names 2 | test | test: screen.forgot-password.resend | k.resend-asks-the-same-send, k.resend-keeps-the-word, k.resend-names-the-line | none yet (the proofs step owes an agreed row for screen.forgot-password.resend) | none | test | ua:test-author-agent | none: one card, one call | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| k.resend-asks-the-same-send | the control already calls the page's own `submit()`, which posts the same username; the change is the book row, not the code | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" | opening /forgot-password, sending once, then pressing the card's control | task:test-the-card-names-its-control |
| k.resend-keeps-the-word | the label the code draws is already the words the row quotes; nothing is renamed | fe:routes/ForgotPassword.tsx "Resend email" | reading the card after a send | task:test-the-card-names-its-control |
| k.resend-names-the-line | the changed line on screen.forgot-password.send points at the new row; the card itself is unchanged | fe:routes/ForgotPassword.tsx "Haven’t received the email?{' '}" | reading the card after a send | task:test-the-card-names-its-control |

## 5. Read limits
None: limits.md lists no read limit in the two files this slice cites, and no number decides what the
card shows.

## 6. Notes for the person
- Nothing is built: the code already does what the new row says, and engineering decided on LB-1251 to
  keep the control and name it (dec.2026-11-30.the-check-your-email-card-names-its-resend-control).
- The proofs step owes an agreed row for `screen.forgot-password.resend`; until it exists, P20 and P05
  block this plan, and that is the proofs step's work, not a task left out here.
- The one open point, whether a second press should be held back for a while, is two-way and left for the
  PM (today.md o.01); no task waits on it.
