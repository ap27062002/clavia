---
id: google-docs-add-on.ask-clavia
kind: action
thing: google-docs-add-on
verb: domain
title: Ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab
feature: feat.contract-review-in-editor.scope.google-docs-ask-clavia
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.ask-send]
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

# Ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-ask-clavia.md](../../answers/google-docs-add-on-ask-clavia.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The Clavia sidebar in Google Docs has a tab bar at its foot, as the
Word pane has: Playbook on the left, Ask Clavia on the right
(fe:word/WordPane.tsx "Playbook on the left, Ask Clavia on the right"). In the Ask Clavia tab a person
asks Clavia about the open Google Doc in their own words. Clavia reads the document through Google,
with the same document tools the Word pane's Ask tab gives it, answers quoting it, and, when an edit is
wanted, answers with clause cards the person applies (google-docs-add-on.apply-suggestion). It is the
Word pane's Ask tab, and the request document's Ask tab (legal-document.ask-in-pane), with the document
read through Google. Vinay Khatri asked for it on 2026-11-26, with every feature of the Word add-in
(pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in").

## 2. Rules

#### google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc · Clavia reads the open Google Doc through Google and answers quoting it
**When** a person who may ask sends a question in the sidebar's Ask Clavia tab, **the system shall** send it to Clavia, the `clavia_agent` agent, with the Word pane's document tools (get_doc_overview, search_doc_text, read_doc_section and the rest), each answered by the add-on from the open Google Doc through Google, one short call per tool, and nothing else of the person's Google account; Clavia **shall** answer quoting the document's words.

```rule
id: google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc
ears: event
uses: [google-docs-add-on.f.scopes]
cases: []
states: []
status: decided
decision: dec.2026-11-26.ask-clavia-in-the-google-docs-sidebar-is-the-agent-reading-the-open-doc
questions: []
examples: [google-docs-add-on.ask-clavia.x.ana-asks-about-the-term]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in"
  - fe:word/bridge/clientToolWatchdog.ts "a client tool (get_doc_overview, search_doc_text, read_doc_section, ...) is answered by"
  - pm:answers.md "yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only"
```

#### google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies as a Google suggestion
**When** Clavia, asked in the sidebar's Ask Clavia tab, proposes a change to the Google Doc, **the system shall** show it as a clause card in the chat, as the Word pane's Ask tab draws one, with the clause, what is wrong with it, the wordings on offer and Apply, whose menu is the Playbook card's three ways (google-docs-add-on.apply-suggestion), a Google suggestion first; Clavia **shall not** write into the document itself.

```rule
id: google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-26.ask-clavia-edits-in-google-docs-are-clause-cards-the-person-applies
questions: []
examples: [google-docs-add-on.ask-clavia.x.ana-asks-for-three-years]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in"
  - pm:answers.md "yes: clause cards only, applied by the person the three ways, a Google suggestion first"
```

#### google-docs-add-on.ask-clavia.r.who-may-ask · Only the Legal access role may ask Clavia in the sidebar, checked on the server for every call
**If** someone without the Legal access role sends a question in the sidebar's Ask Clavia tab, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.

```rule
id: google-docs-add-on.ask-clavia.r.who-may-ask
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-26.only-the-legal-access-role-asks-clavia-in-the-google-docs-sidebar
questions: []
examples: [google-docs-add-on.ask-clavia.x.priya-asks]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"
  - pm:answers.md "only people with the Legal access role, checked on the server for every call, as the Playbook pane"
```

#### google-docs-add-on.ask-clavia.r.where-the-chat-is-kept · Where a chat from the sidebar is kept, and whether History lists it
**When** someone has a turn in the sidebar's Ask Clavia tab, **the system shall** keep that chat for them alone, so two people asking about one Google Doc get two chats, bring it back only when they open the sidebar's Ask Clavia tab on that same Google Doc, and **shall not** show it in the app's History list.

```rule
id: google-docs-add-on.ask-clavia.r.where-the-chat-is-kept
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history
questions: []
examples: [google-docs-add-on.ask-clavia.x.ana-opens-the-sidebar-again]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"
  - pm:answers.md "kept for the person, reopened only in the sidebar on that same Google Doc, and not listed in History"
```

#### google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to · The Google Doc's words Clavia reads go to Clavia for the turn only
**When** Clavia reads the open Google Doc for a question, **the system shall** send the words it reads only to the platform's own agent for that turn, and **shall not** keep them anywhere but in the chat's own turns, which hold the question, Clavia's answer and its quotes.

```rule
id: google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-google-doc-text-is-sent-for-the-ask-turn-only
questions: []
examples: [google-docs-add-on.ask-clavia.x.ana-asks-about-the-term]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"
  - pm:answers.md "sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns"
```

#### google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way · The Ask Clavia tab works as the Word pane's Ask tab: the selection chip, clause chips, the thinking line and the skill library
**While** the sidebar's Ask Clavia tab is open, **the system shall** work as the Word pane's Ask tab and the request document's Ask tab do: words selected in the Google Doc ride on the next question as a chip; a clause Clavia names in its answer is a chip that selects that clause in the Google Doc, and says so when the clause is gone; the reply's steps fold under one line that says how long Clavia thought and what it did; a "/" at the start of a word opens the skill library, and a picked skill is the one Clavia loads on that turn; Send stays off while the box is blank.

```rule
id: google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way
ears: state
uses: []
cases: [empty-input, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.ask-clavia.x.ana-asks-about-her-selection, google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in"
  - pm:answers.md "yes, as the Word pane's Ask tab"
```

#### google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the sidebar fails, or Google does not answer it within a fixed wait, **then the system shall** ask it once more; after a second failure or silence, Clavia **shall** reply from what it has read so far, or tell the person plainly that reading the Google Doc failed, and the turn **shall not** hang without a reply.

```rule
id: google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.ask-clavia.x.google-never-answers]
proofs: []
sources:
  - fe:word/bridge/clientToolWatchdog.ts "a client tool (get_doc_overview, search_doc_text, read_doc_section, ...) is answered by"
  - pm:answers.md "yes: ask once more, then answer as a failure, as the Word pane"
```

## 3. Examples

```example
id: google-docs-add-on.ask-clavia.x.ana-asks-about-the-term
rules: [google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc, google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to]
case: n/a: the main path, not a case
states: []
given:
  - Ana has the Northwind NDA open in Google Docs, with the Clavia sidebar signed in; its Term clause reads "Confidentiality lasts one year from disclosure."
when: Ana opens the Ask Clavia tab and asks "how long does confidentiality last?"
then:
  - Clavia answers that it lasts one year from disclosure, quoting the Term clause
  - read back: the Google Doc is unchanged, and no copy of its words is kept outside the chat's turns
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.ana-asks-for-three-years
rules: [google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards]
case: n/a: the main path, not a case
states: []
given:
  - the same NDA and sidebar
when: Ana asks in the Ask Clavia tab "make the term three years"
then:
  - Clavia answers with a clause card for the Term clause, offering wordings, with Apply
  - the NDA is unchanged until Ana presses Apply; Apply as tracked change then adds a Google suggestion (google-docs-add-on.apply-suggestion)
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.priya-asks
rules: [google-docs-add-on.ask-clavia.r.who-may-ask]
case: who-may
states: []
given:
  - Priya is signed in to Clavia and has no Legal access role
when: Priya sends a question in the Ask Clavia tab of the sidebar on the Northwind NDA, or calls the server straight
then:
  - it is refused on the server, and Clavia reads nothing of the Northwind NDA
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.ana-opens-the-sidebar-again
rules: [google-docs-add-on.ask-clavia.r.where-the-chat-is-kept]
case: time
states: []
given:
  - Ana asked about the Term clause in the sidebar on the Northwind NDA yesterday, and closed the sidebar
when: Ana opens the sidebar on the Northwind NDA again, then opens History in the app
then:
  - the Ask Clavia tab shows yesterday's chat
  - History in the app does not list it
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.ana-asks-about-her-selection
rules: [google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way]
case: n/a: the main path, not a case
states: []
given:
  - the same NDA and sidebar
when: Ana selects the Liability clause's words in the Google Doc and asks "is this capped?"
then:
  - the composer shows the selected words as a chip, and they go with the question
  - Clavia's answer names the Liability clause as a chip; a click on it selects that clause in the Google Doc
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone
rules: [google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way]
case: deleted-link
states: []
given:
  - Clavia's answer named the Liability clause as a chip, and Ana then deleted that clause from the Google Doc
when: Ana clicks the Liability chip
then:
  - the chip says the clause is no longer in the document, and nothing is selected
proof: none
```

```example
id: google-docs-add-on.ask-clavia.x.google-never-answers
rules: [google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls]
case: call-fails
states: []
given:
  - the same NDA and sidebar
when: Ana asks a question, and Google does not answer Clavia's read of the document, twice
then:
  - Clavia answers from what it already read, or says plainly that reading the document failed; the turn does not hang
proof: none
```

## 4. Ripple
None: asking writes no stored link; a clause card's apply is google-docs-add-on.apply-suggestion.

## 5. People part way through
None: a chat puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.ask-clavia.k.same-time | same-time | google-docs-add-on.ask-clavia.r.where-the-chat-is-kept |
| google-docs-add-on.ask-clavia.k.copy | copy | n/a: nothing is copied |
| google-docs-add-on.ask-clavia.k.outside | outside | google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to |
| google-docs-add-on.ask-clavia.k.who-may | who-may | google-docs-add-on.ask-clavia.r.who-may-ask |
| google-docs-add-on.ask-clavia.k.time | time | google-docs-add-on.ask-clavia.r.where-the-chat-is-kept |
| google-docs-add-on.ask-clavia.k.empty-input | empty-input | google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way |
| google-docs-add-on.ask-clavia.k.deleted-link | deleted-link | google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone |
| google-docs-add-on.ask-clavia.k.input-while-busy | input-while-busy | n/a: the composer takes the next question after Clavia answers, as the Word pane's does |
| google-docs-add-on.ask-clavia.k.server-check | server-check | google-docs-add-on.ask-clavia.r.who-may-ask |

## 7. Screen text that must match
None: nothing is built; the Ask Clavia tab's words are the Word pane's.

## 8. Open questions

```question
id: q.google-docs-add-on-ask-clavia-which-tools
blocks: [google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc]
ask: Is the sidebar's Ask Clavia tab the real Clavia agent (clavia_agent) with the Word pane's document tools, each answered by the add-on from the open Google Doc through Google, and nothing else of the person's Google account, as the Word pane's Ask tab and the request document's Ask tab are (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent)?
options: [yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only; the real agent, with tools that also read the person's other Google Drive files; the prototype's written-out replies, with no agent behind them]
recommended: yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "yes: the real clavia_agent with the Word pane's document tools, read from the open Google Doc only"
```

```question
id: q.google-docs-add-on-ask-clavia-edits-as-suggestions
blocks: [google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards]
ask: When Clavia proposes an edit in the sidebar's Ask Clavia tab, does it come as a clause card whose Apply has the Playbook card's three ways, a Google suggestion first, with Clavia writing nothing itself, as in the Word pane and the request document?
options: [yes: clause cards only, applied by the person the three ways, a Google suggestion first; Clavia writes its edits into the Google Doc itself as suggestions; clause cards that apply only without tracking]
recommended: yes: clause cards only, applied by the person the three ways, a Google suggestion first
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "yes: clause cards only, applied by the person the three ways, a Google suggestion first"
```

```question
id: q.google-docs-add-on-ask-clavia-who-may
blocks: [google-docs-add-on.ask-clavia.r.who-may-ask]
ask: Who may ask Clavia in the sidebar's Ask Clavia tab? On a request's document only the Legal side asks (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and the sidebar's Playbook pane is the Legal access role only (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar).
options: [only people with the Legal access role, checked on the server for every call, as the Playbook pane; anyone who can sign in to Clavia]
recommended: only people with the Legal access role, checked on the server for every call, as the Playbook pane
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "only people with the Legal access role, checked on the server for every call, as the Playbook pane"
```

```question
id: q.google-docs-add-on-ask-clavia-where-a-chat-is-kept
blocks: [google-docs-add-on.ask-clavia.r.where-the-chat-is-kept]
ask: Where is a chat from the sidebar's Ask Clavia tab kept? A chat in a request document's Ask tab is kept, reopens only in that document's tab, and History does not list it (dec.2026-11-10.document-ask-chats-stay-out-of-history).
options: [kept for the person, reopened only in the sidebar on that same Google Doc, and not listed in History; kept and listed in History; not kept: closing the sidebar ends it]
recommended: kept for the person, reopened only in the sidebar on that same Google Doc, and not listed in History
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "kept for the person, reopened only in the sidebar on that same Google Doc, and not listed in History"
```

```question
id: q.google-docs-add-on-ask-clavia-document-text
blocks: [google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to]
ask: The words of the Google Doc that Clavia reads for a question go to the platform's agent. Are they sent for that turn only, kept nowhere but in the chat's own turns, as a Playbook run sends them for the run only (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only)?
options: [sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns; a copy of the whole document is kept with the chat]
recommended: sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns"
```

```question
id: q.google-docs-add-on-ask-clavia-same-as-word
blocks: [google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way]
ask: Does the sidebar's Ask Clavia tab work as the Word pane's Ask tab: the selection chip, clause chips that select the clause, the one thinking line, the "/" skill library and the picked skill, and Send off while the box is blank?
options: [yes, as the Word pane's Ask tab; a plain chat with none of these]
recommended: yes, as the Word pane's Ask tab
default_if_no_answer: yes, as the Word pane's Ask tab
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "yes, as the Word pane's Ask tab"
```

```question
id: q.google-docs-add-on-ask-clavia-a-tool-fails
blocks: [google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls]
ask: When a document tool fails, or Google does not answer it, is it asked once more and then answered as a failure, so the turn never hangs, as the Word pane does (dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on)?
options: [yes: ask once more, then answer as a failure, as the Word pane; wait for Google with no limit]
recommended: yes: ask once more, then answer as a failure, as the Word pane
default_if_no_answer: yes: ask once more, then answer as a failure, as the Word pane
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26, from his words to take each decision from the Word add-in - pm:answers.md "yes: ask once more, then answer as a failure, as the Word pane"
```
