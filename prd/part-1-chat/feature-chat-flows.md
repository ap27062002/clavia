---
id: feat.chat-flows
kind: feature
title: Every AI flow starts here
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer, actor.clavia]
---

# Every AI flow starts here

## 1. Job
When I want Clavia to do a piece of legal work rather than answer a question, I want to start it in the same place I start everything else and have the right flow pick it up, so I never have to know which screen a job lives behind.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-flows.scope.one-surface | in | one conversation surface that every AI flow starts in, with the canvas following whichever flow is running | this is the PM's own sentence for the part and the reason the part exists | pm:request-2026-10-29-chat.md "all the ai flows start there" |
| feat.chat-flows.scope.three-flows | in | the three flows a conversation can be running: the written-out planner, the intake flow that fills in a request, and the playbook flow that changes a clause | they are what the dispatch can reach today, and chat-thread.ask.r.dispatch-is-by-prefix is the rule | fe:clavia/chat/chatStore.ts "if (pbId) return playbookTurn(threadId, pbId, index, prompt)" · fe:clavia/chat/chatStore.ts "if (draftId) return requestTurn(threadId, draftId, index, prompt)" |
| feat.chat-flows.scope.dispatch-by-prefix | in | that which flow runs is decided by how the conversation's own handle begins, and by nothing a person chose | the handle is made by whichever page opened the conversation, so a flow is picked by a naming convention rather than by a stored field. It is the one fact a reader of this feature most needs | fe:clavia/intake/draftStore.ts "threadId.startsWith('rq-ses-') ? threadId.slice(7) : null" |
| feat.chat-flows.scope.intake-from-chat | in | that the intake flow reached from this surface is the same flow part-4 describes, not a second one | the PM said the chat can take an intake request and the rest of the flow is unchanged, and the request and the action that creates it stay in part-4 | pm:request-2026-10-29-chat.md "chat also has the ability to take intake request" |
| feat.chat-flows.scope.submit-with-ai-is-not-filed | in | that the intake flow tells a person their request is submitted while nothing stored holds it | the conversation writes a request into a store in the browser, no screen reads it back, and a reload loses it, so a person would be told their work is with legal when it is not. It stays in scope because the flow and its submit are still in the code, and it stops short of being the worst thing in the part only because LB-99 took the door away: with nothing making an `rq-ses-` handle, nobody can be told this today (feat.chat-flows.scope.the-intake-flow-has-no-door). It must be written as the target it misses, not as behaviour | fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {" · fe:clavia/intake/IntakeListScreen.tsx "onPick={(k) => (k === 'ai' ? navigate('/assistant') : setForm(true))}" |
| feat.chat-flows.scope.nothing-behind-it | in | that the conversation itself reaches nothing: no model, no automation and no stored data anywhere in the chat layer, so a reply is produced by a function in the same file as the words it returns. The canvas beside it is a different matter and canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not is where that is written | a flow that looks like it ran and did not is the failure this feature is written to make visible, and the claim has to be the narrow one: widened to the whole surface it is false, because the panel the canvas frames does call real automations and does write records | fe:clavia/chat/chatStore.ts "There is no model behind this" · fe:clavia/chat/chatStore.ts "const turn = planTurn(prompt)" |
| feat.chat-flows.scope.two-prefixes-are-not-flows | in | that a conversation opened from a project or from a template looks like a flow and is not: both fall through to the written-out planner, which knows nothing of the project or the template | two of the six handles in the app read as flows and answer as a general chat, and chat-thread.ask.r.a-project-or-template-conversation-has-no-flow carries it | fe:clavia/chat/chatStore.ts "const turn = planTurn(prompt)" |
| feat.chat-flows.scope.four-stored-things-unused | in | that the only stored conversation, stored turns, stored canvas and stored record of which agent is answering all belong to the other chat surface, and this one uses none of them | it is the shape of the whole part: every thing with a page here has no table, and every table that exists has a not-written reason on features.md. A reader who does not know that will go looking for a store that is wired to a different screen | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json "service_hub_case" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json "properties.subject" · be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json "service_hub_message" · be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json "e_ai_agent_conversation_state" · be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json "e_artifact_detail" |
| feat.chat-flows.scope.which-surface-survives | in | that the product has now split the two surfaces rather than retiring either: Submit with AI opens the agent at `/assistant`, and this surface keeps every other chat | the code no longer calls the choice an open product call. Since LB-99 it names the decision that settled it and says which door each surface keeps, so the book must record the split and must not go on describing the question as open. What the split costs this part is that the one flow it took from Intake is now unreachable, which is the row below | fe:App.tsx "opens this route since LB-99" · fe:App.tsx "/chat stays for the other" · fe:App.tsx "its simulated request turn is no longer reached from Intake" |
| feat.chat-flows.scope.the-intake-flow-has-no-door | in | that the intake flow this surface runs can no longer be reached by anybody: nothing makes a conversation with the handle that dispatches to it | it is what the split above did to this part, and it is the fact a reader most needs before trusting any intake sentence on these pages. The flow, its dispatch, its canvas and its submit are all still in the code and all still described here, and the one control that opened the door now opens the agent instead. The reading of the maker is held out of the book in `prd-work/notes/unreached-submit-with-ai-thread.md` | fe:clavia/intake/IntakeListScreen.tsx "onPick={(k) => (k === 'ai' ? navigate('/assistant') : setForm(true))}" · fe:clavia/chat/chatStore.ts "requestThread: () => {" |
| feat.chat-flows.scope.playbook-flow-substance | out | what the playbook flow does to a playbook, its versions and its clauses | out of scope: part-2-playbooks is not written. This feature writes only that a playbook conversation runs that flow; one ripple row out of chat-thread.ask points at it | fe:clavia/chat/chatStore.ts "if (pbId) return playbookTurn(threadId, pbId, index, prompt)" |
| feat.chat-flows.scope.intake-substance | out | the request's own fields, its routing, its due date and the action that creates it | out of scope here on purpose: they are written, in part-4-requests, and the PM said the flow is the same one. Writing it twice would give one fact two homes | pm:request-2026-10-29-chat.md "rest remains the same flow" |
| feat.chat-flows.scope.copilot-surface | out | the other chat screen and the real agent behind it | out of scope: the PM confirmed the master chat is the target. What the rows above record is that the other one was not retired but given a door of its own, Submit with AI, by a decision the code names | fe:App.tsx "opens this route since LB-99" · fe:App.tsx "/chat stays for the other" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-flows.step.start-anywhere | say what you want on the home screen | screen.home-screen.send | chat-thread.start |
| feat.chat-flows.step.start-a-request | there is no step here any more: Submit with AI on the Intake list opened a conversation on this surface until LB-99, and now opens the agent at /assistant, so this part has no way in to the intake flow | screen.intake-list.new-with-ai | n/a: the control starts nothing on this surface. What it starts is part-4-requests', under obj-lb-request.lb-intake-create-request and dec.2026-10-29.submit-with-ai-opens-the-agent; the reading of the maker it used to call is held in `prd-work/notes/unreached-submit-with-ai-thread.md` |
| feat.chat-flows.step.answer-the-questions | answer what Clavia asks, one question at a time | screen.composer.send | chat-thread.ask |
| feat.chat-flows.step.submit | submit the request from the canvas beside the conversation | screen.request-artifact.submit | chat-thread.ask |
| feat.chat-flows.step.start-a-playbook | open a playbook's own conversation from the canvas | screen.canvas.edit-with-chat | chat-thread.playbook-thread |
| feat.chat-flows.step.ask-about-a-request | ask about one request from its own page: since LB-81 the box carries the question to the Ask-about-this-request screen and not to a conversation here | screen.request-page.ask-clavia | n/a: the box no longer starts a conversation on this surface. It navigates to `/intake/<request key>/ask` with the typed words in the address, which is the real agent's screen and part-4-requests' to describe (chat-thread.start.r.a-request-page-ask-leaves-this-surface says what the box does now) |
| feat.chat-flows.step.ask-about-a-vault | there is no step here any more: Ask Clavia on a vault went with the Vault | screen.vault-page.ask-clavia | n/a: the control went with the Vault (dec.2026-11-12.repository-replaces-vault), and the Repository has no Ask Clavia (q.legal-repository-no-ask-clavia) |
| feat.chat-flows.step.ask-about-a-file | there is no step here any more: Ask Clavia on a vault's file went with the Vault | screen.vault-file.ask-clavia | n/a: the control went with the Vault (dec.2026-11-12.repository-replaces-vault), and the Repository has no Ask Clavia (q.legal-repository-no-ask-clavia) |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-flows.work.canvas-follows | a request conversation opens its own draft beside itself, with nobody pressing anything | actor.clavia | canvas.open-request |

## 5. Targets
None: no target is written for part-1 this run; part-0-front/goals-duties-cost.md is not in the 2026-10-29 run. The one number this feature would want a target for is how long a person waits before a flow says something, and nothing here is timed by anything but a display pace.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: full. The PM settled that on 2026-10-29 for all four Chat features and not for this one alone, under q.chat-depth on [features.md](../part-0-front/features.md), and this is the one page already written to it. No scope row of this feature is open: the four facts that would otherwise be doubts are written as rows above, each with the code line that makes it a fact. The one-way door under the whole part is q.chat-is-not-stored, on [chat-thread/00-about.md](chat-thread/00-about.md).
