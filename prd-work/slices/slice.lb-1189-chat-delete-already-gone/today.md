---
slice: slice.lb-1189-chat-delete-already-gone
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-26/inventory.json
reader: today-reader-lb1189
made_at: 2026-11-30T14:40:00Z
status: draft
slice_kind: bug
---

# Today: a delete of a chat that is already gone

The code was read on origin/main 010d8f8d2, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.deleting-a-listed-chat-is-for-ever.lb-1189 | rule-differs | chat-thread.r.deleting-a-listed-chat-is-for-ever | a delete of a chat another tab already deleted shows the platform's raw failure line (an internal URL and a request id), because neither delete path reads the chat again and neither reads the lists again or leaves the conversation (Atlas LB-1189) |

Seeds given to find_touched.py: chat-thread.r.deleting-a-listed-chat-is-for-ever (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.deleting-a-listed-chat-is-for-ever | part-1-chat/chat-thread/00-about.md | changes | the seed and the gap row; its sentence gains the already-gone ending and the same question for the open conversation's own title-menu Delete, and its sources gain the lines this slice writes | t.01, t.02, t.04 |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing of the seed rule; no field, state or link of it changes | n/a: no field or state of the conversation is changed |
| screen.delete-chat.confirm | screens/part-1-chat.md | changes | added by reader: the one control that starts this delete, on both paths; its action cell gains the already-gone line and the leaving | t.01, t.02 |
| feat.chat-threads.scope.delete | part-1-chat/feature-chat-threads.md | reads | added by reader: the home feature of the gap row (the action `chat-thread.remove` names it); the feature row is not changed | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/history/chatRowActions.tsx | n/a | n/a | yes | added by reader: the rail's and the History page's row menus; the row menu's Delete and its failure line are here, and the change is made here |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | added by reader: the open conversation's header controls, including its title-menu Delete and its own dialog; the change is made here |
| fe:data/chatCase.ts | n/a | n/a | yes | added by reader: the case actions, the lists' re-read and the case lookup the read is built on; the new read and the new words are here |
| fe:data/chatCaseGone.test.ts | n/a | n/a | yes | added by reader: the new test of that read, beside chatCase.test.ts |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the rail's one row menu, and the onGone that moves the screen off the open conversation |
| fe:clavia/history/HistoryScreen.tsx | n/a | n/a | yes | added by reader: the History page's row menu, which passes no onGone, so a delete there leaves the page where it stands |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: the header that mounts useCaseControls, and the onGone a playbook's chat passes it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The row menu's Delete, used by the rail and the History page, captures the id when the question is confirmed; a failure then reads that chat again and, when the read lands and finds no case, says This chat is already gone. in place of the platform's sentence, reads the lists again and runs the row menu's onGone so the screen leaves the conversation. | chat-thread.r.deleting-a-listed-chat-is-for-ever | fe:clavia/history/chatRowActions.tsx "if (!(await isGone(caseId))) return undefined" · fe:clavia/history/chatRowActions.tsx "return CHAT_ALREADY_GONE" · fe:clavia/history/chatRowActions.tsx "const caseId = deleting.caseId" | yes |
| t.02 | The open conversation's header title-menu Delete — the playbook, request and home chats, which all take their controls from useCaseControls — says the same line, reads the lists again and runs its onGone, and only one line is said per ending. | chat-thread.r.deleting-a-listed-chat-is-for-ever | fe:clavia/chat/caseControls.tsx "if (!(await isGone(caseId))) return undefined" · fe:clavia/chat/caseControls.tsx "return CHAT_ALREADY_GONE" · fe:clavia/chat/caseControls.tsx "const said = whenFailed ? await whenFailed() : undefined" | yes |
| t.03 | The read is a call of its own keyed on the id it is given — the copilot lookup of that one case, not the state-driven useChatCase read whose record the Delete question's own close leaves empty — and it says gone only when the read lands and finds no case; a read that fails, or one that answers a case, says not gone, so a real refusal keeps the platform's own sentence. | chat-thread.r.deleting-a-listed-chat-is-for-ever | fe:data/chatCase.ts "return caseIsGone(answer)" · fe:data/chatCase.ts "export function caseIsGone(answer: unknown): boolean {" · fe:data/chatCase.ts "if (!automationId) return false" | yes |
| t.04 | Before this slice, both delete paths ended in the one failure line and nothing else: the platform's own sentence when the call said no, with no second read of the chat, no read of the lists again and no move off the conversation. | chat-thread.r.deleting-a-listed-chat-is-for-ever | fe:clavia/history/chatRowActions.tsx "'This chat could not be deleted.'," · fe:clavia/chat/caseControls.tsx "'This chat could not be deleted.'," | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the seed rule names no automation, so touched.json holds no id path; no record of this change carries an id a delete would leave behind, and nothing new is stored | 0 |
| used-by | grep app/src for `useChatRowMenu` and `useCaseControls`: the row menu is used by Shell.tsx (the rail, withPin) and HistoryScreen.tsx (the page), and the header controls by CaseChatHeader.tsx, which AssistantScreen.tsx and PlaybookAgentThread.tsx mount; all get the same ending, and none needed a change of its own | 1 |
| history | the change writes no history row: the delete is the platform case's own write, and the new words are said on screen only | 0 |
| timer | nothing runs on a timer; the read happens once, in the failure of a delete a person pressed | 0 |
| shared-code | `useRereadCaseLists` is the one re-read every chat write already calls; this change calls it and adds no second one | 1 |
| copy | grep app/src for "already gone" on a chat: no copy or clone carries a conversation, so no copy of one reaches this ending | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | chat-thread.remove | screen.rail.row-delete, screen.history-screen.row-delete, screen.title.delete | n/a: no stored id; the menus are drawn from the open case | the same ending must be said from every mount (the rail, the History page, the home chat's header, a playbook's chat header), or one keeps the raw platform sentence | chat-thread.r.deleting-a-listed-chat-is-for-ever | fe:clavia/Shell.tsx "const rowMenu = useChatRowMenu({ withPin: true, onGone: (caseId) => caseId === openCase && navigate('/') })" · fe:clavia/history/HistoryScreen.tsx "const menu = useChatRowMenu()" |
| h.02 | shared-code | chat-thread.remove | the rail's and the History page's lists, and the playbook's kept chat id | n/a: the lists are query caches, the kept id is a playbook's own field | a delete that failed and is not read again leaves the stale row on screen; the lists are read again here, and the platform case's own write already clears a playbook's kept chat id (`forgetChatEverywhere`) | chat-thread.r.the-lists-are-read-again | fe:data/chatCase.ts "const list = byType[CASE_AUTOMATION.list]" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | chat-thread.r.deleting-a-listed-chat-is-for-ever | before this slice the rule held the happy path alone — delete the case, say Chat deleted., read every list again, move to New Chat when the rail's open conversation went — under status today with decision none, and said nothing about a delete that comes back because the chat is already gone | on a chat another tab had deleted, the failure line was shown as it came: the platform's own wrapper sentence, with an internal URL and a request id, and the stale row stayed until some later read | missing-in-book |

d.01 is a code error the book was right to leave out of its sources but wrong to leave out of its sentence: the rule's own words covered only an ending that went through, and the code had no second ending at all. The
rule's sentence now carries the already-gone ending, decided by
dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so, so the count of endings is written down rather
than inferred from a failure line.

## 7. Already true?
Answer: no
- t.01 and t.02: before this slice neither delete path read the chat again, so the platform's raw sentence reached the screen and the stale row stayed.
- t.04: the only failure line the code held was This chat could not be deleted.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the book now settles it (the words, the re-read and the leaving), and nothing stored, sent or deleted changes; dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so is a two-way door.
