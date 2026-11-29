---
id: cases.legal-template-start-editing-with-chat
kind: cases
slice: slice.legal-template-start-editing-with-chat
change: chg.2026-11-30.legal-template-start-editing-with-chat
status: draft
---

# Cases: slice.legal-template-start-editing-with-chat

## 1. What changes
People allowed to can send a change in a template's conversation. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.start-editing-with-chat | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| happy path | an owner, Legal Admin or Editor sends | legal-template.start-editing-with-chat.r.who-may-send |
| not allowed | someone not shared, or a Commenter, sends or calls by hand | legal-template.start-editing-with-chat.r.who-may-send |
| not allowed (read) | a Commenter opens the conversation | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send |
| not found / linked thing gone | the template is deleted | see slice.legal-template-start-editing-with-chat-edge |
| empty input | an empty box | n/a: an empty box cannot be sent (legal-template.start-editing-with-chat.k.empty-input) |
| bad input | words Clavia cannot read | legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| two at once | a person types while Clavia works | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph (legal-template.start-editing-with-chat.k.same-time) |
| half-done step | the reply fails | chat-turn.r.a-failed-step-offers-try-again (legal-template.start-editing-with-chat.k.call-fails) |
| part way | people part way through | n/a: the page writes nothing itself (section 5 of the page) |
| history | history row | n/a: no history from the send itself; the change writes kind.legal-template-activity.clavia-saved-a-version (slice.legal-template-edit-with-chat-land-the-change) |
| screen states | normal box, Commenter box | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send; legal-template.start-editing-with-chat.t.commenter-box |

## 4. Part-way rows
See the "part way" rows in section 3; no row needs a person's answer.

## 5. Step kind rows
None: no new step kind.

## 6. History rows
See the "history" rows in section 3.

## 7. Other rows
None: no other rows.

## 8. Questions
See questions.md.
