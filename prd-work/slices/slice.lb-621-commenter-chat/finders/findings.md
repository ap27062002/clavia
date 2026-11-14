---
finder: findings
slice: slice.lb-621-commenter-chat
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The comments automation's seven ops have no action page, so who may list, reply, resolve and reopen as a chat Commenter or by the link has no book row and no case rows, and this change widens all seven at once | the change edits the gate of an automation with 7 callers (size.json) on the strength of one rule about the playbook; with no action pages, no ripple, history or case row was ever written for these ops | findings:findings.md "runs seven actions the inventory lists" · dec.2026-11-02.playbook-comments-are-legal-comments |
| findings.2 | The gate keeps `legal_comment` rows of a draft from someone with no chat role only as long as nobody calls the store directly: the general data sources read any legal object for any signed-in person | the change makes the comments gate the boundary for who sees a draft's comments, but a direct read of `legal_comment` by `playbookId` goes round it | findings:findings.md "No read of a legal object asks who is reading" |
| findings.3 | The Admin case is still missing from the reworked gate, so an Admin who may see a draft (if the PM keeps Admin sight) is refused its comments | the findings line names exactly this gate and this miss; this change rewrote the gate's who-may and left it out | findings:findings.md "the comments automation still refuses an Admin who is not the owner" |
