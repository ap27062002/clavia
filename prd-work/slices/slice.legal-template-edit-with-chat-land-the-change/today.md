---
slice: slice.legal-template-edit-with-chat-land-the-change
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

# Today: Clavia's change lands in the template beside the chat as a new version

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/edit-with-chat-land-the-change.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.edit-with-chat-land-the-change | missing-action | legal-template.edit-with-chat-land-the-change | built in the in-memory API (landed(), saveClaviaVersion()) |
| missing-action:legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | missing-action | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | filed here; edge rule, recorded in slice.legal-template-edit-with-chat-land-the-change-edge |
| missing-action:legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | missing-action | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | filed here; edge rule, recorded in the -edge slice |
| missing-action:legal-template.edit-with-chat.r.the-ending-of-an-editors-reply | missing-action | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | old id of the row above |
| missing-action:legal-template.edit-with-chat.r.while-someone-has-it-open-in-word | missing-action | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | old id of the row above |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.01 |
| legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.02, t.04, t.12 |
| legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.03, t.05, t.11, t.13 |
| legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | n/a: see section 4 |
| legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.07 |
| legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.08 |
| legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.06 |
| legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.10 |
| legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the build implements it | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/EditWithChatPanel.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A send goes to the template beside the chat, else the chat's first template. | legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | fe:clavia/templates/api/chat.ts "const target = besideId ?? r?.made[0]" | yes |
| t.02 | Each change saves a new version marked made by Clavia. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/api/chat.ts "x.versions.push({ number: next, madeBy: 'clavia'" | yes |
| t.03 | Each saved version writes the clavia-saved-a-version activity row. | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | fe:clavia/templates/api/chat.ts "logActivity(id, 'clavia-saved-a-version', { who: 'clavia', version: next, aboutUserId: me })" | yes |
| t.04 | The changed paragraph is scrolled into view and lit. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/chat/EditWithChatPanel.tsx "el.scrollIntoView({ block: 'center', behavior: 'smooth' })" | yes |
| t.05 | The reply ends "Saved in the draft, not yet published." for anyone after a small change. | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | fe:clavia/templates/api/chat.ts "afterDrafting && editor ? 'It is a draft, and the owner or a Legal Admin can publish it.' : 'Saved in the draft, not yet published.'" | yes |
| t.06 | The working steps are Read, Found and Changed N paragraphs. | legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit | fe:clavia/templates/api/chat.ts "step('edit', `Changed ${plural(changed, 'paragraph')}`, `saved v${version}`)" | yes |
| t.07 | Word mode does not stop a chat change. | legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes | fe:clavia/templates/api/chat.ts "// Word mode does not stop the chat: it is how content changes in Clavia" | yes |
| t.08 | A change of scope is routed to the rework turn; anything else is a small edit. | legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps | fe:clavia/templates/api/chat.ts "const turn = files.length && !neverDoes(t, said) ? fileWordingTurn(r, t, said, files) : SCOPE.test(said) ? reworkTurn(r, t, said) : editTurn(r, t, said)" | yes |
| t.09 | An archived template refuses with the archived words, and its box says them. | legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change | fe:clavia/templates/api/chat.ts "if (t.status === 'archived') throw new TemplateError('read-only', 'This template is archived. Restore it to a draft to change it.'" | yes |
| t.10 | Asks to share or change the owner get words and change nothing. | legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone | fe:clavia/templates/api/chat.ts "return manager ? 'Use Publish above the template when it reads right.'" | yes |
| t.11 | Chat changes write the store directly; no code marks a waiting suggestion whose text changed. | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | fe:clavia/templates/api/chat.ts "// CANNED rewording: the real agent writes the clause; this keeps the meaning and marks the change" | no |
| t.12 | No chat code brings the beside template back from an older version on show. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/chat/EditWithChatPanel.tsx "el.scrollIntoView({ block: 'center', behavior: 'smooth' })" | no |
| t.13 | All of it runs on the in-memory store; no automation yet. | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | no |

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
| d.01 | t.11 | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | mark each waiting suggestion whose text it changed | chat changes leave waiting suggestions unmarked | wrong-fact |
| d.02 | t.12 | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | bring the template beside back to its latest draft if an older version was on show | not done; the panel keeps whatever version was on show | wrong-fact |
| d.03 | t.13 | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | saved | kept in browser memory only | missing-in-book |

## 7. Already true?
Answer: part
- landing, versions, steps, archived and owner words are built (t.01 to t.10); suggestion marking and back-to-latest are not (d.01, d.02); no backend (t.13).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.11: chat changes leave waiting suggestions unmarked (book: mark each waiting suggestion whose text it changed) | no | t.11 |
| o.02 | t.12: not done; the panel keeps whatever version was on show (book: bring the template beside back to its latest draft if an older version was on show) | no | t.12 |
| o.03 | t.13: kept in browser memory only (book: saved) | no | t.13 |
