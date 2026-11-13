---
slice: slice.lb-637-playbook-chat-editors
kind: decision-review
round: 1
reviewer: decision-reviewer-lb637 (fresh agent, 2026-11-13; wrote no decision and no question of this slice)
judged: 0df6f39f331ee6a35db6c750ee07f23c2d718f11759461c4f30a8a89171249b6
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.lb-637-playbook-chat-editors

The slice makes no new decision. Its one outcome is a person's book decision it reuses:
dec.2026-11-13.a-chat-commenter-reads-the-playbook-only (one-way, decided by Nishtha Sharma on Atlas
LB-637 for Apoorva Ankit, answers row q.obj-lb-playbook-chat-commenter-edits). questions.md has a
`None:` line. check.py (non-final) is 0 blocking; R9 lists no two-way book decision to re-test, and
`blind_doors.py` wrote 0 blind copies. `judged:` is the hash of questions.md alone, the set check.py
--final judges for this slice (the reused decision does not name the slice); with the decision page
added, judged.py prints 64948b57dadc1a4745bdba8f387123b30ea49f5520526b19085a25602d3a6df5, and the page
was read at that version.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 2 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Quotes opened (both `pm:answers.md`, each found once):
- "commentor should not be able to edit the playbook, but they should be able to view the playbook":
  row q.obj-lb-playbook-chat-commenter-edits, Nishtha Sharma, 2026-11-13, her own words after
  "1 st option :". The asked first option is "No: a Commenter sees the playbook and the chat, read
  only, and can comment. No composer, no edits." Says what the decision's `chosen` says. The shorter
  cut "they should be able to view the playbook" (cited by obj-lb-playbook.c.may-see) and
  "commentor should not be able to edit the playbook" (cited by obj-lb-playbook.c.may-edit) are
  substrings of it.
- "besides its owner, anyone who can open the chat behind a playbook may edit it": row
  q.playbook-publish-who-edits, Harshal Kotti, 2026-10-31. The decision's section 3 cites it as the
  answer being narrowed, which is a fair reading. Still cited as a source of the editors rule and of
  may-edit, alongside the narrowing quote.

Rows checked against the pick:
- obj-lb-playbook.r.editors-are-the-owner-and-chat-openers (00-about.md): owner, and an Admin or a
  Contributor on the chat kept on the playbook (`chat_id`), edit; a Commenter sees the playbook and the
  chat read only, comments, has no composer and no edits; only the kept chat counts, never one named in
  an address. `decision:` names dec.2026-11-13, `questions:` names both questions, two proofs listed.
  Matches. "with no composer" comes from the asked first option ("No composer, no edits"), which the
  person picked, so it is not something no one chose. See rv1.02 for "name".
- obj-lb-playbook.c.may-edit: owner, or the Admin or Contributor role on the kept chat, read from the
  person's own role row, else the link's row; a Commenter may not edit. Matches. The own-row-then-link
  order is a reading of how the role is found, not a new pick; hp.link-grant-and-own-row-decide-the-editor
  sends it to a proof.
- obj-lb-playbook.c.may-see: adds "the chat kept on the playbook is shared with them in any role, a
  Commenter included, in every state". Matches "they should be able to view the playbook"; see rv1.01.
- chat-thread.l.playbook (part-1-chat/chat-thread/00-about.md) and
  obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook (lb-playbook-archive-archive.md):
  both still say keep, and point at the editors rule, so they take the new editors by reference. Both
  are word for word as on main; see rv1.03.
- obj-lb-playbook.x.a-chat-commenter-reads-only and q.obj-lb-playbook-chat-commenter-edits: say the
  same as the pick.

Door: one-way, decided by a person, which is right: it is a permission and a privacy door (who may
edit and who may read a draft of legal content). Nothing for an agent to re-test.

