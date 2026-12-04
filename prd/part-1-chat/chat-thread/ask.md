---
id: chat-thread.ask
kind: action
thing: chat-thread
verb: domain
title: Send a message in a conversation, and get the turn it runs
feature: feat.chat-ask.scope.composer
who_may: [actor.lawyer, actor.requester]
started_from: [screen.composer.send, screen.bot-turn.suggestion, screen.request-artifact.submit, screen.question-card.next, screen.question-card.skip, screen.question-card.key]
started_by: []
touches: []
writes_fields: [chat-thread.f.messages, chat-thread.f.title]
writes_history: []
edits_kinds: []
status: draft
old_ids: [chat-thread.ask.r.the-chat-store-refuses-a-second-message -> chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.x.the-chat-store-refuses-a-second-message -> chat-thread.ask.x.one-typed-message-at-a-time]
---

# Send a message in a conversation, and get the turn it runs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-ask.md](../../answers/chat-thread-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Somebody sends a message into a conversation that is already open: it goes on the end of the turns,
an empty reply goes on after it, and that reply is filled in over the next few seconds. **This is
the one action in the book that chooses between the three AI flows**, and it chooses from the
conversation's handle and nothing else (chat-thread.ask.r.dispatch-is-by-prefix). Two of the three
flows write records that belong to other parts of this book; the third writes nothing but the reply
it is drawing.

Three controls start it. One is the box docked under the conversation. Another is a suggestion under
a reply. The third is the Submit button on the request sitting in the canvas, which sends the words
`Submit the request` as though somebody had typed them
(`fe:clavia/intake/RequestArtifact.tsx "ask(threadId, 'Submit the request')"`).

**No person reaches any of the three this phase** (2026-11-20). All three are drawn only in a conversation of the chat store, and no shown control makes one: see q.chat-ask-no-screen-reaches-the-chat-store-flows. The Submit button sits on the request canvas, which only an `rq-ses-` conversation opens, and nothing hands one out since LB-99, when Submit with AI began to open the agent. The three stay in `started_from` because the code still starts this action from them. The book has no way to mark a control as not reachable this phase.

Where the flows go. The playbook flow bumps a version on the prototype's playbook store and marks a
clause in the canvas; what a playbook, a version and a clause change are belongs to part-2-playbooks,
which is not written. The intake flow reads what was said into a request draft, looks the company
up, asks for what is missing and in the end adds a request; the request itself and the action that
creates it are part-4-requests' (obj-lb-request.lb-intake-create-request), and this page does not
restate them. Neither flow's writes land in a record this book has a link row for, which is why
section 4 has no rows.

## 2. Rules

#### chat-thread.ask.r.appends-and-runs · The message goes on the end, and a reply is started under it
**When** somebody sends a message into an open conversation, **the system shall** add it to the end of that conversation's turns, add an empty reply after it marked as running, and begin filling that reply in.

```rule
id: chat-thread.ask.r.appends-and-runs
ears: event
uses: [chat-thread.f.messages]
cases: []
states: [chat-turn.s.running]
status: today
decision: none
questions: []
examples: [chat-thread.ask.x.appends-and-runs]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "append(threadId, { role: 'user', text })"
  - fe:clavia/chat/chatStore.ts "run(threadId, text)"
  - fe:clavia/chat/chatStore.ts "const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }"
```

#### chat-thread.ask.r.dispatch-is-by-prefix · Which flow answers is decided by the first letters of the handle
**When** a turn runs, **the system shall** choose the flow that answers it from the conversation's handle alone: a handle beginning `pb-ses-` runs the playbook flow, a handle beginning `rq-ses-` runs the intake flow, and every other handle is answered by the written planner — and **shall** test nothing else, not what was asked, not what screen the conversation was started from, and not what the conversation already holds. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.ask.r.dispatch-is-by-prefix
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [chat-thread.ask.x.dispatch-is-by-prefix]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "const pbId = pbIdOfThread(threadId)"
  - fe:clavia/chat/chatStore.ts "const draftId = draftIdOfThread(threadId)"
  - fe:clavia/playbooks/playbookChat.ts "export const pbIdOfThread = (threadId: string) => (threadId.startsWith('pb-ses-') ? threadId.slice(7) : null)"
  - fe:clavia/intake/draftStore.ts "export const draftIdOfThread = (threadId: string) => (threadId.startsWith('rq-ses-') ? threadId.slice(7) : null)"
```

**The test is a string, in three places, and nobody chose it as a design.** Each of the two prefix
tests is one line in the helper beside the flow it belongs to, and the request conversation's
prefix is tested a third time, on its own, by the screen that puts the request in the canvas
(`fe:clavia/chat/ThreadScreen.tsx "const draft = threadId?.startsWith('rq-ses-') ? threadId.slice(7) : null"`).
Two of those three cut seven characters off the front by a written number rather than by the length
of the prefix, so a prefix could not be renamed without finding all three. Both the prefix and the
number of characters are the kind of thing a reader would expect to find declared once, and they
are not declared anywhere.

**Marked removed in the book on 2026-11-20** (chg.2026-11-20.chat-rules-no-proof-can-test). The PM's chat-thread.r.how-chat-reaches-the-ai-flows
replaced it: the words of the message pick the flow, whatever the handle. That rule says in its own
words that it replaces this one. This rule stays as the record of what the code does today.

#### chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever · A playbook turn whose editor is closed says so
**If** a turn runs in a playbook conversation and there is no live playbook editor to write through, **then the system shall** land the reply with a message saying the playbook is closed, so the turn ends spoken rather than spinning.

```rule
id: chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever
ears: unwanted
uses: [chat-turn.f.thinking]
cases: [same-time]
states: [chat-turn.s.running]
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "if (!editor || !pb) return land({ text: PB_CLOSED }, 420)"
  - fe:clavia/chat/chatStore.ts "const editor = livePlaybookEditor(pbKey)"
```

**The id names the trap this rule replaced, and the trap is fixed.** Before LB-169 the empty reply
was added before the flow discovered it had no playbook, and nothing ever cleared it — a reply
marked running for ever, in a conversation the composer then refused to type into
(chat-thread.ask.r.one-typed-message-at-a-time). LB-169 rewired the turn to write through the live
playbook editor, and the no-editor branch now lands a spoken refusal in the same tick-chain as every
other reply, clearing the running flag. The code's own comment says the intent: "nothing to write
to, so say that rather than go quiet" (`fe:clavia/chat/chatStore.ts:81`). The findings row
`f.chat-playbook-turn-can-leave-a-reply-running-for-ever` is retired with it.

#### chat-thread.ask.r.a-project-or-template-conversation-has-no-flow · A project's chat and a template's draft look like flows and are not
**When** a turn runs in a conversation opened from a project or from a template, **the system shall** answer it with the written planner, which reads nothing of that project and nothing of that template — because only two prefixes are tested, and neither of those two conversations carries one of them.

```rule
id: chat-thread.ask.r.a-project-or-template-conversation-has-no-flow
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.a-project-or-template-conversation-has-no-flow]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "const turn = planTurn(prompt)"
  - fe:clavia/projects/ProjectPage.tsx "id: `proj-ses-${p.id}-${c.id}`,"
  - fe:clavia/templates/use/UseTemplatePage.tsx "id: `tpl-ses-${pbUid('draft')}`,"
