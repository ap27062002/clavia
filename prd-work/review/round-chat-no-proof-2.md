# Review round chat-no-proof-2

Change: prd/changes/open/chg.2026-11-20.chat-rules-no-proof-can-test.md (working tree, `git diff`).
Reviewer: a fresh agent that wrote no page of this change and did not do round 1. Scope: this one change note.

today rows sampled: 28 of 28

- The 28 are every rule this note moves out of `today`: 6 to `removed`, 22 to `unknown`. Each was read in the diff and against the code that would reach it.
- action pages checked: 17 (canvas 00-about, close, open-request, set-expanded, set-version, set-width; chat-thread 00-about, ask, playbook-thread, remove, rename, request-thread, seed, start; chat-turn 00-about, build-a-calendar, build-an-actionables-inbox), plus feature-chat-flows.md, screens/part-1-chat.md, journeys.md
- started_from sources opened: 3 (ask.md: screen.composer.send, screen.bot-turn.suggestion, screen.request-artifact.submit)
- automations checked for version: 0 (none cited by the changed rows)
- code read: fe:clavia/chat/ThreadScreen.tsx, fe:clavia/chat/chatStore.ts, fe:clavia/artifact/viewers/PlaybookArtifact.tsx, fe:clavia/Shell.tsx, fe:clavia/projects/ProjectPage.tsx, fe:App.tsx
- pm: quotes opened: 1 (q.chat-thread-when-the-words-are-read-wrongly, pm:answers.md)
- cases tried: 4
- eye-read controls checked: 0 (none in scope). "Silent" claims searched again: 0 (none in scope).
- check: `build.py prd` then `check.py prd` exits 0; all 95 block checks are 0

## What holds
- The 6 removed rules: each named decided rule says the opposite. Only their own examples and their own answered questions still name them. No case, ripple, screen text or proof row points at them.
- Only `StoreThread` draws `ThreadView`, so the composer toast, the suggestions and the cost chip are drawn only for a chat-store conversation (fe:clavia/chat/ThreadScreen.tsx "return <StoreThread key={threadId} threadId={threadId} />"). A `pb-ses-` address draws the agent (fe:clavia/chat/ThreadScreen.tsx "A playbook's chat is the Clavia agent, drawn in this same thread."). Only ProjectPage and TemplatePage call `seed`. Nothing calls `start` or `requestThread`. So the 22 unknown rules really are out of reach this phase.
- The new paragraph in section 1 of ask.md is true: all three starts are drawn only inside a store conversation or the request canvas.
- The 4 new questions are open, two-way and edge, and each `blocks:` list names every rule that names it.
- canvas.f.route and chat-thread.f.meta are true. Nothing draws meta: the rail prints only `t.title`.
- The screen.project-page stub: the route is right (fe:App.tsx "path=\"/projects/:projectId\""). k.loads-in-pieces and k.before-first-answer now say the page reads from the server (fe:clavia/projects/ProjectPage.tsx "const { playbooks } = useAllPlaybooks()").
- Journey step 10 is right: Escape does nothing, then Exit full screen puts the canvas back.
- The 3 edited examples hold: rename, remove (fe:clavia/chat/ThreadScreen.tsx "No conversation here. It may have been deleted.") and the wrong-flow example (pm:answers.md "no draft request for legal to see, no draft playbook").
- The privacy part of the 7 calendar and inbox rules stays decided on the job pages (chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see is `decided`).

## Round 1 findings, re-checked
| id | now | evidence |
|---|---|---|
| r1.01 | fixed | feat.chat-flows.scope.three-flows now says "The handle rule, chat-thread.ask.r.dispatch-is-by-prefix, is removed since 2026-11-20". Its brother row is still open: see r2.01 |
| r1.02 | fixed | chat-thread.f.id says "Which of them ran a flow was chat-thread.ask.r.dispatch-is-by-prefix, removed since 2026-11-20" |
| r1.03 | fixed | screen.project-page.k.loads-in-pieces says "Its playbooks, contracts and clause counts come from the server" |
| r1.04 | fixed | canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here is `unknown` and in the blocks of q.canvas-open-request-no-screen-reaches-it. A proof row still names it: see r2.04 |
| r1.05 | still open (no) | the ask of q.chat-ask-no-screen-reaches-the-chat-store-flows covers the meta rule only as "the time it says a time". That is not plain, and it does not say the real reason: Edit with chat does write `meta: 'now'` (fe:clavia/chat/chatStore.ts "meta: 'now'"), but nothing draws it |
| r1.06 | fixed | step 13 no longer says "tests the decided target". A smaller wording issue is left: r2.05 |
| r1.07 | fixed | chat-thread.ask.t.submitted-is-with-legal's rule cell now names q.chat-ask-no-screen-reaches-the-chat-store-flows and says "No person reaches this text this phase" |
| r1.08 | still open (no) | q.chat-thread-seed-waits-for-templates-and-projects still asks "Do they wait until Templates and Projects come back?" while its 3 options are 3 different moves. All 4 new questions still say "the book's target" |
| r1.09 | still open (no) | the 7 calendar and inbox rules have `decision: none`, and neither page says they go back to `decided` once q.chat-turn-calendar-and-inbox-are-built-as is answered |
| r1.10 | fixed | q.chat-turn-no-ask-makes-these-replies now says "the written planner, the intake flow and Edit with chat's written turns" |

