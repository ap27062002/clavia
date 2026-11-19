---
id: review.chat-foundations.round-2
kind: review
change: chg.2026-11-19.chat-foundations
round: 2
date: 2026-11-19
---

# Review, round 2: chg.2026-11-19.chat-foundations

A fresh reviewer that wrote no page. Way 3 on a Way 2 book: the truth source is the PM request and
answers.md. Platform facts were checked against prd-work/research/2026-11-19-platform-artifact-outputs.md.
`check.py prd`: exit 0, 0 blocking. Round 1 fixes read in `git diff a0528109 d65c5bc0 -- prd`.

- action pages checked: 8 of 8 (switch-on-the-deck-tool, switch-on-the-table-tool, switch-on-the-email-tool, instruct-the-document-tool, upload-the-deck-template, hand-the-review-state-to-the-agent, hand-the-playbook-to-the-agent, show-an-output-beside-the-chat), plus the output pages' open rules (build-a-deck, build-a-table, write-a-document, draft-an-email), write-a-memo-on-a-document, summarise-a-contract, pull-an-issues-list, journeys.md and screens/part-9-settings.md
- `started_from` sources opened: 1 of 1 (screen.settings.deck-template, both rows)
- automations checked for version: 0 of 0 (no code; the version 124 export against the live research re-read for r1.01)
- today rows sampled: 0 of 0
- cases tried: 9
- `pm:` quotes opened: 5 of 5 new or re-cited (R-2.1, R-2.2, R-7.1, R-8.1, R-8.3; all word for word), plus the starter pills table rows 4, 13 and 14
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0
- round 1 findings re-checked: 16 of 16

## Round 1 findings, re-checked

| round 1 id | now | why |
|---|---|---|
| r1.01 | partly fixed, see r2.09 | the prose now says "It may be on already"; the conflict row still says switching it on is this action's work |
| r1.02 | fixed on the show page, but it moved the fault: see r2.01 | the viewer rule now leaves "when" to each output page, and the email page opens its email by itself |
| r1.03 | rule added; journey not carried: see r2.03; memo left out: see r2.02 | |
| r1.04 | rule added; journeys not carried: see r2.04 | |
| r1.05 | fixed | started_by now holds the issues list and the memo |
| r1.06 | partly fixed: see r2.05 | the page and the feature row say "waits"; the Settings screen rows do not |
| r1.07 | fixed | the viewer rule says only where; the output pages say when |
| r1.08 | partly fixed: see r2.10 | `wrong-file` added and the ask widened; the template removed later is still not asked |
| r1.09 | still open, non-blocking (left by the writer) | `reads: []` unchanged |
| r1.10 | still open, non-blocking (left by the writer) | read-cap still names no N |
| r1.11 | still open, non-blocking (left by the writer) | |
| r1.12 | fixed | the deck page has both rows; all four now say n/a and point outside-must-not-hold at q.chat-thread-what-a-job-sends-out-must-not-hold |
| r1.13 | fixed | the table page now says it waits on q.chat-turn-build-a-calendar-who-makes-the-sheet |
| r1.14 | still open, non-blocking (left by the writer) | build-a-deck.md, build-a-table.md, draft-an-email.md (2) and write-a-document.md (3) examples still list the setup rules |
| r1.15 | partly fixed: see r2.08 | the pack names its hand-over; the summary, memo and issues list pages do not name hand-the-playbook |
| r1.16 | fixed | the conflict row's target cell now names the show rule |

## Findings

