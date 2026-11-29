---
slice: slice.legal-template-start-describing
kind: questions
made_by: make-decisions
date: 2026-11-30
---

# Questions for the person: slice.legal-template-start-describing

2 open PM note(s) from the code. None is a one-way door; the build runs on the recommended option until the PM answers.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-template-new-chat-only-first-message | nothing: two-way | yes for now: later in a conversation the agent answers it | wait |
| 1 | q.legal-template-several-files-first-message | nothing: two-way | "Draft a template from these N files." | wait |

## q.legal-template-new-chat-only-first-message

```question
id: q.legal-template-new-chat-only-first-message
slice: slice.legal-template-start-describing
status: open
asked_by: slice-writer (templates-next-step, Opus 5.5)
question: Is only New Chat's first message read for a template ask?
reference: fe:clavia/templates/chat/templateChat.ts "// PM: only New Chat's first message is read for a template ask"
recommended: yes for now: later in a conversation the agent answers it
default_if_no_answer: wait
batch: 1
```

## q.legal-template-several-files-first-message

```question
id: q.legal-template-several-files-first-message
slice: slice.legal-template-start-describing
status: open
asked_by: slice-writer (templates-next-step, Opus 5.5)
question: The words for several files sent with no description
reference: fe:clavia/templates/chat/CreateNewTemplatePage.tsx "// PM: the words for several files sent with no description"
recommended: "Draft a template from these N files."
default_if_no_answer: wait
batch: 1
```