```

Both conversations arrive with an opening exchange their own screen wrote, which reads as though
the project or the template had been taken in. The second question asked in either is answered by
the written planner on the words alone, so a follow-up about a project's own documents is answered
out of the planner's eight written plans or its written fallback. This is filed for the developers
as `f.chat-project-and-template-threads-have-no-flow`; what the book records is that the two
prefixes look like flow prefixes and are not.

#### chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches · The written planner picks the first plan whose pattern matches
**When** the written planner answers a turn, **the system shall** put the message into lower case, take the first of eight written plans whose pattern it matches, and use a ninth written answer when it matches none.

```rule
id: chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.the-plan-is-the-first-written-one-that-matches]
proofs: []
sources:
  - fe:clavia/chat/planner.ts "const q = prompt.toLowerCase()"
  - fe:clavia/chat/planner.ts "return (PLANS.find((p) => p.match.test(q))?.turn ?? FALLBACK)"
  - fe:clavia/chat/planner.ts "const PLANS: { match: RegExp; turn: Turn }[] = ["
```

Order decides, and the patterns overlap. A message naming Acme matches the first plan if it also
names replying and the second otherwise; a message naming a renewal notice matches the notice plan
unless it names signing first, which the plan above it takes. So the answer a person gets can turn
on which of two words they used and in which order they put them, and nothing on screen suggests
that is what happened.

#### chat-thread.ask.r.the-trace-is-written-into-the-code · Every step, result and citation in a planned reply is a sentence somebody typed
**When** the written planner answers a turn, **the system shall** show a trace whose every step, every result row, every count, every citation and every suggestion is a value written into the code beside that plan, and **shall** make no call of any kind — nothing is searched, nothing is read, and no system named in the trace is reached.

```rule
id: chat-thread.ask.r.the-trace-is-written-into-the-code
ears: event
uses: [chat-turn.f.steps, chat-turn.f.cites, chat-turn.f.suggest]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.the-trace-is-written-into-the-code]
proofs: []
sources:
  - fe:clavia/chat/planner.ts "// planFor / answerFor (app.js). There is no model behind this yet: a plan is"
  - fe:clavia/chat/planner.ts "rows: ["
  - fe:clavia/chat/planner.ts "{ source: 'skill', query: 'Negotiation reply — position first, one offer, no new promises', count: 'applied' },"
  - fe:clavia/chat/planner.ts "cites: [{ source: 'sharepoint', title: 'Signing authority matrix 2026.xlsx', label: 'Signing matrix' }],"
```

This is the rule that keeps the rest of the part honest, so it is worth being exact about what the
trace is. It is a true record of nothing: a step that says it searched iManage names iManage, draws
iManage's logo, lists three documents and says how many it found, and iManage was not contacted.
Twenty-two systems can be named this way and every one of them is unreachable — see
[kind.trace-source](../kinds-trace-source.md). The code gives its own reason for the trace looking
like work rather than like one fixed list: *one fixed trace under every answer is the tell that
nothing was looked up* (`fe:clavia/chat/planner.ts "things, because one fixed trace under every answer is the tell that nothing"`).

#### chat-thread.ask.r.the-fallback-says-it-found-nothing · An unmatched message is answered by an answer that admits it found nothing
**When** a message matches none of the written plans, **the system shall** answer it with the written fallback, which says that nothing in the company's own playbooks or vaults answers the question directly, names the one playbook it always names, and asks for a contract or a counterparty.

```rule
id: chat-thread.ask.r.the-fallback-says-it-found-nothing
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.the-fallback-says-it-found-nothing]
proofs: []
sources:
  - fe:clavia/chat/planner.ts "const FALLBACK: Turn = {"
  - fe:clavia/chat/planner.ts "Nothing in our playbooks or vaults answers that directly."
  - fe:clavia/chat/planner.ts "{ source: 'think', query: 'Nothing in our paper answers it directly.' },"
```

It is the most truthful reply in the part, and it is still a written one: the three steps above it
claim a search of the company's own paper, a search of the web and a piece of reasoning, and the
playbook it names is always the same one.

#### chat-thread.ask.r.review-table-paths-join-home-for-legal-people · On Home, a Legal person's message can take a review-table path as well as a Home job
**While** the person sending on Home is a Legal person, **when** they send a message, **the system shall** try it against Home's own chat jobs (kind.chat-job) and the review-table paths of kind.review-home-message alike, run whichever fits, never let a review-table path keep a Home job from running, and answer with the review-table can't-help line, the last row of that list, only when neither fits, in place of chat-thread.ask.r.the-fallback-says-it-found-nothing.

```rule
id: chat-thread.ask.r.review-table-paths-join-home-for-legal-people
ears: complex
uses: [chat-thread.f.messages, legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits, chat-thread.ask.r.the-fallback-says-it-found-nothing]
cases: [scope]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [chat-thread.ask.x.grace-on-home-gets-both]
proofs: []
sources:
  - pm:request-2026-11-30-review-tables.md "Home keeps its other jobs; B2.1 adds the review-table paths"
  - pm:request-2026-11-30-review-tables.md " line is said only when nothing else fits."
```

**What this rule adds, and what it leaves alone.** It adds paths and replaces none: the renewal
calendar and the issues list stay their own jobs (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs),
and the order within the review-table paths is that list's own
(conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins). A Non-legal person on Home gets
no review-table path and is told nothing of review tables
(legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables); otherwise Home answers
them as it does today, the fallback included (legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages,
Hitansh Chandra's answer of 30 Nov). The words of the fallback rule and of
chat-thread.ask.r.one-typed-message-at-a-time are not changed; for a Legal person on Home this rule's can't-help
line answers in the fallback's place. Every other
chat keeps the fallback as it was. These two rules are part-1's cross-part rows for Home, which the plan check
leaves in part-1 (dec.2026-11-30.review-table-chat-lives-in-part-10); Clavia's review-table replies stay in part-10.
Which one runs when a Home job and a
review-table path both fit the same words is chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit.

#### chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit · When a Home job and a review-table path both fit, Clavia takes the clear one or asks
**If** a Legal person's message on Home fits one of Home's own chat jobs and also a review-table path (a summary of one contract, a draft to one counterparty), **then the system shall** have Clavia take the path that clearly fits the words and run only that one; **when** both fit and Clavia is unsure which the person wants, it asks on the question card which one, offering the Home job and the review-table path, and runs only the one picked.

```rule
id: chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit
ears: unwanted
uses: [chat-thread.f.messages]
cases: [scope]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.ask.x.a-summary-both-could-answer, chat-thread.ask.x.both-fit-and-clavia-asks]
proofs: []
sources:
  - pm:request-2026-11-30-review-tables.md "Home keeps its other jobs; B2.1 adds the review-table paths"
  - pm:request-2026-11-30-review-tables.md "It always depends on Clavia, it should always clarify when confused"
