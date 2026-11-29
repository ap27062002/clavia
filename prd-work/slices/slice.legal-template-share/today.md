---
slice: slice.legal-template-share
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (Opus 5.5 agent, after the build)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: A template is shared with anyone in the company to edit or comment

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.share | missing-action | legal-template.share | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template.share. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.share | part-3-templates/legal-template/share.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template.share.r.who-may | part-3-templates/legal-template/share.md | reads | the build serves it | t.02 |
| legal-template.share.r.anyone-in-the-company-with-a-role | part-3-templates/legal-template/share.md | reads | the build serves it | t.01, t.04, t.06 |
| legal-template.share.r.the-owner-is-first-and-stays | part-3-templates/legal-template/share.md | reads | the build serves it | t.03 |
| legal-template.share.r.a-removal-takes-access-at-once | part-3-templates/legal-template/share.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template.share.r.a-share-changes-only-the-list | part-3-templates/legal-template/share.md | reads | the build serves it | t.05 |
| legal-template.share.r.the-shared-chat-warning | part-3-templates/legal-template/share.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template.share.r.a-chat-admin-shares-the-templates-chat | part-3-templates/legal-template/share.md | reads | the build serves it | t.07 |
| legal-template.share.r.a-chat-contributor-shares-from-the-chat | part-3-templates/legal-template/share.md | reads | the build serves it | n/a: the action row as a whole |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/ShareDialog.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Share adds, changes or (role null) removes one person at once on the list. | legal-template.share.r.anyone-in-the-company-with-a-role | fe:clavia/templates/api/review.ts "export async function shareTemplate(templateId: string, userId: string, role: ShareRole | null)" | yes |
| t.02 | Only the owner, a Legal Admin or an Editor may share. | legal-template.share.r.who-may | fe:clavia/templates/who.ts "case 'share':" | yes |
| t.03 | The owner cannot be changed or removed. | legal-template.share.r.the-owner-is-first-and-stays | fe:clavia/templates/api/review.ts "'The owner is always on the list.'" | yes |
| t.04 | A person not in the company is refused. | legal-template.share.r.anyone-in-the-company-with-a-role | fe:clavia/templates/api/review.ts "'That person is not in the company.'" | yes |
| t.05 | A template with no conversation gets one; every template of the same chat gets the same change. | legal-template.share.r.a-share-changes-only-the-list | fe:clavia/templates/api/review.ts "const chatId = t.chatId ?? uid('tpl-chat')" | yes |
| t.06 | The dialog shares each picked person through the API. | legal-template.share.r.anyone-in-the-company-with-a-role | fe:clavia/templates/page/review/ShareDialog.tsx "for (const id of p.userIds) await shareTemplate(t.id, id, p.role)" | yes |
| t.07 | The chat's own share (a chat Admin sharing the template's chat) is not built: share is only the list and page dialog. | legal-template.share.r.a-chat-admin-shares-the-templates-chat | fe:clavia/templates/page/review/ShareDialog.tsx "const mayShare = !!t && can('share', t, viewer)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the in-memory types in data/templates.ts; no stored JSON field yet | 0 |
| used-by | grep for the api function names under app/src/clavia/templates | 0 |
| history | logActivity and store().log calls in api/review.ts | 0 |
| timer | setTimeout in api/review.ts (the Undo window, the look-again wait) | 0 |
| shared-code | who.ts and api/_shared.ts | 0 |
| copy | api/word.ts (the Word session's return also makes threads and suggestions) | 0 |

### Found
None: no stored data exists yet, so no hidden link in stored data; the Word return path is a second code path, listed in section 6 where it differs.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | legal-template.share.r.a-chat-admin-shares-the-templates-chat | a chat Admin shares the template's chat; a Contributor is refused there | no chat-side share exists in the templates code | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |

## 7. Already true?
Answer: part
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md). The claims marked no are the parts the code does not yet do (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
None: the book settles every case this slice builds; what is owed is the backend (section 7).
