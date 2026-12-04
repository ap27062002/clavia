---
id: cases.legal-review-chat-point-to-the-control
kind: cases
slice: slice.legal-review-chat-point-to-the-control
change: chg.2026-12-04.legal-review-chat-point-to-the-control
status: draft
skill_version: git:217936b40 files:15578cd5
---

# Cases: slice.legal-review-chat-point-to-the-control

## 1. What changes
LB-1901, the table chat told Edit people they could not share and answered restore with the archived words; the code follows the book

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-chat.point-to-the-control | legal-review-chat | domain | chg names legal-review-chat.point-to-the-control | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-chat.point-to-the-control.k.restore-asked-of-an-active-table | other | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | none | unknown | hp.restore-asked-of-an-active-table: the Restore rule and the Restore line in skill v8 and agent v14 hold only for an archived table, and legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row names Archive or Delete; the book and the code do not say what Clavia replies to a restore ask on an Active table, so the reply words wait on the PM; nothing is restored either way | q.legal-review-chat-restore-asked-of-an-active-table | two-way | be:docs/features/review-tables/agent/skill-review-table-chat.md "Asking to restore it is not a change" |
| legal-review-chat.point-to-the-control.k.share-names-what-share-refuses | other | legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | none | keep | hp.share-line-names-what-share-refuses: the change keeps legal-review-chat.point-to-the-control.r.share-use-share-top-table-add as written for every share ask from someone with legal-review-table.c.may-share: the line names the person and the words they gave and adds nobody; the Share save itself then refuses a Non-legal person, a team, an owner change or a word other than Edit, Review or View with its own message (legal-review-table.r.only-legal-people-can-be-added), so a line naming such a person or word saves nothing wrong | none | two-way | be:docs/features/review-tables/automations/review-table-share.ts "A role is Edit, Review or View." |
| legal-review-chat.point-to-the-control.k.change-roles-asked | other | conv.review-table-chat.r.share-change-roles-export-save-template | none | unknown | hp.change-roles-has-no-words: conv.review-table-chat.r.share-change-roles-export-save-template says Clavia never changes a person's place on the table and says where the control is, but neither this page nor skill v8 gives the words for that ask or for taking someone off the table; the Share box is where it is done, and the exact line waits on the PM; nothing changes either way | q.legal-review-chat-change-place-words | two-way | see conv.review-table-chat.r.share-change-roles-export-save-template |
| legal-review-chat.point-to-the-control.k.owner-name-missing | other | legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | none | unknown | hp.owner-name-empty: legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not names the owner, and v5 leaves the name empty when the user read misses the owner (a deactivated owner, a read that runs on with errors, or a long list of people read in one page); the book gives no words for a missing name, so the fallback waits on the PM | q.legal-review-chat-owner-name-missing | two-way | be:docs/features/review-tables/automations/review-table-chat-table.ts "String ownerName = names[str(tb.ownerId)] ?: ''" |

## 8. Questions

```question
id: q.legal-review-chat-restore-asked-of-an-active-table
blocks: [legal-review-chat.point-to-the-control.k.restore-asked-of-an-active-table]
ask: In a table's chat someone asks Clavia to restore the table, but the table is Active, not archived. The book has words only for a restore ask on an archived table (Use ⋯ on this table's row in the Review Tables list: Restore or Delete.). What should Clavia reply on an Active table? Nothing is restored either way, and nobody's rights change; only the reply's words differ.
options: [say the table is Active and nothing needs restoring, and point to no control; an Edit, Review or View person gets the same words (recommended) | reply with the Archive line, Use ⋯ on this table's row in the Review Tables list: Archive or Delete., to the owner and Legal Admins, and the only-owner-or-admin words to everyone else | reply with the Restore line, as on an archived table]
recommended: say the table is Active and nothing needs restoring, and point to no control; an Edit, Review or View person gets the same words
default_if_no_answer: say the table is Active and nothing needs restoring, and point to no control; an Edit, Review or View person gets the same words
level: edge
door: two-way
who: product owner
status: open
```

```question
id: q.legal-review-chat-change-place-words
blocks: [legal-review-chat.point-to-the-control.k.change-roles-asked]
ask: In a table's chat someone asks Clavia to change a person's place on the table (for example "make Priya Edit" or "take Tom off this table"). Clavia never does it and says where the control is, but the book has no words for this ask. What should Clavia reply? Nothing changes either way; only the reply's words differ.
options: [to someone who may share: "Use Share at the top of the table to change <name>." (and "to take <name> off" for a removal); to anyone else the who-can words, "Only people who can edit this table can share it. <Owner> or someone with Edit can." (recommended) | the Share line as for adding, "Use Share at the top of the table to add <name>.", for every such ask | wait: no line until the PM writes one; the model picks its own words]
recommended: to someone who may share: "Use Share at the top of the table to change <name>." (and "to take <name> off" for a removal); to anyone else the who-can words, "Only people who can edit this table can share it. <Owner> or someone with Edit can."
default_if_no_answer: wait: no line until the PM writes one; the model picks its own words
level: edge
door: two-way
who: product owner
status: open
```

```question
id: q.legal-review-chat-owner-name-missing
blocks: [legal-review-chat.point-to-the-control.k.owner-name-missing]
ask: When someone who may not share or save as template asks Clavia to, it replies "Only people who can edit this table can share it. <Owner> or someone with Edit can." Sometimes the owner's name cannot be read (the owner was deactivated, or the read of names failed). Then today the reply starts " or someone with Edit can." with no name. What should Clavia say then? Nothing is shared or saved either way.
options: [say "Its owner or someone with Edit can." when the name is missing (recommended) | read the owner's name on its own every time, and say "Its owner" only when the owner cannot be found | wait: keep today's reply until the PM decides]
recommended: say "Its owner or someone with Edit can." when the name is missing
default_if_no_answer: wait: keep today's reply until the PM decides
level: edge
door: two-way
who: product owner
status: open
```