```

#### chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box · In a template's chat, a typed message waits in the box with send off until the reply ends
**While** Clavia is still working on a reply in a chat a template flow runs in (Describe, Upload, Extract, or a template's conversation), **when** somebody types a message, **the system shall** not send it: the words stay in the box, and the send button stays off until the reply ends, when it comes on again with the words still there.

```rule
id: chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box
ears: complex
uses: [chat-turn.f.thinking, screen.composer.send]
cases: [same-time, input-while-busy]
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.ask.x.a-template-chat-keeps-a-typed-message-in-the-box, chat-thread.ask.x.send-comes-back-when-the-reply-ends]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "While Clavia is working, a typed message is not sent: it stays in the box and the send button is off until the reply ends."
  - pm:request-2026-11-26-templates.md "(Same as Intake. The design instead posts "
```

**This replaces the design's line.** The Templates prototype posts "One moment: I am still working on
the last step." when a second message is sent; the request replaces that with the box keeping the
words and send staying off, as Intake does. Nothing is posted, so the conversation holds no message
the person did not mean to send. This is for the template chats only; every other chat keeps
chat-thread.ask.r.one-typed-message-at-a-time, which is the Chat part's.

#### chat-thread.ask.r.one-typed-message-at-a-time · A chat's box refuses a typed message while the reply runs, and says so
**While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

```rule
id: chat-thread.ask.r.one-typed-message-at-a-time
ears: complex
uses: [chat-turn.f.thinking]
cases: [same-time, input-while-busy]
states: [chat-turn.s.running]
status: decided
decision: dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why
questions: []
examples: [chat-thread.ask.x.one-typed-message-at-a-time]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "const busy = thread.messages.some((m)"
  - fe:clavia/chat/ThreadScreen.tsx "toast('Clavia is still answering — send that once it lands.')"
  - fe:clavia/chat/CopilotDock.tsx "if (refusal) return false"
  - fe:clavia/chat/CopilotDock.tsx "const refusal = sendRefusal"
  - fe:clavia/chat/Composer.tsx "if (sent === false) return"
```

This is what the code does today, and it keeps the id it always had: every chat job's same-time row
and the proof of a second typed message name it for this behaviour. The chat screen's own box already
shows the line; the box docked under a chat refuses the press and shows nothing, so this slice brings
it into line. The template chats' rule above has an id of its own. The press is taken and then
refused, so send looks on; the template chats' rule keeps send off instead.

#### chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs · Only the newest reply shows follow-ups, and they go when the next message is sent
**While** a reply in the open conversation is still running, **when** somebody looks at an earlier reply, **then the system shall** show no follow-ups under it, since only the newest reply shows its own set and that set goes when the next message is sent, so no press under an older reply can start a second reply.

```rule
id: chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs
ears: complex
uses: [chat-turn.f.suggest, chat-turn.f.thinking]
cases: [same-time]
states: [chat-turn.s.running]
status: decided
decision: dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs
questions: []
examples: [chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "const [suggestUsed, setSuggestUsed] = useState(false)"
  - fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? ("
  - fe:clavia/chat/ThreadScreen.tsx "setSuggestUsed(true)"
  - fe:clavia/chat/ThreadScreen.tsx "const onAsk = (t: string) => {"
  - fe:clavia/chat/ThreadScreen.tsx "if (thread) ask(thread.id, t)"
```

This is a target, and it keeps the id it always had: engineering decided on Atlas LB-1148 on
2026-11-29 that only the newest reply shows follow-ups and that they go when the next message is
sent, which is what the reachable chat already does (the automated QA run of 2026-11-28 saw one
Suggestions list under the latest reply before a send and none a second after it). The store's own
reply draws its set per reply and takes the whole set away when one of it is pressed, so a build
that reaches this conversation brings it in line with the box's own refusal
(chat-thread.ask.r.one-typed-message-at-a-time): one reply runs at a time, and no press under an
older reply can start a second one.

#### chat-thread.ask.r.the-pace-is-a-display-decision · The reply is spread out on a clock that starts nothing
**When** the written planner answers a turn, **the system shall** space the reply out on four fixed waits — before the first step goes out, while it is out, after it lands, and before the answer — and **shall** do nothing at each wait but draw the next line, since there is nothing running for it to wait on.

```rule
id: chat-thread.ask.r.the-pace-is-a-display-decision
ears: event
uses: [chat-turn.f.steps, chat-turn.f.thinking]
cases: [time]
states: [chat-turn.s.running]
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.the-pace-is-a-display-decision]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "the pace is a design decision: a run you cannot read is not a trace. */"
  - fe:clavia/chat/chatStore.ts "lead: 1400, // before the first call goes out"
  - fe:clavia/chat/chatStore.ts "turn.steps.forEach((step, i) => {"
  - fe:clavia/chat/chatStore.ts "at += PACE.answer"
```

The waits are 1400, 2800 and 1500 milliseconds per step and 1200 before the answer, so a reply with
three steps takes about fifteen and a half seconds from the moment somebody presses send. No actor of this
book is a timer because of this: the four schedules do not start any work, and nothing is waiting on
them but the drawing.

#### chat-thread.ask.r.pills-are-flattened-into-the-text · The pills above the box become words in front of the message, except a skill, and the two tools also turn themselves on
**When** a message is sent with pills set above the box, **the system shall** join the labels of every pill except a skill, in a fixed order, into one line, put that line in front of the typed words, send the two as a single message, and keep no record of what any of those pills was; a skill does not join this line: it rides as its own "/name" chip, whose id is sent with the message instead (chat-thread.ask.r.a-picked-skill-is-loaded). Ticking Web search or Deep research does one thing besides joining that line: **the system shall** turn that tool on for that message as the platform's own `defaultTools`, which the platform reads as that tool being wanted for the message; **the system shall not** carry `defaultTools` on a message the box had no tick for. **The system shall** keep a tick on after the message has gone, so the next message carries the tool again, until the person unticks it in the + menu or takes its chip off.

```rule
id: chat-thread.ask.r.pills-are-flattened-into-the-text
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-12-02.web-search-and-deep-research-reach-the-agent
questions: []
examples: [chat-thread.ask.x.pills-are-flattened-into-the-text]
proofs: []
sources:
  - pm:engineering-2026-12-02-lb-1764.md "Web search and Deep research reach the agent"
  - pm:engineering-2026-12-02-lb-1764.md "the labels stay in front of the message as today"
  - pm:engineering-2026-12-02-lb-1764.md "STAYS ON after a send"
  - fe:clavia/chat/Composer.tsx "const m = line.length ? line.map((p) => p.label).join"
  - fe:clavia/chat/Composer.tsx "const ORDER: Record<PillKind, number> = { what: 0, who: 1, skill: 2, where: 3, tag: 4, src: 5 }"
  - fe:data/composerAttachments.ts "webSearch: on.has('webSearch'),"
  - fe:data/modelPick.ts "defaultTools?: ComposerExtra['defaultTools']"
  - fe:clavia/chat/Composer.tsx "// the files went with it; the tools stay on, as there"
```

A pill is one of five kinds — something to make, a colleague or agent, a skill, a project, or a
source such as the web. Four of the five are thrown away once this line is composed, and are no
thing or field of one, and what is left of a choice of agent is its name in the first few words of
what the person is recorded as having said. The two source pills are the exception beside a skill:
ticking Web search or Deep research puts `Web search` or `Deep research` into that same line of
labels, and it also switches that tool on for the message, so the agent really searches the web or
really runs the research. The tick is not cleared by the send
(`fe:clavia/chat/Composer.tsx "// the files went with it; the tools stay on, as there"`): it sits on
the box's chip row until the person unticks it, and every message sent while it is on carries the
tool again. A skill is the other exception: it
no longer rides as a written name flattened into that line. Typing "/" now opens the skill library
(the 14 legal skills attached to Clavia's agent, chat-thread.ask.r.slash-opens-the-skill-library),
and a pick rides as its own "/name" chip whose id is sent with the message
(chat-thread.ask.r.a-picked-skill-is-loaded); the "+" menu's Skills submenu, which used to add the
same kind of pill, is gone. The names left as a written list in the box itself are seven agents and
the seeded projects.

#### chat-thread.ask.r.slash-opens-the-skill-library · A "/" in the New Chat message box opens the skill library
**When** a lawyer or legal admin starts a word with "/" in the box — docked under a conversation, or the one on the home screen — **the system shall** draw the skill library below it, the same 14 legal skills offered on Clavia's agent that the Word add-in's Ask Clavia tab lists, Clavia's own 5 working skills left out, each by name and narrowing as more letters go in. Hovering a row, or stepping onto it with the up and down arrows, **shall** show a small card beside that row with the start of its description, drawn over the rest of the menu rather than beneath it. Choosing a row **shall** pull the "/" and whatever was typed after it back out, leaving a single "/name" chip in their place — its own description still on hover — and that chip never joins the other pills when the line is put together (chat-thread.ask.r.pills-are-flattened-into-the-text). The "/" is now the only door in, since the "+" menu's Skills row is gone. An agent offering no skills draws an empty list with that said plainly, a list the server cannot fetch draws its own line about that, and either way the box still lets the message go.

```rule
id: chat-thread.ask.r.slash-opens-the-skill-library
ears: event
uses: []
cases: [empty-input, call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat, chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read]
proofs: []
sources:
  - pm:request-2026-11-15-new-chat-skill-library.md "Main clavia agent me bhi kr dena ye"
  - pm:request-2026-11-15-new-chat-skill-library.md "The skill library LB-840 put in Ask Clavia (Word and the request document view) should be in New Chat"
  - pm:request-2026-11-15-new-chat-skill-library.md "the same as Word"
  - pm:request-2026-11-15-new-chat-skill-library.md "Skills submenu goes"
  - pm:answers.md "yes: the 14 legal skills show, the same everywhere; Clavia's own 5 working skills stay hidden (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
  - pm:answers.md "/ : it opens only by typing / (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
```

#### chat-thread.ask.r.a-picked-skill-is-loaded · A skill picked in the New Chat message box is the one Clavia works with on that turn
**When** a message goes out of New Chat's box with a skill chip sitting in it, **the system shall** hand that skill's id along with the words, so Clavia reads it in before answering, and the turn that lands **shall** still show the chip itself, "/name"; whatever is typed after carries no skill of its own until another chip is set.

```rule
id: chat-thread.ask.r.a-picked-skill-is-loaded
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill]
proofs: []
sources:
  - pm:request-2026-11-15-new-chat-skill-library.md "A picked skill is used: Clavia loads it for that answer"
  - pm:request-2026-11-15-new-chat-skill-library.md "The same skills: the legal skills attached to Clavia's agent"
  - pm:answers.md "clavia loads and answers: a picked skill is loaded and Clavia follows it for that answer (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
