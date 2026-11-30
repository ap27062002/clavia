---
slice: slice.lb-1148-newest-reply-only-follow-ups
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1148-reader
made_at: 2026-11-30T15:05:00Z
status: draft
slice_kind: bug
---

# Today: only the newest reply shows follow-ups, and they go when the next message is sent

The code was read on origin/main (010d8f8d2).

## 1. The ask
> Ask PM: older replies lose their follow-ups when a new reply starts

(Atlas LB-1148, filed from the automated QA run of 2026-11-28, case
qa.flow.chat-ask.same-time-target-follow-up-while-a-reply-runs, Book id
chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, status In Dev, Type Bug, Dev Category
Product, Area Chat, Severity Normal. Engineering decided it on 2026-11-29, Harshal Kotti: "Only the
newest reply shows follow-ups, as today, and they go when the next message is sent. No code change."
The book's rule said the opposite — a press under an older reply is taken and starts a second reply —
and had been `unknown` since 2026-11-20, waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows.
The book is what changes; the chat a person reaches already behaves as the decision says.)

The gap row the build first wrote for this ticket is `dropped`: the book was wrong, not the code. The
QA run of 2026-11-28 saw the reachable chat show 1 Suggestions list before the new send, under the
latest reply only, and 0 a second after it, which is exactly the decided behaviour. The store's own
reply (drawn only at /chat/<handle>, which no shown control makes) still keeps each reply's own set,
so this slice holds the book fix alone and no code change.

Seeds given to find_touched.py: chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | part-1-chat/chat-thread/ask.md | changes | seed; the rule said a press under an older reply starts a second reply, and the decision rewrites it to only the newest reply showing follow-ups, gone when the next message is sent | t.01, t.02, d.01 |
| chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs | part-1-chat/chat-thread/ask.md | changes | the rule's example; its press that started a second reply is replaced by an earlier reply with no Suggestions list | t.01 |
| chat-thread.ask.k.same-time | part-1-chat/chat-thread/ask.md | changes | the same-time case row; it names this rule, whose words now answer it | t.01 |
| chat-thread.ask.k.changed-while-open | part-1-chat/chat-thread/ask.md | changes | the changed-while-open case row; it names this rule, whose words now answer it | t.01 |
| chat-thread.ask.k.input-while-busy | part-1-chat/chat-thread/ask.md | changes | the input-while-busy case row; it names this rule, whose words now answer it | t.01 |
| chat-thread.ask.t.still-answering | part-1-chat/chat-thread/ask.md | changes | added by reader: its what-really-happens cell said a suggestion under an older reply is taken at that same moment, which the decision reverses | t.01 |
| chat-thread.ask~chat-turn.s.running | part-1-chat/chat-thread/ask.md | changes | added by reader: the part-way row said two replies then run together, which the decision reverses | t.01 |
| chat-turn.press-a-suggestion.k.same-time | part-1-chat/chat-turn/press-a-suggestion.md | changes | the press's same-time answer moves from the box's refusal rule to this rule, which now says what a press under an older reply does | t.01 |
| chat-thread.ask | part-1-chat/chat-thread/ask.md | reads | the action page that holds the rule | t.01 |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing the rule belongs to | n/a: the thing page is not changed |
| chat-turn.f.suggest | part-1-chat/chat-turn/00-about.md | reads | the field the rule's uses names; its meaning already says the whole set goes for good | t.01 |
| chat-turn.f.thinking | part-1-chat/chat-turn/00-about.md | reads | the field the rule's uses names; it is the part-way state the rule holds in | t.01 |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the state the rule names | t.01 |
| dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs | decisions/dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs.md | reads | the decision that carries the new words | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the store's reply draws its own Suggestions list while it is on screen and a press takes that reply's whole set away; the press calls onAsk |
| fe:clavia/chat/chatStore.ts | n/a | n/a | yes | added by reader: ask appends the person's message and starts the reply; nothing clears an older reply's set |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; it holds no follow-up or suggestion code |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; it holds no follow-up or suggestion code |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The store's own reply draws its Suggestions list for every reply that still holds a set, and a press takes that reply's whole set away; nothing clears an older reply's set when a newer turn starts. | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? (" | no |
| t.02 | A press under any reply calls onAsk with its words, which appends them as the person's turn and starts a reply, so nothing refuses it. | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | fe:clavia/chat/ThreadScreen.tsx "const onAsk = (t: string) => {" | no |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json id paths for this seed; a reply's set lives in the store in memory | 0 |
| used-by | grep app/src for suggestUsed and onAsk: ThreadScreen's own reply and the store's ask, nothing else | 0 |
| history | the rule writes no history row | 0 |
| timer | grep the reply's own code for setTimeout: the reply's timers draw steps, and none touches a set | 0 |
| shared-code | the set is drawn by BotTurn alone, and the press is ThreadView's onAsk; this slice changes neither | 0 |
| copy | grep app/src for a copy of a thread: nothing copies a conversation's turns | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the rule keeps a set in the page's own store and writes no id anywhere.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | only the newest reply shows follow-ups, and they go when the next message is sent, so no press under an older reply can start a second reply | the store's own reply keeps each reply's set and draws it while it is on screen, and a press under an older reply starts a second reply | wrong-fact |

The chat a person reaches is not this code: New Chat and a conversation opened from History draw the
copilot's own chat, and the QA run of 2026-11-28 saw it show 1 Suggestions list before the new send,
under the latest reply only, and 0 a second after it. The store's conversation is drawn only at
/chat/<handle>, which no shown control makes
(q.chat-ask-no-screen-reaches-the-chat-store-flows), so the decided words are the target for it and no
code change is asked by this ticket.

## 7. Already true?
Answer: part
- The chat a person reaches already shows follow-ups under the newest reply only and clears them when
  the next message is sent (the QA run of 2026-11-28, case
  qa.flow.chat-ask.same-time-target-follow-up-while-a-reply-runs), which is what the decision says.
- The store's own reply does not: it keeps each reply's set and draws it (t.01), and a press under an
  older reply starts a second reply (t.02). No screen reaches it this phase, so the book's rule is the
  target it will be built to, and this slice changes the book alone.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The store's own reply still draws an older reply's Suggestions set, and the book now says only the newest reply shows them. Is the store's code to follow when a screen reaches it, or does the reachable chat's own behaviour settle the rule for good? | no | t.01, t.02 |
