# Review round 1: the renewal calendar and the actionables inbox as their own outputs (commit 69dd10e6)

Reviewer: a fresh agent that wrote no page of this book. Scope: chg.2026-11-19.chat-jobs-calendar-inbox only,
diffed against its parent 6cf4e43d. Pages: chat-turn/build-a-calendar.md, chat-turn/build-an-actionables-inbox.md,
chat-thread/build-a-renewal-calendar.md, chat-thread/gather-my-actionables.md, and the changed rows of
chat-turn/00-about.md, chat-thread/00-about.md, feature-chat-flows.md, kinds-panel-surface.md, draft-an-email.md,
journeys.md and prd-work/research/2026-11-19-calendar-and-inbox-artifact-types.md.

`check.py prd` was run as the book stands (it was not rebuilt first, and the run changed no file). Every `block`
row is 0, J1 to J9, K24, K47, K51, K57 and K67 among them. No row of prd/generated/recheck.md names any of these pages.

## Counts

- action pages checked: 5 of 5 (chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox, chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables, chat-turn.draft-an-email for its changed `started_by`)
- `started_from` sources opened: 0 of 2 (the two job pages keep `screen.composer.send`, which this commit did not change; the two new pages have `started_from: []` and are started by `started_by`; both are `ours: no-code-yet`)
- automations checked for version: 0 (no page cites an automation). The agent export cited, be:docs/agents/clavia-agent.md, is version 124; both conflict rows say `backend/` is behind the live agent
- today rows sampled: 0 of 0
- cases tried: 8 (see r1.06, r1.07, r1.10, r1.11, r1.13)
- `pm:` quotes opened: 19 of 19 distinct quotes (27 uses) on the scoped pages and added rows; every one found again in prd-work/pm/request-2026-11-18-chat-prd.md, none only in a table row
- `be:` quotes opened: 6 of 6 (3 quotes on each conflict row), all found in backend/docs/agents/clavia-agent.md
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0

## Check 1: nothing lost in moves (passed)

