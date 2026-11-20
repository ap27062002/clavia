---
id: legal-document.ask-in-pane
kind: action
thing: legal-document
verb: domain
title: Ask Clavia about a request's document in its side pane
feature: feat.request-doc-playbook-ask.scope.ask-tab
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-doc-ask.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Ask Clavia about a request's document in its side pane

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-ask-in-pane.md](../../answers/legal-document-ask-in-pane.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Ask Clavia tab of a request document's side pane, a person asks Clavia about the document in their own words. Clavia reads the document with its document tools, answers quoting it, and, when an edit is wanted, answers with clause cards that the person applies (legal-document.apply-suggestion). It is the Word add-in's Ask tab, drawn on the request page (fe:ask/clauseCard/ClauseCard.tsx "The Ask Clavia clause card: the clause, what is wrong with it, and three wordings to put in its").

It is not the same as legal-document.propose-edits-by-chat, where Clavia, asked from the request page's Ask chat or New Chat, writes its own tracked changes into the document for legal to accept or reject. Here Clavia writes nothing into the document: the person applies a card, and the change is theirs. The code does not do this yet; today the pane draws the Ask Clavia tab turned off (fe:clavia/intake/CommentsPane.tsx "The tabs under a document's side pane: Playbook, Ask Clavia, Comments"). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that this tab is the real `clavia_agent` with document tools, its edits only as clause cards the person applies (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that only the legal side asks, checked on the server (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and that a chat from a document is kept and reopens only in that document's Ask Clavia tab, never in History (dec.2026-11-10.document-ask-chats-stay-out-of-history). His answer that the pane shows Ask Clavia and Comments to a person who is not legal (dec.2026-11-10.no-playbook-tab-for-non-legal) meets that rule in the Ask Clavia tab, which Sujal Aggarwal settled on 2026-11-10: it is drawn turned off for them (dec.2026-11-10.ask-tab-disabled-for-non-legal).

## 2. Rules

#### legal-document.ask-in-pane.r.clavia-answers-from-the-document · Clavia reads the document and answers quoting it
**When** a person who may ask sends a question in the Ask Clavia tab of a request document's side pane, **the system shall** send it to Clavia, the `clavia_agent` agent, with tools that read the version of this document on show (the newest, or an older one the person went back to, dec.2026-11-10.the-side-pane-works-on-the-version-on-show; reading an older one is not built yet) and nothing else; Clavia **shall** answer quoting the document's words.

```rule
id: legal-document.ask-in-pane.r.clavia-answers-from-the-document
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent
questions: [q.legal-document-ask-in-pane-is-the-agent]
examples: [legal-document.ask-in-pane.x.ana-asks-about-the-term]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "it reads the document, answers quoting it"
  - pm:request-2026-11-10-doc-playbook-ask.md "Ask Clavia is the real agent with document tools"
  - pm:answers.md "yes: the real clavia_agent with document tools, edits only as clause cards the person applies"
  - pm:request-2026-11-10-every-version-editable.md "user can perform all the actions as in the latest version"
```

#### legal-document.ask-in-pane.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies
**When** Clavia, asked in the Ask Clavia tab, proposes a change to the document, **the system shall** show it as a clause card in the chat, as the Word add-in's Ask tab draws one, with the clause, what is wrong with it and the wordings on offer, and Apply; Clavia **shall not** write into the document itself.

```rule
id: legal-document.ask-in-pane.r.edits-come-as-clause-cards
ears: event
uses: []
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent
questions: [q.legal-document-ask-in-pane-is-the-agent]
examples: [legal-document.ask-in-pane.x.ana-asks-for-three-years]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "proposes edits as clause cards the person applies"
  - fe:ask/clauseCard/ClauseCard.tsx "THE WRITES ARE THE REVIEW'S."
  - pm:answers.md "yes: the real clavia_agent with document tools, edits only as clause cards the person applies"
```

#### legal-document.ask-in-pane.r.who-may-ask · Who may ask Clavia in a document's side pane
**If** a Non-Legal person, at any level, sends a question in the Ask Clavia tab of a request document's side pane, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.

```rule
id: legal-document.ask-in-pane.r.who-may-ask
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.only-legal-asks-clavia-in-the-pane
questions: [q.legal-document-ask-in-pane-who-may]
examples: [legal-document.ask-in-pane.x.priya-asks]
proofs: []
sources:
  - pm:answers.md "the legal side only, option A, the same as running a playbook and applying, checked on the server"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.ask-in-pane.r.where-the-chat-is-kept · Where a chat from a document is kept, and whether History lists it
**When** a chat in a document's Ask Clavia tab has a turn, **the system shall** keep it for the person who had it, reopen it only in that document's Ask Clavia tab, and **shall not** list it in the app's History.

```rule
id: legal-document.ask-in-pane.r.where-the-chat-is-kept
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-10.document-ask-chats-stay-out-of-history
questions: [q.legal-document-ask-in-pane-in-history]
examples: [legal-document.ask-in-pane.x.ana-opens-history]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "do the chats from a document show in the app's History? recommended no"
  - pm:answers.md "a chat in a document's Ask Clavia tab is kept, and reopens only in that document's Ask Clavia tab; History does not list it"
```

#### legal-document.ask-in-pane.r.the-tab-for-non-legal · What the Ask Clavia tab does for a person who is not legal
**While** the side pane of a request document is open for someone outside the Legal side, **the system shall** draw its Ask Clavia tab turned off, with a line saying only the legal team asks Clavia about a document, and **shall** let them ask nothing.

```rule
id: legal-document.ask-in-pane.r.the-tab-for-non-legal
ears: state
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.ask-tab-disabled-for-non-legal
questions: [q.legal-document-ask-in-pane-tab-for-non-legal]
examples: [legal-document.ask-in-pane.x.priya-opens-the-ask-tab]
proofs: []
sources:
  - pm:answers.md "for a person who is not legal the pane shows Ask Clavia and Comments only"
  - pm:answers.md "the legal side only, option A, the same as running a playbook and applying, checked on the server"
  - pm:answers.md "ask clavia tab would be disabled"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.ask-in-pane.r.the-selection-rides-as-a-chip · The words selected in the document ride on the next question as a chip
**While** a person has words selected in the request document, **the system shall** show them as a chip in the Ask Clavia composer and send them with the next question, the way the Word add-in shows Word's selection; the chip **shall** stay while they type in the composer, and **shall** go once nothing in the document is selected: a click in the document, or anywhere outside it that is not the composer.

```rule
id: legal-document.ask-in-pane.r.the-selection-rides-as-a-chip
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-selection-chip]
examples: [legal-document.ask-in-pane.x.ana-clicks-away-from-the-words]
proofs: []
sources:
  - pm:answers.md "the chip goes once the words are no longer selected"
```

#### legal-document.ask-in-pane.r.a-named-clause-is-a-chip · A clause Clavia names in its answer is a chip that selects it in the document
**When** Clavia's answer in the Ask Clavia tab names a clause of the open document that it redrafted, analysed or flagged in that turn, **the system shall** draw the clause's heading as a small blue chip with an arrow ("Indemnification ↗"), and a click on the chip **shall** select that clause in the document; a chip whose clause is no longer in the document **shall** say so when clicked and select nothing.

```rule
id: legal-document.ask-in-pane.r.a-named-clause-is-a-chip
ears: event
uses: []
cases: [not-found]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-clause-chip]
examples: [legal-document.ask-in-pane.x.ana-clicks-the-term-chip]
proofs: []
sources:
  - pm:answers.md "on clicking such a chip the section / clause is highlighted inside the document"
```

#### legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in · Clavia's steps fold under one line that says how long it thought and what it did
**When** Clavia answers in the Ask Clavia tab, **the system shall** head the reply's steps with one line that says how long it thought and what it did, the way the UnifyApps Word add-in shows it, for example "Thought for 59s, ran a tool" or "Thought for 45s, read a skill, ran 3 tools"; while Clavia is still working the line **shall** count the seconds ("Thinking… 5s"), and the steps **shall** stay folded under that one line until the person opens it.

```rule
id: legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-thoughts-summary]
examples: [legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought]
proofs: []
sources:
  - pm:answers.md "the reply's steps fold under one line that says how long Clavia thought and what it did"
```

#### legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the Ask Clavia tab fails or does not answer within a fixed wait, **then the system shall** ask it once more; if it still fails or does not answer, **the system shall** answer the person's question from whatever Clavia already read, or say plainly that the tool failed, and **shall not** leave the turn waiting with no answer.

```rule
id: legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: decided
decision: dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on
questions: []
examples: [legal-document.ask-in-pane.x.a-document-tool-never-answers]
proofs: []
sources:
  - fe:documentHost/web/clientTools.ts "page → copilot  clientTools:result"
```

#### legal-document.ask-in-pane.r.slash-opens-the-skill-library · A "/" in the Ask Clavia message box opens the skill library
**When** a person who may ask types "/" at the start of a word in the Ask Clavia message box, **the system shall** open the skill library under the box, opened only by typing "/" with no Skills button: the 14 legal skills attached to Clavia's agent that are offered to people, the same list everywhere, each with its name, narrowed as the person types; Clavia's own 5 working skills stay hidden; a row the person hovers, or moves to with the up and down arrow keys, **shall** show the start of its description in a small card beside that row, inside the pane and over the menu, never under it; picking one **shall** take the "/" and the typed words back out of the box and put the skill in as one "/name" chip, which also shows the description on hover. When no skill is offered it says so, and when the list cannot be read it says that, in the box's own menu, and the message box still sends.

```rule
id: legal-document.ask-in-pane.r.slash-opens-the-skill-library
ears: event
uses: []
cases: [empty-input, call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-skill-library-which-skills, q.legal-document-ask-in-pane-skill-library-opens]
examples: [legal-document.ask-in-pane.x.ana-opens-the-skill-library, legal-document.ask-in-pane.x.the-skill-library-cannot-be-read]
proofs: []
sources:
  - pm:request-2026-11-15-word-ask-skill-library.md "isme skill library enable kr debna"
  - pm:request-2026-11-15-word-ask-skill-library.md "It should open the skill library."
  - proto:src/review.js "placeholder: 'Ask, or type / for skills'"
  - pm:answers.md "yes: the 14 legal skills show, the same everywhere; Clavia's own 5 working skills stay hidden (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
  - pm:answers.md "/ : it opens only by typing / (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
```

#### legal-document.ask-in-pane.r.a-picked-skill-is-loaded · A skill picked in the Ask Clavia message box is the one Clavia works with on that turn
**When** a person sends a question in the Ask Clavia tab with a skill chip in it, **the system shall** send the skill's id with the question, so Clavia loads that skill before it answers, and the sent message **shall** show the chip as "/name"; the next question carries no skill unless the person picks one again.

```rule
id: legal-document.ask-in-pane.r.a-picked-skill-is-loaded
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-picked-skill]
examples: [legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill]
proofs: []
sources:
  - pm:request-2026-11-15-word-ask-skill-library.md "The skills meant are the legal skills attached to Clavia's agent"
  - pm:answers.md "clavia loads and answers: a picked skill is loaded and Clavia follows it for that answer (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
```

## 3. Examples

```example
id: legal-document.ask-in-pane.x.ana-asks-about-the-term
rules: [legal-document.ask-in-pane.r.clavia-answers-from-the-document]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA says "two years" in its term clause; Ana holds the Legal access role
when: Ana opens the NDA's Ask Clavia tab and asks "how long does confidentiality last?"
then:
  - Clavia answers that it lasts two years, quoting the term clause's words
  - read back: the answer is still in the tab when Ana goes to Comments and back
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-asks-for-three-years
rules: [legal-document.ask-in-pane.r.edits-come-as-clause-cards]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the same NDA
when: Ana asks in the Ask Clavia tab "make the term three years"
then:
  - Clavia answers with a clause card for the term clause, offering wordings, with Apply
  - the NDA is unchanged until Ana presses Apply (legal-document.apply-suggestion)
  - read back: Show changes on the NDA lists no change of Clavia's
proof: none
```

```example
id: legal-document.ask-in-pane.x.priya-asks
rules: [legal-document.ask-in-pane.r.who-may-ask]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is not legal
when: Priya sends a question in the Northwind NDA's Ask Clavia tab, or calls the server straight
then:
  - it is refused on the server, and Clavia reads nothing of the Northwind NDA
proof: none
```

```example
id: legal-document.ask-in-pane.x.priya-opens-the-ask-tab
rules: [legal-document.ask-in-pane.r.the-tab-for-non-legal]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is not legal
when: Priya opens the Northwind NDA's side pane on RQ-1750's Documents tab
then:
  - the pane shows Ask Clavia and Comments, with no Playbook tab, and the Ask Clavia tab is turned off, with a line saying only the legal team asks Clavia about a document; Priya can ask nothing
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-opens-history
rules: [legal-document.ask-in-pane.r.where-the-chat-is-kept]
case: time
states: []
given:
  - Ana asked Clavia about the Northwind NDA in its Ask Clavia tab yesterday
when: Ana opens the app's History
then:
  - History does not list the chat about the Northwind NDA
  - read back: Ana opens the NDA's Ask Clavia tab on RQ-1750 and yesterday's chat is there
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-clicks-away-from-the-words
rules: [legal-document.ask-in-pane.r.the-selection-rides-as-a-chip]
given: Ana selects the Obligations paragraph of the Mutual NDA on RQ-2048, and the Ask Clavia composer shows it as a chip
when: Ana clicks the grey margin beside the page
then:
  - the chip leaves the composer
  - read back: Ana selects the paragraph again and types a question in the composer; the chip stays while she types
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-clicks-the-term-chip
rules: [legal-document.ask-in-pane.r.a-named-clause-is-a-chip]
given: the Mutual NDA on RQ-2048 is open, and Ana asks Clavia to flag the risks in its Term and Remedies clauses
when: Clavia answers, and Ana clicks the "5. Term ↗" chip in the answer
then:
  - the Term clause, "This Agreement starts on the date above and continues for ten (10) years…", is selected in the document
  - read back: Ana clicks "7. Remedies ↗"; the Remedies clause is selected instead, and the page does not move away from the chat
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought
rules: [legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in]
given: Ana has the Term clause of the Mutual NDA on RQ-2048 selected, with its chip in the Ask Clavia composer
when: Ana sends "explain this text", and Clavia reads the document once before it answers
then:
  - while Clavia works, the line over its steps counts up: "Thinking… 5s"
  - once the answer is in, the same line reads "Thought for 59s, ran a tool", folded, with the answer under it
  - read back: Ana opens the line; the step "Get doc overview" shows under it, and no second line of steps shows anywhere in the reply
proof: none
```

```example
id: legal-document.ask-in-pane.x.a-document-tool-never-answers
rules: [legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls]
case: call-fails
given: Ana has the Tyson NDA open and asks "what does the termination clause say?"; the tool that reads the document ("Get doc overview") never answers
when: the fixed wait passes with no answer from the tool
then:
  - Clavia asks the tool once more
  - the second try also does not answer, within a second fixed wait
  - Clavia tells Ana plainly that it could not read the document, instead of leaving the reply spinning
  - read back: Ana can send another message straight away; nothing is still "thinking"
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-opens-the-skill-library
rules: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
given: Ana, a lawyer, has the Tyson Cority Hosted Software Agreement open in Word with the Ask Clavia tab on show; Clavia's agent has legal-nda-triage, legal-contract-summary and legal-dpa-review offered to people
when: Ana types "/" in the empty message box, then "nda"
then:
  - on "/", a menu opens under the box listing the offered skills by name
  - on "nda", the menu narrows to legal-nda-triage
  - Ana presses Enter; the box holds one "/legal-nda-triage" chip, and the "/nda" she typed is gone
  - read back: Ana hovers the chip; its description shows, and the menu is shut
proof: none
```

```example
id: legal-document.ask-in-pane.x.the-skill-library-cannot-be-read
rules: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
case: call-fails
given: Ana has the Ask Clavia tab on show, and the list of skills cannot be read
when: Ana types "/"
then:
  - the menu under the box says the skills could not be loaded, and lists none
  - read back: Ana deletes the "/", types "what is the term?" and sends it; Clavia answers as usual
proof: none
```

```example
id: legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill
rules: [legal-document.ask-in-pane.r.a-picked-skill-is-loaded]
given: Ana has a "/legal-nda-triage" chip in the Ask Clavia message box, on the Tyson Mutual NDA
when: Ana types "can we sign this?" after the chip and sends it
then:
  - her message shows "/legal-nda-triage can we sign this?", with the skill drawn as a chip
  - the line over Clavia's steps names a skill it read, for example "Thought for 40s, read a skill, ran 2 tools"
  - read back: Ana sends "and the term?" with no chip; that turn carries no skill of her picking
proof: none
```

## 4. Ripple
None: asking writes no stored link of a document; a clause card's apply is legal-document.apply-suggestion.

## 5. People part way through
None: a chat puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.ask-in-pane.k.same-time | same-time | n/a: each person's chat is their own; two people asking about one document get two chats |
| legal-document.ask-in-pane.k.copy | copy | n/a: nothing is copied |
| legal-document.ask-in-pane.k.outside | outside | n/a: the question goes to the platform's own agent; nothing goes to a person or a system outside the workspace |
| legal-document.ask-in-pane.k.who-may | who-may | legal-document.ask-in-pane.r.who-may-ask |
| legal-document.ask-in-pane.k.time | time | legal-document.ask-in-pane.r.where-the-chat-is-kept |
| legal-document.ask-in-pane.k.empty-input | empty-input | n/a: Send is off until something is typed, as the app's other composers are |
| legal-document.ask-in-pane.k.deleted-link | deleted-link | n/a: the side pane belongs to the document on show; a deleted document leaves the list and its pane with it |
| legal-document.ask-in-pane.k.input-while-busy | input-while-busy | n/a: the composer takes the next question after Clavia answers |
| legal-document.ask-in-pane.k.server-check | server-check | legal-document.ask-in-pane.r.who-may-ask |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.ask-in-pane.t.tab-off-today | screen.request-doc-ask.tab | Ask Clavia, turned off, with No playbook review of this document yet | the tab cannot be opened today, and its reason speaks of a playbook review that an Ask chat does not need; the target is the real clavia_agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent) | legal-document.ask-in-pane.r.clavia-answers-from-the-document | no |

