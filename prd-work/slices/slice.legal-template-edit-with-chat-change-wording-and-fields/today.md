---
slice: slice.legal-template-edit-with-chat-change-wording-and-fields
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

# Today: Asking Clavia changes a template's wording, fields or name

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.edit-with-chat-change-wording-and-fields | missing-action | legal-template.edit-with-chat-change-wording-and-fields | built in applySmall() with canned wording |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section, legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.01, t.02 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.03 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.04 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.05 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.06 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.07 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.08 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.09 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.10 |
| legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | reads | the build implements it | t.11, t.12 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A reword changes the one named clause and replies "Changed **<section>**: <summary>."; the wording is canned. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | fe:clavia/templates/api/chat.ts "return { text: `Changed **${hit.h}**: ${summary}.`, lit: t.blocks[pi]!.id, section: hit.h }" | yes |
| t.02 | The rewording itself is canned, not written by an agent. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | fe:clavia/templates/api/chat.ts "// CANNED rewording: the real agent writes the clause; this keeps the meaning and marks the change" | no |
| t.03 | Remove a section removes heading and paragraphs and the fields used only there. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section | fe:clavia/templates/api/chat.ts "Removed **${hit.h}** and its ${plural(paras.length, 'paragraph')}." | yes |
| t.04 | Move a section replies "Moved **A** after **B**." | legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section | fe:clavia/templates/api/chat.ts "return { text: `Moved **${a.h}** after **${b.h}**.`" | yes |
| t.05 | Add a field puts it in the named or first paragraph and replies with the section. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field | fe:clavia/templates/api/chat.ts "return { text: `Added **[${name}]** in **${sectionOf(need(id).blocks, pi)}**.`" | yes |
| t.06 | Rename a field renames it everywhere and counts the places. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field | fe:clavia/templates/api/chat.ts "return { text: `Renamed [${f.name}] to [${rf[2]!.trim()}] in ${plural(places, 'place')}.`" | yes |
| t.07 | Remove a field first asks what stands instead. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | fe:clavia/templates/api/chat.ts "question: `What should stand where [${rmField.name}] was?`" | yes |
| t.08 | Turn text into a field replaces every match and counts the places. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field | fe:clavia/templates/api/chat.ts "return { text: `**[${name}]** now stands where ${raw} was, in ${plural(places, 'place')}.`" | yes |
| t.09 | Write a value in removes the field. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in | fe:clavia/templates/api/chat.ts "return { text: `${f.name} now reads ${wv[1]}; the field is gone.`" | yes |
| t.10 | Change a written value replies "<section> now reads <value>." | legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value | fe:clavia/templates/api/chat.ts "return { text: `${hit.h} now reads ${cv[2]}.`" | yes |
| t.11 | A Published template's rename to a taken Published name is refused at once. | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | fe:clavia/templates/api/chat.ts "if (t.status === 'published' && !nameIsFree(name, id)) return { text: `${name} is already a published template's name. Pick another.`, refused: true }" | yes |
| t.12 | A rename otherwise replies "Renamed to **<name>**." | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | fe:clavia/templates/api/chat.ts "return { text: `Renamed to **${name}**.`, section: 'the name' }" | yes |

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
| d.01 | t.02 | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | rewrite that clause only, in the template's language and jurisdiction | canned text change; the agent is owed | missing-in-book |
| d.02 | t.10 | legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value | reply "Liability cap is now 24 months of fees." | replies "<section> now reads <value>." | wrong-fact |

## 7. Already true?
Answer: part
- every ask has a path and its reply words (t.01, t.03 to t.12); the wording is canned (t.02) and one reply differs (d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.02: canned text change; the agent is owed (book: rewrite that clause only, in the template's language and jurisdiction) | no | t.02 |
| o.02 | t.10: replies "<section> now reads <value>." (book: reply "Liability cap is now 24 months of fees.") | no | t.10 |
