---
id: cases.legal-template-start-describing
kind: cases
slice: slice.legal-template-start-describing
change: chg.2026-11-30.legal-template-start-describing
status: draft
---

# Cases: slice.legal-template-start-describing

## 1. What changes
A Legal user starts Describe and gets one Draft back. The rules are in `part-3-templates/legal-template/start-describing.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.start-describing | legal-template | create | the action this slice builds | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-describing~legal-template.l.owner | ripple | legal-template.l.owner | keep | keep | the person who started the flow owns it for good | none | two-way | see legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one |
| legal-template.start-describing~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | the chat it ran in is the template's conversation | none | two-way | see legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow |

## 4. Part-way rows
None: a new template has nobody part way through it; a lost connection is legal-template.start-describing.r.makes-one-draft-template (Try again goes on, one template).

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-describing~legal-template.history | history | Activity | "created the template (described)" and Clavia's v1 | copy | the line names how it was made | none | two-way | see legal-template.start-describing.r.makes-one-draft-template |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.start-describing.k.who-may | other | who may | refuse | block | New Template is not offered to a person not on the Legal side and the call is refused | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.start-describing.k.empty-input | other | an empty ask | refuse | block | Send stays off; the call refuses | none | two-way | see legal-template.start-describing.r.send-opens-a-new-chat |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