## 8. Open questions

```question
id: q.legal-document-ask-in-pane-is-the-agent
blocks: [legal-document.ask-in-pane.r.clavia-answers-from-the-document, legal-document.ask-in-pane.r.edits-come-as-clause-cards, legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way]
ask: Is the Ask Clavia tab of a request document's side pane the real Clavia agent (clavia_agent) with tools that read the document, answering quoting it and proposing edits as clause cards the person applies, as the Word add-in's Ask tab does? It sends the document's words to the agent, and its cards write nothing until a person applies one.
options: [yes: the real clavia_agent with document tools, edits only as clause cards the person applies (recommended); the real agent, but Clavia writes its edits as its own tracked changes, as legal-document.propose-edits-by-chat does; the prototype's written-out replies, with no agent behind them]
recommended: yes: the real clavia_agent with document tools, edits only as clause cards the person applies
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, the recommended option — pm:answers.md "yes: the real clavia_agent with document tools, edits only as clause cards the person applies". Apoorva Ankit, Atlas LB-542, 2026-11-10. Recorded as dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent.
```

```question
id: q.legal-document-ask-in-pane-in-history
blocks: [legal-document.ask-in-pane.r.where-the-chat-is-kept]
ask: A chat in a document's Ask Clavia tab is kept by the platform, as the Word add-in's are. Does the app's History list it beside the person's other chats?
options: [no: it is kept, and reopens only in that document's Ask Clavia tab, History does not list it (recommended); yes: History lists it, and opening it goes to the request with that document on show; it is not kept at all: closing the pane ends it]
recommended: no: it is kept, and reopens only in that document's Ask Clavia tab, History does not list it
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no, the recommended option — pm:answers.md "a chat in a document's Ask Clavia tab is kept, and reopens only in that document's Ask Clavia tab; History does not list it". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "1A"). Recorded as dec.2026-11-10.document-ask-chats-stay-out-of-history.
```

