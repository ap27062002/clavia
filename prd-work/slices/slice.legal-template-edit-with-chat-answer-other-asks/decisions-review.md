---
slice: slice.legal-template-edit-with-chat-answer-other-asks
kind: decision-review
reviewer: slice-writer-editchat (Opus 5.5 sub-agent)
status: done
---

# Decision review: slice.legal-template-edit-with-chat-answer-other-asks

Two-way-door choices the build made where the book was silent (`// PM:` notes in the code). No one-way door is decided here.

| choice | why | door | source |
|---|---|---|---|
| Several files on one message: the first is read, and the reply says so | the book reads "the file attached"; one file keeps the change small and plain | two-way: reading more later changes no data | fe:clavia/templates/api/chat.ts "// PM: several files on one message: the first is read, and the reply says so" |
| An unreadable file in Edit with Chat says so and changes nothing | same as Describe does | two-way | fe:clavia/templates/api/chat.ts "// PM: an unreadable file in Edit with Chat says so, as Describe does, and changes nothing" |
| A clause taken from a file the template lacks goes before Governing law or Signatures | as Rework adds one (start-reworking-with-chat.r.ask-add-a-clause) | two-way: a place in a draft, movable | fe:clavia/templates/api/chat.ts "// PM: where a clause taken from a file goes when the template has none (before Governing law or Signatures, as Rework adds one)" |
| Approval gets "Templates have no approval step yet." | templates have no approval step to name a person for | two-way: reply words only | fe:clavia/templates/api/chat.ts "return 'Templates have no approval step yet.'" |

Reviewed by slice-writer-editchat (Opus 5.5 sub-agent): the choices are two-way and reversible; they are put to the PM in questions.md where the words matter.