```

#### chat-thread.ask.r.pills-with-an-empty-box-still-send · Pills alone are a message, with nothing after the dash
**If** the box holds no words but at least one pill is set, **then the system shall** send the message anyway, as the pill line followed by a dash and nothing else, and **shall** pass that to the flow as the whole of what was asked.

```rule
id: chat-thread.ask.r.pills-with-an-empty-box-still-send
ears: unwanted
uses: [chat-turn.f.text]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.ask.x.pills-with-an-empty-box-still-send]
proofs: []
sources:
  - fe:clavia/chat/Composer.tsx "if (!t && !sorted.length"
  - fe:clavia/chat/Composer.tsx "const sent = onSend(m ?"
  - fe:clavia/chat/Composer.tsx "const canSend = !!text.trim() || sorted.length > 0"
```

So a person who picks an agent from the plus menu and presses send without typing has asked
`NDA Reviewer — `, and the written planner matches that against its eight patterns like any other
message. The box's send is enabled in exactly this state, so nothing on screen discourages it.

#### chat-thread.ask.r.the-model-choice-never-reaches-the-turn · Removed 2026-11-28: the model picker comes out with the old composer
**Removed.** The PM replaced the ask box with the new composer on 2026-11-28 and took the model picker out with it (dec.2026-11-28.the-new-composer-replaces-the-old-one), so there is no choice left to reach a turn. What the picker did while it was there is kept below as the record, and it answers q.chat-model-picker-does-nothing: the control goes rather than being made to work. **A new control came back on 2026-12-01:** chat-thread.pick-a-model (dec.2026-12-01.a-model-choice-comes-back-under-the-box) offers Auto and the workspace's enabled models under the box, and its choice goes with the message.
**When** somebody picks one of the six models offered beside the box, **the system shall** change the words on the button and **shall** carry the choice no further, because the code that sends a message does not read it and no turn records which model answered.

```rule
id: chat-thread.ask.r.the-model-choice-never-reaches-the-turn
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
status: removed
decision: dec.2026-11-28.the-new-composer-replaces-the-old-one
questions: [q.chat-model-picker-does-nothing]
examples: [chat-thread.ask.x.the-model-choice-never-reaches-the-turn]
proofs: []
sources:
  - fe:clavia/chat/Composer.tsx "const [model, setModel] = useState('auto')"
  - fe:clavia/chat/Composer.tsx "{MODELS.find((m) => m.id === model)!.n}"
  - fe:clavia/chat/Composer.tsx "const submit = () => {"
```

Some boxes offered no model at all: a project's own ask box was asked to leave the menu out, on
the grounds that one thing is answering there. Since 2026-11-28 no box draws the menu
(pm:answers.md "the model picker and the Apps menu both come out with it"), and the box still takes the old switch but reads it no more
(`fe:clavia/chat/Composer.tsx "No longer read: the bar has no model picker"`).

The choice dies with the box, which is thrown away and built again whenever a different conversation
is opened (`fe:clavia/chat/ThreadScreen.tsx "key={thread.id}"`), so it does not even last
across conversations. Meanwhile the chip under every reply prices that reply at one of two written
tiers (chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer), and one of the two carries
the name of a model this picker offers — which turns an inert control into a misleading one, for the
reason set out on conv.money.r.nothing-meters-a-money-figure-in-the-chat.

#### chat-thread.ask.r.the-apps-menu-connects-nothing · Removed 2026-11-28: the Apps menu comes out with the old composer
**Removed.** The same ruling of 2026-11-28 took the Apps menu out (dec.2026-11-28.the-new-composer-replaces-the-old-one), so no tick claims anything about the workspace any more. What it did while it was there is kept below as the record.
**When** somebody ticks or unticks one of the five apps in the box's Apps menu, **the system shall** change the tick and the count of connected apps beside it and nothing else — the tick is read by nothing outside that menu, it reaches no message, and it is forgotten when the box is thrown away.

```rule
id: chat-thread.ask.r.the-apps-menu-connects-nothing
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
status: removed
decision: dec.2026-11-28.the-new-composer-replaces-the-old-one
questions: [q.chat-apps-toggles-connect-nothing]
examples: [chat-thread.ask.x.the-apps-menu-connects-nothing]
proofs: []
sources:
  - fe:clavia/chat/Composer.tsx "const [apps, setApps] = useState(APPS)"
  - fe:clavia/chat/Composer.tsx "onClick={() => setApps((xs) => xs.map((x) => (x.id === a.id ? { ...x, on: !x.on } : x)))}"
  - fe:clavia/chat/Composer.tsx "const appCount = apps.filter((a) => a.on).length"
  - fe:clavia/chat/Composer.tsx "{appCount ? `${appCount} connected` : ''}"
