# Review round 1: the issues list job's rule split (commit a24890eb)

Reviewer: a fresh agent that wrote no page of this book. Scope: chg.2026-11-19.chat-jobs-table only.
The pages chat-thread/pull-an-issues-list.md, chat-turn/build-a-table.md and chat-turn/draft-an-email.md, the
changed question blocks in chat-thread/00-about.md (q.chat-thread-which-playbook-a-summary-memo-or-list-uses)
and canvas/00-about.md (q.canvas-what-an-email-a-job-drafts-holds), and journey.the-issues-list-builds-its-table
at the end of journeys.md. Old text read with `git show a24890eb^:<path>`. The PM's source is
prd-work/pm/request-2026-11-18-chat-prd.md (R-8.2, R-8.3). Platform facts are from
prd-work/research/2026-11-19-platform-artifact-outputs.md. `check.py prd` was run once on a24890eb with a clean
tree: exit code 0 (0 blocking; warnings only, at or below known-faults counts).

## Counts

- action pages checked: 3 of 3 (chat-thread.pull-an-issues-list, chat-turn.build-a-table, chat-turn.draft-an-email)
- `started_from` sources opened: 0 of 0 (no `started_from` changed; the two output pages have `started_from: []` and gained one `started_by` each; all three pages are `ours: no-code-yet`)
- automations checked for version: 0 (no page in scope cites an automation)
- today rows sampled: 0 of 0
- cases tried: 7 (r1.05, r1.08, r1.13 and the three in check 5)
- `pm:` quotes opened: 12 of 12 (every pm: quote on the new and changed rules, and the full R-8.2 quote on chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer)
- `be:` and `fe:` quotes opened: 0 of 0 (none in scope)
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0

## Check 1: nothing lost in the move (passed, with two faults)

Every part of the old rule chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent lands somewhere:

| old part | where it is now |
|---|---|
| "open them as a table" | chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline |
| "the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands" | chat-turn.build-a-table.r.an-issues-table-has-its-columns, word for word |
| "add columns such as an owner and a date" | chat-turn.build-a-table.r.a-follow-up-adds-columns ("an owner and a due date") |
| "narrow it to the high risks alone" | chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks |
| "send or export it" | chat-turn.build-a-table.r.an-issues-table-can-be-exported and chat-turn.draft-an-email.r.an-issues-list-can-be-emailed |
| example x.an-issues-list-is-widened-and-narrowed | chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported; given, when and three then lines word for word; read back "clearing the filter" became "asking to see every issue again" |
| source "R-8.2 ... 7 columns; follow-ups add columns (owner, due), filter (high risk only), email or export it." | cut into "R-8.2 The issues list opens as a table with 7 columns", "follow-ups add columns (owner, due)", "filter (high risk only)" and "email or export it" (twice); every piece found in the request at line "2. R-8.2" |

The six old questions: the-reply-counts now blocks the redline rule, what-a-row-says-for-a-chat-change the columns
rule, where-owners-and-dates-come-from the adds-columns rule, sort-and-drop-columns the adds-columns and
high-risks rules, what-each-export-holds the export rule. Each fits its rule. The playbook question went to the
handed rule, whose sentence names no playbook (r1.03). The `old_ids` arrows on both pages end at live ids, and no
live page of the book still names the two old ids. Faults: r1.03, r1.14.

## Check 2: nothing invented beyond the PRD (failed)

Read each new or changed `decided` rule against its pm: quote. The columns rule, the redline rule and the
export rule say no more than their quotes (the export rule's "what the table shows" points at
canvas.r.what-the-panel-shows-is-what-leaves, which has its own quote). Four add more: r1.01, r1.04, r1.05, r1.06.

## Check 3: no quote from ~/www or ~/uacode (passed)

Every quote added by the commit is `pm:request-2026-11-18-chat-prd.md`. The prose "The platform's table tool
builds from the rows it is given and reads no state of the app" has no quote, and the research file holds it
("No tool takes the app's own state."). No `www`, `uacode` or other alias appears in the added lines.

## Check 4: the new question q.chat-turn-build-a-table-the-seventh-column (passed)

