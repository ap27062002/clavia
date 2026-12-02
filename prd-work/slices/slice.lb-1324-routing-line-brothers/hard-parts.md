---
id: hard-parts.slice.lb-1324-routing-line-brothers
kind: hard-parts
slice: slice.lb-1324-routing-line-brothers
change: chg.2026-12-01.lb-1324-routing-line-brothers
status: done
---

# Hard parts: slice.lb-1324-routing-line-brothers

| id | hard part | why | becomes | status |
|---|---|---|---|---|
| hp.same-test | both reads must follow List Activity (gated) v35 exactly | a second, slightly different test would drift | Groovy `ownOk = internal == false \|\| internal == null \|\| replyTo != null`, ANDed with the writer clause only; mention and requester clauses untouched | done (Get Request) |
| hp.privacy-exact | the change must only narrow what a reader outside legal gets | a privacy fix that widens anything is worse | legal's branch comes first and is untouched; every fixture line checked both ways | done (Get Request) |
| hp.gr-standard | Get Request is standard on QA and refused the save | an import set it | cleared with helper 6afb30065d7fcf776683ccb1 (run 6b0df3f23f3b26613f92e029), read back false (6b0df3f33f3b26613f92e048, 6b0df85d3f3b26613f933e7c) | done; an import can set it again |
| hp.bt-compiler | QA's automation compiler refuses to save Before Turn v148 as it stands | n_mdSet (set session variable with the map form), n_draft (filter on properties.thread.last.caseId, not a declared column) and six Groovy steps holding the text '{{' fail the compiler's checks; none is in this change. The test user (hk2) has no EDIT on the automation, so the builder's own save is refused too | Before Turn left at v148, unchanged; the change (two lines in n_brief and n_note) goes to the backend owner | open: needs-backend |
| hp.bt-turns | Before Turn runs on every chat turn | a broken save breaks every chat | not saved; a normal chat turn checked on screen as hk2 | open with hp.bt-compiler |
| hp.gr-deal-team | Get Request treats a request with no number as a draft, so a deal-team member is refused | pre-existing, not this change | listed | open |
| hp.gr-asker-only | Get Request's requester clause (askerAct) is the submitter only, while List Activity (gated) gives the deal team the requester's view (LB-1291) | pre-existing, outside this change, which keeps that clause as it is | listed for a ticket | open |
| hp.cap-then-filter | Get Request filters the newest 50 lines after the fetch, Before Turn the newest 5, so a reader outside legal may miss older lines they may see | pre-existing; this change only removes lines | listed | open |
