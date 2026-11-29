---
id: cases.legal-template-reclaim-into-the-draft
kind: cases
slice: slice.legal-template-reclaim-into-the-draft
change: chg.2026-11-30.legal-template-reclaim-into-the-draft
status: draft
---

# Cases: slice.legal-template-reclaim-into-the-draft

## 1. What changes
When a Word session closes its changes go into the draft with no version; tracked changes come back as their authors' suggestions. The in-memory reclaimIntoTheDraft does it, called by a simulated Word dialog.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.reclaim-into-the-draft | legal-template | update | the action this slice builds | yes |
| legal-template-suggestion.create | legal-template-suggestion | create | tracked changes | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | keep, marked | keep | a waiting suggestion on changed words stays, marked | none | two-way | fe:clavia/templates/api/word.ts "changedIds.has(x.change.blockId) ? { ...x, textChangedSince: true } : x" |
| legal-template.reclaim-into-the-draft~legal-template.l.editor-session-users | ripple | legal-template.l.editor-session-users | clear on close | clear | the session ends for everyone | none | two-way | fe:clavia/templates/api/word.ts "x.editorFile = { ...x.editorFile!, lastSynced: at, ...(closed ? { openedBy: [] } : {}) }" |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template.s.open-in-word | part-way | legal-template.s.open-in-word | two sessions on one file come back once each | keep | see legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together | none | two-way | fe:clavia/templates/api/word.ts "x.editorFile = { ...x.editorFile!, lastSynced: at, ...(closed ? { openedBy: [] } : {}) }" |

## 5. Step kind rows
None: no step kinds

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template.history | history | Activity | no line of its own; a tracked change writes the suggestion's line | copy | as legal-template-suggestion.create | none | two-way | fe:clavia/templates/api/word.ts "for (const s of tracked) logActivity(id, 'change-suggested', { who: s.authorId, at })" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft.k.call-fails | other | legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close | keep the session open | keep | the edge slice builds it (unreadable) | none | two-way | fe:clavia/templates/api/word.ts "if (fromWord.unreadable) {" |

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| not allowed | n/a: no person calls it (legal-template.reclaim-into-the-draft.k.who-may) |
| not found | legal-template.reclaim-into-the-draft.k.deleted-link |
| bad / empty input | n/a: a file that did not change brings nothing in (k.empty-input) |
| too many | n/a: one template |
| two at once | legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together |
| half-done step | legal-template.reclaim-into-the-draft.k.part-done (edge slice) |
| linked thing gone | legal-template.delete.r.what-a-delete-takes |
| part way | legal-template.archive.r.an-open-word-session-goes-into-the-draft (k.archived) |
| history | no line of its own |
| screen states | band clears who has it open; toast in the simulated dialog |

## 9. Questions
None: no new questions; the open ones are in questions.md.
