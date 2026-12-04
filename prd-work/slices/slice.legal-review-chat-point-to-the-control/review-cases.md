---
slice: slice.legal-review-chat-point-to-the-control
round: 1
status: done
checked: [legal-review-chat.point-to-the-control.k.restore-asked-of-an-active-table]
skill_version: git:217936b40 files:15578cd5
---

# Case review: slice.legal-review-chat-point-to-the-control, round 1

Counts: 1 row checked (0 one-way rows: `cases.md` has none; 0 rows named by a "no one is part way through" line: section 1 has none; sample: sections 3 to 6 are empty, section 7 has 4 other rows, fewer than 5, so number 1, legal-review-chat.point-to-the-control.k.restore-asked-of-an-active-table); 0 findings; 0 blocking findings open.

Notes on the row that holds:

- legal-review-chat.point-to-the-control.k.restore-asked-of-an-active-table (unknown, q.legal-review-chat-restore-asked-of-an-active-table, two-way). The facts hold. The book's Restore rule is limited to an archived table: book:part-10-review-tables/legal-review-chat/point-to-the-control.md "asks Clavia to restore an archived table". The archive rule's words name only Archive or Delete and send restore to that rule: book:part-10-review-tables/legal-review-chat/point-to-the-control.md "Restore asked of an archived table is legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table". Skill v8 holds the Restore line only under the archived table and the archived owner or Legal Admin: be:docs/features/review-tables/agent/skill-review-table-chat.md "Restore, asked by the owner or a Legal Admin of an archived table", and the agent instructions carry the same line. Nothing says what an Active-table restore ask gets, so `unknown` with a question is right. After the change: skill v8 and agent v14 add the Restore line for archived tables only, so the gap is the same after the change. Given/When/Then tried: a View person on an Active table asks to restore; the question's recommended option covers it ("an Edit, Review or View person gets the same words"). An Edit person on an archived table asks to restore: the access gate refuses before the chat answers (hp.gate-words-on-archived-table, out of slice), so this row does not need it. Door: the reply restores nothing, sends nothing outside the app, writes no stored data and reaches no one part way through; only the words differ, so two-way holds.

Rows outside the sample, read in passing, no fault found: legal-review-chat.point-to-the-control.k.share-names-what-share-refuses (the Share save refuses the owner, "The owner stays as they were.", a word other than Edit, Review or View, and a Non-legal person, "isn’t on the Legal team, so they can’t be added."); legal-review-chat.point-to-the-control.k.owner-name-missing (be:docs/features/review-tables/automations/review-table-chat-table.ts "String ownerName = names[str(tb.ownerId)] ?: ''" found again).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