```

The word on screen is the problem rather than the tick. *Connected* is a claim about the workspace,
and four of the five apps begin ticked, so a person reading the menu is told the company is
connected to four systems that nothing in the app has ever reached. The same five names appear in
the trace of a written reply as systems that were searched, which makes the claim read as confirmed.

#### chat-thread.ask.r.a-create-pill-only-changes-the-words · Choosing something to create adds words and a prompt, and makes nothing
**When** somebody chooses Document, Presentation, Sheet, App or Routine from the Projects ask box, **the system shall** add a pill saying what is to be made and change the box's prompt to ask for the detail it would need, and **shall** make nothing and reserve nothing — that box's choice reaches the turn only as the words in front of the message. **In** the box where Clavia's agent answers, the Create section's Document, Presentation and Sheet go further: the kind rides with the message as messageContext.create.type, which the platform turns into one instruction for the agent (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section).

```rule
id: chat-thread.ask.r.a-create-pill-only-changes-the-words
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-12-01.create-sends-its-type
questions: []
examples: [chat-thread.ask.x.a-create-pill-only-changes-the-words]
proofs: []
sources:
  - fe:clavia/chat/Composer.tsx "addPill({ kind: 'what', icon: c.i, label: `Create ${c.c.toLowerCase()}`, hint: c.hint })"
  - fe:clavia/chat/Composer.tsx "{ c: 'Document', i: 'doc', hint: 'A document about what? Say the subject and who reads it.' },"
  - fe:clavia/chat/Composer.tsx "(hinted?.hint ?? placeholder)"
```

That box is the Projects one: it keeps its own Create list, of five rows, and none of them sends a kind. The box where Clavia's agent answers is the one that both draws the mode and sends the type (dec.2026-12-01.create-sends-its-type).

#### chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead · A suggestion that says Open and a request number leaves the conversation
**If** a suggestion reads the word open followed by a request number, **then the system shall** go to that request's page instead of sending the suggestion as a message, so no turn is added and no reply runs.

```rule
id: chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead
ears: unwanted
uses: [chat-turn.f.suggest]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.a-suggestion-that-names-a-request-opens-it-instead]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "const open = /^open (rq-\d+)$/i.exec(t.trim())"
  - fe:clavia/chat/ThreadScreen.tsx "if (open) return navigate(`/intake/${open[1]!.toUpperCase()}`)"
  - fe:clavia/chat/chatStore.ts "Submitted. **${id}** is with legal now"
```

The test is on the words of the suggestion and not on what produced it, so it is the one place in
the part where what a reply says changes what pressing it does. The intake flow is what produces
such suggestions, and the request it names is in a browser store that nothing outside this visit can
read, so the page it leads to is a page for a record that will not be there after a reload.

#### chat-thread.ask.r.the-intake-flow-renames-the-conversation · The intake flow writes the draft's own title over the conversation's name
**When** a turn in a request conversation works out a title for the draft, **the system shall** write that title over the conversation's name, so the name in the header and in the rail changes part way through the conversation without anybody renaming it.

```rule
id: chat-thread.ask.r.the-intake-flow-renames-the-conversation
ears: event
uses: [chat-thread.f.title]
cases: [part-done]
states: []
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [chat-thread.ask.x.the-intake-flow-renames-the-conversation]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "if (d.title) set((s) => ({ threads: s.threads.map((x) => (x.id === threadId ? { ...x, title: d.title! } : x)) }))"
  - fe:clavia/chat/chatStore.ts "title: 'New request',"
```

## 3. Examples

```example
id: chat-thread.ask.x.appends-and-runs
rules: [chat-thread.ask.r.appends-and-runs]
case: n/a: a plain behaviour, not a case
states: [chat-turn.s.running]
given:
  - Ana has a conversation with four turns in it
when: Ana sends "and what about termination?"
then:
  - her message is the fifth turn
  - an empty reply is the sixth, marked as running, with its trace open
  - the conversation scrolls to the bottom
  - read back: once the reply lands, Ana opens another screen and comes back through History, and the conversation holds six turns, the fifth being her message
proof: none
```

```example
id: chat-thread.ask.x.dispatch-is-by-prefix
rules: [chat-thread.ask.r.dispatch-is-by-prefix]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has three conversations open in turn: one handled pb-ses-dpa, one handled rq-ses-request-draft-k31, and one handled live-2
when: Ana sends the words "what is our position on audits?" into each of the three
then:
  - the first is answered by the playbook flow, which looks for a change to make to the DPA playbook
  - the second is answered by the intake flow, which reads the words into the draft and asks for the next thing
  - the third is answered by the written planner, which matches the word audit and gives its written DPA answer
  - the same words got three different answers, and the only thing that differed was the handle
  - read back: each conversation opened again from History holds the words as its newest turn of Ana's, with the reply its own flow gave under it
proof: none
```

```example
id: chat-thread.ask.x.a-project-or-template-conversation-has-no-flow
rules: [chat-thread.ask.r.a-project-or-template-conversation-has-no-flow]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana opens a chat inside the Northwind project, which arrives with an opening exchange about the project
when: Ana asks "which of these documents is the riskiest?"
then:
  - the answer comes from the written planner, which matched none of its plans and used the fallback
  - the reply says nothing in the playbooks or vaults answers that directly
  - nothing of the Northwind project was read, and the project's own documents were never looked at
  - read back: the Northwind project's page shows the same documents it showed before she asked
