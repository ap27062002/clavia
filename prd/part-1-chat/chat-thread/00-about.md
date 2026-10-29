---
id: chat-thread
kind: thing
title: Conversation
part: part-1-chat
features: [feat.chat-ask, feat.chat-threads, feat.chat-flows]
stored_as: nothing: no table holds a conversation
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Conversation

## 1. What it is
One conversation in the master chat — the surface the PM says every AI flow begins in, including
Submit with AI (`pm:request-2026-10-29-chat.md:15 "even submit with ai starts with that chat"`). It
carries a handle, a name, a line of text the rail shows where a time would go, and the turns in
order. A person renames one and deletes one; the rail's History lists them all, newest at the top.

**Nothing writes one down.** The whole list lives in one store in the browser with no middleware
under it, and its starting value is the five written seeds, so every conversation a person starts is
gone the next time the page loads and the five come back untouched — see
chat-thread.r.nothing-is-stored. The four tables the platform has for a stored chat
(`service_hub_case`, `service_hub_message`, `e_ai_agent_conversation_state`, `e_artifact_detail`)
belong to the `/assistant` copilot and not to this surface; each has its reason in the Not written
table on [part-0-front/features.md](../../part-0-front/features.md).

The handle is not just a key. It is the only thing that decides which of the three flows answers a
message in this conversation, by what its first few characters are
(chat-thread.ask.r.dispatch-is-by-prefix), and nobody sets it deliberately: each of the six screens
that makes a conversation composes its own.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.f.id | handle | `id` on `Thread` | text | yes | no | n/a: the conversation's own handle, not a link to another record | the conversation's own key, and the one value that chooses its flow. Six shapes are handed out: `live-<n>` from the home screen, a vault and a request page; `ses-<slug>` for the five seeds; `rq-ses-<draft>` for Submit with AI; `pb-ses-<playbook>` for a playbook worked on in chat; `proj-ses-<project>-<chat>` from a project; `tpl-ses-<random>` from a template. Which of them run a flow is chat-thread.ask.r.dispatch-is-by-prefix | fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/chatStore.ts:225 "const id = `live-${++liveN}`" · fe:clavia/intake/draftStore.ts:41 "threadId.startsWith('rq-ses-')" |
| chat-thread.f.title | name | `title` | text | yes | no | n/a: not an id | the words the header and the rail show for it. A conversation started from a message is named from that message, shortened (chat-thread.start.r.title-is-cut-at-38); one made elsewhere arrives with a name already on it; a person may type any name over it (chat-thread.rename.r.sets-the-name); and the intake flow writes the draft's own title over it part way through (chat-thread.ask.r.the-intake-flow-renames-the-conversation) | fe:clavia/chat/types.ts:83 "title: string" · fe:clavia/chat/planner.ts:233 "export function titleFor(text: string) {" |
| chat-thread.f.meta | how long ago | `meta` | text | yes | no | n/a: not an id | the small grey line the rail prints beside the name. It is a finished piece of text and not a moment in time, so nothing can age it: all five makers write the word `now` into it and no code ever writes it again, which leaves every conversation a person starts reading `now` for as long as the tab is open. Only the five seeds carry anything else, and those are typed into the seed file. See chat-thread.r.meta-is-the-word-now-for-ever | fe:clavia/chat/types.ts:85 "meta: string" · fe:clavia/chat/chatStore.ts:227 "meta: 'now'" · fe:clavia/chat/sessions.ts:11 "meta: '12m'" |
| chat-thread.f.messages | turns | `messages` | json | yes | yes | n/a: keys are role, text, files, steps, cites, artifact, suggest and thinking, and not one of them is an id | the turns of the conversation in the order they happened, each one a person's bubble or the assistant's reply. The shape of a turn, and everything hanging off it, is chat-turn. It is marked personal because a person's own words are in it, word for word as typed | fe:clavia/chat/types.ts:86 "messages: Message[]" · fe:clavia/chat/types.ts:79 "export type Message = UserMessage" |
| chat-thread.f.cost | what the chat has cost | nothing: added up on read from the turns | number | no | no | n/a: not an id | the running total the header's dial shows, added up over the finished assistant turns of this conversation and compared against a budget of five dollars written into the code. It is stored nowhere and is worked out again on every draw. How each turn's share of it is arrived at, and why the figure is worth doubting, is chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | fe:clavia/chat/cost.ts:31 "export const threadCost = (t: Thread) =>" · fe:clavia/chat/cost.ts:35 "export const costBand = (n: number)" |

