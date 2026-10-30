---
id: feat.chat-threads
kind: feature
title: Your conversations
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer]
---

# Your conversations

## 1. Job
When I have asked Clavia about six different matters this week, I want to find the conversation I had about one of them and give it a name I will recognise, so I can pick the thread back up instead of starting again.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-threads.scope.the-list | in | the rail's History, newest first, each row the conversation's name | it is the only way back into a conversation once you have left it | fe:clavia/Shell.tsx:95 "aria-expanded={historyOpen}" |
| feat.chat-threads.scope.rename | in | renaming a conversation, saved by Enter or by clicking away, abandoned by Escape, and a blank name refused | the name a turn's first message produced is cut at 38 characters and is often not what the conversation turned out to be about | fe:clavia/chat/ThreadScreen.tsx:257 "onKeyDown={(e) => {" |
| feat.chat-threads.scope.delete | in | deleting a conversation, with nothing asked first | it is one of the two menu items that does anything, and it cannot be taken back | fe:clavia/chat/chatStore.ts:309 "remove: (threadId) => set((s) => ({ threads:" |
| feat.chat-threads.scope.nothing-survives | in | that the list is gone on reload, so there is nothing to find tomorrow | a feature whose whole job is finding something again, on a surface that keeps nothing, is the sharpest case for q.chat-is-not-stored | fe:clavia/chat/chatStore.ts:62 "export const useChatStore = create<ChatStore>((set, get) => {" |
| feat.chat-threads.scope.delete-does-not-stick | in | that deleting one of the five conversations the app starts with brings it back on the next reload | a delete that undoes itself is worse than one that refuses, and chat-thread.remove.r.a-seeded-conversation-comes-back carries it | fe:clavia/chat/chatStore.ts:254 "seed:" |
| feat.chat-threads.scope.age | in | that the rail cannot say how old a conversation is | the field the rail reads is a written-out word, not a time, and every conversation this app makes sets it to the word now and never changes it, which is chat-thread.r.meta-is-the-word-now-for-ever | fe:clavia/chat/types.ts:84 "How long ago, as the rail shows it" |
| feat.chat-threads.scope.pin-unread-archive | unknown (q.chat-thread-has-no-pin-unread-or-archive) | Pin, Mark as unread and Archive on a conversation | all three appear in two menus, all three only show a message, and the conversation's own shape has no field for any of them, so none can be written as working today | fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/types.ts:86 "messages: Message[]" |
| feat.chat-threads.scope.into-a-project | out | putting a conversation into a project | the PM dropped it on 2026-10-29: no menu offers it in any wording until the Projects part is written. It was offered from three menus in two wordings and all three only showed a message, so nothing is lost by taking it out | pm:answers.md:62 "drop it everywhere until the Projects part is written" · fe:clavia/chat/ThreadScreen.tsx:285 "Add to project" |
| feat.chat-threads.scope.see-all | in | a History screen behind the See All beside History | the PM chose on 2026-10-29 that a screen is built, and nothing more: the answer settles that one exists and hands its design to the developers. So the screen is owed and its shape is theirs, and this book must not say what is on it. Today the button carries no click handler at all | pm:answers.md:63 "a History screen is built, and its design is the developers' call" · fe:clavia/Shell.tsx:100 "See All" |
| feat.chat-threads.scope.share | out | sharing a conversation with somebody else | out of scope: the control only shows a message saying it comes later, and there is no second reader to share with while nothing is stored | fe:clavia/chat/ThreadScreen.tsx:371 "Share" |
| feat.chat-threads.scope.presence | in | the strip in the header where people reading the conversation would appear | the choice is open and the developers hold it: on 2026-10-29 the PM handed them whether the slot is removed, shows who is reading, or shows the answering agent. So this book records that the slot is reserved and draws nothing, and must not say what it will do | pm:answers.md:60 "whether the reserved slot is removed, shows who is reading, or shows the answering agent" · fe:clavia/chat/ThreadScreen.tsx:358 "presence" |
| feat.chat-threads.scope.files | out | the conversation's own files | out of scope: the menu item only ever says there are none, and file storage is not in this book yet | fe:clavia/chat/ThreadScreen.tsx:395 "View files" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-threads.step.find | open History in the rail and pick the conversation | screen.rail.history-item | n/a: opening a conversation reads it and writes nothing |
| feat.chat-threads.step.rename-from-menu | choose Rename from the conversation's title menu | screen.title.rename | n/a: it turns the title into a box and writes nothing yet |
| feat.chat-threads.step.rename | type the new name and press Enter, or click away | screen.thread-rename.commit | chat-thread.rename |
| feat.chat-threads.step.delete | delete the conversation | screen.title.delete | chat-thread.remove |

## 4. Work with no screen
None: no timer, program or outside system touches the list of conversations. Five conversations are put there when the app starts and chat-thread.seed is how they arrive, from the pages that make them.

## 5. Targets
None: no target is written for part-1 this run; part-0-front/goals-duties-cost.md is not in the 2026-10-29 run.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: the PM chose full for every Chat feature on 2026-10-29, under q.chat-depth on [features.md](../part-0-front/features.md). Written at medium, this page owes its refusals and its edge cases. One row above still waits on a question: q.chat-thread-has-no-pin-unread-or-archive, on [chat-thread/00-about.md](chat-thread/00-about.md). The See All row came off that list as **in** when the PM chose to have the History screen built, which is the opposite of what its default would have given; putting a conversation into a project came off as **out**; and the presence slot is in, with what it does handed to the developers.
