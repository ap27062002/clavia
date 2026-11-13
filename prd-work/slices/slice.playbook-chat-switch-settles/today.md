---
slice: slice.playbook-chat-switch-settles
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb624
made_at: 2026-11-13T12:00:00Z
status: draft
slice_kind: bug
---

# Today: switching between two chats on the same playbook address flips between them for ever

The code was read on origin/main caa3f985, before the LB-624 PR.

## 1. The ask
> Reference recording attached

(Atlas LB-624, "UI Issue | Switching between chats facing issues", Aashima Chopra, under LB-619 "Cority |
Identified issues/Enhancements". The recording, 16 s: on "create a playbook for lighthouse industries", a
click on the rail row "create a new playbook for Tyson". The header then reads New chat, the turns stay as
loading bars, and the header and the marked rail row change between the two chats on their own, with no
further click. Both are Build with AI chats, so both open on `/chat/pb-ses-new?case=<case>`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.a-history-row-opens-where-its-conversation-lives.same-playbook-switch | rule-differs | chat-thread.r.a-history-row-opens-where-its-conversation-lives | from one chat to another on the same playbook address, the address flips between the two every 1 to 2 s |

Seeds: chat-thread.r.a-history-row-opens-where-its-conversation-lives (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | part-1-chat/chat-thread/00-about.md | reads | seed; the row is right, the code does not do it | t.01, t.02 |
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | part-1-chat/chat-thread/playbook-thread.md | reads | the chat named by `?case=` is the one opened | t.01 |
| feat.chat-threads.scope.the-list | part-1-chat/feature-chat-threads.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | `onChat` writes the copilot's chat to `?case=`; `Report` calls it; `asked` remounts the copilot on a new `?case=` |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | the home chat's `ReportStart` keeps its callback in a ref and reports on a new id only |
| fe:data/chatCase.ts | n/a | n/a | yes | a playbook conversation's row opens `/chat/pb-ses-<key>?case=<case>` |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | `PlaybookAgentThread` is keyed by the playbook key only, so two chats on one key share one mount |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `onChat` is rebuilt whenever the address changes (it depends on `params` and `pathname`), and `Report`'s effect depends on `onChat`, so a click to chat B makes the copilot still on chat A report A again; that sends `?case=` back to A. The thread then mounts B, whose report sends `?case=` to B, and so on. Seen on localhost: 8 address changes in 20 s with no click. | chat-thread.r.a-history-row-opens-where-its-conversation-lives | fe:clavia/playbooks/PlaybookAgentThread.tsx "}, [id, onChat])" | no |
| t.02 | Between chats on different playbook keys there is no loop: ThreadScreen keys the thread by playbook, so the old copilot is gone before the address changes. | chat-thread.r.a-history-row-opens-where-its-conversation-lives | fe:clavia/chat/ThreadScreen.tsx "<PlaybookAgentThread key={pbId} playbookKey={pbId} />" | yes |

## 5. Bug class
Code error: the book row says a click opens the conversation clicked, and the code fought it. Fix: `Report`
reports once per chat id, holding `onChat` in a ref, as the home chat's `ReportStart` already does. Brothers
looked for: every `useCopilotStatus()` reader that hands its chat id to a callback. `ReportStart`
(ClaviaCopilot.tsx) already holds its callback in a ref; the request and ask screens read the id for their
own header only. None other.
