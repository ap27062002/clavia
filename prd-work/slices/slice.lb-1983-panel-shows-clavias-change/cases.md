---
id: cases.lb-1983-panel-shows-clavias-change
kind: cases
slice: slice.lb-1983-panel-shows-clavias-change
change: chg.2026-12-02.lb-1983-panel-shows-clavias-change
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-1983-panel-shows-clavias-change

## 1. What changes
the template beside the chat showed Clavia's change only on focus or the 20 s timer, with nothing lit; the decided rule is kept and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change | legal-template | domain | chg names legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | the server saves Clavia's change as a new version as before (legal-template-version.r.each-clavia-change-saves-a-version); the page beside the chat only reads the draft's wording and its Versions again when the reply ends, and writes no version | none | two-way | see legal-template.edit-with-chat-land-the-change~legal-template-version.l.template |
| legal-template.edit-with-chat-land-the-change.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | the browser fix reads the template's own draft wording by its doc and writes nothing; no template id is added to or removed from a request's templateIds[] | none | two-way | fe:clavia/templates/chat/claviaChange.ts "export function claviaReplyEnded(templateKey: string)" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change~legal-template.history.clavia-saved-a-version | history | legal-template.history.clavia-saved-a-version | copies legal-template-version.f.number; personal none | keep | the server writes the Activity row as before; the page beside the chat reads it again at once (its Read reads are asked again when the reply ends) and writes none of its own | none | two-way | fe:clavia/templates/page/editor/WordingEditor.tsx "q.queryKey[0] === TEMPLATE_READS && q.queryKey[1] !== 'list'" |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
