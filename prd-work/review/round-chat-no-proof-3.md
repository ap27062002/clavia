# Review round chat-no-proof-3

Change: prd/changes/open/chg.2026-11-20.chat-rules-no-proof-can-test.md (working tree, `git diff`).
Reviewer: a fresh agent that wrote no page of this book and did not do rounds 1 or 2. Scope: this one change note, and the rows added to it after round 2.

today rows sampled: 6 of 6

- The 6 are every rule this round was asked to check: the 4 rules moved out of `today` after round 2 (canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.r.one-at-a-time, canvas.r.nothing-stores-it, canvas.set-version.r.with-nothing-open-it-changes-nothing) and the 2 `today` rules whose rows changed (canvas.open-playbook.r.a-list-opens-it-full-screen, canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, through its example). Round 2 read the other 28.
- action pages checked: 5 (canvas 00-about, open-playbook, set-expanded, set-version, open-request), plus feature-chat-flows.md, chat-thread/00-about.md, chat-thread/ask.md, chat-thread/seed.md, journeys.md
- started_from sources opened: 1 (screen.playbook-chat.reply-card: fe:clavia/playbooks/ImportAgentPlaybook.tsx "if (!isNew) return openArtifact(playbookArtifact(playbookKey), { route: pathname })")
- automations checked for version: 0 (none cited by the changed rows)
- code read: fe:App.tsx, fe:clavia/artifact/types.ts, fe:clavia/artifact/ArtifactViewer.tsx, fe:clavia/artifact/artifactStore.ts, fe:clavia/artifact/viewers/PlaybookArtifact.tsx, fe:clavia/assistant/ClaviaCopilot.tsx, fe:clavia/assistant/RequestChatCard.tsx, fe:clavia/chat/ProposedEditPanel.tsx, fe:clavia/chat/chatStore.ts, fe:clavia/playbooks/ImportAgentPlaybook.tsx, fe:clavia/screens/PlaybooksScreen.tsx, fe:data/playbookAccess.ts, fe:clavia/home/HomeScreen.tsx
- cases tried: 3 (a reload with a request document open in New Chat; a second playbook docked in New Chat; a Legal Admin's direct clause edit after step 3)
- pm: quotes opened: 0 (none new in scope). Eye-read controls checked: 0. "Silent" claims searched again: 0.
- check: `build.py prd` builds clean; `check.py prd` exits 0 with all 95 block checks at 0; `journeys.py check prd` exits 0 with J1 to J9 at 0

## What holds
- canvas.set-version.r.with-nothing-open-it-changes-nothing: true. The only caller that can run with no canvas open is the store's playbook turn (fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)"). The 3 calls in PlaybookArtifact.tsx run inside an open canvas. The rule is in the `blocks:` of q.chat-ask-no-screen-reaches-the-chat-store-flows, and that ask now says "These 12 rules".
- canvas.open-playbook `started_from` now has screen.playbook-chat.reply-card. The control row exists (prd/screens/part-1-chat.md "screen.playbook-chat.reply-card"), and the code opens this playbook beside its chat.
- canvas.open-playbook.r.a-list-opens-it-full-screen: the deleted-playbook clause holds (fe:clavia/screens/PlaybooksScreen.tsx "deleted, or waiting for its delete's answer: not reopened by a link or Back"). The Undo is gone (feat.playbooks-archive-and-delete.scope.undo is `out`).
- canvas.open-playbook.t.gone: true. A gone playbook at /playbooks/<key> opens the canvas and shows the text (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists.").
- feat.chat-flows.scope.dispatch-by-prefix now names the PM's rule and says the handle rule is removed. r2.01 is fixed.
- chat-thread.f.title no longer says the rail stopped listing the store's conversations. r2.02 is fixed.

## Round 2 findings, re-checked
| id | now | evidence |
|---|---|---|
| r2.01 | fixed | feat.chat-flows.scope.dispatch-by-prefix says "Since 2026-11-20 the book's rule is the PM's: the words of the message pick the flow (chat-thread.r.how-chat-reaches-the-ai-flows), and the handle rule is removed" |
| r2.02 | fixed | the chat-thread.f.title cell no longer has "until 2026-10-31". A new fault in its brother cell f.id: see r3.04 |
| r2.03 | handed to the proof writers | proofs.md still has proof.refuses-a-second-typed-message-while-a-reply-runs on chat-thread.ask.r.one-typed-message-at-a-time. This note may not touch proofs.md |
| r2.04 | handed to the proof writers | proofs.md still has proof.request-submit-with-ai-shows-the-working-card-then-the-draft naming canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here. This note may not touch proofs.md |
| r2.05 | fixed | journey.ben-asks-a-vault-and-tidies-his-chats step 13 now says "both rules wait on q.canvas-open-request-no-screen-reaches-it" |
| r2.06 | still open (no) | the Rows table still says q.chat-ask-no-screen-reaches-the-chat-store-flows is "new: 11 rules". Its `blocks:` now holds 12 and its ask says "These 12 rules". The 4 of the request question is fixed |
| r2.07 | still open (no) | chat-thread.ask.r.appends-and-runs is still `today`. The note says it "was not asked in this pass" |
| r2.08 | still open (no) | chat-turn.build-a-calendar.k.who-may still names chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, which is `unknown`. Same on the inbox page |
| r2.09 | fixed | chat-thread.f.id now says "the conversation's own key. In the code it also chooses the flow, by how it begins" |

Round 1 findings left open in round 2: r1.05 still open (the ask still says "the time it says a time"); r1.08 still open (seed.md "Do they wait until Templates and Projects come back?"); r1.09 still open (neither calendar nor inbox page says the 7 rules go back to `decided` once q.chat-turn-calendar-and-inbox-are-built-as is answered). All 3 are not blocking.

## Findings
| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r3.01 | part-1-chat/canvas/00-about.md | wrong-fact | q.canvas-the-playbook-chat-cards-only-its-own-playbook says "A reply card for a template, a contract or a second playbook comes only from the chat store's conversations" and "A reload never leaves a reachable canvas page empty". New Chat at `/` and `/chat/c/<case>` is reachable this phase, and it opens 3 other canvas kinds beside the chat: fe:clavia/assistant/ClaviaCopilot.tsx "<ProposedEditPanel />", "<RequestChatCard root={chatBox} />" and "<ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard} onReply=\"dock\" root={chatBox} />". There, each playbook Clavia builds is docked with fe:clavia/playbooks/ImportAgentPlaybook.tsx "closeNow()" then "openArtifact(playbookArtifact(key), { route: window.location.pathname })", so a second playbook, or a playbook after a request document, replaces what is open. So canvas.r.one-at-a-time can be tested on a reachable page, and the question's reason is false | yes |
| r3.02 | part-1-chat/canvas/00-about.md | wrong-fact | canvas.r.nothing-stores-it says "a reload ... start[s] with nothing open", and its rewritten note says "Any other canvas opened beside a conversation has no address of its own, so there is nothing to put it back from". In New Chat, a reload of a conversation that holds a proposed edit opens the request's document again: fe:clavia/chat/ProposedEditPanel.tsx "if (first && reopened === id) {" then "if (last) openDocument(last)". The width and hidden clause list part can also be tested on a reachable page: drag the line beside /chat/pb-ses-<id>, reload, and the width is the default again (fe:clavia/artifact/artifactStore.ts "width: null"). So the rule is reachable, and today it is partly false | yes |
| r3.03 | part-1-chat/canvas/00-about.md | wrong-fact | canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card says the canvas takes "two kinds of thing ... a playbook and a request", and canvas.f.kind says "one of two values, `Playbook` or `RequestDraft`". The code has five: fe:clavia/artifact/types.ts "ChatRequest: 'ChatRequest'", "RequestDocument: 'RequestDocument'", "PlaybookIncoming: 'PlaybookIncoming'", each with a viewer (fe:clavia/artifact/ArtifactViewer.tsx "case CanvasType.PlaybookIncoming:"). The new question rests on the two-kinds picture. canvas.f.kind was not changed by this note, but the note's new question carries the old fact. It is not in prd-work/findings/part-1-chat.md | yes |
| r3.04 | part-1-chat/chat-thread/00-about.md | wrong-fact | this note rewrote chat-thread.f.id, and the cell says "Five shapes are handed out: `live-<n>` from the home screen, a vault and a request page". Only the store's `start` makes a `live-` handle (fe:clavia/chat/chatStore.ts "const id = `live-${++liveN}`"), and nothing calls `start`. The note itself says "chat-thread.start is removed, so nothing makes a conversation of the store from a message". The home screen draws New Chat (fe:clavia/home/HomeScreen.tsx "import('@/clavia/assistant/ClaviaCopilot')") | yes |
| r3.05 | journeys.md | not-carried | journey.lena-reads-drafts-and-hands-over step 3 now says Lena "may edit, publish, archive and delete it" (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, `decided`; fe:data/playbookAccess.ts "return isOwner(row, viewer.userId) \|\| viewer.admin \|\| !!viewer.chat?.canSend"). Step 4 still says "a direct clause edit call from Lena on Supplier DPA is refused with nothing written, because she may not edit it". The two steps now say opposite things about the same person and playbook. The scene of step 3 still says "an Admin reads a draft", and the goal "see every playbook, drafts too" | yes |
| r3.06 | part-1-chat/canvas/set-expanded.md | unclear | canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen belongs to a `today` rule, but its new line "Escape does nothing to the canvas (canvas.r.escape-answers-nothing)" is the decided target. Today the code still closes the canvas on Escape (canvas.close.r.escape-closes-only-a-playbook, now `removed`, "neither of which has been removed from the code"). A proof of this example fails today on a line its own rule does not hold | no |
| r3.07 | part-1-chat/chat-thread/00-about.md | unclear | chat-thread.f.title still names chat-thread.start.r.title-is-cut-at-38 as how a conversation gets its name, while chat-thread.start is removed and nothing calls it. It does not say this way is not reached | no |

## Fixed after round 3 (by the note's writer, not re-reviewed: round 3 is the last round)
| finding | how it was fixed |
|---|---|
| r3.01 | canvas.r.one-at-a-time is back to `today`; the new question no longer blocks it |
| r3.02 | canvas.r.nothing-stores-it is back to `today`; its note names both addresses and points at finding F-2026-11-20-764655 for the New Chat reload |
| r3.03 | finding F-2026-11-20-360423; the question (now q.canvas-a-chat-store-card-leaves-the-chat) blocks only canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card and speaks only of the chat-store card |
| r3.04 | chat-thread.f.id now says `live-<n>` comes from the store's start, which nothing calls |
| r3.05 | journey.lena-reads-drafts-and-hands-over step 3 scene renamed; step 4's refused edit is now Raj's |
