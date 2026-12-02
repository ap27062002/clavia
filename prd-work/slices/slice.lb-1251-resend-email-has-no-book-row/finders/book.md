---
finder: book
slice: slice.lb-1251-resend-email-has-no-book-row
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | the card's line is named on two rows, so the new row's where cell must say which line it sits in | the row screen.forgot-password.send carries the Check your email card's words, and a reader who sees the button would look there first; the new row has to point at the control inside that line or the line still reads as plain words | screen.forgot-password.send |
| book.2 | the page already declares the whole sign-in frame as "no action" rows, so the new row must be "no action" too and must not name an action page | every control on screen.login, screen.forgot-password and screen.update-password says `no action:` because signing in is the platform's and no action page of this book describes it; a row that named an action would break that shape | screen.forgot-password.send |
