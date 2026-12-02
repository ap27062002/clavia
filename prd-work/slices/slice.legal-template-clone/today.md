---
slice: slice.legal-template-clone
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

# Today: Any Legal role can clone a template into a new Draft

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend: `api/list.ts` is an in-memory stand-in on the zustand store `data/templateStore.ts`; no QA automation writes `legal_template` yet, so nothing here is stored on a server and a reload starts from the seed.

Tests on this branch: fe:clavia/templates/api/list.test.ts "describe('clone (slice.legal-template-clone)'". This file does not claim they ran in this session.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.clone | missing-action | legal-template.clone | built in memory on templates-fe, no backend |
| seed:legal-template-r-a-dialog-while | rule-differs | legal-template.r.a-dialog-while-its-call-runs | built in memory on templates-fe, no backend |
| seed:screen-template-clone-dialog-k-speed | rule-differs | screen.template-clone-dialog.k.speed | built in memory on templates-fe, no backend |

Seeds given to find_touched.py: n/a: written after the build from the gap rows and `part-3-templates/legal-template/clone.md`.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.clone.r.who-may | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.01 |
| legal-template.clone.r.the-name-starts-as-a-copy | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.02, t.03 |
| legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.04, t.09 |
| legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.05 |
| legal-template.clone.r.someone-else-copies-the-published-version | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.06 |
| legal-template.clone.r.the-copy-sits-under-the-original-highlighted | part-3-templates/legal-template/clone.md | reads | the rule the build follows | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | cloneNameFor, cloneTemplate |
| fe:clavia/templates/list/CloneDialog.tsx | n/a | n/a | yes | the Clone template dialog |
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | the row ⋯ Clone item |
| fe:clavia/templates/list/listUi.ts | n/a | n/a | yes | placeCopyUnder, flashTemplate |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can('clone') |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Clone is for Legal roles. | legal-template.clone.r.who-may | fe:clavia/templates/who.ts "return isLegal(p) && (isOwner(t, p) \|\| t.versions.some((x) => x.publishedOn))" | yes |
| t.02 | The dialog starts with "<name> (copy)", then "(copy 2)" and on when taken. | legal-template.clone.r.the-name-starts-as-a-copy | fe:clavia/templates/api/list.ts "for (let k = 2; taken(name); k++) name = `${t.name} (copy ${k})`" | yes |
| t.03 | An empty name is refused; Clone and Enter do nothing while Name is empty. | legal-template.clone.r.the-name-starts-as-a-copy | fe:clavia/templates/list/CloneDialog.tsx "if (!typed \|\| sent.current) return" | yes |
| t.04 | The copy is a Draft owned by the person cloning, Created and Last updated now. | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | fe:clavia/templates/api/list.ts "owner: me.id," | yes |
| t.05 | The copy has no share list, no versions and no Word file, and its Activity starts with one "cloned" line. | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | fe:clavia/templates/api/list.ts "logActivity(copy.id, 'cloned', { from: t.name })" | yes |
| t.06 | The owner copies the draft; anyone else copies the last published version. | legal-template.clone.r.someone-else-copies-the-published-version | fe:clavia/templates/api/list.ts "const from = isOwner(t, me) \|\| !pub ?" | yes |
| t.07 | The copy is placed under the original, highlighted once, and the page stays on the list with "Cloned as". | legal-template.clone.r.the-copy-sits-under-the-original-highlighted | fe:clavia/templates/list/CloneDialog.tsx "placeCopyUnder(copy.id, templateId)" | yes |
| t.08 | A refused clone keeps the dialog open with its message. | legal-template.r.a-dialog-while-its-call-runs | fe:clavia/templates/list/CloneDialog.tsx "setRefused(isTemplateError(e) ? e.message : 'That did not go through. Try again.')" | no |
| t.09 | The copy is v1 in the book; the build stores it with no version rows (`versions: []`), so v1 is the draft itself until a publish. | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | fe:clavia/templates/api/list.ts "versions: []," | yes |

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
| d.01 | t.08 | legal-template.r.a-dialog-while-its-call-runs | keeps a dialog open when the call is refused, but names no refusal of Clone a Legal role can meet | the dialog keeps a refusal (empty name, gone, not allowed) open with its words | missing-in-book |
| d.02 | n/a: book only | screen.template-clone-dialog.k.speed | names target.templates-library-load | the Clone dialog is on the list (feat.templates-list); the book row points at another feature's target | wrong-fact |

## 7. Already true?
Answer: part
- Every clone rule holds in memory (t.01 to t.09). The two rule-differs rows are book fixes, not code (d.01, d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Book fix for d.01: name the refusals a Clone dialog can meet (template gone, no longer allowed) under legal-template.r.a-dialog-while-its-call-runs. | no | t.08 |
| o.02 | Book fix for d.02: point screen.template-clone-dialog.k.speed at target.templates-list-load. | no | n/a: book only |
