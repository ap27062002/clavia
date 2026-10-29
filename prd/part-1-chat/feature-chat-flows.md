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
| feat.chat-flows.scope.one-surface | in | one conversation surface that every AI flow starts in, with the canvas following whichever flow is running | this is the PM's own sentence for the part and the reason the part exists | pm:request-2026-10-29-chat.md:15 "all the ai flows start there" |
| feat.chat-flows.scope.three-flows | in | the three flows a conversation can be running: the written-out planner, the intake flow that fills in a request, and the playbook flow that changes a clause | they are what the dispatch can reach today, and chat-thread.ask.r.dispatch-is-by-prefix is the rule | fe:clavia/chat/chatStore.ts:189 "if (pbId) return playbookTurn(threadId, pbId, index, prompt)" · fe:clavia/chat/chatStore.ts:191 "if (draftId) return requestTurn(threadId, draftId, index, prompt)" |
| feat.chat-flows.scope.dispatch-by-prefix | in | that which flow runs is decided by how the conversation's own handle begins, and by nothing a person chose | the handle is made by whichever page opened the conversation, so a flow is picked by a naming convention rather than by a stored field. It is the one fact a reader of this feature most needs | fe:clavia/intake/draftStore.ts:41 "threadId.startsWith('rq-ses-') ? threadId.slice(7) : null" |
| feat.chat-flows.scope.intake-from-chat | in | that the intake flow reached from this surface is the same flow part-4 describes, not a second one | the PM said the chat can take an intake request and the rest of the flow is unchanged, and the request and the action that creates it stay in part-4 | pm:request-2026-10-29-chat.md:13 "chat also has the ability to take intake request" |
| feat.chat-flows.scope.submit-with-ai-is-not-filed | in | that the intake flow tells a person their request is submitted while nothing stored holds it | the conversation writes a request into a store in the browser, no screen reads it back, and a reload loses it, so a person is told their work is with legal when it is not. This is the worst thing in the part and it must be written as the target it misses, not as behaviour | fe:clavia/chat/chatStore.ts:45 "export const useChatStore = create<ChatStore>((set, get) => {" |
| feat.chat-flows.scope.nothing-behind-it | in | that the conversation itself reaches nothing: no model, no automation and no stored data anywhere in the chat layer, so a reply is produced by a function in the same file as the words it returns. The canvas beside it is a different matter and canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not is where that is written | a flow that looks like it ran and did not is the failure this feature is written to make visible, and the claim has to be the narrow one: widened to the whole surface it is false, because the panel the canvas frames does call real automations and does write records | fe:clavia/chat/chatStore.ts:18 "There is no model behind this" · fe:clavia/chat/chatStore.ts:193 "const turn = planTurn(prompt)" |
| feat.chat-flows.scope.two-prefixes-are-not-flows | in | that a conversation opened from a project or from a template looks like a flow and is not: both fall through to the written-out planner, which knows nothing of the project or the template | two of the six handles in the app read as flows and answer as a general chat, and chat-thread.ask.r.a-project-or-template-conversation-has-no-flow carries it | fe:clavia/chat/chatStore.ts:193 "const turn = planTurn(prompt)" |
| feat.chat-flows.scope.four-stored-things-unused | in | that the only stored conversation, stored turns, stored canvas and stored record of which agent is answering all belong to the other chat surface, and this one uses none of them | it is the shape of the whole part: every thing with a page here has no table, and every table that exists has a not-written reason on features.md. A reader who does not know that will go looking for a store that is wired to a different screen | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1034 "service_hub_case" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1039 "properties.subject" · be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_0.json:390 "service_hub_message" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1082 "e_ai_agent_conversation_state" · be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:574 "e_artifact_detail" |
| feat.chat-flows.scope.which-surface-survives | in | that the product has not chosen between this surface and the one that saves a conversation | the code says in its own words that the choice is a product call and not a side effect of a route, so the book must not pick one by writing only the other | fe:App.tsx:62 "which one survives is a product" |
| feat.chat-flows.scope.playbook-flow-substance | out | what the playbook flow does to a playbook, its versions and its clauses | out of scope: part-2-playbooks is not written. This feature writes only that a playbook conversation runs that flow; one ripple row out of chat-thread.ask points at it | fe:clavia/chat/chatStore.ts:189 "if (pbId) return playbookTurn(threadId, pbId, index, prompt)" |
| feat.chat-flows.scope.intake-substance | out | the request's own fields, its routing, its due date and the action that creates it | out of scope here on purpose: they are written, in part-4-requests, and the PM said the flow is the same one. Writing it twice would give one fact two homes | pm:request-2026-10-29-chat.md:13 "rest remains the same flow" |
| feat.chat-flows.scope.copilot-surface | out | the other chat screen and the real agent behind it | out of scope: the PM confirmed the master chat is the target. The row above records that the product has not retired the other one | fe:App.tsx:62 "which one survives is a product" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-flows.step.start-anywhere | say what you want on the home screen | screen.home-screen.send | chat-thread.start |
| feat.chat-flows.step.start-a-request | start a request from the Intake list instead, which opens a conversation for it | screen.intake-list.new-with-ai | chat-thread.request-thread |
| feat.chat-flows.step.answer-the-questions | answer what Clavia asks, one question at a time | screen.composer.send | chat-thread.ask |
| feat.chat-flows.step.submit | submit the request from the canvas beside the conversation | screen.request-artifact.submit | chat-thread.ask |
| feat.chat-flows.step.start-a-playbook | open a playbook's own conversation from the canvas | screen.canvas.edit-with-chat | chat-thread.playbook-thread |
| feat.chat-flows.step.ask-about-a-request | ask about one request from its own page | screen.request-page.ask-clavia | chat-thread.start |
| feat.chat-flows.step.ask-about-a-vault | ask about a whole vault | screen.vault-page.ask-clavia | chat-thread.start |
| feat.chat-flows.step.ask-about-a-file | ask about one file in a vault, from its row or from the quick look at it | screen.vault-file.ask-clavia | chat-thread.start |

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
