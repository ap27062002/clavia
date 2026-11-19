# Review round 1: the summary and memo jobs' documents (commit de73777c)

Reviewer: a fresh agent that wrote no page of this book. Scope: chg.2026-11-19.chat-jobs-docs only, compared
with its parent 6cf4e43d. Pages: chat-thread/summarise-a-contract.md, chat-thread/write-a-memo-on-a-document.md,
chat-turn/write-a-document.md, chat-turn/draft-an-email.md, and the small edits in chat-thread/00-about.md,
chat-turn/00-about.md, canvas/00-about.md, kinds-panel-surface.md, journeys.md and CHANGES.md. The book was
checked first: `check.py prd` exits 0, and K26, K47, K51, K67, K74 and J1 to J9 are 0.

## Counts

- action pages checked: 4 of 4 (chat-thread.summarise-a-contract, chat-thread.write-a-memo-on-a-document, chat-turn.write-a-document, chat-turn.draft-an-email)
- `started_from` sources opened: 0 of 0 (the two jobs start from screen.composer.send through chat-thread.ask, unchanged by this commit; the two outputs have `started_from: []` and are started by `started_by`; all four are `ours: no-code-yet`)
- automations checked for version: 0 (no page cites an automation). The one agent export cited, be:entities/ai_agent/clavia_agent_124.json, is the highest version on disk
- today rows sampled: 0 of 0
- cases tried: 9 (see r1.06, r1.07, r1.09, r1.11)
- `pm:` quotes opened: 23 of 23 (21 on the four pages, 2 on the new conflict row); all 23 are found word for word in prd-work/pm/request-2026-11-18-chat-prd.md
- `be:` and `fe:` quotes opened: 2 of 2 (both be: on the new conflict row); both found in backend/entities/ai_agent/clavia_agent_124.json
- platform facts checked against prd-work/research/2026-11-19-platform-artifact-outputs.md: 5 (see r1.02, r1.04)
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0

## Check 1: nothing lost in the moves (passed, with notes)

`git show 6cf4e43d:` of both job pages, compared by script with the new chat-turn/write-a-document.md.

- chat-turn.write-a-document.r.a-contract-summary-has-one-shape: the heading, sentence, `ears`, status
  `decided`, decision `dec.2026-10-27.pm-is-the-reference`, its 3 `questions` and the R-7.1 source are word
  for word the same. Its paragraph "The last section is the one that earns the job" moved with it, unchanged.
- chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given: the same holds for the heading, the
  sentence, the status, the decision, its 6 `questions` and the R-8.1 source. The old page had no paragraph
  after it. The new page adds one paragraph, which the change note says (see r1.03 and r1.04).
- Both examples moved. Each gained one `then` line, "the agent's tool list holds the document tool, switched
  on", and one rule in `rules`, chat-turn.write-a-document.r.the-agent-may-write-a-document. The change
  note says so. Everything else in them is unchanged.
- `old_ids`: write-a-document.md maps all four chat-thread ids to the new ids. summarise-a-contract.md and
  write-a-memo-on-a-document.md now map the older canvas ids straight to the new ids. Every arrow ends at a
  live id.
- Lists: a count of every place each id is named, before and after, shows nothing lost. The summary rule keeps
  its 2 question blocks on the job page, the playbook question's block and its journey step, and gains the
  new conflict row and the new journey. The memo rule keeps all 5 of its question blocks, the playbook
  question's block, its journey step and the memo page's empty-input row.
- No live book page names an old chat-thread id. Older done change notes and two work files still do: see r1.13.

## Check 2: nothing invented beyond the PRD (findings)

Every pm: quote is found, but some decided rules say more than their quote: r1.01, r1.10. Platform facts that
do not match the research file's words: r1.02, r1.04.

## Check 3: no quote from the platform repos (passed)