proof: none
```

```example
id: chat-thread.ask.x.the-plan-is-the-first-written-one-that-matches
rules: [chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is in a conversation with no flow prefix
when: Ana sends "write back to Dana about the cap", and then, separately, "what does Acme's cap say?"
then:
  - the first gets the drafted-reply answer, because it names writing back and names the cap
  - the second gets the four-changes answer, because it names Acme but not writing back
  - neither question was read: each matched a pattern, and the pattern decided the whole reply
  - read back: the conversation opened again from History holds both replies, each under the question it matched
proof: none
```

```example
id: chat-thread.ask.x.the-trace-is-written-into-the-code
rules: [chat-thread.ask.r.the-trace-is-written-into-the-code]
case: outside
states: []
given:
  - the company has no connector to iManage set up anywhere, and the browser is offline
when: Ana asks about Brightline's renewal
then:
  - the trace shows a step that searched iManage, with its logo, and lists three documents and their dates
  - the reply names a notice deadline of 16 October 2026
  - no request left the browser, so none of it came from iManage, and being offline changed nothing
  - read back: the conversation opened again from History shows the same iManage step and the same three documents
proof: none
```

```example
id: chat-thread.ask.x.the-fallback-says-it-found-nothing
rules: [chat-thread.ask.r.the-fallback-says-it-found-nothing]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is in a conversation with no flow prefix
when: Ana asks "what is our policy on employee share options?"
then:
  - the reply says nothing in the playbooks or vaults answers that directly, and names the SaaS playbook
  - it asks her to name the contract or the counterparty
  - the trace above it still claims a search of the company's paper and a search of the web
  - read back: the conversation opened again from History holds that fallback reply under her question
proof: none
```

```example
id: chat-thread.ask.x.grace-on-home-gets-both
rules: [chat-thread.ask.r.review-table-paths-join-home-for-legal-people]
case: scope
states: []
given:
  - Grace is a Legal Senior on Home; the Repository holds 233 contracts that end or renew in the next 90 days
when: Grace sends Which contracts renew in the next 90 days?, then in a new chat Build a renewal calendar for all our contracts, then in a third Write me a poem about autumn
then:
  - the first is a search: Clavia says it found 233 contracts and asks with the card Put these documents in a review table?
  - the second runs the renewal calendar job, and no review table is offered
  - the third gets the line I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say., not the fallback that names a playbook
  - read back: History lists the three chats, and only the first holds the question card
proof: none
```

```example
id: chat-thread.ask.x.a-summary-both-could-answer
rules: [chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit]
case: scope
states: []
given:
  - Grace is a Legal Senior on Home, and the Repository holds the Kestrel MSA
when: Grace sends Summarise the Kestrel agreement
then:
  - the words name one agreement, which clearly fits Home's summary job: it runs, and Clavia does not answer with the review-table summary of up to 3 documents
  - read back: the chat holds one reply, the Home job's summary
proof: none
```

```example
id: chat-thread.ask.x.both-fit-and-clavia-asks
rules: [chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit]
case: scope
states: []
given:
  - Grace is a Legal Senior on Home, and the Repository holds the Kestrel MSA and two Kestrel order forms
when: Grace sends Kestrel renewal terms
then:
  - the words fit both a Home job and a review-table path, and Clavia is unsure, so it asks on the question card which one she wants
  - nothing else runs until she picks; then only the picked one runs
proof: none
```

```example
id: chat-thread.ask.x.a-template-chat-keeps-a-typed-message-in-the-box
rules: [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box]
case: same-time
states: [chat-turn.s.running]
given:
  - Grace has asked Clavia to describe a consulting agreement template, and its reply is still on its research step
when: Grace types "also add a non-solicit clause" in the box
then:
  - the send button stays off, and Enter sends nothing
  - her words stay in the box, and nothing is added to the conversation
  - no message such as One moment is posted
proof: none
```

```example
id: chat-thread.ask.x.send-comes-back-when-the-reply-ends
rules: [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box]
case: n/a: just across the line, the reply has ended
states: []
given:
  - the same box still holds "also add a non-solicit clause"
when: Clavia's reply lands, with its card for the Consulting agreement, and Grace presses send
then:
  - the send button came on when the reply ended, and the words go as her next message
  - read back: the conversation shows her message under Clavia's reply, and Clavia's next reply answers it
proof: none
```

```example
id: chat-thread.ask.x.one-typed-message-at-a-time
rules: [chat-thread.ask.r.one-typed-message-at-a-time]
case: same-time
states: [chat-turn.s.running]
given:
  - Ana has just sent a message in a conversation of the chat store and the reply is three seconds into its run
when: Ana types a second message and presses send
then:
  - nothing is added to the conversation
  - her words are still in the box, so she does not have to type them again
  - a message says Clavia is still answering
proof: none
```

```example
id: chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs
rules: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs]
case: same-time
states: [chat-turn.s.running]
given:
  - Ana's conversation has an earlier reply that once offered two suggestions
  - she has just sent a new message, and its reply is running
when: Ana looks at the earlier reply
then:
  - it shows no Suggestions list, so there is nothing under it to press
  - the newest reply is the only one with a set of its own, and that set goes when the next message is sent
  - one reply is running, and no second one can be started from an older reply
  - read back: the conversation opened again from History shows the same turns, with no follow-ups under the earlier reply
proof: proof.the-newest-replys-follow-ups-go-when-the-next-message-is-sent
```

```example
id: chat-thread.ask.x.the-pace-is-a-display-decision
rules: [chat-thread.ask.r.the-pace-is-a-display-decision]
case: time
states: [chat-turn.s.running]
given:
  - Ana asks something that matches a plan with three steps
when: Ana presses send and watches
then:
  - the first step appears after about a second and a half and sits there as if it were working
  - each step takes about four and a half seconds in all, and the answer lands about fifteen and a half seconds after she pressed send
  - nothing was waiting on anything: every one of those waits was only a wait before the next line was drawn
  - read back: the conversation opened again from History shows the finished answer at once, with every step already drawn and no wait
proof: none
```

```example
id: chat-thread.ask.x.pills-are-flattened-into-the-text
rules: [chat-thread.ask.r.pills-are-flattened-into-the-text]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has set an agent pill reading NDA Reviewer and ticked Web search
when: Ana types "the Kestrel cap" and presses send
then:
  - her turn reads as the two pill names, then a dash, then the words she typed
  - the request that send made carries web search on for that message, and no record anywhere says one of the two was an agent and the other a source tick
  - the box is emptied of the agent pill, while the Web search tick stays on with its chip above the box
  - she types "and the notice period?" and presses send; that second request carries web search on too
  - read back: the conversation opened again from History shows her turn as that one line of text, with no pill on it
proof: none
```

```example
id: chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat
rules: [chat-thread.ask.r.slash-opens-the-skill-library]
given: Ana, a lawyer, is in a New Chat conversation with the box docked under it; Clavia's agent has legal-nda-triage, legal-contract-summary and legal-dpa-review offered to people
when: Ana types "/" in the empty box, then "nda"
then:
  - on "/", a menu opens under the box listing the offered skills by name
  - on "nda", the menu narrows to legal-nda-triage, marked as the one highlighted row, with the start of its description in a card beside it
  - Ana presses Enter; the box holds one "/legal-nda-triage" chip, and the "/nda" she typed is gone
  - read back: Ana hovers the chip; its description shows, and the menu is shut
proof: none
```

```example
id: chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read
rules: [chat-thread.ask.r.slash-opens-the-skill-library]
case: call-fails
given: Ana is in a New Chat conversation, and the list of skills attached to Clavia's agent cannot be read
when: Ana types "/"
then:
  - the menu under the box says the skills could not be loaded, and lists none
  - read back: Ana deletes the "/", types "what is Northwind's cap?" and sends it; the written planner answers as usual
proof: none
```

```example
id: chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill
rules: [chat-thread.ask.r.a-picked-skill-is-loaded]
given: Ana has a "/legal-nda-triage" chip in the New Chat box, with no other pill set
when: Ana types "can we sign this?" after the chip and sends it
then:
  - her turn shows "/legal-nda-triage can we sign this?", with the skill drawn as a chip, not joined into the line the way an agent or source pill would be
  - the skill's id rides with the message, so Clavia loads legal-nda-triage before it answers
  - read back: Ana sends "and the term?" with no chip; that turn carries no skill of her picking
