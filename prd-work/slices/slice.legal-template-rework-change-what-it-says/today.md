---
slice: slice.legal-template-rework-change-what-it-says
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

# Today: Clavia reworks a kept template's clauses, law, side or form

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/rework-change-what-it-says.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.rework-change-what-it-says | missing-action | legal-template.rework-change-what-it-says | not built: no case has a path in the canned engine |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.rework-change-what-it-says.r.case-precedent-plus-changes, legal-template.rework-change-what-it-says.r.case-change-clauses, legal-template.rework-change-what-it-says.r.case-health-check and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.rework-change-what-it-says.r.case-precedent-plus-changes | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | t.03 |
| legal-template.rework-change-what-it-says.r.case-change-clauses | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | t.01 |
| legal-template.rework-change-what-it-says.r.case-health-check | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | t.02 |
| legal-template.rework-change-what-it-says.r.case-change-in-the-law | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | n/a: see section 4 |
| legal-template.rework-change-what-it-says.r.case-side-flipped | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | n/a: see section 4 |
| legal-template.rework-change-what-it-says.r.case-short-or-long-form | part-3-templates/legal-template/rework-change-what-it-says.md | reads | the build implements it | n/a: see section 4 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The rework turn knows only add a clause, what's missing, another country, translate and variant; the SCOPE pattern has no words for cases 7 and 9 to 13. | legal-template.rework-change-what-it-says.r.case-change-clauses | fe:clavia/templates/api/chat.ts "const SCOPE = /" | no |
| t.02 | Such an ask falls to the small-edit turn: a reword of one named section, or "I couldn't tell what to change". | legal-template.rework-change-what-it-says.r.case-health-check | fe:clavia/templates/api/chat.ts "I couldn't tell what to change. Say which clause or field, and what it should say." | no |
| t.03 | Its rework start and landing (version, Saved line) exist and would be reused. | legal-template.rework-change-what-it-says.r.case-precedent-plus-changes | fe:clavia/templates/api/chat.ts "export async function startReworkingWithChat(id: string, askText: string, chatId?: string): Promise<ChatTurn> {" | yes |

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
| d.01 | t.01, t.02 | legal-template.rework-change-what-it-says.r.case-precedent-plus-changes | cases 7, 9, 10, 11, 12, 13 each run as the page says | no path for any of them | missing-in-book |

## 7. Already true?
Answer: no
- no case has a path (t.01, t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.01, t.02: no path for any of them (book: cases 7, 9, 10, 11, 12, 13 each run as the page says) | no | t.01, t.02 |