No page quotes ~/uacode or ~/www. The only new non-pm quotes are be:entities/ai_agent/clavia_agent_124.json
(2 quotes on chat-thread.conflict.a-summary-is-set-against-a-playbook). Both are found in
backend/entities/ai_agent/clavia_agent_124.json, which is the highest version on disk. The banner question
says its platform fact comes from the research file, not from the platform's code.

## Check 4: questions (findings)

- q.chat-turn-write-a-document-a-format-files-banner is new. It overlaps an older open question: see r1.05.
- The reused questions are right for the Add to summary rule (q.chat-thread-summarise-a-contract-adding-an-answer,
  q.chat-turn-a-changed-deck-or-document-is-a-new-file) and for the memo's input rule
  (q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known). q.canvas-what-an-email-a-job-drafts-holds
  does not ask anything about a summary's email: see r1.09.
- K51 by hand: no new or changed decided rule lists an open one-way question in `questions`. But
  chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named decides what an open one-way door still
  asks. K51 reads only the `questions` list, so it does not see this: see r1.07. Also see r1.15.

## Check 5: the pattern of f4438509 and 6cf4e43d (mostly passed)

- Job pages keep only job-wide rules: the summary page keeps the two cards, the answers in the chat and the new
  input rule. The memo page keeps only its input rule. Passed.
- Each output rule is on its output action: the summary's shape, the memo's format and Add to summary are on
  chat-turn.write-a-document. The summary's email is on chat-turn.draft-an-email. Passed.