## 3. States
None: a conversation holds no state. `interface Thread` declares four fields — a handle, a name, the
rail's line of text and the turns — and not one of them records where the conversation has got to
(fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/types.ts:83 "title: string" ·
fe:clavia/chat/types.ts:85 "meta: string" · fe:clavia/chat/types.ts:86 "messages: Message[]"). The rail marks the open one from the
address in the browser rather than from anything in the record
(`fe:clavia/Shell.tsx:111 "aria-current={String(pathname ==="`). Pin, Mark as
unread and Archive look like states and are not: see
chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold.

## 4. Part-way states
None: a conversation itself holds nobody waiting. The waiting in this part happens inside one
assistant turn while it plays out, which is chat-turn.s.running, and the reach row below is how this
thing's actions meet it.

## 5. Part-way things that reach it
| id | part-way states | through link | source |
|---|---|---|---|
| chat-thread.reach.running-turn | chat-turn.s.running | n/a: a turn is kept inside the conversation's own turn list and is joined to it by position, not by a stored id — see chat-turn.r.a-turn-has-no-id | fe:clavia/chat/chatStore.ts:186 "messages: [...x.messages, thinking]" · fe:clavia/chat/ThreadScreen.tsx:342 "const busy = thread.messages.some((m)" |

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| chat-thread.l.draft | n/a: the request being put together, which is `useDraftStore` — a browser store with no record of its own, and no inventory thing. The request it turns into is obj-lb-request, whose own create action is obj-lb-request.lb-intake-create-request in part-4-requests | `id` on `Thread`, everything after the `rq-ses-` prefix | one | nothing | id only | n/a: nothing deletes a draft; `useDraftStore` has a create and a patch and no way to remove one | n/a: a draft has no archive and no archived state | n/a: drafts are never merged | n/a: a conversation is never copied; no code reads one to write another | fe:clavia/chat/chatStore.ts:237 "const id = `rq-ses-${draftId}`" · fe:clavia/intake/draftStore.ts:17 "interface DraftStore {" |
| chat-thread.l.playbook | n/a: the playbook record `OBJ_lb_playbook`, which belongs to part-2-playbooks and has no page; its reason is in the Not written table on part-0-front/features.md | `id` on `Thread`, everything after the `pb-ses-` prefix | one | nothing | id only | n/a: no action in this book deletes a playbook. The code has one, in the Playbooks part, and that part is not written, so this book has nothing to answer with yet | n/a: archiving a playbook is a Playbooks action, and that part is not written, so this book has nothing to answer with yet | n/a: playbooks are never merged; no action merges one | n/a: a conversation is never copied; no code reads one to write another | fe:clavia/playbooks/playbookChat.ts:8 "export const pbThreadId = (pbId: string)" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Send a message in a conversation, and get the turn it runs](../../answers/chat-thread-ask.md), [Open the conversation a playbook is changed in](../../answers/chat-thread-playbook-thread.md), [Delete a conversation](../../answers/chat-thread-remove.md), [Rename a conversation](../../answers/chat-thread-rename.md), [Start Submit with AI](../../answers/chat-thread-request-thread.md), [Take in a conversation another screen wrote](../../answers/chat-thread-seed.md), [Start a conversation from a message](../../answers/chat-thread-start.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | [chat-turn](../chat-turn/00-about.md) | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation shows a message and changes nothing | n/a: conversations are never merged; no action folds two into one |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (chat-turn). The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| chat-thread.c.runs-a-flow | this conversation runs one of the two flows | the handle begins `pb-ses-`, which runs the playbook flow, or `rq-ses-`, which runs the intake flow. Every other handle is answered by the written planner, and no third prefix is tested anywhere | fe:clavia/chat/chatStore.ts:188 "const pbId = pbIdOfThread(threadId)" · fe:clavia/chat/chatStore.ts:190 "const draftId = draftIdOfThread(threadId)" |
| chat-thread.c.there-is-something-to-send | the send button will take what is in the box | words have been typed, or at least one pill is sitting above the box. An empty box with one pill in it sends, and so does a box with words and no pill | fe:clavia/chat/Composer.tsx:162 "const canSend = !!text.trim() \|\| sorted.length > 0" · fe:clavia/chat/Composer.tsx:239 "if (!t && !sorted.length) return" |

## 9. Always-true rules

#### chat-thread.r.nothing-is-stored · Every conversation lives in the browser and nowhere else
**The system shall** keep the whole list of conversations in one store in the page, with nothing behind it and nothing written down, and **shall** build that list again from the five written seeds every time the app loads — so a conversation started, renamed or deleted in one visit leaves no trace in the next.

```rule
id: chat-thread.r.nothing-is-stored
ears: ubiquitous
uses: [chat-thread.f.id, chat-thread.f.messages]
cases: []
states: []
status: today
decision: none
questions: [q.chat-is-not-stored]
examples: [chat-thread.x.nothing-is-stored]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts:45 "export const useChatStore = create<ChatStore>((set, get) => {"
  - fe:clavia/chat/chatStore.ts:223 "threads: SEED_THREADS,"
  - fe:clavia/chat/sessions.ts:7 "export const SEED_THREADS: Thread[] = ["
```

This is the fact that shapes the whole part, and it is worth saying what it is not. It is not that
the chat is unfinished in places: it is that there is no record anywhere of a conversation held in
this surface. No call leaves the browser from the chat layer, no store in it carries persistence,
and the code says in its own words that nothing answers
(`fe:clavia/chat/chatStore.ts:18 "There is no model behind this, so"`). What the PM has settled is
only that this surface is the one the product must have, not that it stores anything today.
q.chat-is-not-stored is the one-way door that decides where a conversation lives, and it has four
options because the platform already has a stored chat of its own.

#### chat-thread.r.newest-first · A new conversation goes to the top
**When** a conversation is added to the list, **the system shall** put it in front of every other one, so History reads newest first and the one just started is the first row under it.

```rule
id: chat-thread.r.newest-first
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.newest-first]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts:227 "threads: [{ id, title: titleFor(text), meta: 'now', messages: [{ role: 'user', text }] }, ...s.threads]"
  - fe:clavia/chat/chatStore.ts:251 "threads: [thread, ...s.threads]"
  - fe:clavia/Shell.tsx:106 "{threads.map((t) => ("
```

#### chat-thread.r.meta-is-the-word-now-for-ever · The rail's time never moves
**The system shall** print beside each conversation in the rail a piece of text that was written when the conversation was made and is never written again — the word `now` for every conversation the app itself makes — so the rail cannot tell a conversation held a minute ago from one held an hour ago.

```rule
id: chat-thread.r.meta-is-the-word-now-for-ever
ears: ubiquitous
uses: [chat-thread.f.meta]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.meta-is-the-word-now-for-ever]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts:227 "meta: 'now'"
  - fe:clavia/chat/chatStore.ts:241 "meta: 'now',"
  - fe:clavia/projects/ProjectPage.tsx:47 "meta: 'now',"
  - fe:clavia/templates/TemplatePage.tsx:267 "meta: 'now',"
```

It is filed for the developers as `f.chat-thread-meta-is-a-literal` rather than asked as a product
question, because no option is in doubt: a list ordered by recency needs the moment, and the field
holds a rendered phrase instead. The five seeds read `12m`, `40m`, `2h`, `5h` and `1d` only because
those words are typed into the seed file.

#### chat-thread.r.who-may · Anyone with the app open may read, rename and delete any conversation
**The system shall** let whoever has the app open open, rename and delete every conversation in the list, and **shall** check nothing before it does — no conversation records whose it is, no role is read, and no call leaves the page for anything to check.

```rule
id: chat-thread.r.who-may
ears: ubiquitous
uses: [chat-thread.f.id]
cases: [who-may]
states: []
status: today
decision: none
questions: [q.chat-conversation-ownership]
examples: [chat-thread.x.who-may]
proofs: []
sources:
  - fe:clavia/chat/types.ts:82 "id: string"
  - fe:clavia/chat/types.ts:83 "title: string"
  - fe:clavia/chat/types.ts:85 "meta: string"
  - fe:clavia/chat/types.ts:86 "messages: Message[]"
  - fe:clavia/chat/chatStore.ts:281 "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
  - fe:clavia/chat/chatStore.ts:282 "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
```

**What replaces this rule is not settled by deciding to store a conversation.** It is settled by
q.chat-conversation-ownership, which asks who a kept conversation belongs to. Storing one without
answering that would leave every row reachable by anybody with a seat, which is this rule again on a
database instead of in a page. So this rule's successor is that question's, not the door's.

There is no hole here to close yet, because there is nothing to reach: the list is in the reader's
own page and holds only what they themselves put there. The moment q.chat-is-not-stored is settled
any way but leaving it a prototype, this rule stops being true and a conversation needs an owner,
which is why that question names it.

```example
id: chat-thread.x.nothing-is-stored
rules: [chat-thread.r.nothing-is-stored]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has five seeded conversations in History and has started two of her own
  - she has renamed one seeded conversation and deleted another
when: Ana reloads the page
then:
  - her two conversations are gone, and nothing anywhere records that they happened
  - the renamed conversation reads under its old name again
  - the deleted conversation is back in History
  - History holds exactly the five seeds, as it does on a machine that has never opened the app
proof: none
```

```example
id: chat-thread.x.newest-first
rules: [chat-thread.r.newest-first]
case: n/a: an always-true rule, not a case
states: []
given:
  - History lists the five seeds, with the Acme one at the top
when: Ana asks something new from the home screen
then:
  - the new conversation is the first row of History
  - the Acme seed is the second
proof: none
```

```example
id: chat-thread.x.meta-is-the-word-now-for-ever
rules: [chat-thread.r.meta-is-the-word-now-for-ever]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana started a conversation about Brightline at nine in the morning
when: she opens the rail at five in the afternoon, without reloading
then:
  - the Brightline row still reads now
  - the seeded Northwind row still reads 2h, which is the text its seed was written with
  - no row in the rail has moved its text since the page loaded
proof: none
```

```example
id: chat-thread.x.who-may
rules: [chat-thread.r.who-may]
case: who-may
states: []
given:
  - actor.link-guesser is Mo, who has the app open in a browser of his own
when: Mo opens /chat/ses-acme-cap, renames it and deletes it
then:
  - every one of the three works, and nothing refuses him
  - nobody else sees any of it, because the list he changed is the one in his own page
  - Ana's own copy of the five seeds is untouched
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | chat-thread.start | fe:clavia/home/HomeScreen.tsx:22 "void navigate(`/chat/${start(text)}`)" |
| create | chat-thread.seed | fe:clavia/templates/TemplatePage.tsx:264 "const id = seed({" |
| create | chat-thread.request-thread | fe:clavia/intake/IntakeListScreen.tsx:219 "run: () => navigate(`/chat/${requestThread()}`)" |
| create | chat-thread.playbook-thread | fe:clavia/artifact/ArtifactPanel.tsx:357 "const id = playbookThread(pb.id)" |
| update | chat-thread.rename | fe:clavia/chat/ThreadScreen.tsx:244 "if (save && draft.trim()) rename(thread.id, draft.trim())" |
| delete | chat-thread.remove | fe:clavia/chat/ThreadScreen.tsx:287 "label: 'Delete'," |
| archive | n/a: there is no archive. Archive sits in the More menu and shows a message; `interface Thread` declares no field it could be written to, and no second list exists to archive into. See chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold | fe:clavia/chat/ThreadScreen.tsx:388 "run: () => toast('Archived.')" · fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/types.ts:83 "title: string" · fe:clavia/chat/types.ts:85 "meta: string" · fe:clavia/chat/types.ts:86 "messages: Message[]" |
| restore | n/a: nothing to restore, because nothing is taken away but a delete, and a delete drops the conversation from the list outright | fe:clavia/chat/chatStore.ts:282 "threads: s.threads.filter((t) => t.id !== threadId)" |
| move | n/a: a conversation cannot be moved anywhere. Moving one into a project is offered from three menus and every one of them shows a message; nothing in the store takes a project | fe:clavia/chat/ThreadScreen.tsx:390 "run: () => toast('Moving chats into projects comes with the project page.')" · fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/types.ts:83 "title: string" · fe:clavia/chat/types.ts:85 "meta: string" · fe:clavia/chat/types.ts:86 "messages: Message[]" |
| copy | n/a: never copied. No code reads one conversation to write another: the five makers each build a fresh one, and Copy on a turn writes to the clipboard | fe:clavia/chat/chatStore.ts:222 "return {" · fe:clavia/chat/ThreadScreen.tsx:138 "const copy = (text: string) =>" |
| merge | n/a: never merged. Nothing anywhere folds two conversations into one; the only write that takes a conversation out of the list is the delete | fe:clavia/chat/chatStore.ts:282 "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) }))," |
| ask | chat-thread.ask | fe:clavia/chat/chatStore.ts:231 "ask: (threadId, text) => {" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| chat-thread.history.none | n/a: no action of this thing writes a history row | n/a: no history, audit, activity or log row is written anywhere in this part. The turn list is the conversation's own content and not a record of what was done to it, and nothing outside the page is told that anything happened | n/a: nothing is copied, because there is no row to copy into | n/a: no history row exists, so there is no name in one to read back | n/a: no history row is kept, because none is written | fe:clavia/chat/chatStore.ts:45 "export const useChatStore = create<ChatStore>((set, get) => {" · fe:clavia/chat/chatStore.ts:222 "return {" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| chat-thread.keep.until-the-page-reloads | A conversation lasts exactly as long as the open tab. Everything in it — the handle, the name and every word a person put into it — is erased when the page reloads, and the list is built again from the five written seeds. No date falls, no sweep runs and no request from a person is needed, because none of it was ever written down. What that costs is not only a lost conversation: there is also no way to keep one, so a person cannot be told where their words went, and nothing can be produced if they are ever asked for. Whether that stays true is q.chat-is-not-stored, whose recommended answer gives a conversation a row and a turn a row of its own. | n/a: no duty on part-0-front/goals-duties-cost.md names a conversation | fe:clavia/chat/chatStore.ts:45 "export const useChatStore = create<ChatStore>((set, get) => {" · fe:clavia/chat/chatStore.ts:223 "threads: SEED_THREADS," |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold | the title menu offers Pin and Mark as unread, and the More menu offers Pin chat and Archive, so a reader is told a conversation can be pinned, marked unread and archived — and is told the first of those twice, from two menus, in the same word | `interface Thread` declares a handle, a name, a line of text and the turns, and nothing else, so not one of the three can be recorded; all four menu items show a message and change nothing | q.chat-thread-has-no-pin-unread-or-archive | fe:clavia/chat/ThreadScreen.tsx:273 "run: () => toast('Pinned.')" · fe:clavia/chat/ThreadScreen.tsx:274 "run: () => toast('Marked unread.')" · fe:clavia/chat/ThreadScreen.tsx:387 "{ label: 'Pin chat', icon: 'pin', run: () => toast('Pinned.') }," · fe:clavia/chat/types.ts:82 "id: string" · fe:clavia/chat/types.ts:83 "title: string" · fe:clavia/chat/types.ts:85 "meta: string" · fe:clavia/chat/types.ts:86 "messages: Message[]" |

## 14. Open questions

```question
id: q.chat-is-not-stored
blocks: [chat-thread.r.nothing-is-stored, chat-thread.keep.until-the-page-reloads, chat-turn.r.a-turn-has-no-id, chat-turn.keep.with-its-conversation]
ask: The master chat keeps nothing: reload the page and every conversation held in it is gone, and the five written seeds are back. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second.
options: [keep it in the browser and nowhere else: the conversation list takes the persistence middleware it does not use today, so a reload no longer loses anything, with no table, no backend and no migration; one row for the conversation, with its turns kept as JSON on it; a row for the conversation and a row for each turn, every turn with an id of its own; rebuild the master chat's surface on the platform's own Enterprise Chat runtime, which already has a conversation row (service_hub_case), a turn row (service_hub_message), a record of which agent is answering (e_ai_agent_conversation_state) and a canvas row (e_artifact_detail), with the Legal Intake agent already wired into its turns; it stays a prototype and nothing is ever kept]
recommended: a row for the conversation and a row for each turn, every turn with an id of its own
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

**Why the recommendation is the third option.** A turn has no identity at all today
(chat-turn.r.a-turn-has-no-id), and that single absence is what makes Retry and Edit messages rather
than controls, what makes one reply impossible to put in a project, and what makes the price on a
reply impossible to attribute to anything afterwards. Giving a turn its own row is the only option
that settles all three.

**Why the first option is in the list, and what it does not buy.** It is the cheapest thing that
answers the harm this question actually states, and it is cheap for a reason that is on disk: the
chat's list is a plain store built with no middleware under it
(`fe:clavia/chat/chatStore.ts:45 "export const useChatStore = create<ChatStore>((set, get) => {"`),
from a library this app already depends on
(`fe:../package.json:40 "zustand": "^5.0.14"`) whose own persistence middleware is imported nowhere
in the app today. Turning it on needs no table, no server call and nothing to migrate.
What it does not buy is anybody else: a conversation kept in one browser cannot be shared, cannot be
read by a second person, cannot show who else is in it (q.chat-presence-is-empty), cannot be handed
to a colleague picking up the work, and cannot be produced later if anybody is ever asked for it. If
none of those is wanted, this is the whole answer and the door is not one-way at all. If any of them
is wanted, this option delays the door rather than closing it.

**What already exists, and what does not — because the fourth option is a build-cost judgement.**
What exists, and would be reused: four stored tables, and three Legal automations that touch them —
two read the conversation row, one renames it after the draft request it produced, two read the
record of which agent is answering, and the turn read takes the ten newest. That is real and it is
not small.

What does **not** exist, under every option including the fourth, is everything the master chat's
surface is: the eight written planner turns and the trace design behind them (`planner.ts`), the
price chip and its arithmetic (`cost.ts`), the canvas frame beside the conversation
(`artifactStore.ts`, `ArtifactPanel.tsx`), the three flows and the six handle prefixes they dispatch
on (`chatStore.ts:188-193`), and the bindings of every control on
[screens/part-1-chat.md](../../screens/part-1-chat.md). **None of that is priced, scoped or listed
anywhere in this book**, and nothing in the four tables supplies any of it. So the contrast to put
to the PM is not cheap against expensive: the second and third options keep this surface and put
storage under it, while the fourth keeps the storage and moves the surface onto a runtime whose
screens are not these. Which is cheaper depends entirely on a number nobody has produced, and this
question should not be answered as though the fourth were free.

**Why the door is one-way.** Every id in this part, every screen that reads the list and every flow
that writes it rests on a list that lives in one page. A conversation held before the answer lands
cannot be recovered afterwards under any option, because there is nothing to migrate from — so the
cost of waiting is paid in conversations, not in work.

**What this question does not settle.** Who may read, rename or delete a conversation once one is
kept. That is q.chat-conversation-ownership below, which waits behind this one: it cannot be
answered while the answer here may still be that nothing is kept, and this one cannot be built
without it.

```question
id: q.chat-conversation-ownership
blocks: [chat-thread.r.who-may]
ask: Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it.
options: [the person who started it owns it, nobody else may reach it, and sharing is a separate grant decided later; the person who started it owns it, and anybody in the legal team may read but not rename or delete; the workspace owns it and anybody with a seat may read any conversation, which is what happens today; ownership follows whatever the conversation is about, so a request conversation is reachable by whoever may see that request and a playbook conversation by whoever may see that playbook]
recommended: the person who started it owns it, nobody else may reach it, and sharing is a separate grant decided later
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

**This is a second one-way door, and it is one for the same reason as the first.** A conversation
stored with no record of who started it cannot be given an owner afterwards: there is nothing in the
row to work it out from. So whichever answer is taken has to be taken before the first conversation
is written, not after — and that is why it is asked here rather than left to the part that writes
the table.

The recommended option is the narrow one because it is the only one that cannot leak. The third is
what the code does today and is safe only while the list lives in one browser; on stored rows it
would mean any seat reads any conversation, including a lawyer's unsent view of a counterparty's
paper. The fourth is the most useful and the most work: it needs every flow to say what its
conversation is about, and three of the six handle shapes in this part are about nothing
(chat-thread.ask.r.a-project-or-template-conversation-has-no-flow), so there would be conversations
it could not answer for. Sharing is deliberately left out of all four — it is what
q.chat-presence-is-empty and the Share control wait on, and it should not be decided inside an
ownership question.

```question
id: q.chat-thread-has-no-pin-unread-or-archive
blocks: [chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold]
ask: Pin, Mark as unread and Archive are offered from two menus on a conversation, and Pin is offered from both in the same word. All four items show a message and change nothing, and the conversation's record has no field any of them could be written to. Which of the three are real?
options: [all three become fields, and pinning sorts the rail; pin only, and the other two items go; none of the three, and all four menu items go]
recommended: pin only, and the other two items go
default_if_no_answer: pin only, and the other two items go
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

Pinning is the one of the three with a visible job: the rail is ordered newest first
(chat-thread.r.newest-first) and a conversation somebody keeps coming back to has nowhere to sit.
Unread needs a mark per person against something that records who read what, and archive needs a
second list and a way back to it; both are features rather than fields, and neither can be built
before q.chat-is-not-stored is settled.
