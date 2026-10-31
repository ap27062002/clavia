---
id: feat.chat-canvas
kind: feature
title: The canvas beside the conversation
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer]
---

# The canvas beside the conversation

## 1. Job
When Clavia is working on something for me, I want to watch the thing itself change beside the conversation rather than read about it, so I can see what my last message did without leaving the chat.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-canvas.scope.the-frame | in | the frame only: the second column, what it points at, how wide it is, whether it is full screen, which version it reads, and when it closes | the PM's sentence is that the canvas follows the flow, so the frame belongs to the chat and the contents belong to whichever flow put them there | fe:clavia/artifact/artifactStore.ts:8 "export interface OpenArtifact {" |
| feat.chat-canvas.scope.one-at-a-time | in | one canvas at a time, so opening a second thing replaces the first | the store holds one open thing and not a list, and canvas.r.one-at-a-time is the rule | fe:clavia/artifact/artifactStore.ts:8 "export interface OpenArtifact {" |
| feat.chat-canvas.scope.two-kinds | in | the two things the canvas can hold: a playbook and a request draft | canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card is the rule, and the row below is what that costs | fe:clavia/artifact/types.ts:7 "export const CanvasType = {" |
| feat.chat-canvas.scope.three-kinds-leave | unknown (q.chat-three-card-kinds-leave-the-chat) | what a card should do when it is one of the three kinds the canvas cannot hold | a turn can card five kinds. Two open beside the conversation; a template, a contract and a document card navigate away instead, and the rule that closes the canvas on any route change then closes it behind them. So pressing a card on a reply can cost a person the canvas and the conversation at once, which is the one thing the PM's sentence rules out | fe:clavia/chat/ThreadScreen.tsx:60 "else navigate(a.href)" |
| feat.chat-canvas.scope.closed-by-leaving | in | that the canvas closes whenever the address changes, including when the person did not mean to leave | canvas.close.r.any-route-change-closes-it is the rule, and it is the mechanism behind the row above | fe:clavia/artifact/ArtifactPanel.tsx:19 "if (o && pathname !== o.route) close()" |
| feat.chat-canvas.scope.width | in | dragging the line between the two columns, with neither side squeezed away, and the width kept when the drag ends | it is the one setting on this surface that outlives the thing it was set on | fe:clavia/artifact/artifactStore.ts:52 "setWidth:" |
| feat.chat-canvas.scope.full-screen | in | taking the canvas full screen and putting it back, which takes the conversation off the screen while it lasts | on a surface whose whole idea is the two columns together, the control that collapses one of them is worth writing | fe:clavia/artifact/artifactStore.ts:50 "setExpanded:" |
| feat.chat-canvas.scope.version | in | reading an earlier version in the canvas, and that the chat puts it back to the latest when a flow changes the thing | otherwise a person's next message would change something they are not looking at | fe:clavia/artifact/artifactStore.ts:51 "setVersion:" |
| feat.chat-canvas.scope.nothing-survives | in | that the canvas and its width are gone on reload | the same fact as the rest of the part; canvas.r.nothing-stores-it carries it and q.chat-is-not-stored is the door | fe:clavia/artifact/artifactStore.ts:41 "export const useArtifactStore = create<ArtifactStore>((set) => ({" |
| feat.chat-canvas.scope.frame-checks-nothing | in | that the frame never checks that the thing it was asked to show exists | canvas.r.the-frame-never-checks-what-it-points-at is the rule: a canvas can be opened on a handle with nothing behind it | fe:clavia/artifact/artifactStore.ts:32 "openArtifact:" |
| feat.chat-canvas.scope.playbook-contents | out | what is inside a playbook canvas: its clauses, its versions, publishing, archiving and restoring | out of scope: part-2-playbooks is not written, and the panel inside the frame is the live playbook editor rather than anything the chat wrote | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:531 "PlaybookArtifactLive" |
| feat.chat-canvas.scope.request-contents | out | what is inside a request canvas: the draft's own fields and the Submit on it | out of scope here: the draft taking shape is part-4-requests, and feat.chat-flows names the flow that fills it | fe:clavia/intake/RequestArtifact.tsx:30 "ask(threadId, 'Submit the request')" |
| feat.chat-canvas.scope.flash-and-clause-list | out | the clause a flow just changed, and hiding the clause list | out of scope: both are facts about a playbook's clause list rather than about the frame, so part-2-playbooks owns them | fe:clavia/artifact/artifactStore.ts:27 "A clause just changed from chat" · fe:clavia/artifact/artifactStore.ts:29 "Hides the clause list on every playbook" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-canvas.step.open-from-a-card | press the card on a reply to open the thing beside the conversation | screen.bot-turn.artifact-card | canvas.open-playbook or canvas.open-request |
| feat.chat-canvas.step.reopen | bring the canvas back after closing it | screen.thread-screen.artifact-shortcut | canvas.open-playbook |
| feat.chat-canvas.step.resize | drag the line between the conversation and the canvas | screen.canvas.resize | canvas.set-width |
| feat.chat-canvas.step.full-screen | take the canvas full screen, and put it back with the same control | screen.canvas.full-screen | canvas.set-expanded |
| feat.chat-canvas.step.read-a-version | read an earlier version of what is in the canvas | screen.canvas.version-pick | canvas.set-version |
| feat.chat-canvas.step.back-to-latest | come back to the latest version, by picking it, marked Latest, from the same version list | screen.canvas.version-pick | canvas.set-version |
| feat.chat-canvas.step.close | close the canvas and keep the conversation | screen.canvas.close | canvas.close |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-canvas.work.opens-itself | a request conversation opens its own draft in the canvas when it is opened, with nobody pressing anything | actor.lawyer | canvas.open-request |
| feat.chat-canvas.work.closes-on-leaving | the canvas closes itself whenever the address changes | actor.lawyer | canvas.close |

## 5. Targets
None: no target is written for part-1 this run; part-0-front/goals-duties-cost.md is not in the 2026-10-29 run.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: full, which the PM chose for all four Chat features on 2026-10-29 under q.chat-depth on [features.md](../part-0-front/features.md). Written at medium, this page owes the frame's refusals and the cases where two of its controls disagree. One row above is open: q.chat-three-card-kinds-leave-the-chat, defined on [canvas/00-about.md](canvas/00-about.md), which this page names and does not redefine. Four more questions about the frame's own behaviour sit on the canvas pages that own them rather than here.
