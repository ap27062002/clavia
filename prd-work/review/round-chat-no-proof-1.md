# Review round chat-no-proof-1

Change: prd/changes/open/chg.2026-11-20.chat-rules-no-proof-can-test.md (working tree, `git diff`).
Reviewer: a fresh agent that wrote no page of this change. Scope: this one change note.

today rows sampled: 64 of 64

- action pages checked: 13 (canvas close, open-request, set-expanded, set-version, set-width; chat-thread 00-about, ask, playbook-thread, remove, rename, request-thread, seed, start; chat-turn 00-about, build-a-calendar, build-an-actionables-inbox)
- started_from sources opened: 0 (no action page's starts changed)
- automations checked for version: 0 (none cited by the changed rows)
- code read: fe:clavia/chat/chatStore.ts, fe:clavia/chat/ThreadScreen.tsx, fe:clavia/Shell.tsx, fe:App.tsx, fe:clavia/railNav.ts, fe:clavia/artifact/viewers/PlaybookArtifact.tsx, fe:clavia/projects/ProjectPage.tsx, fe:clavia/templates/TemplatePage.tsx, fe:clavia/chat/cost.ts, fe:clavia/artifact/viewers/ChatRequestArtifact.tsx
- pm: quotes opened: 2 (q.chat-thread-when-the-words-are-read-wrongly, q.chat-cost-is-invented)
- cases tried: 6
- check: `build.py prd` then `check.py prd` exits 0, every block count 0

## What holds
- The 6 removed rules: each decided rule it names says the opposite (canvas.r.escape-answers-nothing, canvas.set-width.r.the-keyboard-moves-the-line, chat-thread.r.a-conversation-is-kept, chat-thread.r.only-the-starter-may-read-it, chat-thread.r.how-chat-reaches-the-ai-flows). The rule text is kept with "This is the superseded behaviour". No case, ripple, part-way or screen text row names them now (K08 is 0).
- No screen reaches the chat store this phase. `start` and `requestThread` have no caller in app/src. `seed` is called only from ProjectPage and TemplatePage, behind `HIDDEN_THIS_PHASE` (fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])"). A `pb-ses-` address draws `PlaybookAgentThread` (fe:clavia/chat/ThreadScreen.tsx "A playbook's chat is the Clavia agent, drawn in this same thread."). `BotTurn` (cost chip, cites, card) is drawn only by `StoreThread`.
- The 4 new questions have every block, are open, and `blocks:` lists each rule that names them. Two-way is right: no stored data shape, no send, no money moves.
- The 7 calendar and inbox rules each need the panel that q.chat-turn-calendar-and-inbox-are-built-as decides. That question is open, and its `blocks:` now names all 7.
- chat-thread.f.title still says a person types the name in the Rename Chat dialog. The seed and Edit with chat clauses match the code (fe:clavia/templates/TemplatePage.tsx "title: `${t.name}${who ? ` — ${who}` : ''}`", fe:clavia/chat/chatStore.ts "title: pb.name || 'Untitled playbook'"). chat-thread.f.meta and canvas.f.route are true.
- The 3 edited examples are true. The wrong-flow example says what the PM said (pm:answers.md "no draft request for legal to see, no draft playbook"). The remove read back matches fe:clavia/chat/ThreadScreen.tsx "No conversation here. It may have been deleted.".
- Journey step 10: "Exit full screen" is the playbook control's label (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "aria-label={expanded ? 'Exit full screen' : 'Full screen'}").

## Findings
| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r1.01 | part-1-chat/feature-chat-flows.md | not-carried | the `in` scope row feat.chat-flows.scope.three-flows still says "chat-thread.ask.r.dispatch-is-by-prefix is the rule", and that rule is now removed. Its three flows are also now `unknown` rules waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows | yes |
| r1.02 | part-1-chat/chat-thread/00-about.md | not-carried | field chat-thread.f.id meaning still says "Which of them run a flow is chat-thread.ask.r.dispatch-is-by-prefix". The removed rule is named as the live answer; the target is chat-thread.r.how-chat-reaches-the-ai-flows | yes |
| r1.03 | screens/part-1-chat.md | wrong-fact | screen.project-page.k.loads-in-pieces says "nothing on it waits on a read", and k.before-first-answer says the page reads its project from a browser store. The page also reads from the server: fe:clavia/projects/ProjectPage.tsx "const { playbooks } = useAllPlaybooks()" and "const { contracts } = useContracts()" | yes |
| r1.04 | part-1-chat/canvas/open-request.md | unclear | the note keeps canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here `today` only because it "was not in this pass", and says nothing reaches it. Its only code source is the unreached store canvas (fe:clavia/intake/RequestArtifact.tsx "Your request takes shape here"). Its proof row proof.request-submit-with-ai-shows-the-working-card-then-the-draft reaches a different component (fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "'Your request takes shape here'"). The reason is not sound: either add it to q.canvas-open-request-no-screen-reaches-it, or re-source it to ChatRequestArtifact | no |
| r1.05 | part-1-chat/chat-thread/ask.md | unclear | q.chat-ask-no-screen-reaches-the-chat-store-flows says its 9 rules are "the chat store's own flows". chat-thread.r.meta-is-the-word-now-for-ever is not a flow rule. Edit with chat does write a store conversation with `meta: 'now'` (fe:clavia/chat/chatStore.ts "meta: 'now'"). No proof can test it because nothing draws meta, not because no screen reaches the store. The ask should say that | no |
| r1.06 | journeys.md | unclear | journey.ben-asks-a-vault-and-tidies-his-chats step 13 still says "tests the decided target". Neither of its rules is decided: one is now `unknown`, the other is `today` | no |
| r1.07 | part-1-chat/chat-thread/ask.md | unclear | chat-thread.ask.t.submitted-is-with-legal now names chat-thread.r.a-conversation-is-kept. Its "what really happens" is about "nothing reaches legal", which is about a request being sent, not about a conversation being kept | no |
| r1.08 | part-1-chat/chat-thread/seed.md | unclear | q.chat-thread-seed-waits-for-templates-and-projects asks a yes/no "Do they wait until Templates and Projects come back?", but its options are three different moves. The recommended option ("take them out of the book's target now") is not a yes or a no. Also "the book's target" is not plain for a PM, in all 4 new questions | no |
| r1.09 | part-1-chat/chat-turn/build-a-calendar.md | unclear | the 7 calendar and inbox rules lost `decision: dec.2026-10-27.pm-is-the-reference` when they went to `unknown`. Their words still come from the PM's request (pm:request-2026-11-18-chat-prd.md "R-9.3 Panel"). Nothing on the pages says they go back to `decided` once q.chat-turn-calendar-and-inbox-are-built-as is answered. K50 will flag them then, but the page should say so | no |
| r1.10 | part-1-chat/chat-turn/00-about.md | unclear | q.chat-turn-no-ask-makes-these-replies says "Only the written planner makes such a reply". The intake flow and fe:clavia/chat/chatStore.ts "playbookThread: (pb) =>" also write store replies with steps, counts and a card. They are not reached either, so the outcome holds; only the sentence is too narrow | no |
