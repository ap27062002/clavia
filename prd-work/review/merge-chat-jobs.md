# Merge review: book/chat-jobs-all

A fresh reviewer, who wrote no page, checked the merge of four branches made from 6cf4e43d:
book/chat-jobs-docs, book/chat-jobs-table, book/chat-jobs-redline and book/chat-jobs-calendar-inbox.

## What was checked

- **Ids checked: 8033.** Every rule, example, question, decision, change, kind, case, conflict and
  table-row id in `prd/` on the base, on the 4 tips and on the merge. Not counted: `prd/changes/`,
  `prd/generated/`, `prd/answers/` and `prd/00-contents.md`.
- **Renames: 42 old -> new pairs** (docs 8, table 4, redline 14, calendar-inbox 16). Before comparing,
  every text was rewritten with all 42, so a moved rule is compared with its branch text.
- **Ids changed by 2+ branches: 5.** chat-turn.draft-an-email.k.deleted-link,
  kind.panel-surface.document-editor, q.canvas-what-a-reload-keeps,
  q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-turn-where-an-output-is-kept.
- **Other blocks changed by 2+ branches: 12.** These are front matter and page sections: the
  `started_by:` of chat-turn.draft-an-email; sections 1, 5 and 6 of draft-an-email; sections 1, 10 and 13
  of chat-turn; sections 13 and 14 of chat-thread; section 14 of canvas; and the tables at the top of
  feat.chat-flows and kind.panel-surface section 2.
- **Read by hand:** all 17 of those blocks, and the 1 block flagged as different from its one branch.
  In each one, every branch's change holds in the merged text.
- **Whole files:** 3-way merge of every file any branch changed. Every file with no conflict matches the
  merge exactly. The 12 files with conflicts were checked id by id and line by line.
- **Check 1 (defined once):** no id from the 4 branches is defined twice. 50 ids are listed twice, in
  `part-0-front/` lists, `proofs.md` and `goals-duties-cost.md`, but the base has the same 50 twice. None is a
  Chat id.
- **Check 3 (old ids):** 0 live pages name a renamed id outside `old_ids:`. This counts `journeys.md`,
  `proofs.md` and `CHANGES.md`. No branch's `old_ids` pair is lost in the merge.
- **Check 4 (prose, sections 1 and 5):** every rule section (heading to next heading) and every page
  section except 2, 3 and 8 was compared. All hold their branch text, except m1.01 and m1.02 below.
- **Check 5 (the two change notes):** every id in the first column of each Rows table, and in each
  `changed:`/`added:` list, is live. All 42 renames reached both notes, from every branch.
  The old ids still in them sit only in "moved from ... as <old id>" history text (m1.04, m1.05).
- **Check 6 (journeys):** base 25 journeys, branches add 2 + 1 + 4 + 2, merge has 34. Each one is whole.
  The 7 steps the branches edited (steps 4, 8, 10, 12, 14, 16 and 18 of the Chat story) carry their edits.
- **Check 7 (logs):** every line each branch added to `prd/CHANGES.md`, `prd-work/notes/skills-todo.md`
  and `prd-work/gaps/went-wrong.md` is in the merge once. The table branch's
  `prd-work/slices/slice.chat-thread-pull-an-issues-list/went-wrong.md` is there too.
- `check.py prd`: exit 0. `journeys.py check prd`: exit 0, every J row block 0.
- Script: `compare.py` in this folder (plus `wholefile.py`, `lines.py`, `notes_check.py`,
  `notes_old.py`), kept outside the repo.

## Findings

| id | page | kind | evidence | blocking |
|---|---|---|---|---|
| m1.01 | part-1-chat/chat-turn/00-about.md | unclear | Section 1 still says "**Its four actions are the outputs a reply makes**". The merge has 7: the 4 outputs, chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox and chat-turn.mark-up-a-document. Calendar-inbox added "Two more actions lay out a panel". Redline added no line for chat-turn.mark-up-a-document, and the line "today the deal review pack does, the summary and memo jobs start the document" does not name the issues list job (table). This is not a merge loss: the redline and table tips have the same gap. | no |
| m1.02 | part-1-chat/chat-turn/write-a-document.md | unclear | Section 1. The docs tip says "What each job does as a whole stays on its own page:". The merge (commit e6812ffc) says "Each job's own page keeps the rest of that job:". The meaning is the same, but no branch wrote these words. | no |
| m1.03 | part-1-chat/kinds-panel-surface.md | unclear | Row kind.panel-surface.document-editor. The docs tip ends "and which other actions open this surface is a later wave". The merged row drops this, because redline now names chat-turn.mark-up-a-document. Both branches' facts hold: "writes the pack's memo, a contract summary and a memo on a document into it" and "Which editor shows a marked-up document is q.canvas-the-chat-editor-is-the-request-pages-editor". | no |
| m1.04 | changes/done/chg.2026-11-19.one-action-per-chat-job.md | unclear | The ids are live, but in 24 rows the `page` cell names the page a rule first moved to, not where it lives now. Example: "chat-turn.mark-up-a-document.r.a-redline-opens-named-after-its-source \| changed \| part-1-chat/chat-thread/redline-against-a-playbook.md". It now lives on part-1-chat/chat-turn/mark-up-a-document.md. chg.2026-11-19.which-chat-runs-the-jobs.md has the same in 9 rows. rename_ids.py rewrites ids, not page paths. | no |
| m1.05 | changes/done/chg.2026-11-19.one-action-per-chat-job.md | unclear | Section 1 prose says "chat-turn.x.a-calendar-reply-and-an-inbox-reply moved with its first rule to the calendar job". This is the id before the first move. It is now chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply. The base has the same words and no branch touched them. It is history, like the "moved from ... as" cells. | no |

Blocking: 0. Not blocking: 5.

## What was done with each finding
| finding | done |
|---|---|
| m1.01 | fixed: chat-turn/00-about.md section 1 no longer says "four actions"; it names the issues list job and chat-turn.mark-up-a-document |
| m1.02 | kept: the wording was changed on purpose, so check K42 does not find one sentence on two pages |
| m1.03 | kept: the words named work the redline branch has now done |
| m1.04 | kept: the page column says where each row was when the note was written; only ids are kept live (todo.768909, todo.452096, todo.760560) |
| m1.05 | kept: the sentence says what the id was when it moved, so it is history |
