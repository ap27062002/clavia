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
| feat.chat-threads.scope.the-list | in | the rail's History: one list of the person's conversations with the agent, newest last message first, each row the conversation's name, with Pinned above it | it is the only way back into a conversation once you have left it. The PM asked on 2026-10-31 for the newest first and for parity with the enterprise chat (chat-thread.r.newest-first); since then this store's conversations are not in it (chat-thread.r.history-lists-only-the-agents-conversations) | fe:clavia/Shell.tsx "aria-expanded={historyOpen}" |
| feat.chat-threads.scope.rename | in | renaming a conversation in the Rename Chat dialog, saved by Update or Enter, abandoned by Cancel, the ×, Escape or a click outside, and a blank name refused | the name a turn's first message produced is cut at 38 characters and is often not what the conversation turned out to be about | fe:clavia/chat/RenameChatDialog.tsx "if (e.key === 'Enter') void save()" |
| feat.chat-threads.scope.delete | in | deleting a conversation, with nothing asked first | it is one of the two menu items that does anything, and it cannot be taken back | fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads:" |
| feat.chat-threads.scope.nothing-survives | in | that the list is gone on reload, so there is nothing to find tomorrow | a feature whose whole job is finding something again, on a surface that keeps nothing, is the sharpest case for q.chat-is-not-stored | fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {" |
| feat.chat-threads.scope.delete-does-not-stick | in | that deleting one of the five conversations the app starts with brings it back on the next reload | a delete that undoes itself is worse than one that refuses, and chat-thread.remove.r.a-seeded-conversation-comes-back carries it | fe:clavia/chat/chatStore.ts "seed:" |
| feat.chat-threads.scope.age | in | how old a conversation is: the History page says it short (Just now, 21m ago), and the rail says nothing | the field this store's rows carried is a written-out word, not a time (chat-thread.r.meta-is-the-word-now-for-ever), and those rows are no longer listed; the agent's rows take their age from the platform (chat-thread.r.a-chats-age-is-said-short) | fe:clavia/history/chatAge.ts "return isJustNow(at, now) ? 'Just now' : `${chatAgeDistance(at, now)} ago`" |
| feat.chat-threads.scope.pin-unread-archive | unknown (q.chat-thread-has-no-pin-unread-or-archive) | Pin, Mark as unread and Archive on a conversation | all three appear in two menus, all three only show a message, and the conversation's own shape has no field for any of them, so none can be written as working today | fe:clavia/chat/types.ts "id: string" · fe:clavia/chat/types.ts "messages: Message[]" |
| feat.chat-threads.scope.into-a-project | out | putting a conversation into a project | the PM dropped it on 2026-10-29: no menu offers it in any wording until the Projects part is written. It was offered from three menus in two wordings and all three only showed a message, so nothing is lost by taking it out. The name menu's Add to project went on 2026-11-04 (LB-354); Move to project is still offered from the More menu and a reply's menu | pm:answers.md "drop it everywhere until the Projects part is written" · fe:clavia/chat/ThreadScreen.tsx "Move to project" |
| feat.chat-threads.scope.see-all | in | the History page behind the See All beside History: search, four sorts, Pinned and Recents, and each row's Rename and Delete | the PM chose on 2026-10-29 that a screen is built and handed its design to the developers, and on 2026-10-31 asked that See All open it as the enterprise chat's does (chat-thread.r.see-all-opens-the-history-page). Since that day it is built | pm:answers.md "a History screen is built, and its design is the developers' call" · pm:request-2026-10-31-chat-history-chargepoint-parity.md "clicking on see all, the history page should open just like chargepoint" · fe:clavia/Shell.tsx "onClick={() => navigate('/history')}" |
| feat.chat-threads.scope.share | in | sharing a conversation kept on the platform (a `service_hub_case`) with somebody else through Share Chat, its three roles, and who the chat's address opens for at all — restricted to the owner and the people they let in (chat-thread.r.only-the-starter-may-read-it), a chat-store conversation never has anyone to share with, so this row is about the other kind | was out of scope until dec.2026-10-31.chat-sharing-follows-the-enterprise-chat: a plain conversation of the chat store (this feature's own `nothing-survives` row) still has no Share, no second reader and no address anybody else can open, so that half is unchanged; the half that is a platform case now shares, and only opens for who it is shared with | fe:clavia/chat/ThreadScreen.tsx "ShareButton key={chatCase.caseId} caseId={chatCase.caseId}" · fe:data/chatShare.ts "A chat is one `service_hub_case`. Who may open it is the case's role mappings" |
| feat.chat-threads.scope.presence | in | the strip in the header where people reading the conversation would appear | the choice is open and the developers hold it: on 2026-10-29 the PM handed them whether the slot is removed, shows who is reading, or shows the answering agent. So this book records that the slot is reserved and draws nothing, and must not say what it will do | pm:answers.md "whether the reserved slot is removed, shows who is reading, or shows the answering agent" · fe:clavia/chat/ThreadScreen.tsx "presence" |
| feat.chat-threads.scope.files | out | the conversation's own files | out of scope: the menu item only ever says there are none, and file storage is not in this book yet | fe:clavia/chat/ThreadScreen.tsx "View files" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-threads.step.find | open History in the rail and pick the conversation, or open See All and find it on the History page | screen.rail.recent-item | n/a: opening a conversation reads it and writes nothing |
| feat.chat-threads.step.rename-from-menu | choose Rename from the conversation's title menu | screen.title.rename | n/a: it opens the Rename Chat dialog and writes nothing yet |
| feat.chat-threads.step.rename | type the new name and press Update, or Enter | screen.rename-chat.update | chat-thread.rename |
| feat.chat-threads.step.delete | delete the conversation | screen.title.delete | chat-thread.remove |

## 4. Work with no screen
None: no timer, program or outside system touches the list of conversations. Five conversations are put there when the app starts and chat-thread.seed is how they arrive, from the pages that make them.

## 5. Targets
None: no target is written for part-1 this run; part-0-front/goals-duties-cost.md is not in the 2026-10-29 run.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: the PM chose full for every Chat feature on 2026-10-29, under q.chat-depth on [features.md](../part-0-front/features.md). Written at medium, this page owes its refusals and its edge cases. One row above still waits on a question: q.chat-thread-has-no-pin-unread-or-archive, on [chat-thread/00-about.md](chat-thread/00-about.md). The See All row came off that list as **in** when the PM chose to have the History screen built, which is the opposite of what its default would have given; putting a conversation into a project came off as **out**; and the presence slot is in, with what it does handed to the developers.
