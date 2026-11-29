---
slice: slice.legal-template-archive-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (templates-next-step, Opus 5.5)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

# Today: A change sent to a template after it is archived is refused

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "it('proof.archive-a-save-from-a-page-still-open-is-refused (edge)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | missing-action | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | built in memory on templates-fe, no backend |
| missing-action:legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | missing-action | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/archive.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.01, t.02, t.03 |
| legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | allow(): the read-only refusal |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can(): change rights off while Archived |
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | archiveTemplate calls reclaimIntoTheDraft first |
| fe:clavia/templates/api/word.ts | n/a | n/a | yes | reclaimIntoTheDraft: the faked Word session |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every change call checks `allow`, which refuses an Archived template as read only and keeps nothing. | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | fe:clavia/templates/api/_shared.ts "if (t && isReadOnly(t)) throw new TemplateError('read-only', 'This template is archived, so it is read only.'" | yes |
| t.02 | Wording, fields, rename, details and suggestions all need a change right, which is off while Archived. | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | fe:clavia/templates/who.ts "const change = mayChangeRole(t, p) && !ro" | yes |
| t.03 | Accepting a suggestion is off while Archived. | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | fe:clavia/templates/who.ts "return mayManage(t, p) && !ro && !word" | yes |
| t.04 | An archive with a Word session open brings it into the draft first. | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | fe:clavia/templates/api/list.ts "if (t.editorFile?.openedBy.length) await reclaimIntoTheDraft(id)" | yes |
| t.05 | unproven: the Word session is faked in memory; no real Word or SharePoint file is read. | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | fe:clavia/templates/api/word.ts "export async function reclaimIntoTheDraft(" | not-in-book |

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
| d.01 | t.05 | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | the session's changes come in from Word | an in-memory stand-in; a test passes the Word changes | missing-in-book |

## 7. Already true?
Answer: part
- Both rules hold in memory (t.01 to t.04); the real refusal on the server and the real Word read wait on the backend (t.05).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The real Word reclaim reads SharePoint; if that read fails at archive time, does the archive wait or go on? The book does not say. | no | t.05 |