Searched prd/ for "seventh", "7 columns", "seven columns", "six columns", "number for each row", "row number" and
"first column", and listed every question id with "column" or "table" in it. No other question asks what the
seventh column is. q.chat-thread-pull-an-issues-list-sort-and-drop-columns asks about taking columns off and
"the essential columns", not about which columns the table opens with. q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change
asks what cells say. q.canvas-what-a-reload-keeps asks what is kept. The new question answers round 1 finding
r1.04 of round-1-deal-review-pack-outputs.md, which asked for it. Its sentence on the prototype is true by the
research: prd-work/research/2026-11-19-chat-artifact-citations.md "a table of #, Clause, Issue, Severity, Playbook position, Proposed wording, Status".
That research row still says the "#" was "covered" by the old rule, which never named it (r1.14). Door two-way and
level edge are right: the table can be built with six columns or seven.

## Check 5: examples test their rules, under either answer (failed)

- x.an-issues-table-is-widened-narrowed-and-exported: under the recommended answer of
  q.chat-turn-build-a-table-the-platform-table-is-enough the table is view only, so owners and dates added empty
  (the recommended answer of where-owners-and-dates-come-from) can never be filled. "with the owners and dates
  still on them" then reads back nothing (r1.08).
- x.a-documents-issues-open-as-a-table and the journey take a document whose review already exists. The PRD's
  flow 14 starts from a plain NDA, and both answers of the playbook question check it against a playbook in the job
  (r1.02).
