---
finder: findings
slice: slice.legal-request-signed-moves-itself
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Update Field has no table of allowed moves, so a request that moved itself to Signed can be moved back to New (or any status) from the status menu, and Done is not final in the code | the change makes a final move automatic; whether a wrong auto-move can be undone depends on a hole the book calls a gap, and closing that gap later would strand a request that signed itself by mistake | findings:findings.md "a Signed request can be moved back" |
| findings.2 | The signing run's move to done has been switched on, off and on again (v9 wrote done, v18 writes a mark-it-completed line instead), and the repo export is stale, so deploying the saved export or building from it turns the auto-move off again and keeps the mark-it-completed Activity line | the move lives only on the QA tenant; the line that tells legal to press a button must go in the same version that writes the status | findings:findings.md "Reversed on 2026-11-14" · findings:findings.md "mark it completed when you are ready" |
| findings.3 | The last signature of a DocuSign envelope reaches the signing run only through the DocuSign Sync timer (op sign, via docusign-sync), so the move to Signed happens with no person, up to one sync later, and the last-signature path has never run live | the status move rides on a trusted, timer-driven call no person watches; a failed or repeated sync decides whether the request ever leaves the default view | findings:findings.md "none has happened live yet" · findings:findings.md "Sign comes back end to end" |
| findings.4 | Which "dashboard" a signed request leaves is unclear: the finding says the list reads every request whatever its status and cites the rail's Assistant link, while today.md says the Open view already lists open statuses only, so Following, All or another surface may still show signed requests among the work in hand | the change's own claim (t.03, already true) and the open finding disagree about the same behaviour, and the finding is not closed by this slice | findings:findings.md "Nothing takes a signed request off the dashboard" |
