---
id: hard-parts.slice.lb-1251-resend-email-has-no-book-row
kind: hard-parts
slice: slice.lb-1251-resend-email-has-no-book-row
change: chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row
status: draft
---

# Hard parts: slice.lb-1251-resend-email-has-no-book-row

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 2 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.the-control-sits-in-a-named-line | the new row has to say which line of the card it sits in, because that line is already named by screen.forgot-password.send | a reader who sees the button looks at the card's own row first, and that row called the line plain words; both rows must agree or the line still reads as words only | book.1 | screen.forgot-password.send | k.resend-names-the-line | kept |
| hp.the-row-names-no-action | every control on the three sign-in pages says `no action:`, because signing in is the platform's and no action page of this book describes it | a new row that named an action, or an answer page, would break the shape the whole frame keeps | book.2 | screen.forgot-password.send | k.resend-asks-the-same-send | kept |
| hp.the-guard-already-covers-it | the control calls the page's own `submit()`, which returns early when the username is empty | the row must not promise a mail goes out with nothing typed; the card is reached only with a username in hand, and the same guard covers the card's first control | code.1 | fe:routes/ForgotPassword.tsx "if (!username) return" | k.resend-asks-the-same-send | kept |
| hp.the-reason-is-the-page-s-own | a refusal of the second ask shows the same platform reason the first ask shows, on the page's one error line | the row's reason behaviour is the page's error line; a row that claimed a second message would tell a second story about one call | code.2 | fe:routes/ForgotPassword.tsx "const serverError = send.isError ? platformReason(send.error, 'Couldn’t send reset link') : undefined" | k.resend-asks-the-same-send | kept |
| hp.the-row-is-the-one-the-finding-owed | the row id is the one the LB-779 finding named, screen.forgot-password.resend | a fresh id would leave the debt that finding recorded open, and a later slice would add the row a second time | findings.1 | findings:before-2026-11-15.md "It needs a row of its own in a later slice" | k.resend-names-the-line | kept |
| hp.the-wait-stays-open | the finding left a second half: whether a second press should wait before it asks again | the new row must name only what the control does today, or it would settle a question the PM has not been asked | findings.2 | findings:before-2026-11-15.md "whether it should wait before resending as the platform's page does" | k.resend-asks-the-same-send | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing is stored; the control asks the platform's auth hook and keeps no value |
| Scale and read limits | does not apply: limits.md lists no read in the two cited files, and no number decides what the card shows |
| Abuse | does not apply: a second ask for the same mail reaches the same address; the code puts in no wait, and whether one is wanted is hp.the-wait-stays-open |
| Who may do it | does not apply: the same people reach the same card; the row's who sees it is the page's own three actors |
| How it reaches people | hp.the-reason-is-the-page-s-own |
| Links to other things | does not apply: the card names no record and stores no id |
| History that must survive a delete | does not apply: the reset mail writes no history row |
| People part way through | does not apply: a person with the card open gets the row on the next load; no run or queue holds them |
| Different behaviour per kind | does not apply: the card has one kind and the control does one thing |
| Two things at the same time | hp.the-guard-already-covers-it |
| A trigger or timer that runs twice | does not apply: no trigger or timer; the control runs only when it is pressed |
| Old data and the move to the new rule | hp.the-row-is-the-one-the-finding-owed; hp.the-control-sits-in-a-named-line; hp.the-row-names-no-action |
