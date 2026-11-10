---
finder: findings
slice: slice.legal-request-followers
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The finding's open item is to take out both the followers case and the followers column; this change takes out the case only, so the duplication the PM called for the developers to close stays half open, with the dead follower check left in v12 | a reader of the finding will take it as closed when the case goes, while the column and its values stay on every request | findings:findings.md "taking both out is the developers' last step" |
| findings.2 | Two app types name the fields Update Field takes: the finding names the wrapper the screens import (LegalField in intakeActions.ts) as declaring followers, while the change drops it from the app's automation type; if only one is changed, app code can still send followers, typed, and be refused at run time | the change says the app type drops it, in the singular; the finding shows a second declaration the screens actually import | findings:findings.md "the wrapper the screens import declares" |
| findings.3 | A list view filtering on followers returns nothing for ever once the last writer is gone, so any server Following view still built on followers shows an empty list while the deal team holds the people | the finding records that the view filtered on followers; LB-90 re-pointed the app's read only, and this change removes the last writer of the column such a view would read | findings:findings.md "and the list view filters on it" |
| findings.4 | Change Deal Team, now the one writer of the people on a request, is refused by the platform before it starts for a caller without VIEW on platform users, so such a person cannot put anybody on a request by any route | the followers case did not read the user, so it was a path that worked for them; after this change there is no other path | findings:findings.md "Add a stakeholder fails for a user without VIEW" |
| findings.5 | The kept followers column is one more copy of platform user keys with no route to erase a person from it, beside the copies the finding already lists | the change keeps the column on purpose and removes its only writer, so its values can never be corrected or cleared short of deleting the request | findings:findings.md "There is no route by which a person who must be erased" |
| findings.6 | The saved export in backend/entities has lagged the deployed Update Field before, so a proof read against the v12 file may not be what runs on orbit | the change is only real once v12 is the deployed version; the book and the proofs quote the folder copy | findings:findings.md "The saved exports of the Legal Intake runs still read member rows" |
