---
id: cases.legal-template-start-editing-with-chat-edge
kind: cases
slice: slice.legal-template-start-editing-with-chat-edge
change: chg.2026-11-30.legal-template-start-editing-with-chat-edge
status: draft
---

# Cases: slice.legal-template-start-editing-with-chat-edge

## 1. What changes
Chat beside a deleted template changes nothing and says it was deleted. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.start-editing-with-chat | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| linked thing gone | the template is deleted while the chat is open | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| happy path | a message in the chat after the delete | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change (Clavia answers with no template context) |
| not allowed | who reads the chat after the delete | dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people |
| not found | the chat itself was deleted from History | n/a: chat-thread.template-thread.r.a-template-with-no-conversation-gets-one covers a lost chat; not this rule |
| empty / bad input | empty box | n/a: an empty box cannot be sent |
| two at once | delete lands while Clavia works on a change | n/a in the build: the in-memory call is synchronous; on the backend the change must check the template still exists before it writes (hp.delete-during-a-reply) |
| half-done step | the reply fails | chat-turn.r.a-failed-step-offers-try-again |
| part way | people with the chat open | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change (they keep it in History) |
| history | what the delete keeps | legal-template.delete.r.what-a-delete-takes |
| screen states | deleted box words | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |

## 4. Part-way rows
See the "part way" rows in section 3; no row needs a person's answer.

## 5. Step kind rows
None: no new step kind.

## 6. History rows
See the "history" rows in section 3.

## 7. Other rows
None: no other rows.

## 8. Questions
None: no questions.