`git show 6cf4e43d:<page>` of both job pages was compared, block by block, with the new pages after mapping each
`old_ids` arrow. The 3 calendar rules, the 3 inbox rules, the 3 moved examples and every question kept their
sentence, `ears`, status, decision, sources, questions and prose paragraph word for word. Only lists that gained an
id differ: the tiles rule's `examples` (+ x.the-tiles-and-the-grid), x.the-calendar-is-narrowed-from-the-chat's
`rules` (+ the sheet rule), the `blocks` of 5 questions, and the `questions` of
chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start (+ the new Intake
question, which the change note's `changed` list leaves out: r1.14). Every `old_ids` arrow on the four pages,
including the older `canvas.* ->` arrows, ends at an id defined on a live page. Section 4 to 7 rows of the job pages
changed only where they pointed at a moved rule, and the gather page's `k.outside` row now points at the new
connection rule (r1.12).

## Check 2: nothing invented (failed)

Every pm: quote is found again, and none is a table row. But two new `decided` rules say more than their quotes
(r1.01). The other new rules are `unknown`. The moved decided rules are unchanged and were not re-judged.

## Check 3: no quote from the platform repos (passed)

No page or added row quotes ~/www or ~/uacode. The only aliases used in added lines are pm: (the request) and be:
(this repo's backend/, per prd-work/inventory.json "root": "../backend"). The research file quotes no code and the
book quotes none of it. Its one fact the backend can check, that the agent has no calendar, inbox or Build_App tool,
agrees with the export's agent-level tool table (read_playbooks, requestClarification, analyseFile, createPlaybook,
webSearch, createDocxOrPdf). Build_App's being "switched off" is found only in the lead's brief.

## Check 4: no duplicate question (passed, with related faults)

- q.chat-turn-calendar-and-inbox-are-built-as: no existing question asks what the calendar or the inbox is built as. q.chat-turn-which-chat-shows-the-outputs asks which chat, and q.canvas-which-card-kinds-open-beside-the-conversation asks about template and contract cards. Two-way and main is right as far as the viewer goes (nothing can be built without it). The storage and access part is one-way and no question asks it for these two (r1.02). Its third option clashes with decided rules (r1.08).
- q.chat-thread-gather-my-actionables-a-place-not-connected: no duplicate. q.legal-request-signing-no-connection-guard is the DocuSign send, and q.settings-app-connectors-what-an-admin-sees is the Settings tab. Two-way and edge is right for "what shows". But its ask leaves out an answered PM question (r1.04), and whose connection the reads use is a privacy door nobody asks (r1.03).
- q.chat-thread-gather-my-actionables-nothing-waiting: no duplicate. narrowing-it-in-words asks about an empty filtered view ("Nothing in this view."), and undoing-a-done-tick about every ask done. Neither asks about nothing gathered. Two-way, edge: right.
- q.chat-thread-gather-my-actionables-an-ask-that-became-a-request: no duplicate of q.intake-channels-the-same-ask-twice, which asks about two requests and is answered. It should name that answer (r1.13). Two-way, edge: right.

## Check 5: the Intake part 2 overlap (passed)

gather-my-actionables.md names the overlap in one paragraph, points at feat.intake-channels and
feat.intake-channels.work.listening, and writes no listening rule of its own. feature-intake-channels.md is not
changed. What the overlap leaves open is r1.03 (Intake's Slack connection is workspace-wide) and r1.13.

## Check 6: examples test their rules (failed)

x.the-calendar-is-narrowed-from-the-chat names the sheet rule and tests none of it (r1.05).
x.the-deadlines-are-drafted-for-the-owners, its journey step and the moved x.a-reply-is-posted-once each hold
under one option only (r1.09). The "opening the card again shows the same" read-backs take open keep answers for
granted (r1.10). x.a-place-is-not-connected holds under both options of its question. x.the-job-opens-its-calendar
and x.the-job-opens-its-inbox hold under the three options of the main question.

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r1.01 | part-1-chat/chat-turn/build-a-calendar.md, part-1-chat/chat-turn/build-an-actionables-inbox.md | wrong-fact | Pass 8. chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause and chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from are `decided` (dec.2026-10-27.pm-is-the-reference) and carry `cases: [who-may]`. Their quotes hold only the fields of one item: prd-work/pm/request-2026-11-18-chat-prd.md "an event detail with owner, value, the quoted clause" and "each item with source badge, sender, channel, matter, quote". Neither quote says the panel is "handed" the items, "reads no contract itself" or "shall show only those". The PM's words that do hold the who-may part are not quoted: prd-work/pm/request-2026-11-18-chat-prd.md "Actionables can never show anyone a message that was not theirs to read" and "the renewal calendar covers only the Vault contracts they may open". "Reads no source itself" is also a build shape that the open q.chat-turn-calendar-and-inbox-are-built-as decides. Add the PM's quote for "only those", and take the build shape out of the decided rule or make it wait on the question. | yes |
| r1.02 | part-1-chat/chat-turn/build-a-calendar.md, part-1-chat/chat-turn/build-an-actionables-inbox.md | missing | Both `agent-can-open` rules list q.chat-turn-where-an-output-is-kept and q.chat-turn-which-chat-shows-the-outputs, and both Ripple sections say "where the calendar and its card's id are kept waits on q.chat-turn-where-an-output-is-kept". Neither question blocks the new rules: part-1-chat/chat-turn/write-a-document.md "blocks: [chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends]", and the change note does not list them as repointed. Their asks speak only of platform records ("The platform keeps each output as a record of its own"), which is untrue under the main question's recommended "a page of Legal Brain's own". The inbox holds other people's words from Slack and Gmail (R-10.3 "quote"). Who may open a stored calendar or inbox, how long it is kept and what a conversation delete erases is a privacy and stored-data one-way door that no question asks for these two. Extend q.chat-turn-where-an-output-is-kept (blocks and ask) to the calendar and the inbox, or add one one-way question. | yes |
| r1.03 | part-1-chat/chat-thread/gather-my-actionables.md | missing | Privacy. The decided rule says the job "shall gather only what that person could already have read in each", from the PM's "the signed-in person's own, everywhere". The new connection rule's own paragraph says "DocuSign is the organization's connection (dec.2026-11-16.connector-levels)", and prd/decisions/dec.2026-11-16.connector-levels.md "SharePoint and DocuSign are the organization's connections". A read through the organization's connection sees what that account sees, not what the person sees. Intake part 2's Slack reach is also wider than one person's: part-4-requests/feature-intake-channels.md "every Slack and Teams channel the business talks in". No question asks whose connection reads Slack, Gmail and DocuSign, or how a read through a shared connection is narrowed to the person. q.chat-thread-gather-my-actionables-a-place-not-connected is two-way and asks only what shows when one is missing. Add a one-way privacy question that blocks chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection and names the decided rule it could break. | yes |
| r1.04 | part-1-chat/chat-thread/gather-my-actionables.md | wrong-fact | Pass 11d. The ask of q.chat-thread-gather-my-actionables-a-place-not-connected says "Settings names no Slack or Gmail connector yet", and the rule's paragraph says "Slack and Gmail are not among the connectors Settings names yet". The PM answered the opposite of "yet": part-9-settings/feature-settings-app.md "answer: pm:answers.md \"only the ones Clavia's own work needs, SharePoint, Outlook and DocuSign, and the rest are dropped\"" (q.settings-app-the-other-eight-connectors). Reading Slack and Gmail reopens that answer, and the book has Outlook, not Gmail, as each person's mailbox. The ask must say so, and name q.settings-app-the-other-eight-connectors. | yes |
| r1.05 | part-1-chat/chat-turn/build-a-calendar.md | missing | chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table is `unknown` and waits on q.chat-turn-calendar-and-inbox-are-built-as. That question's ask and its three options never mention the Excel or CSV export, and its own paragraph says that under the recommended option "the page may make its own sheet". So no answer to it settles the rule. The research says the export path is a choice of its own: prd-work/research/2026-11-19-calendar-and-inbox-artifact-types.md "The calendar's Excel and CSV exports may reuse the table tool (Create Excel)". Also x.the-calendar-is-narrowed-from-the-chat now lists this rule, but no `then` line names chat-turn.build-a-table or "one row for each date"; it says only "the export carries what the grid is showing, as a calendar feed or as columns". Ask the export path in the question (or its own one), and give the rule an example that tests it. | yes |
| r1.06 | part-1-chat/chat-turn/build-a-calendar.md, part-1-chat/chat-turn/build-an-actionables-inbox.md | missing | Pass 5, `who-receives`. Three sends reach real people: the deadline emails ("email deadlines to contract owners", R-9.5), Draft notice to the other side (named in the tiles rule: "drafting the notice"), and Post reply in Slack or Gmail. Neither page has a `who-receives` row. The calendar's k.outside names only the deadline-emails rule. q.chat-thread-build-a-renewal-calendar-drafting-a-notice asks who the notice is addressed to, but blocks only part-1-chat/chat-thread/build-a-renewal-calendar.md "blocks: [chat-thread.build-a-renewal-calendar.k.outside]", not the calendar action where Draft notice now lives. The deadline rule drafts "them", one per owner, while part-1-chat/chat-turn/draft-an-email.md has rules for one email only. Add who-receives rows that point at the one-way questions, and let the notice question block the calendar page. | yes |
| r1.07 | part-1-chat/chat-turn/build-a-calendar.md | missing | Case `deleted-link`. chat-turn.build-a-calendar.k.deleted-link points at q.chat-thread-a-job-input-is-gone, whose ask is about another moment: part-1-chat/chat-thread/00-about.md "between the chip being added and Send being pressed". Given a calendar is built, when a contract behind a date is deleted, or the person may no longer open it, and they press Open contract or Draft notice on that date, then what? No row answers it. The inbox has its own question for this (q.chat-thread-gather-my-actionables-the-ask-is-gone); the calendar has none. | yes |
| r1.08 | part-1-chat/chat-turn/build-a-calendar.md | missing | The third option of q.chat-turn-calendar-and-inbox-are-built-as is "a sheet artifact, view only, with no live actions". Picking it would drop parts of decided rules: the tiles rule's "opening the contract, drafting the notice, putting it in a calendar of one's own", the inbox rule's "one action that starts the work, a way to reply and a way to mark it done", and the reply rule. The question blocks none of them. The ask also says "A file the agent makes cannot run those", but it does not say whether a Build_App artifact (option 2) can run them, so the PM cannot tell what option 2 keeps. Last, it is a build choice sent to the PM, while the like q.chat-turn-which-chat-shows-the-outputs went to "the developers, Saumya Pandey". Let it block the rules each option would change, say what Build_App can run, and check who answers it. | no |
| r1.09 | part-1-chat/chat-turn/build-a-calendar.md, journeys.md, part-1-chat/chat-turn/draft-an-email.md | unclear | Check 6. x.the-deadlines-are-drafted-for-the-owners tests an `unknown` rule. Its line "nothing is sent before she presses Send" is false under the second option of part-1-chat/chat-thread/build-a-renewal-calendar.md "the app sends the emails itself, one per owner, as the person". journey.the-calendar-opens-and-is-narrowed step 6 puts the same words under `must be seen`. draft-an-email.md's `started_by` now names chat-turn.build-a-calendar, which takes that same option for granted, while the calendar page keeps the table page waiting for its own question. The moved x.a-reply-is-posted-once also holds under one option only ("for v1 it copies the reply only, and the button says Copy reply"); it moved unchanged. Write each to hold under every option, or wait. | no |
| r1.10 | part-1-chat/chat-turn/build-a-calendar.md, part-1-chat/chat-turn/build-an-actionables-inbox.md | unclear | The read-backs "opening the card again shows the same dates" and "opening the card again shows the same eleven asks" take an answer to q.canvas-what-a-reload-keeps (one-way, open) for granted. Case `time`, in plain words: given a calendar or an inbox built on Monday, when it is opened again on Friday, are the tiles and the due groups ("Due today", "notice windows missed") counted as of Monday or as of Friday? k.time on both pages points only at what shows when it first opens. | no |
| r1.11 | part-1-chat/chat-turn/build-an-actionables-inbox.md | missing | The front matter says `reads: []`. Its moved rule reads a contract: chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask "draft the answer out of the contract it is about". The recommended option of q.chat-thread-gather-my-actionables-the-ask-is-gone ("the ask says its source is gone or no longer theirs to read") needs the inbox to look at the source again. So the deleted-link and read-cap kinds are not asked of what it reads. Name the contract it reads in `reads`. | no |
| r1.12 | part-1-chat/chat-thread/gather-my-actionables.md | unclear | chat-thread.gather-my-actionables.k.outside now points at chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection, a read that sends nothing out. Before, it pointed at the Post reply rule. The same page's k.outside-value and k.same-time still point at chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from. The outside rows of one job now name two different things. Also the connection rule is `unknown`, but its own sentence states the first option of its question ("it shall gather from the others and say which place was not read"). | no |
| r1.13 | part-1-chat/chat-thread/gather-my-actionables.md | unclear | q.chat-thread-gather-my-actionables-an-ask-that-became-a-request does not name the answered part-4-requests/feature-intake-channels.md q.intake-channels-the-same-ask-twice: "two requests, and legal joins or cancels one by hand". So one ask raised in Slack and forwarded by email can reach this job as two messages and two requests. Its option "they are one ask, counted once" would merge here what Intake keeps as two on purpose. Name the Intake answer in the ask. | no |
| r1.14 | changes/done/chg.2026-11-19.one-action-per-chat-job.md, changes/done/chg.2026-11-19.chat-jobs-calendar-inbox.md | unclear | The rename rewrote rows of an older, done change note again (the r1.20 fault of the pack's review): changes/done/chg.2026-11-19.one-action-per-chat-job.md "chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date \| changed \| part-1-chat/chat-thread/build-a-renewal-calendar.md". The page column is now wrong, and the history no longer says the id it had then. prd-work/research/2026-11-19-chat-artifact-citations.md and prd-work/gaps/only-chat-thread.build-a-deal-review-pack-chat-thread.build-a-renewal-calen-0a41025d/gaps.json still map to the old chat-thread ids. The new change note's `changed` list leaves out chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start, a decided rule that gained a question. | no |
| r1.15 | journeys.md | unclear | journey.the-calendar-opens-and-is-narrowed has the goal "get the deadlines to the owners", but it stops at the drafts. journey.the-inbox-opens-and-an-ask-is-answered stops before Post reply. Its step 2 puts "each place is read through its connection" under `must be seen` without naming its rule, which is `unknown` with an open question. | no |

## Fixed after review (by the writing agent)

| finding | fix |
|---|---|
| r1.01 | both "is given" rules now quote the PM's answer ("calendar covers only the Vault contracts they may open", "Actionables can never show anyone a message that was not theirs"); "reads no ... itself" dropped from both titles |
| r1.02 | q.chat-turn-where-an-output-is-kept and q.chat-turn-which-chat-shows-the-outputs now block both "agent can open" rules; the first's ask now names the calendar, the inbox and the other people's words the inbox keeps |
| r1.03 | new one-way, main, privacy question q.chat-thread-gather-my-actionables-whose-connection-reads, blocking the connection rule |
| r1.04 | the not-connected ask and the job page prose now say the PM kept only SharePoint, Outlook and DocuSign on Connectors, so Slack or Gmail reopens that answer |
| r1.05 | the sheet rule has its own two-way question for the developers (q.chat-turn-build-a-calendar-who-makes-the-sheet) and its own example; the moved example is back to its words |
| r1.06 | there is no who-receives case in CASES.md, so no row was added. The calendar's outside-value row now names q.chat-thread-build-a-renewal-calendar-drafting-a-notice (who Draft notice is addressed to), the deadline rule says one draft per owner is the recommended option of q.chat-thread-build-a-renewal-calendar-email-to-owners, and Post reply's one-way question already blocks the inbox's outside rows |
| r1.07 | new two-way edge question q.chat-turn-build-a-calendar-a-contract-is-gone on the calendar's deleted-link row |
| r1.13 | the Intake question now names q.intake-channels-the-same-ask-twice |
| r1.14 | the change note's changed list now names the counts rule and the other questions that gained blocks |
| r1.08 to r1.12, r1.15 | left open, not blocking |