## Blind door tests
None: the slice has no two-way decision, and blind_doors.py wrote no copy.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-13.a-chat-commenter-reads-the-playbook-only | unclear | The pick (a Commenter sees the playbook) lands in obj-lb-playbook.c.may-see, which says "in every state", but four older sentences still read as the full list of who sees a draft or an archived playbook and leave the Commenter out: the same may-see cell, "A draft and an archived playbook are seen by the owner, by anyone who may edit it, and by an Admin."; prd/part-2-playbooks/obj-lb-playbook/00-about.md section 1, "A draft is private to its owner and its editors, though an Admin on the Legal team may read it."; prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md, "A draft is seen only by its owner, its editors and an Admin"; and the ripple row obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook, "the owner, its editors and an Admin still see it, and anyone else gets the no-access page on the next read". A builder following the archive ripple row would block a Commenter from an archived playbook, against may-see. Also, the PM words ("they should be able to view the playbook") were given for a draft; "in every state" (archived too) is the book's reading, and no proof covers a Commenter on an archived playbook (proof.playbook-chat-contributor-edits-commenter-reads is a draft only). Not blocking: the pick lands in may-see, the rule and a proof; the stale sentences are a write-prd fix. | no | open |
| rv1.02 | dec.2026-11-13.a-chat-commenter-reads-the-playbook-only | unclear | The rule text of obj-lb-playbook.r.editors-are-the-owner-and-chat-openers says a chat Admin or Contributor edits "its clauses, sections, name and description", while the decision's section 3 says "Publish, Rename, Versions and Delete stay the owner's", and proof.playbook-chat-contributor-edits-commenter-reads fails if Cara sees Rename. "name" comes from the rule's old sentence (main: "edit the playbook: its clauses, sections, name and description"), so it is not adds-what-no-one-chose; cases.md row obj-lb-playbook.rename.k.chat-editor-renames keeps Rename the owner's and sends the question to slice.obj-lb-playbook-rename (hp.rename-and-restore-differ-from-the-book). Recorded because the rule and the decision page disagree until that slice decides. | no | open |
| rv1.03 | dec.2026-11-13.a-chat-commenter-reads-the-playbook-only | unclear | The decision's `changes` names chat-thread.l.playbook and obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook, but neither row's words changed (both are the same as on main) and chg.md's `changed:` list does not name them. They hold only by pointing at the editors rule. The archive row says the chat "still opens for an editor" and says nothing of a Commenter, who under may-see may still open the chat and read the archived playbook. A fair reading, not wrong; noted so a reader does not take "for an editor" as the full list. | no | open |
| rv1.04 | dec.2026-11-13.a-chat-commenter-reads-the-playbook-only | unclear | "no edits" for a Commenter has a server proof only for the edit automation (proof.playbook-chat-commenter-edit-is-refused-by-the-server calls LB playbook.edit). obj-lb-playbook.c.may-edit says the import and restore automations check it too, on QA only, and hp.commenter-gets-the-composer names the import as the way a Commenter's chat turn could change the playbook. That path is guarded on the screen by proof.playbook-chat-contributor-edits-commenter-reads ("fail if ... Ben can type in ... the chat composer"), and hp.saved-automations-are-owner-only sends the import to a proof, but no api row yet has a Commenter call the import or restore automation. UAT still lets the owner alone. | no | open |
| rv1.05 | dec.2026-11-13.a-chat-commenter-reads-the-playbook-only | unclear | People part way: chats shared before LB-637 with the Share dialog's default role, Admin (fe:data/chatShare.ts "export const DEFAULT_CHAT_ROLE = CHAT_ROLES[0].id", hp.share-dialog-now-grants-playbook-rights), turn those people into editors of the playbook the day this ships, with no word to the owner. The book already granted this on 2026-10-31 (anyone who may open the chat edits), the code never applied it before, and this decision narrows rather than widens it, so it is not a new door; the dialog's default and words go to slice.chat-thread-share-dialog-playbook-rights. Recorded so that slice knows existing shares exist. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-13.a-chat-commenter-reads-the-playbook-only failed. The likely
  reason: a Commenter still changes a playbook, because the chat composer reads the record's merged
  CREATE right (every user has it) and the agent's reply is imported, or because UAT's owner-only
  automations moved to QA's copy late or not at all, or because a store write goes round the
  automation (hp.store-writes-skip-the-chat-role); or a Commenter is shown the no-access page on an
  archived playbook because a builder followed the archive canvas ripple row. Does it guard? Mostly:
  the screen proof fails if Ben has a composer or any field he can type in, the server proof fails if
  the edit automation lets him write, and the store-write gap is a kept hard part sent to
  slice.obj-lb-playbook-server-side-access. Not guarded: the import and restore automations for a
  Commenter (rv1.04), and the stale "who sees a draft or archived playbook" sentences (rv1.01).
