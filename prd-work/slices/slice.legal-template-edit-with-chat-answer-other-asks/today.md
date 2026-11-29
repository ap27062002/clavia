---
slice: slice.legal-template-edit-with-chat-answer-other-asks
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

# Today: Clavia answers questions, undo and unclear asks in a template's chat

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/edit-with-chat-answer-other-asks.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.edit-with-chat-answer-other-asks | missing-action | legal-template.edit-with-chat-answer-other-asks | built in editTurn(), undo(), fileWordingTurn() |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes, legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.01, t.02, t.03 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.04 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.05 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.06 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-undo | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.07, t.08 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.09 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.10 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.11 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.12, t.13 |
| legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | reads | the build implements it | t.14 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chatGaps.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Type and Jurisdiction are set from the chat with "Type set to …" replies. | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | fe:clavia/templates/api/chat.ts "return { text: `Type set to ${typeLabel(ty)}.`, section: 'Type' }" | yes |
| t.02 | A new Language first asks translate, bilingual or only the label. | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | fe:clavia/templates/api/chat.ts "question: `The wording is in ${t.language \|\| 'English'}. Translate it into ${lang}, make it bilingual, or only change the label?`" | yes |
| t.03 | Placeholder Style is named in a comment but has no path in the chat. | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | fe:clavia/templates/api/chat.ts "// set a detail (Type, Language as label, Jurisdiction, Placeholder style)" | no |
| t.04 | Several changes in one message are each made, one line each. | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes | fe:clavia/templates/api/chat.ts "// several changes in one message (edit-with-chat-answer-other-asks.r.ask-several-changes)" | yes |
| t.05 | A question is answered with the place lit; nothing changes. | legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template | fe:clavia/templates/api/chat.ts "// a question: answered, nothing changes (edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template)" | yes |
| t.06 | A file's clause is taken and its deal values become fields. | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording | fe:clavia/templates/api/chat.ts "// the file's deal values become fields (conv.template-drafting.r.never-keeps-deal-values)" | yes |
| t.07 | Undo puts back Clavia's last change. | legal-template.edit-with-chat-answer-other-asks.r.ask-undo | fe:clavia/templates/api/chat.ts "return landed(undefined, need(t.id), `Put back ${last.section} as it was.`)" | yes |
| t.08 | Undo asks whose words stay when someone changed it since. | legal-template.edit-with-chat-answer-other-asks.r.ask-undo | fe:clavia/templates/api/chat.ts "question: `${who} changed ${last.section} since. Which should stay?`" | yes |
| t.09 | An unclear place asks "Which section do you mean?". | legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field | fe:clavia/templates/api/chat.ts "question: 'Which section do you mean?'" | yes |
| t.10 | Make a document gets the Use Template words. | legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document | fe:clavia/templates/api/chat.ts "This chat changes the template. To make a document from it, use Use Template once it's published." | yes |
| t.11 | An unrelated ask gets "start a new chat". | legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated | fe:clavia/templates/api/chat.ts "text: `This chat changes the ${t.name} template. For that, start a new chat.`" | yes |
| t.12 | Publish and the other managing asks get who-can words. | legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does | fe:clavia/templates/api/chat.ts "return manager ? 'Use Publish above the template when it reads right.'" | yes |
| t.13 | Approval gets "Templates have no approval step yet.", words the book does not list. | legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does | fe:clavia/templates/api/chat.ts "return 'Templates have no approval step yet.'" | not-in-book |
| t.14 | Not understood changes nothing and replies the book's words with suggestions. | legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood | fe:clavia/templates/api/chat.ts "I couldn't tell what to change. Say which clause or field, and what it should say." | yes |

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
| d.01 | t.03 | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | Placeholder Style can be changed from the chat | no path; the ask falls to not understood | wrong-fact |
| d.02 | t.13 | legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does | approval gets who can do it and where | "Templates have no approval step yet." | missing-in-book |

## 7. Already true?
Answer: part
- nine of ten asks have their path and words (t.01, t.02, t.04 to t.14); Placeholder Style does not (d.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.03: no path; the ask falls to not understood (book: Placeholder Style can be changed from the chat) | no | t.03 |
| o.02 | t.13: "Templates have no approval step yet." (book: approval gets who can do it and where) | no | t.13 |
