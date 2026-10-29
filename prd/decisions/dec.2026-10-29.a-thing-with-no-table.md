---
id: dec.2026-10-29.a-thing-with-no-table
kind: decision
title: A thing with no stored table gets a folder, and its id comes from the shape the code declares
status: agreed
---

# A thing with no stored table gets a folder, and its id comes from the shape the code declares

## 1. Question
part-1-chat is the first part of this book whose things are not rows in a database. A conversation in the master chat, a turn in it and the canvas beside it are each acted on by a person by themselves, and not one of them survives a reload: every store behind them is a plain `zustand` store with no `persist` middleware, and the chat layer makes no request of any kind. So the three have no table, no row and no id a store could give them. What do they get called, and do they get folders at all?

This matters past naming. Whatever the ids are, every rule, example, link, state and ripple row in the part is built on them, and `STRUCTURE.md` says an id is never reused. Getting it wrong costs a rename of the whole part.

## 2. Choice

```decision
id: dec.2026-10-29.a-thing-with-no-table
question: When a thing has no stored table, where does its id come from, and does it get a folder?
options: [name it from the shape the code declares, with the interface line quoted as its source, and give it a folder; invent the table name it will have one day and name the folder after that; give it no folder, and write the whole chat as fields of one page]
chosen: name it from the shape the code declares, with the interface line quoted as its source, and give it a folder
reason: the split test in STRUCTURE.md asks three things and not one of them is whether a table exists, and both reference books already give a folder to a thing with no table of its own. Naming from the declared shape is the only one of the three options that two agents reading the same file would agree on, which is the purpose the id rule states for itself; and it is the only one that does not decide an open one-way door by writing its answer into every id in the part
door: two-way
decided_by: project owner (delegated in chat 2026-10-28); step: recommended
date: 2026-10-29
answers: []
changes: [chat-thread, chat-turn, canvas, feat.chat-ask, feat.chat-threads, feat.chat-flows, feat.chat-canvas]
may_change_if: q.chat-is-not-stored is answered with a store whose own table names differ, in which case the three ids are renamed once, together, with old_ids
```

## 3. Why

### What this departs from, said plainly
`STRUCTURE.md`, under "How things are split", holds this line:

> The thing's id is its stored table name, so two agents cut the list the same way.

Read as a precondition — no table, no thing — it would forbid all three folders. This decision does not read it that way, and a reader who finds that line should know the departure is deliberate and why.

The reason is that the two lines around it do two different jobs. The line before it is the test:

> A thing gets its own folder if a person acts on it by itself, or another record stores its id, or the same JSON shape is stored inside 2 or more things. Otherwise it is a field.

Three legs, and not one of them asks about a table. The line quoted above is the **naming rule**, and it gives its own purpose in its own second clause: *so two agents cut the list the same way*. It is a tie-breaker for what to call a thing, not a gate on having one. Read as a gate, it would make the test's first leg — "a person acts on it by itself" — unreachable for anything outside a table, and the skill's own worked examples would both break their own rule.

### The precedent, and the one place it does not quite reach
Both reference books already give a folder to a thing with no table of its own:

- `agents/planner.md` §4, Taskboard: *"`checklist-item` gets its own folder: it is JSON inside the task row, but a person acts on it by itself."* Earned on leg 1, the same leg all three chat things use.
- `agents/planner.md` §4, Law-firm matters: *"`party` is not a table, so it has no inventory thing row"* — and then a `party` folder anyway, earned on leg 3, with no actions of its own.

So a folder for a table-less thing is not new. But the precedent is worth stating exactly rather than leaned on, because it does not reach the whole way: a checklist item and a party are **stored**, just not in a table of their own — the JSON sits in a row that is saved. A chat conversation is not stored anywhere at all. This decision therefore goes one step past both precedents, from "no table of its own" to "no persistence of any kind", and that step is the thing being decided here rather than something read off a precedent.

Nothing in the checks resists it. The inventory checks run one way only — `CONTRACT.md` requires that every inventory *thing* have a folder or a `not-written` reason, and there is no check anywhere that every folder be an inventory thing. A folder for an unstored thing costs the checks nothing, and a folder with no action pages costs nothing either, which is what `chat-turn` relies on.

### The three ids, and the rule behind them
> When a thing has no stored table, its id is the name the code declares for its shape, lowercased and hyphenated, prefixed where the bare word would collide in the book's one id space. Its source is the `interface` or `type` line, quoted.

| the id it gets | the shape it names | source |
|---|---|---|
| chat-thread | `interface Thread` | fe:clavia/chat/types.ts:81 "export interface Thread {" |
| chat-turn | `type Message` | fe:clavia/chat/types.ts:79 "export type Message = UserMessage" |
| canvas | `interface OpenArtifact` | fe:clavia/artifact/artifactStore.ts:7 "export interface OpenArtifact {" |

`thread` and `turn` take the `chat-` prefix because both words are already load-bearing in this book in another sense: part-4 calls a request's activity list its thread, and a request stores an outside chat's thread id. `canvas` takes no prefix: it is the PM's own word and nothing else in the book claims it. `OpenArtifact` is deliberately not the id, because "artifact" in this book already means the platform's stored canvas row and the card on a turn as well — three meanings for one word, so the glossary gets rows and the folder takes the word a person would say.

### Why not the target table name
This is the tempting option and it is the one that would have cost the most.

It would decide `q.chat-is-not-stored` — a one-way door, still open, with no PM answer — by writing one of its answers into every id in the part. Whether a conversation becomes one row carrying its turns as JSON, or a conversation row plus a turn row with an id of its own, is exactly what that question asks. A folder named after either shape has answered it before the PM has read it, and ids are never reused.

It would also be the only invented thing id in the book. part-4 wrote four behaviours the code does not have yet, and it did so as `ours: no-code-yet` pages under the existing thing's folder and under the existing thing's id. It never invented a thing. One part should not start that on its own.

And it would not even serve the naming rule's stated purpose. Two agents reading `types.ts` both find `interface Thread`. Two agents guessing at a schema that does not exist yet agree on nothing, which is the determinism the rule exists to buy.

### What does not move either way
The three ids are read off lines that exist on disk today, so no answer to `q.chat-is-not-stored` changes them by itself. If that question is answered with a store whose own table names differ from these three, the ids are renamed once, together, with `old_ids:` — which is `may_change_if` above, and is a smaller change than the one this decision avoids.
