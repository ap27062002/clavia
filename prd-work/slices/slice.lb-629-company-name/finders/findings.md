---
finder: findings
slice: slice.lb-629-company-name
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Reads of legal objects through the generic storage FETCH ask nobody who is reading, so any signed-in person can read the whole `legal_intake_settings` row; the requester view now does so on every open | the finding was closed for requests, threads and documents by the gated reads, but the settings row was never gated; this change is the first requester-facing screen to read it, so the row's role ids, mailbox and signing setup reach every requester's browser | findings:findings.md "No read of a legal object asks who is reading" |
| findings.2 | The requester view waits only for the request and the session, so other reads show their empty state first; the new company read is one more such read | the brand shows the quill alone and then the name, the brother of the "No messages yet" flash already found on this page | findings:findings.md "It waits only for the request and the session" |
| findings.3 | The `default` settings row is only seen live on UAT; nothing in the findings shows it, or a company on it, on QA or production, and nothing in the app creates it | the change removes the hard-coded name with no fallback, so an environment whose row is missing or has no company shows the quill alone and nobody is told | findings:findings.md "Settings › Signing on UAT names nobody" |