- Foundations: "the agent may do it" is widened on both output actions, with an example for each document.
  "The input it is handed" is a rule with an example on each job, as the pack's review state is. Two gaps
  remain. The memo is not handed the review or the playbook it is built from (r1.06). What a summary's email
  is built from is said only in a case row ("A summary's email carries the summary as it stands when the email
  is drafted"), not in a rule (part of r1.09).

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r1.01 | part-1-chat/chat-turn/write-a-document.md | wrong-fact | Pass 8. chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it is `decided`. It says Add to summary puts "the question and its answer, with its clause chip, into the summary". Its only quote stops before the words it rests on: prd/part-1-chat/chat-turn/write-a-document.md "R-7.3 Answer questions from the clauses with a short quote and clause chip, and offer". The PM's line ends only with: prd-work/pm/request-2026-11-18-chat-prd.md "and offer \"Add to summary\"". "The question" and "with its clause chip" come from the prototype, in the open question's own words: prd/part-1-chat/chat-thread/summarise-a-contract.md "Add to summary puts the question and answer under \"Questions answered\"". Make the rule say only that the answer goes into the summary, and leave what goes in to the question. | yes |
| r1.02 | part-1-chat/chat-turn/write-a-document.md | wrong-fact | Check 2. The paragraph under the Add to summary rule says: prd/part-1-chat/chat-turn/write-a-document.md "The platform cannot change a document in place today". The research says this only of the Doc Studio file: prd-work/research/2026-11-19-platform-artifact-outputs.md "broken: edit inputs are dropped, so it makes a new file". Of the editor it says: "**editable**: autosave, versions, show changes, restore". Which of the two a document opens in is still open (q.chat-turn-write-a-document-opens-in-the-editor). Also the example x.an-answer-is-added-to-the-summary says "nothing else in the summary changes". A tool that drops what it is asked to change and makes a new file remakes the whole document, and no source says the rest stays the same. Say "the document tool cannot change its own file", and either drop "nothing else changes" or make it wait on q.chat-turn-a-changed-deck-or-document-is-a-new-file. | yes |
| r1.03 | part-1-chat/chat-turn/write-a-document.md, journeys.md | missing | Pass 12b: the book gives two outcomes for one memo. The decided rule follows "the headings and the banner of the format file". The moved example says prd/part-1-chat/chat-turn/write-a-document.md "it carries the firm's banner and its headings, in the firm's order", and journey step 14 says prd/journeys.md "the memo carries the format's banner and headings". But the new question's recommended option is also its `default_if_no_answer`: "no: the memo takes the format file's headings, in its order, on the platform's own template, and not its banner". The new journey says only prd/journeys.md "the memo takes the format file's headings, in its order". So with no PM answer, the default drops a part of R-8.1 ("headings and banner") that the PM wrote. A proof written from the example would fail against the default. Make the default `wait`, or carry the answer into the example and the journey step once the PM answers. | yes |
| r1.04 | part-1-chat/chat-turn/write-a-document.md | wrong-fact | Pass 11d. The ask of q.chat-turn-write-a-document-a-format-files-banner says prd/part-1-chat/chat-turn/write-a-document.md "No way was found for it to take the file's own banner." The research file says nothing about a banner. It says only prd-work/research/2026-11-19-platform-artifact-outputs.md "one global template", and it also says "can build any file with code and hand it to `RenderArtifact`". So the ask reports a search that the research does not record. Say "the research names one global template and says nothing on a banner", or have engineering confirm before the PM is asked. | yes |
| r1.05 | part-1-chat/chat-thread/write-a-memo-on-a-document.md, part-1-chat/chat-turn/write-a-document.md | missing | Check 4, a duplicate question. q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known already asks what is taken from the format file: prd/part-1-chat/chat-thread/write-a-memo-on-a-document.md "How is a format file known, and what is taken from it?". Its recommended option takes "the first five headings", and its other option says "every heading and the banner are taken". The new banner question asks about the banner again and recommends "the format file's headings, in its order", which means every heading. If the PM takes both recommended options, the book holds two answers for which headings a memo takes. Ask "what is taken" in one question, and leave the other to "how a file is known". | yes |
| r1.06 | part-1-chat/chat-thread/write-a-memo-on-a-document.md | missing | Check 5, foundation: what the memo is built from. The new input rule hands the agent only prd/part-1-chat/chat-thread/write-a-memo-on-a-document.md "the document sent with the message and, when one is attached, the memo format file". But the memo is built from a review: prd-work/pm/request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change." The default layout question lists "What we proposed" and "the playbook position". The playbook question says a memo checks against a playbook: prd/part-1-chat/chat-thread/00-about.md "a memo, an issues list and \"Align the whole NDA with our playbook\" in an edit all check against one". The format-file question writes a memo from "a review in the conversation". No rule hands the agent the playbook or the review it reports on. The summary's input rule hands the playbook, and the pack's hands the review state. The memo's does neither, and its new rule dropped q.chat-thread-which-playbook-a-summary-memo-or-list-uses. | yes |
| r1.07 | part-1-chat/chat-turn/draft-an-email.md | missing | K51 by hand (the K51 code reads only the `questions` list). chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named is `decided`. It says "draft an email to that person with the summary, as the other drafted emails are (chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends)". That rule is `unknown`. It waits on the open one-way door q.chat-thread-a-job-email-is-really-sent, whose ask still asks prd/part-1-chat/chat-thread/00-about.md "For v1, who sends, and to whom?". It also says the email is "addressed to the other side's contact", which is not the named person. The example's "a draft beside the chat" and "opening the email's card later" also wait on the one-way main q.chat-turn-where-an-output-is-kept. Make the rule `unknown` and name both questions, or keep `decided` only for "a summary can be emailed to a person the lawyer names". | yes |
| r1.08 | part-1-chat/chat-turn/draft-an-email.md | missing | Pass 5, `who-receives`. The page has no who-receives row (grep of the page for "who-receives": none). The pack's round 1 (r1.13) asked for one. This commit adds a second kind of receiver: a person the lawyer names in the chat, who may be inside the firm (prd/part-1-chat/chat-turn/draft-an-email.md "the lawyer asks for it to be emailed to Priya Shah in Sales"). Add the row, naming the one-way q.chat-thread-a-job-email-is-really-sent. | yes |
| r1.09 | part-1-chat/canvas/00-about.md | missing | Check 4, a reused question that does not fit. q.canvas-what-an-email-a-job-drafts-holds now blocks the summary's email rule. Its ask lists only the pack's, the issues list's, the memo's and the calendar's emails: prd/part-1-chat/canvas/00-about.md "four points (a memo); dates in the next 120 days (the calendar)". No question asks what a summary's email holds: the summary in the body, or the file attached, and its subject. The research says the email tool takes prd-work/research/2026-11-19-platform-artifact-outputs.md "attachments (a file the other tools made)", while the pack's email rule says "the email carries no attachment of its own". Nothing asks where the named person's address comes from either. Add the summary's email to the ask, or ask it in a question of its own. | yes |
| r1.10 | part-1-chat/chat-thread/summarise-a-contract.md, part-1-chat/chat-thread/write-a-memo-on-a-document.md | wrong-fact | Pass 8, added detail on the two decided input rules. The summary's rule hands the contract prd/part-1-chat/chat-thread/summarise-a-contract.md "clause by clause, whether it was picked from the Repository or uploaded". Its quotes, R-7.1 and the cut R-7.3, say nothing about how the contract is handed. "Repository or uploaded" is only in the flow table's rows 11 and 12, which K47 does not take as a quote. The memo's rule says prd/part-1-chat/chat-thread/write-a-memo-on-a-document.md "each marked for what it is". R-8.1 does not say how a file is marked, and how a format file is known is still the open q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known. Drop "clause by clause", and say the marking waits on that question. | yes |
| r1.11 | part-1-chat/chat-turn/write-a-document.md, part-1-chat/chat-turn/draft-an-email.md, part-1-chat/chat-thread/write-a-memo-on-a-document.md | unclear | Pass 5, case rows that answer too little. (a) write-a-document.k.deleted-link says it "reads nothing later", but Add to summary reads the summary later. Nothing says what happens when the summary has a newer version, or is gone. (b) write-a-document.k.empty-input points to write-a-memo-on-a-document.k.empty-input, which points back to the format rule. "No format file" is not empty input, so a memo asked for with no document has no row (only the open q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later). (c) draft-an-email.k.empty-input says prd/part-1-chat/chat-turn/draft-an-email.md "A summary's email is offered only on a summary's reply, so there is always a summary to send". But journey step 6 is a typed ask ("Ana asks for the summary to be emailed to Priya Shah"), and a typed ask can come when no summary exists. | no |
| r1.12 | part-1-chat/chat-thread/summarise-a-contract.md, part-1-chat/chat-thread/write-a-memo-on-a-document.md, part-1-chat/kinds-chat-job.md, part-1-chat/feature-chat-flows.md | not-carried | Pass 12. After the decision, a summary and a memo are the platform's own document. Whether they open in the editor is the open q.chat-turn-write-a-document-opens-in-the-editor, and the research says prd-work/research/2026-11-19-platform-artifact-outputs.md "No link was found between the Doc Studio file and the DOC_EDITOR editor". The job pages still say it as fact: prd/part-1-chat/chat-thread/summarise-a-contract.md "Clavia writes the summary in the document editor", and the memo page says "Clavia writes the memo in the document editor". So do the kind rows (prd/part-1-chat/kinds-chat-job.md "what differs from the playbook — the document editor"). The scope row feat.chat-flows.scope.output-email still names only the pack: prd/part-1-chat/feature-chat-flows.md "the PRD gives the pack's email its own words". | yes |
| r1.13 | changes/done/chg.2026-11-19.one-action-per-chat-job.md, changes/done/chg.2026-11-19.which-chat-runs-the-jobs.md | unclear | This repeats r1.20 of the pack's round. The rename rewrote rows of 2 older done notes, so their page column is now wrong: prd/changes/done/chg.2026-11-19.one-action-per-chat-job.md "chat-turn.write-a-document.r.a-contract-summary-has-one-shape \| changed \| part-1-chat/chat-thread/summarise-a-contract.md". In prd/changes/done/chg.2026-11-19.which-chat-runs-the-jobs.md, the memo rule's row now says "decided to unknown" under an id that never had that history. prd-work/research/2026-11-19-chat-artifact-citations.md (4 rows) and two files under prd-work/gaps/only-chat-thread.build-a-deal-review-pack-... still map to the old chat-thread ids. | no |
| r1.14 | journeys.md | unclear | In both new journeys, step 2 puts under `must be seen` something no person can see: prd/journeys.md "the agent is handed the NDA's clauses and the playbook", and "the agent is handed the NDA as the document and the other file as its format". In journey.a-summary-is-written-added-to-and-emailed, step 7 (chat-thread.summarise-a-contract, "the summary's follow-up to email it to a named person is taken") only repeats step 6's ask. | no |
| r1.15 | part-1-chat/chat-thread/summarise-a-contract.md | unclear | The decided two-cards rule gains a paragraph: prd/part-1-chat/chat-thread/summarise-a-contract.md "How a reply keeps more than one card, with a record behind each, is q.chat-turn-where-an-output-is-kept". That question is one-way, main and open, and its `blocks` lists only the four "opens beside the chat" rules. Either the question also blocks this rule, or the paragraph says that the rule does not wait on it. | no |
| r1.16 | part-1-chat/chat-turn/write-a-document.md | unclear | The moved example x.a-memo-takes-the-house-format reads back prd/part-1-chat/chat-turn/write-a-document.md "the memo exports with the format's headings intact". Export belongs to the editor (research "export as Word, PDF, Markdown"). A Doc Studio file is shown in "the PDF viewer", "view only", "download". So the read-back takes the open q.chat-turn-write-a-document-opens-in-the-editor as answered. Write it so that it holds either way ("the memo's file has the format's headings"). | no |

## Summary

16 findings: 11 blocking (r1.01 to r1.10, and r1.12) and 5 not blocking (r1.11, r1.13, r1.14, r1.15, r1.16).

## Fixes after round 1 (by the writer, not the reviewer)

| finding | what was done |
|---|---|
| r1.01 | the Add to summary rule now says only "put that answer into the summary"; the question, the chip and where it goes stay with q.chat-thread-summarise-a-contract-adding-an-answer |
| r1.02 | the prose says the document tool cannot edit the file it made; the example's "nothing else changes" line is gone |
| r1.03, r1.04, r1.05 | q.chat-turn-write-a-document-a-format-files-banner is removed. The research's "one global template" fact goes into the ask of q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known. The new journey's memo step says banner and headings, as the decided rule does |
| r1.06 | the memo's input rule also hands the redline (R-8.3 quoted), and names the playbook question and the format-file-sent-later question |
| r1.07 | the summary-email rule no longer points at the unknown draft rule; its example's read-back takes no answer to the open one-way questions |
| r1.08 | chat-turn.draft-an-email.k.who-receives added, pointing at the one-way q.chat-thread-a-job-email-is-really-sent |
| r1.09 | new two-way edge question q.chat-turn-draft-an-email-what-a-summarys-email-holds: attachment or body, the address, and an ask with no summary. q.canvas-what-an-email-a-job-drafts-holds no longer blocks the rule |
| r1.10 | "clause by clause", "Repository or uploaded" and "each marked for what it is" are gone from the two input rules |
| r1.12 | the two job pages now say "as a document beside the chat". Left: kinds-chat-job.md and the output-email scope row in feature-chat-flows.md, both shared files outside this change's small edits |
| r1.11 | the document's deleted-link row names Add to summary; the email's empty-input row points at the new question |
| r1.14 | journey steps now name what a person sees |
| r1.13, r1.15, r1.16 | left, not blocking |

No round 2 review was run in this pass.