| id | page | kind | evidence | blocking |
|---|---|---|---|---|
| r2.01 | part-1-chat/chat-turn/draft-an-email.md | wrong-fact | The r1.02 fix moved "when an output opens" to each output page (show-an-output-beside-the-chat.md "When each output opens, and from which card, is its own page's rule", and "the pack opens its memo by itself, and the other three wait for their cards"). But chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends says "**When** an email is drafted, **the system shall** show it beside the chat". In a pack that opens the email by itself, beside the memo. The PM says it waits on its card: pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards." and the pills table row 4 "Redline, then memo in the editor; table, deck and email cards". The table rule has the opposite gap: chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer "open it from its card", but on its own the issues list opens its table (pills row 14 "Table: 9 issues, plus a redline card"; the PRD's picture note "Issues list from a document (14) opens the Table"). Each output page must say when it opens by itself and when only from its card, per job. | yes |
| r2.02 | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | missing | Brother of r1.03. The memo hands its redline too: chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file "hand the Clavia agent the document sent with the message, its redline", from pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change." ("Both" is the memo and the issues list). The memo page points at this action ("as the pack's review state is (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state)"). But `started_by: [chat-thread.build-a-deal-review-pack, chat-thread.pull-an-issues-list]` has no memo, and the new rule an-issues-list-is-handed-its-review-the-same-way says "built here, once, for both jobs" (the pack and the list). Nobody builds the memo's hand-over of its redline. Add the memo to started_by and to a rule here, or say why the memo's redline is handed another way. | yes |
| r2.03 | journeys.md | not-carried | r1.03 named journey step 19 as citing the pack rule for the issues list. The new rule exists, but step 19 still cites the old one: journeys.md "the agent is handed the tracked changes of the review the issues list made, each with its state, and every row of the table traces to one of them (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state)". It must cite chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-is-handed-its-review-the-same-way. | yes |
| r2.04 | journeys.md | not-carried | r1.04 named journey step 14 and journey.the-playbook-changes-between-two-jobs step 3 as citing the mark-up rule for a summary. Both still do: step 14 "the summary's last part names where the NDA differs from its positions (chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook)", and step 3 "the agent is handed the NDA playbook's positions, with the non-solicit position among them (chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook)". That rule says "When a job marks up a document"; a summary marks up nothing. Both must cite chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook. | yes |
| r2.05 | screens/part-9-settings.md | not-carried | Rest of r1.06. Both rows of screen.settings.deck-template still state the recommended option as fact: "Deck template, the name of the PowerPoint file set, and Upload .pptx; greyed and disabled for anyone who is not a legal admin". The page now says who may is open (`who_may: [actor.lawyer, actor.legal-admin]`, "Who may do it is open"), and the example says "whether Ana, a lawyer, may upload one too waits on q.chat-turn-upload-the-deck-template-who-and-where". The screen's words must wait on the question too, as the action page's section 7 already says ("the control's words wait on q.chat-turn-upload-the-deck-template-who-and-where"). | yes |
| r2.06 | journeys.md | wrong-fact | New rows in journey.the-playbook-changes-between-two-jobs. Step 9: Ana asks "Pull the issues from this NDA into an issues list." and names no playbook. Step 11 then says as fact "the agent is handed the same playbook for the list, in the same way as for the redline". But which playbook a list uses when none is named is open, q.chat-thread-which-playbook-a-summary-memo-or-list-uses, whose recommended option is "they ask which playbook in the chat when none was named". Step 14, two rows later, says the same case "waits on" that question. And which version after step 4's removal is q.chat-turn-mark-up-a-document-which-playbook-version, as step 8 says. Step 11 must wait on both, as steps 8 and 14 do. | yes |
| r2.07 | changes/done/chg.2026-11-19.chat-foundations.md | not-carried | The change note was not updated for the round 1 fixes. Its rows and `added:` list lack chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-is-handed-its-review-the-same-way, their two examples, and chat-turn.upload-the-deck-template.k.wrong-file. It still says "Two rules and two questions are new" and "the chosen playbook handed to the agent; mark-up-a-document and the summary job start it", while started_by now has four starters. `who_may` on upload-the-deck-template and q.chat-thread-what-a-job-sends-out-must-not-hold's `blocks` also changed and are not listed. | yes |
| r2.08 | part-1-chat/chat-thread/summarise-a-contract.md | unclear | Rest of r1.15. summarise-a-contract.md, write-a-memo-on-a-document.md and pull-an-issues-list.md never name chat-turn.hand-the-playbook-to-the-agent (grep finds no hit), though each is in its started_by. A reader of those jobs does not learn where the playbook hand-over went. | no |
| r2.09 | part-1-chat/chat-turn/00-about.md | unclear | Rest of r1.01. chat-turn.conflict.the-agent-has-one-of-the-four-output-tools still ends "switching on the capability that shows an output is chat-turn.show-an-output-beside-the-chat", while the show page now says "It may be on already" and the research says it is: prd-work/research/2026-11-19-platform-artifact-outputs.md "\| show beside the chat \| `renderArtifact` \| on \|". The decided rule chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output still says "shall switch on". The page also says the research read "version 161"; the research names no version. Say in the conflict row that the live agent has it on and the work is to save the export, or ask. | no |
| r2.10 | part-1-chat/chat-turn/upload-the-deck-template.md | missing | Rest of r1.08. chat-turn.upload-the-deck-template.k.deleted-link points at q.chat-turn-build-a-deck-which-template, whose ask is only "Which template does Clavia's deck use?": nothing on a template removed from the agent after decks were built on it. The wider who-and-where ask now holds four things (who, where, kept where, bad file and two at once) in one option, so a PM answer to "who" also answers "last one to finish wins" without being asked it plainly. | no |
| r2.11 | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | missing | The widened started_by did not reach the case rows. `empty-input` still points at chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about, the redline's rule; for a summary, memo or list with no playbook named the answer is q.chat-thread-which-playbook-a-summary-memo-or-list-uses. `who-may` points at chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook only, though the new rule also names obj-lb-playbook.c.may-see. | no |
| r2.12 | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | unclear | The two new examples (chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review and chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook) say `case: outside`, but both pages answer `outside` with "n/a: ... to nothing outside the app". An example of a case the page says does not apply. Also, the memo page says "A memo was never reviewed" (write-a-memo-on-a-document.md) while hand-the-playbook now says the memo job "checks a document against a playbook": say which document is checked, the NDA or the memo. | no |
