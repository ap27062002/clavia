---
slice: slice.legal-template-edit-with-chat-land-the-change-edge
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

# Today: Clavia changes a template at once, even while it is open in Word

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/edit-with-chat-land-the-change.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| (none filed under this slice id) | n/a | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply; legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | gaps.json files these rows under slice.legal-template-edit-with-chat-land-the-change |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.01 |
| legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A small change ends "Saved in the draft, not yet published." for an Editor as for anyone; an after-drafting reply to an Editor ends naming who publishes. | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | fe:clavia/templates/api/chat.ts "afterDrafting && editor ? 'It is a draft, and the owner or a Legal Admin can publish it.' : 'Saved in the draft, not yet published.'" | yes |
| t.02 | When someone has the Word file open, the reply adds that the change is synced into it. | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | fe:clavia/templates/api/chat.ts "` It is synced into the Word file ${nameList(open.map((u) => personName(store(), u)))} has open.`" | yes |
| t.03 | The change is made at once; nothing waits for Word to close. | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | fe:clavia/templates/api/chat.ts "// Word mode does not stop the chat: it is how content changes in Clavia" | yes |
| t.04 | No code keeps a Word user's words in a paragraph they are changing; Word is not really connected (in-memory). | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | no |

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
| d.01 | t.04 | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | a paragraph the person is changing in Word at that moment keeps their words | no live Word session; the sync is a sentence in the reply | missing-in-book |

## 7. Already true?
Answer: part
- reply endings and the at-once change are built (t.01 to t.03); real Word sync is not (t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.04: no live Word session; the sync is a sentence in the reply (book: a paragraph the person is changing in Word at that moment keeps their words) | no | t.04 |