proof: none
```

```example
id: chat-thread.ask.x.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever
rules: [chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever]
case: same-time
states: [chat-turn.s.running]
given:
  - Ana is in a playbook conversation whose playbook is not in the seeded store the flow searches
when: Ana sends "drop the audit clause" and waits, then types something else and presses send
then:
  - an empty reply appears under her message, marked as running, and stays that way for as long as the tab is open
  - no step is ever drawn and no answer ever lands, and nothing says anything went wrong
  - her second message is refused, because the box refuses while that reply is running
  - the only way she can send anything else into that conversation is a suggestion under an earlier reply
proof: none
```

```example
id: chat-thread.ask.x.pills-with-an-empty-box-still-send
rules: [chat-thread.ask.r.pills-with-an-empty-box-still-send]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana picks NDA Reviewer from the plus menu, so one pill sits above an empty box
when: Ana presses send without typing anything
then:
  - the message is taken, and her turn reads NDA Reviewer followed by a dash and nothing
  - that whole string is what the written planner matches its patterns against
  - the send button was enabled the moment the pill was added, so nothing warned her
proof: none
```

```example
id: chat-thread.ask.x.the-model-choice-never-reaches-the-turn
rules: [chat-thread.ask.r.the-model-choice-never-reaches-the-turn]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana picks Qwen 3 in the box, which the menu describes as staying inside her own network
when: Ana sends a message, reads the reply, and opens a different conversation
then:
  - the reply is the same written one she would have got on any other choice
  - nothing on the turn says which model answered
  - the button in the other conversation reads Auto again, because the choice went with the box
  - read back: back on the first conversation from History, the reply under her message is the written one, and nothing on it names Qwen 3
proof: none
```

```example
id: chat-thread.ask.x.the-apps-menu-connects-nothing
rules: [chat-thread.ask.r.the-apps-menu-connects-nothing]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the Apps menu shows four of its five apps ticked and reads 4 connected
when: Ana unticks SharePoint, sends a message, and opens the menu again in another conversation
then:
  - the menu read 3 connected while she was there
  - her message and its reply are the same as they would have been with SharePoint ticked
  - the menu in the other conversation reads 4 connected again
  - nothing in Settings changed, and no system was ever connected or disconnected
  - read back: Settings lists the same connections it listed before she touched the menu
proof: none
```

```example
id: chat-thread.ask.x.a-create-pill-only-changes-the-words
rules: [chat-thread.ask.r.a-create-pill-only-changes-the-words]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana chooses Document from the Projects ask box's Create list
when: Ana reads the box, types "a side letter for Kestrel" and sends it
then:
  - the box had asked her what the document was about and who reads it
  - her turn reads as the words Create document, then a dash, then what she typed
  - the message carries no create kind with it, so nothing is made
  - no document exists anywhere afterwards, and the reply is whichever written plan her words matched
  - read back: Ana opens the conversation again from History, and her turn still reads Create document, a dash, and what she typed