- x.a-documents-issues-open-as-a-table lists the columns rule but no `then` line checks a column (r1.10).
- x.an-issues-list-is-emailed holds under either answer of q.canvas-what-an-email-a-job-drafts-holds, because it
  says only "an email about the issues list". Its rule does not (r1.06).

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r1.01 | part-1-chat/chat-thread/pull-an-issues-list.md | wrong-fact | Pass 8. chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review is `decided` and says the system "shall hand the Clavia agent the review of the document as it stands, with each tracked change it holds", and that "none comes from what the agent remembers of the conversation". Its one quote is prd-work/pm/request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change." That line is about the redline card, and it already backs chat-turn.r.a-memo-or-an-issues-list-carries-its-redline. It says nothing of what the agent is handed or what it remembers. The words are copied from the pack's rule, whose quote does hold them: prd/part-1-chat/chat-thread/build-a-deal-review-pack.md "Status columns and deck counts must read from the same review state." R-2.5 is about the pack, not the issues list. Make the rule `unknown` with a question for the PM, or cut it to what R-8.3 says. | yes |
| r1.02 | part-1-chat/chat-thread/pull-an-issues-list.md, journeys.md | wrong-fact | Check 5. The handed rule, the example's given "an NDA whose review holds nine tracked changes" and journey step 1 "Ana sends an NDA whose review holds nine tracked changes" all take a review that is already there. The PRD's flow 14 starts from a plain document: prd-work/pm/request-2026-11-18-chat-prd.md "Pull the issues from this NDA into an issues list." with input "Sample NDA" and output "Table: 9 issues, plus a redline card". The open main question says the job itself checks against a playbook: prd/part-1-chat/chat-thread/00-about.md "a memo, an issues list and \"Align the whole NDA with our playbook\" in an edit all check against one". Under both of its options the job picks a playbook and checks, so the tracked changes come from this run, not from a review "as it stands". No rule says what happens to a document with no review yet. Write what the agent works from for a plain document, or ask. | yes |
| r1.03 | part-1-chat/chat-thread/pull-an-issues-list.md, chat-turn/build-a-table.md | unclear | Check 1. q.chat-thread-which-playbook-a-summary-memo-or-list-uses blocked the old rule, whose sentence held "the playbook's position". It now blocks only chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review, whose sentence names no playbook. The prose below it says prd/part-1-chat/chat-thread/pull-an-issues-list.md "Which playbook the document is reviewed against is the open main question". chat-turn.build-a-table.r.an-issues-table-has-its-columns keeps "the playbook's position" and does not name the question. Name the playbook in the handed rule's sentence, or let the question also block the columns rule. | no |
| r1.04 | part-1-chat/chat-turn/build-a-table.md | wrong-fact | Pass 8. chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks is `decided` and says it "shall keep the others, so they come back when the person asks for them again". Its quote is only prd-work/pm/request-2026-11-18-chat-prd.md "filter (high risk only)". Keeping rows and bringing them back is the prototype's behaviour: prd-work/research/2026-11-19-chat-artifact-citations.md "the filter keeps rows and clearing it brings them back". The old rule never said it; only its example did. A decided rule that holds a prototype behaviour with no PM words for it is what K67 refuses. Cut the sentence to the filter, or ask. | yes |
| r1.05 | part-1-chat/chat-turn/build-a-table.md | wrong-fact | Pass 8 and pass 5. chat-turn.build-a-table.r.a-follow-up-adds-columns says "with the same rows". The quote prd-work/pm/request-2026-11-18-chat-prd.md "follow-ups add columns (owner, due)" does not hold it. It also has a case no rule answers: Given the table is built, and Ana then accepts two more changes on the redline, When she asks for an owner column, Then do the status cells change? "the same rows" says no. Under the recommended answer of q.chat-turn-build-a-table-the-platform-table-is-enough, each follow-up "builds a new version", and the page's own rule chat-turn.build-a-table.r.a-table-holds-one-row-per-issue quotes "Status columns and deck counts must read from the same review state.", which reads the state at the new build. Drop "with the same rows", or write which state a rebuild reads. | yes |
| r1.06 | part-1-chat/chat-turn/draft-an-email.md | wrong-fact | chat-turn.draft-an-email.r.an-issues-list-can-be-emailed is `decided` and says the email is drafted "beside the chat, which only the person sends, as chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends says of every email". That rule is `status: unknown`, blocked by the one-way doors q.chat-thread-a-job-email-is-really-sent, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept and q.chat-turn-which-chat-shows-the-outputs. The new rule names only the two-way q.canvas-what-an-email-a-job-drafts-holds, so K51 does not see the doors. Its quote "email or export it" says nothing of where the draft sits or who sends it, and one option of the door is prd/part-1-chat/chat-thread/00-about.md "the app sends the email itself, as the person". Cut the sentence to "draft an email of the list", or make it `unknown` and name the same questions. | yes |
| r1.07 | part-1-chat/chat-turn/build-a-table.md | missing | The rule that says what a follow-up does to the table is `unknown`: prd/part-1-chat/chat-turn/build-a-table.md "when a follow-up in the chat adds a column or a filter, it **shall** build a new version of the table", with questions q.canvas-what-a-reload-keeps and q.chat-turn-where-an-output-is-kept (both one-way, open). The ask of q.canvas-what-a-reload-keeps names this very thing: prd/part-1-chat/kinds-panel-surface.md "a table's columns and filter". The three new follow-up and export rules are `decided` and name neither door. Same miss as round-1-deal-review-pack-outputs.md r1.12. Name the doors on the follow-up rules (they then wait), or say in the reload question what the platform keeps. | yes |
| r1.08 | part-1-chat/chat-turn/build-a-table.md, chat-thread/pull-an-issues-list.md | missing | Check 5 and pass 11d. The recommended option of q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from is prd/part-1-chat/chat-thread/pull-an-issues-list.md "the columns are added empty, for the person to fill in". The recommended option of q.chat-turn-build-a-table-the-platform-table-is-enough is the platform's table, which prd-work/research/2026-11-19-platform-artifact-outputs.md calls "view only: no cells, columns, sort or filter". Both picked, nobody can fill the cells. Then the read back of x.an-issues-table-is-widened-narrowed-and-exported, "with the owners and dates still on them", has nothing to read. The owners question's ask does not say the platform table cannot be typed in. Add that to the ask, and write the example so it holds under each answer. | yes |
| r1.09 | part-1-chat/chat-turn/build-a-table.md | unclear | Pass 11. chat-turn.build-a-table.r.a-table-holds-one-row-per-issue now also quotes prd-work/pm/request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change." for the issues list. That line is about the redline card. It holds "every issue traces to a tracked change", not "one row for each issue". The PRD's "Table: 9 issues" sits in a table row, which K47 refuses. Not a wrong fact, but the issues list half of the rule has no quote of its own. | no |
| r1.10 | part-1-chat/chat-thread/pull-an-issues-list.md | unclear | Check 5. x.a-documents-issues-open-as-a-table lists chat-turn.build-a-table.r.an-issues-table-has-its-columns in `rules`, but no `then` line names a column. Its line "each row names the tracked change it came from" is in no rule: chat-turn.r.a-memo-or-an-issues-list-carries-its-redline says the redline card is the way back, and the columns rule has no column for the change. Add the columns to the then lines and take out the row-names-its-change claim, or write the rule it tests. | no |
| r1.11 | part-1-chat/chat-thread/pull-an-issues-list.md | unclear | chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline "shall put a redline card beside it (chat-turn.r.a-memo-or-an-issues-list-carries-its-redline)" restates a decided rule of the turn page, with the same quote "R-8.3 Both show a redline card so every issue can be traced to its tracked change.". Two decided rules for one behaviour get two proofs. STRUCTURE.md: "The behaviour itself: one rule; every other row says `see <rule id>`". Keep the table half, and say "see" for the card. | no |
| r1.12 | part-1-chat/chat-turn/build-a-table.md | missing | Check 4, overlap. R-8.2 says the export is a follow-up: prd-work/pm/request-2026-11-18-chat-prd.md "follow-ups add columns (owner, due), filter (high risk only), email or export it.". chat-turn.build-a-table.r.an-issues-table-can-be-exported says only "When a person exports". The question about exports asked in the chat covers three kinds: prd/part-1-chat/canvas/00-about.md "asking in the chat to export or download a redline, a memo or a summary". No question asks what "export it" in the chat does for a table. Also q.canvas-a-reshaped-output-can-be-undone asks about prd/part-1-chat/canvas/00-about.md "a table with columns added or taken away has no Undo", and blocks only the conflict row, not chat-turn.build-a-table.r.a-follow-up-adds-columns. Let both questions name the table rules. | no |
| r1.13 | part-1-chat/chat-turn/build-a-table.md, chat-turn/draft-an-email.md | missing | Pass 5, `empty-input`. Given an issues table with no high-risk row, When Ana asks to see only the high risks, Then ...? No rule or example answers it. Given no issues list in the conversation, When Ana asks "email this issues list", Then ...? chat-turn.draft-an-email.k.empty-input points at prd/part-1-chat/chat-turn/draft-an-email.md "q.chat-thread-build-a-deal-review-pack-nothing-to-build-from", which is about the pack. | no |
| r1.14 | prd-work/research/2026-11-19-chat-artifact-citations.md, changes/done/chg.2026-11-19.one-action-per-chat-job.md | unclear | The research table still marks five issues list rows "covered" by the old id, for example prd-work/research/2026-11-19-chat-artifact-citations.md "a table of #, Clause, Issue, Severity, Playbook position, Proposed wording, Status \| covered \| chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent". The "#" was never in that rule, so "covered" was wrong before the move too. The rename also rewrote the older done note chg.2026-11-19.one-action-per-chat-job.md, as in round-1-deal-review-pack-outputs.md r1.20. | no |
| r1.15 | journeys.md | unclear | journey.the-issues-list-builds-its-table step 2's `must be seen` starts "the agent is handed the review's tracked changes". A person cannot see what the agent is handed, so a proof written from this step has nothing to look at. It also names the rule of r1.01. Say what Ana sees, or name where the proof reads it (the agent's trace). | no |

