---
finder: findings
slice: slice.legal-request-rules
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | No store holds a reporting line, so the Senior's reportee half is written and not built, and nobody has been asked where it should live. | R-01 cannot ship whole; the change must ship the base and the Admin half and say so, and a Senior is read as a Junior until the devs pick a store. | `findings:part-4-requests.md "No store anywhere holds a reporting line"` |
| findings.2 | Change Deal Team checks nothing about who is calling, and a deal team entry is now a way to read a request. | The narrowed read is only as tight as the writers of dealTeam and assignee: a caller who can reach that run can add themselves to any request and then read it, its thread and its documents. | `findings:part-4-requests.md "add or remove anybody on any request"` |
| findings.3 | A person taken off the deal team kept the request; the finding says this falls out of the base test once the list read and the request page both test it. | Both the list and the page, and also the thread, documents and comments reads, must drop the person on the next call, or R-30 stays a Fail through a read that was missed. | `findings:part-4-requests.md "keeps the request today"` |
| findings.4 | 70 agreed proof rows still give people access through the old markers, so they fail for the wrong reason once only the side and level roles count. | The change tests read access through those rows; a failure from an old marker looks like a failure of the new rule and hides a real one. | `findings:part-4-requests.md "still give people access through the old markers"` |
| findings.5 | The Default role cannot read users, so a caller's roles cannot always be read by an automation. | Every gate now lets an Admin read all only when the roles read succeeds; a read that fails counts as no role, so an Admin can silently lose the blanket read and see nothing. | `findings:before-2026-11-15.md "The Default role has no USER: VIEW"` |
