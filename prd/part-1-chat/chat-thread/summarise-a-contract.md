---
id: chat-thread.summarise-a-contract
kind: action
thing: chat-thread
verb: domain
title: Summarise a contract in a Word document
feature: feat.chat-flows.scope.job-summarise-a-contract
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [canvas.r.a-contract-summary-has-one-shape -> chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-turn.r.a-summary-reply-carries-the-summary-and-its-source -> chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source, chat-turn.r.a-question-about-a-contract-is-answered-from-its-clauses -> chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses, canvas.x.a-contract-is-summarised -> chat-turn.write-a-document.x.a-contract-is-summarised, chat-turn.x.a-summary-is-questioned-and-added-to -> chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to]
---

# Summarise a contract in a Word document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-summarise-a-contract.md](../../answers/chat-thread-summarise-a-contract.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends a contract, picked from the Repository or uploaded, and asks for a summary. Clavia writes the summary as a document beside the chat and puts two cards under the reply, the summary and its source. This is the job kind.chat-job.summarise-a-contract.

Clavia writes the summary as the platform's own document, which is chat-turn.write-a-document
(dec.2026-11-19.chat-outputs-are-platform-artifacts). What the summary holds is a rule of that page,
because it is about the document itself: chat-turn.write-a-document.r.a-contract-summary-has-one-shape, and
what Add to summary puts in it, chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it.
Emailing the summary to a named person is chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named.
This page keeps what is about the job as a whole: what the agent is handed, the two cards, and the
answers in the chat.

Two canvas rules hold for it and stay there: its change column stays silent about any playbook (canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes), and each claim in it carries its clause chip (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

## 2. Rules

#### chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract · The agent is handed the contract and the playbook, so the summary and its answers come from them
**When** a summary is asked for, **the system shall** hand the Clavia agent the contract sent with the message and the playbook it is set against, so the summary and every answer about the contract are built from its own clauses and not from what the agent remembers of the conversation.

```rule
id: chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.summarise-a-contract.x.the-agent-is-handed-the-contract]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook."
  - pm:request-2026-11-18-chat-prd.md "R-7.3 Answer questions from the clauses with a short quote and clause chip, and offer"
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**Something must hand them over, because nothing does today.** The playbook part is built by
chat-turn.hand-the-playbook-to-the-agent. This page has no code yet. Which
playbook it is set against is q.chat-thread-which-playbook-a-summary-memo-or-list-uses. Today's agent
never sets a document against a playbook outside Word, which is
chat-thread.conflict.a-summary-is-set-against-a-playbook.

#### chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source · A summary's reply carries two cards, the summary and the contract it was made from
**When** a summary is made, **the system shall** put two cards under the reply — the summary itself and the contract it was made from — so the source is one press away from the thing that claims to describe it, and **shall** offer sending it on to a named person as a follow-up.

```rule
id: chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source
ears: event
uses: [chat-turn.f.artifact]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-summarise-a-contract-the-follow-ups]
examples: [chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.2 Show two cards: the summary and the source contract."
  - pm:request-2026-11-18-chat-prd.md "R-7.4 Follow-up: email the summary to a named person."
```

**The summary card opens the platform's own document** (chat-turn.write-a-document). How a reply keeps
more than one card, with a record behind each, is q.chat-turn-where-an-output-is-kept. The email the
follow-up drafts is chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named.

#### chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses · A question about a contract is answered from its own clauses, with the words quoted and the clause one press away
**When** a person asks something about a contract that is open, **the system shall** answer from the contract's own clauses, quoting the few words it rests on and carrying a chip to that clause, and **shall** offer to put the answer into the summary.

```rule
id: chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses
ears: event
uses: [chat-turn.f.cites]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer, q.chat-thread-summarise-a-contract-adding-an-answer]
examples: [chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.3 Answer questions from the clauses with a short quote and clause chip, and offer"
```

## 3. Examples

```example
id: chat-thread.summarise-a-contract.x.the-agent-is-handed-the-contract
rules: [chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract]
case: outside
states: []
given:
  - an executed NDA picked from the Repository, whose term clause says five years
  - earlier in the chat the lawyer wrote that she thought the term was three years
when: she asks for a summary of the NDA
then:
  - the agent is handed the NDA and the playbook it is set against
  - the summary's key terms give the term as five years, and name the term clause
  - read back: the summary's card opens a summary whose term is five years, with a chip to the term clause
proof: none
```

```example
id: chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to
rules: [chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source, chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses, chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it]
case: outside
states: []
given:
  - a contract has been summarised, and the summary is open
when: the lawyer asks what notice the other side has to give, and then asks for the answer to go into the summary
then:
  - the reply carries two cards, the summary and the contract it was made from
  - the answer quotes the few words of the notice clause it rests on, with a chip that opens that clause
  - the offer to add it to the summary is taken, and the summary gains it
  - a follow-up offers to send the summary to somebody by name
  - read back: the summary now holds the notice answer, and the clause chip still opens the clause it came from
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.summarise-a-contract~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.summarise-a-contract.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.summarise-a-contract.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.summarise-a-contract.k.outside | outside | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.summarise-a-contract.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.summarise-a-contract.k.time | time | n/a: nothing in the job turns on a date or a timer; the dates it writes are the contract's own |
| chat-thread.summarise-a-contract.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-thread.summarise-a-contract.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.summarise-a-contract.k.read-cap | read-cap | n/a: it reads one contract, the one sent with the message, and never a list |
| chat-thread.summarise-a-contract.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.summarise-a-contract.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.summarise-a-contract.k.outside-value | outside-value | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.summarise-a-contract.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-summarise-a-contract-what-each-section-holds
blocks: [chat-turn.write-a-document.r.a-contract-summary-has-one-shape]
ask: In the shared Chat prototype the summary's key terms are a table of Term, What it says and Clause, one row for each clause found. Key dates give when it started, ends, and when confidentiality and any non-solicit end. Points to note give up to five differences, high risk first, or "Nothing differs from our current playbook." Obligations and Questions answered show only when they have something. Is that what each section holds?
options: [as the shared Chat prototype does | every section always shows, saying none when it is empty]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-summarise-a-contract-the-follow-ups
blocks: [chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source]
ask: In the shared Chat prototype the summary's reply offers three questions (when confidentiality ends, whether the other side can assign it, the biggest risks) and emailing it to a named person. Are those the follow-ups?
options: [as the shared Chat prototype does | the email follow-up only, as the PRD names]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer
blocks: [chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses]
ask: In the shared Chat prototype a question the contract does not answer gets "doesn't say anything about that" and the main things it does cover. When a clause is close, it quotes "The closest clause is" that one. What does a question with no answer get?
options: [as the shared Chat prototype does | a plain "The contract doesn't address this." and nothing else]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-summarise-a-contract-adding-an-answer
blocks: [chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses, chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it]
ask: In the shared Chat prototype Add to summary puts the question and answer under "Questions answered", once only, opens the summary at that section and says so. Saying "add that to the summary" does the same. With no question asked yet it says "Ask me something about the contract first, then I can add the answer to the summary." Is that how an answer is added?
options: [as the shared Chat prototype does | an answer is added where it belongs in the summary, such as under Key dates]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-summarise-a-contract-a-shorter-summary
blocks: [chat-turn.write-a-document.r.a-contract-summary-has-one-shape]
ask: In the shared Chat prototype asking for a shorter summary shows six main terms, the dates and the top three points, and no obligations. Asking for the full one brings it all back. Is a shorter summary offered?
options: [yes, as the shared Chat prototype does | no, the summary has one length]
recommended: yes, as the shared Chat prototype does
default_if_no_answer: yes, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
