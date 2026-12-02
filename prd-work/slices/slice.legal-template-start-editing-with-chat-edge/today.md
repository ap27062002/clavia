---
slice: slice.legal-template-start-editing-with-chat-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-editchat (Opus 5.5 sub-agent)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-edit-with-chat
---

# Today: Chat beside a deleted template changes nothing and says it was deleted

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/start-editing-with-chat.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| (none filed under this slice id) | n/a | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | gaps.json files this edge rule's rows under slice.legal-template-start-editing-with-chat; this slice holds its build |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | part-3-templates/legal-template/start-editing-with-chat.md | reads | the build implements it | t.01, t.02, t.03, t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/EditWithChatButton.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/EditWithChatPanel.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/templateChat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every API call on a deleted template is refused with "This template was deleted."; nothing changes. | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | fe:clavia/templates/api/_shared.ts "throw new TemplateError('not-found', 'This template was deleted.'" | yes |
| t.02 | The thread still sends the person's message to the deleted template's id, and the reply is the refusal words. | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | fe:clavia/templates/chat/TemplateChatThread.tsx "sendInTemplateChat(threadId, text, beside && !beside.deleted ? beside.id : besideId, files)" | no |
| t.03 | The reply bubble shows the refusal's words in place of an answer. | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | fe:clavia/templates/chat/templateChat.ts "const words = e instanceof TemplateError ? e.message : 'Something went wrong. Nothing was changed. Try again.'" | no |
| t.04 | The template beside the chat says "This template has been deleted." | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | fe:clavia/templates/chat/EditWithChatPanel.tsx "<p className="tc-beside-gone">This template has been deleted.</p>" | not-in-book |
| t.05 | Edit with Chat is not offered on a deleted template. | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | fe:clavia/templates/chat/EditWithChatButton.tsx "if (t.status === 'archived' \|\| t.deleted) return null" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | template fields chatId, editorFile.openedBy, versions[] in data/templates.ts | 1 |
| used-by | grep startEditingWithChat / startReworkingWithChat / sendInTemplateChat in app/src/clavia | 0 |
| history | logActivity calls in api/chat.ts | 0 |
| timer | setTimeout / UNDO_MS in api/chat.ts | 0 |
| shared-code | api/_shared.ts need(), allow(); who.ts can() | 0 |
| copy | makeDraft() copies blocks and fields into a new template | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template | chat-thread | `chatId` | the first message links the chat to the template; a second template in the same chat keeps its own | legal-template.l.conversation | fe:clavia/templates/api/chat.ts "if (chatId && !t.chatId) store().update(id, { chatId })" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02, t.03 | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | the box says "This template was deleted."; the person may still send, and Clavia answers with no context of the deleted template | the box is the normal ask box; every message gets the reply "This template was deleted." and no answer | wrong-fact |
| d.02 | t.04 | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | no words for the panel beside | the panel says "This template has been deleted." | missing-in-book |

## 7. Already true?
Answer: part
- nothing changes from the chat (t.01, t.05); the box words and the answer with no context are not built (d.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.02, t.03: the box is the normal ask box; every message gets the reply "This template was deleted." and no answer (book: the box says "This template was deleted."; the person may still send, and Clavia answers with no context of the deleted template) | no | t.02, t.03 |
| o.02 | t.04: the panel says "This template has been deleted." (book: no words for the panel beside) | no | t.04 |