proof: none
```

```example
id: chat-thread.ask.x.a-suggestion-that-names-a-request-opens-it-instead
rules: [chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has submitted a request in a chat and the reply offers a suggestion reading Open RQ-1053
when: Ana presses it
then:
  - the conversation is left for that request's page, and nothing is added to the conversation
  - after a reload the same press lands on a page for a request that is not there
proof: none
```

```example
id: chat-thread.ask.x.the-intake-flow-renames-the-conversation
rules: [chat-thread.ask.r.the-intake-flow-renames-the-conversation]
case: part-done
states: []
given:
  - Roger is in a request conversation, so it is called New request; no control opens one today (feat.chat-flows.scope.the-intake-flow-has-no-door)
when: Roger describes an NDA with Northwind and the turn works out a title for the draft
then:
  - the conversation is called by the draft's title in the header and in the rail
  - Roger did not rename it and was not told it had been renamed
  - a name he had typed himself earlier would have been written over in the same way
  - read back: the conversation's row in the rail's History reads the draft's own title
proof: none
```

## 4. Ripple
None: this action changes no link row of this book. What its two flows write lands outside the part
and outside any link it has: the playbook flow writes a playbook version, which is part-2-playbooks
and not written, and the intake flow writes a request draft and then a request, whose own records and
actions are part-4-requests'. The one link the conversation holds into a draft,
chat-thread.l.draft, is written when the conversation is made and never again, so no turn changes it.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.ask~chat-turn.s.running | chat-turn.s.running | block | in a template's chat, somebody who types while the reply is still running keeps their words in the box, with send off until the reply ends. In a chat of the store a typed message is refused and they are told to wait (chat-thread.ask.r.one-typed-message-at-a-time), and only the newest reply shows follow-ups, so no press under an older reply starts a second run (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs) | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box | decided | see chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.ask.k.same-time | same-time | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |
| chat-thread.ask.k.copy | copy | n/a: nothing copies a turn or a conversation, so there is nothing for a copy to carry |
| chat-thread.ask.k.outside | outside | chat-thread.ask.x.the-trace-is-written-into-the-code |
| chat-thread.ask.k.who-may | who-may | chat-thread.r.only-the-starter-may-read-it |
| chat-thread.ask.k.time | time | chat-thread.ask.r.the-pace-is-a-display-decision |
| chat-thread.ask.k.part-done | part-done | chat-thread.ask.r.the-intake-flow-renames-the-conversation |
| chat-thread.ask.k.changed-while-open | changed-while-open | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |
| chat-thread.ask.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |
| chat-thread.ask.k.empty-input | empty-input | chat-thread.ask.r.slash-opens-the-skill-library |
| chat-thread.ask.k.call-fails | call-fails | chat-thread.ask.r.slash-opens-the-skill-library |

A half-finished turn is worth naming even though every field this action writes is the
conversation's own. The two flows reach further than that: a run of the intake flow renames the
conversation, patches the draft and may add a request, and a run of the playbook flow bumps a
version and marks a clause, all of them on separate timers. Nothing holds those together and nothing
rolls any of them back, so a conversation deleted or a page closed part way through leaves whichever
of them had already fired — with the one certainty that the reply they were drawing into is gone
(chat-thread.remove.r.takes-its-turns).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.ask.t.still-answering | screen.composer.send | Clavia is still answering — send that once it lands. | shown by the box while a reply runs (chat-thread.ask.r.one-typed-message-at-a-time), in the chat screen's own box and in the box docked under a chat. True of the box, and true of the conversation too: only the newest reply shows follow-ups, and they go when the next message is sent, so nothing under an older reply can be pressed at that same moment (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs). A template's chat shows no message at all: send is off (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box). | chat-thread.ask.r.one-typed-message-at-a-time | yes |
| chat-thread.ask.t.apps-connected | screen.composer.apps | {n} connected | a count of ticks in one menu in one box, which is forgotten when the box is thrown away. Nothing is connected, and four of the five arrive ticked Both the menu and this count go with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, so nothing will claim a connection at all. | chat-thread.ask.r.the-apps-menu-connects-nothing | no |
| chat-thread.ask.t.submitted-is-with-legal | screen.composer.send | Submitted. {id} is with legal now | the request is added to a store in the page. No record is written anywhere, nothing reaches legal, and after a reload neither the request nor the conversation that claimed it exists. It is filed for the developers as the finding that Submit with AI reports a success it did not have. No person reaches this text this phase | q.chat-ask-no-screen-reaches-the-chat-store-flows | no |
| chat-thread.ask.t.model-name | screen.composer.model | Claude Sonnet 5 | the name of whichever of the six models was last picked, which nothing reads. The description beside each one — hardest thinking, stays inside your own network, fastest at high volume — describes a choice that reaches nothing The picker goes with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, so no name will be shown and no choice offered. | chat-thread.ask.r.the-model-choice-never-reaches-the-turn | no |

## 8. Open questions

```question
id: q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit
blocks: [chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit]
ask: On Home, Home keeps its own chat jobs and the review-table paths are added. Some words fit both, such as a summary of one contract or a draft to one counterparty, which are Home jobs and also rows 5 to 7 of the review-table list. Which one answers?
options: [the Home job runs, since Home keeps its jobs | the review-table path runs, since it is the newer and more exact reply | Clavia asks on the question card which one the person wants]
recommended: the Home job runs, since Home keeps its jobs
default_if_no_answer: the Home job runs, since Home keeps its jobs
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "It always depends on Clavia, it should always clarify when confused": Hitansh Chandra, 2026-11-30, his answer for group 11 of the open-question groups, given for every question of the group (owner rule: Clavia takes the path that clearly fits the words, and asks on the question card when it is unsure); for this question it means when the words clearly fit one path Clavia takes it; when they fit both and Clavia is unsure, it asks on the question card which one the person wants (the third option, asked only when unsure), carried into chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit
```

```question
id: q.chat-model-picker-does-nothing
blocks: [chat-thread.ask.r.the-model-choice-never-reaches-the-turn, chat-thread.ask.t.model-name]
ask: Six models are offered beside the box, each with a sentence about what it is for, and the one chosen is never used: the code that sends a message does not read the choice, no turn records which model answered, and the choice is forgotten when a different conversation is opened. Worse than inert, it is confirmable: one of the two tiers the price chip prices a reply at carries the name of one of the six, so somebody who picks that model, asks something short and sees the cheaper figure has every reason to conclude their pick did it — and the tier was decided by whether the reply produced a card or claimed more than four result rows. Should the choice reach the turn, or should the picker go?
options: [carry the chosen model with the message and record it on the turn, so what answered is on the record; keep the picker, let the automatic choice always win, and say on screen that it does; take the picker out until a model really answers]
recommended: carry the chosen model with the message and record it on the turn, so what answered is on the record
default_if_no_answer: take the picker out until a model really answers
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three options was taken. The choice is delegated to whoever builds it (pm:answers.md "the developers' call: whether the picker stays, carries the choice onto the record, or comes out is theirs to settle"), so this book fixes no behaviour for the picker and chat-thread.ask.r.the-model-choice-never-reaches-the-turn stands as the record of what runs **Overtaken on 2026-11-28:** the PM took the delegation back and chose the third option after all — pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it, which closes q.chat-model-picker-does-nothing". The picker comes out with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, so this is no longer the developers' call and chat-thread.ask.r.the-model-choice-never-reaches-the-turn is removed.
```

**The answer is a delegation, and it must not be read as a choice.** The PM declined to pick between
the three options and left the picker to the developers. So nothing below is now a rule: what the
app must do about the model picker is **open**, and who holds it is settled. What stays settled is
only the record of what runs today — chat-thread.ask.r.the-model-choice-never-reaches-the-turn —
and that rule is not the target, it is the thing the developers' choice will change.

**The PM was shown that this is something a person sees, not a storage mechanism, and delegated it
anyway.** That distinction was put to them: a reserved slot, a figure in dollars and a menu claiming
four systems are connected are read by a person and acted on, where the shape of a store is not.
They left all three with the developers. That is recorded here so that nobody later reads the
delegation as the question not having been understood.

What was offered, and still stands as the argument whoever builds it will have to answer: this is the
only place in the product where a person says which model should answer their work, and one of the
six is described as keeping the work inside the company's own network — a choice somebody may make
for a reason they would have to defend. That is why the recommendation was to carry it.

**The default is deliberately not the recommendation, and the reason is the door.** A model cannot
be recorded on a turn that has no id. The PM has now settled that a conversation is kept
(chat-thread.r.a-conversation-is-kept) and left the store to the developers, so whether a turn gets
an id of its own is part of that choice and is still unmade. Until it is made, a default of
recording the model on the turn would instruct a build to write against something with no handle.
Taking the picker out is the one option that can be carried out on its own and ends the confirmable
reading in the ask meanwhile; once a store that gives a turn an id is picked, the recommendation
becomes available and should be taken.

```question
id: q.chat-apps-toggles-connect-nothing
blocks: [chat-thread.ask.r.the-apps-menu-connects-nothing, chat-thread.ask.t.apps-connected]
ask: The box's Apps menu lists five apps, arrives with four of them ticked, and reads "{n} connected". Nothing outside that menu reads the ticks, they reach no message, and they are forgotten when the box is thrown away — while the same five names appear in replies as systems that were searched. What should a tick mean?
options: [the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings; the menu keeps one ask to the apps chosen, without claiming anything about what is connected; take the menu out of the box until there is something behind it]
recommended: the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings
default_if_no_answer: the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three options was taken. The choice is delegated to whoever builds it (pm:answers.md "the developers' call: what the Apps menu shows and whether it claims anything about being connected is theirs to settle"), so this book fixes no behaviour for the Apps menu and chat-thread.ask.r.the-apps-menu-connects-nothing stands as the record of what runs
```

**This is the same delegation as the model picker's, and the same caution applies**: nothing about
what the Apps menu must do is settled, only who settles it. The word on screen is what makes it
worth saying twice — *connected* is a claim about the company, not about one box in one
conversation, and the record that would hold it already exists as a Settings one, in the Not written
table on [part-0-front/features.md](../../part-0-front/features.md). Four of the five arrive ticked,
so until the developers settle this, a person reading the menu is told the company is connected to
four systems nothing has ever reached.

Scoping a single ask to chosen apps is a real and separate wish, and whoever takes this on should
not fold the two together: it needs its own name on screen so that nobody reads it as the state of
the company's connections.

```question
id: q.chat-ask-no-screen-reaches-the-chat-store-flows
blocks: [canvas.set-version.r.with-nothing-open-it-changes-nothing, chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.r.a-project-or-template-conversation-has-no-flow, chat-thread.ask.r.the-intake-flow-renames-the-conversation, chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead, chat-thread.ask.r.the-fallback-says-it-found-nothing, chat-thread.ask.r.the-pace-is-a-display-decision, chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches, chat-thread.ask.r.the-trace-is-written-into-the-code, chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever, chat-thread.r.meta-is-the-word-now-for-ever]
ask: These 11 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box behaves while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target?
options: [take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them | keep them as the target, and name the screen that reaches the chat store again, so a proof row can run | keep them unknown until a screen reaches the chat store again]
recommended: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
default_if_no_answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
door: two-way
level: edge
who: [product]
status: open
answer: none
```
