---
finder: code
slice: slice.lb-1251-resend-email-has-no-book-row
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the control calls the page's own `submit()`, which returns early when the username is empty | a row that says the control mails the link again must not promise it works when nothing was typed; the same guard already covers Send Reset Link, so the card can only be reached with a username in hand | fe:routes/ForgotPassword.tsx "if (!username) return" |
| code.2 | the control is off while the call runs, and a refusal of that call shows the same platform reason the first ask shows | the row's off-while-running and reason behaviour are the page's one error line, so a row that said otherwise would tell a second story about the same call | fe:routes/ForgotPassword.tsx "const serverError = send.isError ? platformReason(send.error, 'Couldn’t send reset link') : undefined" |