```question
id: q.legal-document-ask-in-pane-who-may
blocks: [legal-document.ask-in-pane.r.who-may-ask]
ask: Who may ask Clavia in a request document's Ask Clavia tab? Asking only reads the document; applying a card is legal-document.apply-suggestion, whose who-may is q.legal-document-playbook-who-may-run-and-apply.
options: [the legal side only, as for running a playbook and applying, checked on the server (recommended); anyone who can open the request, with Apply drawn for the legal side only]
recommended: the legal side only, as for running a playbook and applying, checked on the server
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the legal side only, the recommended option — pm:answers.md "the legal side only, option A, the same as running a playbook and applying, checked on the server". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "2A"). Recorded as dec.2026-11-10.only-legal-asks-clavia-in-the-pane.
```

```question
id: q.legal-document-ask-in-pane-tab-for-non-legal
blocks: [legal-document.ask-in-pane.r.the-tab-for-non-legal]
ask: Two of Apoorva Ankit's LB-542 answers meet here. Only the legal side may ask Clavia in a document's side pane (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and for a person who is not legal the pane shows Ask Clavia and Comments (dec.2026-11-10.no-playbook-tab-for-non-legal). So what does the Ask Clavia tab show a person who is not legal?
options: [drawn turned off, with a line saying only the legal team asks Clavia about a document, so the pane keeps the shape she named (recommended); not drawn at all, the pane shows Comments only]
recommended: drawn turned off, with a line saying only the legal team asks Clavia about a document, so the pane keeps the shape she named
default_if_no_answer: drawn turned off, with a line saying only the legal team asks Clavia about a document
door: two-way
level: main
who: [product]
status: answered
answer: drawn turned off, the recommended option — pm:answers.md "ask clavia tab would be disabled". Sujal Aggarwal, in chat, 2026-11-10. Recorded as dec.2026-11-10.ask-tab-disabled-for-non-legal.
```

