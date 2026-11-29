---
slice: slice.legal-template-start-describing-edge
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

# Today: A template made in a chat already shared with others starts shared with them

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/chat.ts` is a canned, in-memory stand-in for the Describe agent on the zustand store; no QA automation or AI agent runs Describe yet, so nothing is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/chat.test.ts "it('proof.describe-in-a-chat-shared-with-ravi-shares-the-draft'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-describing.r.a-template-made-in-a-shared-chat | missing-action | legal-template.start-describing.r.a-template-made-in-a-shared-chat | built in memory on templates-fe, no backend |
| missing-action:legal-template.describe.r.a-template-made-in-a-shared-chat | missing-action | legal-template.start-describing.r.a-template-made-in-a-shared-chat | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/start-describing.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-describing.r.a-template-made-in-a-shared-chat | part-3-templates/legal-template/start-describing.md | reads | the rule the build follows | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | makeDraft sharedWith, shareRoleFor, the reply line |
| fe:clavia/templates/chat/templateChat.ts | n/a | n/a | yes | describeFromNewChat passes no chatShare |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Draft's share list is the chat's share: Admin and Contributor as Editor, Commenter as Commenter; the owner is not listed twice. | legal-template.start-describing.r.a-template-made-in-a-shared-chat | fe:clavia/templates/api/chat.ts "sharedWith: r.chatShare.filter((s) => s.userId !== me).map((s) => ({ userId: s.userId, role: shareRoleFor(s.role) }))," | yes |
| t.02 | The role map: anything but commenter is editor. | legal-template.start-describing.r.a-template-made-in-a-shared-chat | fe:clavia/templates/api/chat.ts "const shareRoleFor = (r: ChatShareRow['role']): ShareRole => (r === 'commenter' ? 'commenter' : 'editor')" | yes |
| t.03 | The reply names who can see the draft. | legal-template.start-describing.r.a-template-made-in-a-shared-chat | fe:clavia/templates/api/chat.ts "can see the draft, as this chat is shared with them." | yes |
| t.04 | No screen passes a chat's share: New Chat starts a fresh template chat and the redline entry is not on a screen, so the rule is reached only through the api. | legal-template.start-describing.r.a-template-made-in-a-shared-chat | fe:clavia/templates/chat/templateChat.ts "void runTurn(id, async () => (await startDescribing(text.trim(), files, { chatId: id })).turn)" | no |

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
| d.01 | t.04 | legal-template.start-describing.r.a-template-made-in-a-shared-chat | a template made in a chat its owner already shared starts shared | the api does it, but no screen hands it a shared chat's people | missing-in-book |

## 7. Already true?
Answer: part
- The rule holds in the api (t.01 to t.03); no screen reaches it yet (t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Pass the chat's share when Describe runs in an existing chat (the redline entry, o.01 of slice.legal-template-start-describing). | no | t.04 |
