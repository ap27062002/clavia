---
id: dec.2026-11-19.chat-outputs-are-platform-artifacts
kind: decision
title: The four outputs of a chat job are the platform's own artifacts, not panels Legal Brain builds
status: agreed
---

# The four outputs of a chat job are the platform's own artifacts, not panels Legal Brain builds

## 1. Question
The deal review pack makes a table, a deck, a document and an email. Does Legal Brain
build its own panel for each one, or does the agent make each one with the platform's own tool, so it
is shown with the platform's own viewer beside the chat?

## 2. Choice

```decision
id: dec.2026-11-19.chat-outputs-are-platform-artifacts
question: Does Legal Brain build its own panel for each chat output, or are the outputs the platform's own artifacts?
options: [the platform's own artifacts: the agent makes each one with the platform's tool, and the platform's viewer shows it beside the chat | Legal Brain builds its own table, deck, document and email panels]
chosen: the platform's own artifacts: the agent makes each one with the platform's tool, and the platform's viewer shows it beside the chat
reason: the platform already makes, stores and shows all four, and the app already has the platform's own viewer wrapped and ready
door: two-way
decided_by: Saumya Pandey (engineering), 2026-11-19, in chat
date: 2026-11-19
answers: []
changes: [chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document, chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output]
may_change_if: the PM wants a control the platform's viewer does not have, and the platform will not add it
```

## 3. Why
This decides how we build, and nothing about what a person sees or what the app does. It is two-way,
because a panel of our own can still be built later.

**The app already has the viewer ready.** It wraps the platform's own viewer
(fe:components/artifacts.tsx "import { Artifact } from '@unifyapps/app-builder-sdk/artifact'"),
which reads an artifact record by its id
(fe:components/artifacts.tsx "saved as an `e_artifact_detail` record"). No screen uses the wrapper yet.

**This does not decide where an output is kept.** The platform keeps each output as its own record.
Who may open that record, how long it is kept, and what erases it are one-way doors for the PM:
q.chat-turn-where-an-output-is-kept. What a reload keeps of the person's own work is
q.canvas-what-a-reload-keeps. Whether Clavia's chat shows each output with the wrapped viewer, or embeds
the platform's whole chat with its own canvas, is the developers' two-way question
q.chat-turn-which-chat-shows-the-outputs.

**Where the platform falls short of the PRD, the PM decides.** The platform's table and deck are view
only, and an edited deck or document is a new file. Each of these is a question for the PM, with the
platform's way as the recommended option: q.chat-turn-build-a-table-the-platform-table-is-enough,
q.chat-turn-build-a-deck-the-platform-deck-is-enough, q.chat-turn-write-a-document-opens-in-the-editor
and q.chat-turn-a-changed-deck-or-document-is-a-new-file.

**What we know of the platform is engineering research**, in
`prd-work/research/2026-11-19-platform-artifact-outputs.md`. The platform's own code is not in this
repo, so the book quotes none of it.