```question
id: q.legal-document-ask-in-pane-selection-chip
blocks: [legal-document.ask-in-pane.r.the-selection-rides-as-a-chip]
ask: Words selected in a request document show as a chip in the Ask Clavia composer and go with the next question. When does the chip go?
options: [once nothing in the document is selected, kept only while the person types in the composer (recommended); only when the person removes it from the composer]
recommended: once nothing in the document is selected, kept only while the person types in the composer
default_if_no_answer: once nothing in the document is selected, kept only while the person types in the composer
door: two-way
level: edge
who: [product]
status: answered
answer: once nothing is selected, the recommended option — pm:answers.md "the chip goes once the words are no longer selected". Apoorva Ankit, Atlas LB-541, 2026-11-11 (comment e_6af375a22a78505607d4fa1f).
```

```question
id: q.legal-document-ask-in-pane-clause-chip
blocks: [legal-document.ask-in-pane.r.a-named-clause-is-a-chip]
ask: When Clavia's answer names a clause of the open document it redrafted or analysed, how does the answer show it?
options: [a small blue chip with the clause's heading, which selects the clause in the document when clicked (recommended); plain text, as today]
recommended: a small blue chip with the clause's heading, which selects the clause in the document when clicked
default_if_no_answer: a small blue chip with the clause's heading, which selects the clause in the document when clicked
door: two-way
level: edge
who: [product]
status: answered
answer: the chip, the recommended option — pm:answers.md "on clicking such a chip the section / clause is highlighted inside the document". Apoorva Ankit, Atlas LB-530, 2026-11-07 (comment e_6aef5fca2a78505607b599c7).
```

