---
slice: slice.legal-template-start-describing
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (templates-next-step, Opus 5.5)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-describe
---

# Today: A Legal user starts Describe and gets one Draft back

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/chat.ts` is a canned, in-memory stand-in for the Describe agent on the zustand store; no QA automation or AI agent runs Describe yet, so nothing is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/chat.test.ts "describe('Describe (LB-1502)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-describing | missing-action | legal-template.start-describing | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/start-describing.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-describing.r.who-may | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.01 |
| legal-template.start-describing.r.send-opens-a-new-chat | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.02, t.03 |
| legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.04, t.05 |
| legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.06 |
| legal-template.start-describing.r.one-template-per-chat | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.07 |
| legal-template.start-describing.r.the-reply-says-what-it-was-based-on | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.09 |
| legal-template.start-describing.r.makes-one-draft-template | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.08, t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | startDescribing, makeDraft, readTheAsk, the reply, turnItIntoATemplate, isTemplateAsk |
| fe:clavia/templates/chat/CreateNewTemplatePage.tsx | n/a | n/a | yes | the Create New Template page and Send |
| fe:clavia/templates/chat/templateChat.ts | n/a | n/a | yes | describeFromNewChat, runTurn |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | New Chat hands a template ask to describeFromNewChat |
| fe:clavia/templates/list/NewTemplateMenu.tsx | n/a | n/a | yes | New Template > Describe a template |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('describe') |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only a Legal role may describe; the call checks it first. | legal-template.start-describing.r.who-may | fe:clavia/templates/who.ts "if (action === 'create' \|\| action === 'describe' \|\| action === 'take-a-new-version-from-a-file') return isLegal(p)" | yes |
| t.02 | Send is off while the ask box holds neither text nor a file; the call refuses an empty ask too. | legal-template.start-describing.r.send-opens-a-new-chat | fe:clavia/templates/api/chat.ts "if (!askText.trim() && !files.length) throw new TemplateError('empty'" | yes |
| t.03 | Send on the Create New Template page opens a new chat whose first message is the words, or "Draft a template from <file>." | legal-template.start-describing.r.send-opens-a-new-chat | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "`Draft a template from ${files[0]!.name}.`" | yes |
| t.04 | A template ask as New Chat's first message runs Describe in a template chat. | legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow | fe:clavia/templates/chat/templateChat.ts "export function describeFromNewChat(text: string, fileNames: string[], go: (route: string) => void): boolean {" | yes |
| t.05 | "Turn it into a template" exists as an api call, but no screen offers it after a redline. | legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow | fe:clavia/templates/api/chat.ts "export async function turnItIntoATemplate(chatId: string, document: ChatFile" | no |
| t.06 | The person is the owner of the Draft. | legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one | fe:clavia/templates/api/chat.ts "owner: me," | yes |
| t.07 | An ask for two templates makes the first and says so; a second ask in the same chat makes nothing. | legal-template.start-describing.r.one-template-per-chat | fe:clavia/templates/api/chat.ts "text: 'For another template, please start a new chat.'" | yes |
| t.08 | The Draft is stored at v1, made by Clavia, with "created" and "Clavia saved a version" lines. | legal-template.start-describing.r.makes-one-draft-template | fe:clavia/templates/api/chat.ts "logActivity(t.id, 'created', { detail: how, ...(p.from ? { from: p.from } : {}) })" | yes |
| t.09 | The reply ends with What I used, Decided, Left out and Please check. | legal-template.start-describing.r.the-reply-says-what-it-was-based-on | fe:clavia/templates/api/chat.ts "lines.push(`**Left out:** ${d.leftOut.join(', ') \|\| 'nothing'}.`)" | yes |
| t.10 | unproven: Describe's reading, planning and drafting are canned in the front end, not an agent. | legal-template.start-describing.r.makes-one-draft-template | fe:clavia/templates/chat/templateChat.ts "CANNED: the real agent reads the ask in New Chat itself" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the Template type in fe:clavia/data/templates.ts (sharedWith, versions, editorFile) | 0 |
| used-by | grep for the api function names under app/src/clavia | 0 |
| history | logActivity calls in the slice's api functions | 0 |
| timer | setTimeout and toast durations in api/list.ts and list/statusActions.tsx | 0 |
| shared-code | who.ts and api/_shared.ts | 0 |
| copy | structuredClone in the slice's api functions | 0 |

### Found
None: the in-memory store holds no ids inside stored data for this slice beyond the template's own fields.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.05 | legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow | the suggestion "Turn it into a template" after a redline runs Describe in that chat | turnItIntoATemplate has no caller outside its tests; no redline reply offers the suggestion | missing-in-book |
| d.02 | t.10 | legal-template.start-describing.r.makes-one-draft-template | Clavia runs the six steps | canned stand-in | missing-in-book |

## 7. Already true?
Answer: part
- The start, owner, one-per-chat and the Draft hold in memory (t.01 to t.09); the redline entry is not on a screen (t.05) and the agent is canned (t.10).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Wire "Turn it into a template" into the redline reply (part-1 chat), which is outside Templates' own files. | no | t.05 |
| o.02 | Only New Chat's first message is read for a template ask (a // PM: note). | no | t.04 |