## Summary

15 findings. Blocking: r1.01, r1.02, r1.04, r1.05, r1.06, r1.07, r1.08 (7). Not blocking: r1.03, r1.09, r1.10,
r1.11, r1.12, r1.13, r1.14, r1.15 (8). `check.py prd` exit code 0.

## Fixes after round 1 (by the writer)

| finding | fix |
|---|---|
| r1.01, r1.02, r1.03 | chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review now says the document is reviewed against a playbook first, then the agent is handed that review's tracked changes. It is `unknown`, waiting on q.chat-thread-which-playbook-a-summary-memo-or-list-uses. The example and journey step 1 start from an NDA with no review. |
| r1.04 | "keep the others, so they come back" left the rule and the example; it is the new two-way question q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest. |
| r1.05 | "with the same rows" is gone. |
| r1.06 | chat-turn.draft-an-email.r.an-issues-list-can-be-emailed says only that Clavia drafts an email of the list; how a draft is shown and sent stays on the unknown rule. "nothing is sent" left its example. |
| r1.07 | not made blocking on purpose: the follow-up rules say what a follow-up does, and what lasts is the viewer rule, which names both one-way questions. A note on the table page now says so. |
| r1.08 | the example's read back is the exported file, which holds under either answer. |
| r1.09 | the R-8.3 quote added to the one-row rule is taken off again. |
| r1.10 | the job example now checks the columns, and says each row "can be followed to" its change. |
| r1.15 | journey step 2 now shows the redline card and its review, which a person can see. |
| r1.11, r1.12, r1.13, r1.14 | left open, non-blocking. |