```question
id: q.legal-document-ask-in-pane-thoughts-summary
blocks: [legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in]
ask: While Clavia answers in the Ask Clavia tab, what heads the steps it took (reading the document, loading a skill, running a tool)?
options: [one line, the UnifyApps Word add-in's, "Thought for 59s, read a skill, ran 3 tools", counting "Thinking… 5s" while it works (recommended); the plain "Thoughts" header the tab draws today]
recommended: one line, the UnifyApps Word add-in's, "Thought for 59s, read a skill, ran 3 tools", counting "Thinking… 5s" while it works
default_if_no_answer: one line, the UnifyApps Word add-in's, "Thought for 59s, read a skill, ran 3 tools", counting "Thinking… 5s" while it works
door: two-way
level: edge
who: [product]
status: answered
answer: the add-in's line, the recommended option — pm:answers.md "the reply's steps fold under one line that says how long Clavia thought and what it did". Sujal Aggarwal, in chat, 2026-11-12.
```

```question
id: q.legal-document-ask-in-pane-skill-library-which-skills
blocks: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
ask: Which skills does the Ask Clavia skill library offer?
options: [the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered (recommended) | every skill attached to Clavia's agent, Clavia's own 5 included | a short list the PM names]
recommended: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered
default_if_no_answer: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "yes: the 14 legal skills show, the same everywhere; Clavia's own 5 working skills stay hidden (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)". Apoorva Ankit, Atlas LB-840 (comment e_6af960e6c1326275f4b399e4) and Slack, 2026-11-15.
```

