---
slice: slice.legal-template-start-editing-with-chat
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

# Today: People allowed to can send a change in a template's conversation

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/start-editing-with-chat.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-editing-with-chat | missing-action | legal-template.start-editing-with-chat | the server check and the Commenter box are in the in-memory API and the thread |
| missing-action:legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | missing-action | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | filed here by gaps.json; built and recorded in slice.legal-template-start-editing-with-chat-edge |
| missing-action:legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change | missing-action | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | old id of the row above; same |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.start-editing-with-chat.r.who-may-send, legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-editing-with-chat.r.who-may-send | part-3-templates/legal-template/start-editing-with-chat.md | reads | the build implements it | t.01, t.02, t.05 |
| legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | part-3-templates/legal-template/start-editing-with-chat.md | reads | the build implements it | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/EditWithChatButton.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/who.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every send checks the may-change test and refuses anyone else with the Commenter words; nothing changes. | legal-template.start-editing-with-chat.r.who-may-send | fe:clavia/templates/api/chat.ts "if (!can('edit-with-chat', t, viewerNow())) throw new TemplateError('not-allowed', 'You can comment on this template but not change it.'" | yes |
| t.02 | The may-change test is the who.ts "change" test (owner, Legal Admin, Editor). | legal-template.start-editing-with-chat.r.who-may-send | fe:clavia/templates/who.ts "case 'edit-with-chat':" | yes |
| t.03 | A Commenter sees the conversation with a closed box that says the Commenter words. | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | fe:clavia/templates/chat/TemplateChatThread.tsx "dock = <Shut>You can comment on this template but not change it.</Shut>" | yes |
| t.04 | A Commenter gets the Edit with Chat button only once the template has a conversation to read. | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | fe:clavia/templates/chat/EditWithChatButton.tsx "const reads = !sends && shareRoleOf(t, viewer.person) === 'commenter' && !!t.chatId" | not-in-book |
| t.05 | The check runs in the browser's in-memory API only; there is no server yet. | legal-template.start-editing-with-chat.r.who-may-send | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | no |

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
| d.01 | t.04 | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | a Commenter reads the conversation | no button for a Commenter while no conversation exists | missing-in-book |
| d.02 | t.05 | legal-template.start-editing-with-chat.r.who-may-send | a call made without the screen is refused at the server | refused in the in-memory API; no server automation yet | missing-in-book |

## 7. Already true?
Answer: part
- the screen and the in-memory refusal are built (t.01 to t.03); the server check is not (t.05).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.04: no button for a Commenter while no conversation exists (book: a Commenter reads the conversation) | no | t.04 |
| o.02 | t.05: refused in the in-memory API; no server automation yet (book: a call made without the screen is refused at the server) | no | t.05 |
