---
slice: slice.legal-template-archive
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

# Today: The owner or a Legal Admin can archive a template, with Undo

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "describe('archive (slice.legal-template-archive)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.archive | missing-action | legal-template.archive | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/archive.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.archive.r.who-may | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.01 |
| legal-template.archive.r.archive-with-no-dialog-and-undo | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.02, t.03, t.04, t.05, t.09 |
| legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.06, t.07 |
| legal-template.archive.r.archive-keeps-versions-comments-and-activity | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.08 |
| legal-template.archive.r.drafted-documents-are-untouched | part-3-templates/legal-template/archive.md | reads | the rule the build follows | t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | archiveTemplate, undoArchive, finishArchive |
| fe:clavia/templates/list/statusActions.tsx | n/a | n/a | yes | archive(), the toast with Undo, statusPick, statusEntries (Name ▾) |
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | the row ⋯ Archive item and the Status cell |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('archive'), isReadOnly, isOffered |
| fe:clavia/templates/api/use.ts | n/a | n/a | yes | offered(): an archived template is no longer available in Use Template |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner or a Legal Admin may archive, and only a template not already Archived. | legal-template.archive.r.who-may | fe:clavia/templates/who.ts "return mayManage(t, p) && t.status !== 'archived'" | yes |
| t.02 | Archive sets the status at once, with no dialog, and returns the status it had for Undo. | legal-template.archive.r.archive-with-no-dialog-and-undo | fe:clavia/templates/api/list.ts "store().update(id, { status: 'archived' })" | yes |
| t.03 | The screen says "<name> is archived." with Undo for 10 seconds. | legal-template.archive.r.archive-with-no-dialog-and-undo | fe:clavia/templates/list/statusActions.tsx "toast(`${nameOf(t)} is archived.`, {" | yes |
| t.04 | The "archived" Activity line is written only when the message goes without Undo. | legal-template.archive.r.archive-with-no-dialog-and-undo | fe:clavia/templates/api/list.ts "logActivity(id, 'archived')" | yes |
| t.05 | Undo puts back the status it had, logs nothing and moves Last updated. | legal-template.archive.r.archive-with-no-dialog-and-undo | fe:clavia/templates/api/list.ts "store().update(id, { status: statusBefore })" | yes |
| t.06 | An Archived template is read only for every change, and refusals say so. | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | fe:clavia/templates/who.ts "export const isReadOnly = (t: Template, viewingOlder = false) => t.status === 'archived' \|\| viewingOlder" | yes |
| t.07 | Only a Published, not deleted template is offered in Use Template and Intake. | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | fe:clavia/templates/who.ts "export const isOffered = (t: Template) => t.status === 'published' && !t.deleted" | yes |
| t.08 | Archive changes only the status: versions, fields, threads, Activity and suggestions are not touched. | legal-template.archive.r.archive-keeps-versions-comments-and-activity | fe:clavia/templates/api/list.ts "store().update(id, { status: 'archived' })" | yes |
| t.09 | The Status cell offers Archived from Draft or Published, and runs the same archive. | legal-template.archive.r.archive-with-no-dialog-and-undo | fe:clavia/templates/list/statusActions.tsx "if (to === 'archived') return { run: 'archive' }" | yes |
| t.10 | Drafted documents live in requests and chats, which archive does not read or write. | legal-template.archive.r.drafted-documents-are-untouched | fe:clavia/templates/api/list.ts "export async function archiveTemplate(id: string)" | yes |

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
None: the code does what the book says for this slice (no backend yet).

## 7. Already true?
Answer: part
- The front end does every rule of this slice in memory (t.01 to t.10); no stored archive exists, so the backend part is not true yet.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The Activity line waits on the screen's toast closing (finishArchive from onAutoClose); the real call must write it on the server when the 10 seconds pass, even if the tab closes. | no | t.04 |
