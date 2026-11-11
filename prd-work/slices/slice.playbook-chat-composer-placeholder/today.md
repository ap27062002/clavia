---
slice: slice.playbook-chat-composer-placeholder
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb563
made_at: 2026-11-11T13:00:00Z
status: draft
slice_kind: bug
---

# Today: Edit with chat's box asks "Ask Clavia to change this playbook…"

The code was read on origin/main 050364cf; the quotes are on the PR branch.

## 1. The ask
> I want to say that geeeting message should be 'Write a message...' instead of 'Ask clavia to change this playbook...'

(Atlas LB-563, Nishtha Sharma, in a comment. The first LB-563 PR, #464, changed New Chat's box, because the
ticket's two screenshots could not be opened.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-chat.composer.write-a-message | rule-differs | screen.playbook-chat.composer | Edit with chat's box asks "Ask Clavia to change this playbook…" |

Seeds: screen.playbook-chat.composer, screen.playbook-chat.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-chat.composer | screens/part-2-playbooks.md | changes | seed; the row says Write a message… for a playbook's existing chat | t.01, t.02 |
| screen.playbook-chat | screens/part-2-playbooks.md | changes | seed; its code quote names the new placeholder | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | gives the copilot and its dock the box's placeholder |
| fe:clavia/chat/chatStart.ts | n/a | n/a | yes | `CONVERSATION_PLACEHOLDER`, Write a message… |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | draws the host's placeholder when it is not New Chat |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A playbook's existing chat gives its box Write a message…; Build with AI's new chat keeps Describe the playbook you need…. | screen.playbook-chat.composer | fe:clavia/playbooks/PlaybookAgentThread.tsx "placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER}" | yes |
| t.02 | CONVERSATION_PLACEHOLDER is Write a message…. | screen.playbook-chat.composer | fe:clavia/chat/chatStart.ts "export const CONVERSATION_PLACEHOLDER = 'Write a message…'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the box stores nothing | 0 |
| used-by | grep for "change this playbook" in app/src | 2, both in PlaybookAgentThread.tsx |
| history | the placeholder writes no history row | 0 |
| timer | none | 0 |
| shared-code | CONVERSATION_PLACEHOLDER is already shared with CopilotDock | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main Edit with chat's box asked "Ask Clavia to change this playbook…". The book row only copied the code's words, so it is a book error; the row now says Write a message….

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
