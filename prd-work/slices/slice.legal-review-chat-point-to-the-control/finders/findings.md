---
finder: findings
slice: slice.legal-review-chat-point-to-the-control
status: done
---

# Hard parts found by reading: findings

Read: every file in prd-work/findings/ (part-10-review-tables.md has 4 lines; part-1-chat.md has one review-table line, about how an @ tag is sent, which this change does not touch; closed/ holds only part-4-requests.md).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The finding f.review-tables-no-code says every part-10 action page is `ours: no-code-yet`. For this action that is now false: Chat Table v5, skill v8 and agent v14 do the three rules on QA. But the page and its t.use-share match cell still say no code. | While the finding stands, the book's today-versus-code checks skip this page. The Share, Restore and role words in the agent are compared with nothing, and drift there is not caught. | findings:part-10-review-tables.md "every action page of part-10 is `ours: no-code-yet`" |
| findings.2 | The finding f.review-tables-prototype-not-in-the-book-branch says part-10's screen words are quoted from the request only. So the control names the pointer sends people to ("Share at the top of the table", "Save › Save as template", "⋯ … Restore or Delete") were never checked against a screen. | The whole action is "say where the control is". If the real control is labelled or placed differently, every pointer line is wrong in a way no rule check sees. | findings:part-10-review-tables.md "screen words are quoted from the request only" |
