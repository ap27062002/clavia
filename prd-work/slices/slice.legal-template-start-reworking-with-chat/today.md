---
slice: slice.legal-template-start-reworking-with-chat
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-editchat (Opus 5.5 sub-agent)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-rework-with-chat
---

# Today: Clavia can rework a template's scope from its conversation

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/start-reworking-with-chat.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-reworking-with-chat | missing-action | legal-template.start-reworking-with-chat | built in reworkTurn() and reworkAnswer() |
| missing-action:legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | missing-action | legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | filed here; edge rule, recorded in slice.legal-template-start-reworking-with-chat-edge |
| missing-action:legal-template.rework-with-chat.r.while-someone-has-it-open-in-word | missing-action | legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | old id of the row above |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft, legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.01, t.02 |
| legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.12 |
| legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.11 |
| legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.10 |
| legal-template.start-reworking-with-chat.r.ask-add-a-clause | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.03, t.04 |
| legal-template.start-reworking-with-chat.r.ask-another-jurisdiction | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.05, t.06 |
| legal-template.start-reworking-with-chat.r.ask-whats-missing | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.09 |
| legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | part-3-templates/legal-template/start-reworking-with-chat.md | reads | the build implements it | t.07, t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A change of scope is found by word patterns and routed to the rework turn. | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six | fe:clavia/templates/api/chat.ts "const turn = files.length && !neverDoes(t, said) ? fileWordingTurn(r, t, said, files) : SCOPE.test(said) ? reworkTurn(r, t, said) : editTurn(r, t, said)" | yes |
| t.02 | The research steps are canned ("Read 3 market samples"); no Where should I look? card is asked. | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six | fe:clavia/templates/api/chat.ts "step('think', 'Worked out the case', 'a change of scope')" | no |
| t.03 | Add a clause posts a plan and asks what the clause should say. | legal-template.start-reworking-with-chat.r.ask-add-a-clause | fe:clavia/templates/api/chat.ts "question: `What should the ${topic} clause say?`" | yes |
| t.04 | The new clause goes before Governing law or Signatures. | legal-template.start-reworking-with-chat.r.ask-add-a-clause | fe:clavia/templates/api/chat.ts "let at = x.blocks.findIndex((b) => 'h' in b && /governing law\|signature/i.test(b.h))" | yes |
| t.05 | Another country asks new or change first. | legal-template.start-reworking-with-chat.r.ask-another-jurisdiction | fe:clavia/templates/api/chat.ts "question: `Make a new template for ${place}, or change this one?`" | yes |
| t.06 | Change this one ends with "Check with local counsel". | legal-template.start-reworking-with-chat.r.ask-another-jurisdiction | fe:clavia/templates/api/chat.ts "Check with local counsel in ${place}." | yes |
| t.07 | Translate asks new or change, and a bilingual one asks which language wins. | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | fe:clavia/templates/api/chat.ts "question: 'Which language wins if the two differ?'" | yes |
| t.08 | The translation is canned and says it is not certified. | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | fe:clavia/templates/api/chat.ts "This is my translation, not a certified one; have a lawyer fluent in ${lang} check it." | yes |
| t.09 | What's missing lists sections and changes nothing. | legal-template.start-reworking-with-chat.r.ask-whats-missing | fe:clavia/templates/api/chat.ts "Nothing is changed; pick one below to add it." | yes |
| t.10 | A new template is made at once as a draft in this chat (makeDraft), not by Describe in a new chat, and is offered to everyone. | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation | fe:clavia/templates/api/chat.ts "if (a === 'A new template') {" | no |
| t.11 | The rework never writes owner, share list or status. | legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move | fe:clavia/templates/api/chat.ts "let at = x.blocks.findIndex((b) => 'h' in b && /governing law\|signature/i.test(b.h))" | yes |
| t.12 | Startable by the API on its own, with the same archived and who-may refusals. | legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft | fe:clavia/templates/api/chat.ts "export async function startReworkingWithChat(id: string, askText: string, chatId?: string): Promise<ChatTurn> {" | yes |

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
| d.01 | t.10 | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation | run Describe in a new chat, opened from this one; offer "A new template" only to a Legal role | makes the draft at once in this chat; offers it to every sender | wrong-fact |
| d.02 | t.02 | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six | ask Where should I look? when sources are not clear; read real sources | canned steps; no Where should I look? card | missing-in-book |

## 7. Already true?
Answer: part
- the four asks and their cards are built (t.03 to t.09, t.11); the new-template path and real research are not (d.01, d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.10: makes the draft at once in this chat; offers it to every sender (book: run Describe in a new chat, opened from this one; offer "A new template" only to a Legal role) | no | t.10 |
| o.02 | t.02: canned steps; no Where should I look? card (book: ask Where should I look? when sources are not clear; read real sources) | no | t.02 |