## Findings
| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r2.01 | part-1-chat/feature-chat-flows.md | not-carried | the `in` row feat.chat-flows.scope.dispatch-by-prefix still says "that which flow runs is decided by how the conversation's own handle begins, and by nothing a person chose", and calls it "the one fact a reader of this feature most needs". This is the removed chat-thread.ask.r.dispatch-is-by-prefix, kept as scope. The decided chat-thread.r.how-chat-reaches-the-ai-flows says the words of the message pick the flow. It is the brother of r1.01 | yes |
| r2.02 | part-1-chat/chat-thread/00-about.md | wrong-fact | this note rewrote chat-thread.f.title, and the cell still says the rail listed the names only "until 2026-10-31, when it stopped listing this store's conversations". The rail lists them by name today: fe:clavia/Shell.tsx "{threads.map((t) => (" and "<span className=\"rail-item-label\">{t.title}</span>". This is already written down as F-2026-11-20-155440, but the edited cell carries it | yes |
| r2.03 | proofs.md | not-carried | proof.refuses-a-second-typed-message-while-a-reply-runs still names chat-thread.ask.r.one-typed-message-at-a-time, which this note set to `unknown` because no screen reaches a chat-store conversation. Its setup needs "a chat-store conversation, not a playbook one", which nothing makes this phase. The rule says `proofs: []`, so the rule and the proof row disagree | yes |
| r2.04 | proofs.md | not-carried | proof.request-submit-with-ai-shows-the-working-card-then-the-draft still names canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here, which is now `unknown`. This row can run: it checks the /assistant request card (fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "view?.empty?.title ?? 'Your request takes shape here'"), and a person reaches that card. So the text a person does see has no live rule, and the proof row points at a rule that waits on a question. Round 1 (r1.04) offered two fixes; the note took the first, and the other half is left: re-source the reachable text to a live rule, or take the rule out of this row | yes |
| r2.05 | journeys.md | unclear | journey.ben-asks-a-vault-and-tidies-his-chats step 13 says "the first rule waits on q.canvas-open-request-no-screen-reaches-it". Both of its rules are now `unknown` under that question | no |
| r2.06 | changes/open/chg.2026-11-20.chat-rules-no-proof-can-test.md | unclear | the Rows table says q.chat-ask-no-screen-reaches-the-chat-store-flows is "new: 9 rules" and q.canvas-open-request-no-screen-reaches-it is "new: 3 rules". Their `blocks:` lists hold 11 and 4, and their asks say "These 11 rules" and "These 4 rules" | no |
| r2.07 | part-1-chat/chat-thread/ask.md | unclear | chat-thread.ask.r.appends-and-runs stays `today`, yet only a store conversation calls the store's ask (fe:clavia/chat/ThreadScreen.tsx "onSend={(t) => ask(thread.id, t)}"). It has the same reach as the 11 rules sent to `unknown`. The note says it "was not asked in this pass". A proof writer will meet the same gap | no |
| r2.08 | part-1-chat/chat-turn/build-a-calendar.md, build-an-actionables-inbox.md | unclear | chat-turn.build-a-calendar.k.who-may and chat-turn.build-an-actionables-inbox.k.who-may now point at rules that are `unknown`. The privacy rule is still decided on the job pages (chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read). The case rows could name those, so who-may keeps a decided answer | no |
| r2.09 | part-1-chat/chat-thread/00-about.md | unclear | chat-thread.f.id still opens with "the one value that chooses its flow", and only its last sentence says the handle rule is removed. The two halves of the cell read as opposite | no |