```question
id: q.legal-document-ask-in-pane-skill-library-opens
blocks: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
ask: How does a person open the skill library in the Ask Clavia message box?
options: [by typing "/" only, so the box keeps its one row (recommended, if the platform's copilot allows it) | by typing "/" and with a Skills button in the box]
recommended: by typing "/" only, so the box keeps its one row
default_if_no_answer: by typing "/" only, so the box keeps its one row
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "/ : it opens only by typing / (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)". Apoorva Ankit, Atlas LB-840 (comment e_6af960e6c1326275f4b399e4) and Slack, 2026-11-15.
```

```question
id: q.legal-document-ask-in-pane-picked-skill
blocks: [legal-document.ask-in-pane.r.a-picked-skill-is-loaded]
ask: When a person picks a skill and sends a question in Ask Clavia, what does the pick do?
options: [Clavia loads that skill and follows it for that answer (recommended) | the skill's name goes into the words only, and Clavia decides for itself, as the New Chat composer does today]
recommended: Clavia loads that skill and follows it for that answer
default_if_no_answer: Clavia loads that skill and follows it for that answer
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "clavia loads and answers: a picked skill is loaded and Clavia follows it for that answer (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)". Apoorva Ankit, Atlas LB-840 (comment e_6af960e6c1326275f4b399e4) and Slack, 2026-11-15.
```
