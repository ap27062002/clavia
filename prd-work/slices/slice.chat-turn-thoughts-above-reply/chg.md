---
id: chg.2026-11-11.chat-turn-thoughts-above-reply
kind: change
title: A turn's steps fold into one Thoughts block above its replies
slice: slice.chat-turn-thoughts-above-reply
status: open
skill_version: git:none files:e3b0c442
---

# A turn's steps fold into one Thoughts block above its replies

## 1. Why
LB-587: steps saved after a reply showed under it as loose grey lines, and a turn with two bot messages
got a second Thoughts header. The cause is the reply grouping of `@unifyapps/app-builder-sdk` 0.9.0 (t.02).
The book is right and keeps its text: chat-turn.f.steps (what the reply did before it answered, in order)
and feat.chat-ask.scope.trace, the trace the written planner draws above the answer (t.04).

The fix touches app/ only: the bun patch of the SDK (`app/patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch`)
and a test that runs the installed SDK's grouping (`fe:clavia/chat/sdkThoughtsAbove.test.ts`). No backend
change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.chat-ask.scope.trace | changed | part-1-chat/feature-chat-ask.md | target text kept; the code must follow it; why: rule-differs:chat-turn.f.steps.thoughts-above-the-reply, t.02, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.chat-turn-thoughts-above-reply
why: a turn's steps showed under the reply as loose lines
decisions: []
added: []
changed: [feat.chat-ask.scope.trace]
removed: []
```

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.trace | in | the steps under a reply, each naming where it looked and how many results it found, and the citations that point back into them | the trace is what the surface offers instead of an answer you have to take on faith, and it is the reason to prefer this over a general chat | fe:clavia/chat/types.ts "export type SourceKey =" · fe:clavia/chat/types.ts "steps: TraceStep[]" |
