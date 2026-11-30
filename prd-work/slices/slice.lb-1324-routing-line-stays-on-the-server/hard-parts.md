---
id: hard-parts.slice.lb-1324-routing-line-stays-on-the-server
kind: hard-parts
slice: slice.lb-1324-routing-line-stays-on-the-server
change: chg.2026-12-01.lb-1324-routing-line-stays-on-the-server
status: done
---

# Hard parts: slice.lb-1324-routing-line-stays-on-the-server

| id | hard part | why | becomes | status |
|---|---|---|---|---|
| hp.own-reply | dropping every internal line a reader wrote would hide their own reply under a note that names them | Add Note stores that reply internal true with replyTo; the add-note rule keeps it for its writer | the writer clause keeps an internal line only when it has replyTo; tested (L5 kept) | done |
| hp.privacy-exact | the change must only narrow what a reader outside legal gets | a privacy fix that widens anything is worse than the bug | only the writer clause changed; legal's branch and the mention clause are untouched; every fixture line checked both ways | done |
| hp.lb-1291-lost | QA v34 had lost LB-1291's deal-team line in the 30 Nov sync (uacode #60653 deployment) | saving on top of v34 would have kept it lost while the book quotes it | v35 puts it back; a later sync from the uacode copy can drop both again | open: the uacode copy needs v35 |
| hp.standard-flag | the automation is standard on QA and refuses a save | a changeset import set it | cleared through helper 6af873796201ab116dd82039 for the save, set back after deploy, read back true | done |
| hp.assignee-not-read | a Non-Legal assignee is refused: the request read fetches no assignee field, so the assignee test is always false | pre-existing in v32 and v34, not this ticket | listed for the caller | open |
| hp.brothers | Get Request and Before Turn copy the old writer test and still send the routing line outside legal | found by the code review of this PR; other automations, not this ticket's | gap rows rule-differs:legal-activity.r.the-routing-line-is-kept-and-not-shown.lb-1324-get-request and ...-before-turn, slice.lb-1324-routing-line-brothers | open |
| hp.empty-replyto | exists(replyTo) would let through an internal line stored with replyTo "" | six writers map replyTo field by field, but none writes internal true | listed; a later writer that marks a line internal must not store an empty replyTo | open |
