---
id: book.answer-google-docs-add-on-ask-clavia
kind: generated
title: What happens when someone does this: Ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab
status: generated
---

# What happens when: Ask Clavia about the open Google Doc in the sidebar's Ask Clavia tab

Action `google-docs-add-on.ask-clavia`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/ask-clavia.md](../part-7-contracts/google-docs-add-on/ask-clavia.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the composer, sent with Send or Enter" on Clavia sidebar in Google Docs (target, no code yet: the foot of the Ask Clavia tab).
- **Where the code starts it:** `screen.google-docs-sidebar.ask-send`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-7-contracts/google-docs-add-on/ask-clavia.md](../part-7-contracts/google-docs-add-on/ask-clavia.md))

## 2. Rules it follows

#### google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc · Clavia reads the open Google Doc through Google and answers quoting it
**When** a person who may ask sends a question in the sidebar's Ask Clavia tab, **the system shall** send it to Clavia, the `clavia_agent` agent, with the Word pane's document tools (get_doc_overview, search_doc_text, read_doc_section and the rest), each answered by the add-on from the open Google Doc through Google, one short call per tool, and nothing else of the person's Google account; Clavia **shall** answer quoting the document's words.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.ana-asks-about-the-term: Given Ana has the Northwind NDA open in Google Docs, with the Clavia sidebar signed in; its Term clause reads "Confidentiality lasts one year from disclosure.". When Ana opens the Ask Clavia tab and asks "how long does confidentiality last?". Then Clavia answers that it lasts one year from disclosure, quoting the Term clause; read back: the Google Doc is unchanged, and no copy of its words is kept outside the chat's turns.

#### google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies as a Google suggestion
**When** Clavia, asked in the sidebar's Ask Clavia tab, proposes a change to the Google Doc, **the system shall** show it as a clause card in the chat, as the Word pane's Ask tab draws one, with the clause, what is wrong with it, the wordings on offer and Apply, whose menu is the Playbook card's three ways (google-docs-add-on.apply-suggestion), a Google suggestion first; Clavia **shall not** write into the document itself.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.ana-asks-for-three-years: Given the same NDA and sidebar. When Ana asks in the Ask Clavia tab "make the term three years". Then Clavia answers with a clause card for the Term clause, offering wordings, with Apply; the NDA is unchanged until Ana presses Apply; Apply as tracked change then adds a Google suggestion (google-docs-add-on.apply-suggestion).

#### google-docs-add-on.ask-clavia.r.who-may-ask · Only the Legal access role may ask Clavia in the sidebar, checked on the server for every call
**If** someone without the Legal access role sends a question in the sidebar's Ask Clavia tab, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.priya-asks: Given Priya is signed in to Clavia and has no Legal access role. When Priya sends a question in the Ask Clavia tab of the sidebar on the Northwind NDA, or calls the server straight. Then it is refused on the server, and Clavia reads nothing of the Northwind NDA.

#### google-docs-add-on.ask-clavia.r.where-the-chat-is-kept · Where a chat from the sidebar is kept, and whether History lists it
**When** someone has a turn in the sidebar's Ask Clavia tab, **the system shall** keep that chat for them alone, so two people asking about one Google Doc get two chats, bring it back only when they open the sidebar's Ask Clavia tab on that same Google Doc, and **shall not** show it in the app's History list.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.ana-opens-the-sidebar-again: Given Ana asked about the Term clause in the sidebar on the Northwind NDA yesterday, and closed the sidebar. When Ana opens the sidebar on the Northwind NDA again, then opens History in the app. Then the Ask Clavia tab shows yesterday's chat; History in the app does not list it.

#### google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to · The Google Doc's words Clavia reads go to Clavia for the turn only
**When** Clavia reads the open Google Doc for a question, **the system shall** send the words it reads only to the platform's own agent for that turn, and **shall not** keep them anywhere but in the chat's own turns, which hold the question, Clavia's answer and its quotes.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.ana-asks-about-the-term: Given Ana has the Northwind NDA open in Google Docs, with the Clavia sidebar signed in; its Term clause reads "Confidentiality lasts one year from disclosure.". When Ana opens the Ask Clavia tab and asks "how long does confidentiality last?". Then Clavia answers that it lasts one year from disclosure, quoting the Term clause; read back: the Google Doc is unchanged, and no copy of its words is kept outside the chat's turns.

#### google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way · The Ask Clavia tab works as the Word pane's Ask tab: the selection chip, clause chips, the thinking line and the skill library
**While** the sidebar's Ask Clavia tab is open, **the system shall** work as the Word pane's Ask tab and the request document's Ask tab do: words selected in the Google Doc ride on the next question as a chip; a clause Clavia names in its answer is a chip that selects that clause in the Google Doc, and says so when the clause is gone; the reply's steps fold under one line that says how long Clavia thought and what it did; a "/" at the start of a word opens the skill library, and a picked skill is the one Clavia loads on that turn; Send stays off while the box is blank.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.ana-asks-about-her-selection: Given the same NDA and sidebar. When Ana selects the Liability clause's words in the Google Doc and asks "is this capped?". Then the composer shows the selected words as a chip, and they go with the question; Clavia's answer names the Liability clause as a chip; a click on it selects that clause in the Google Doc.
- Example google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone: Given Clavia's answer named the Liability clause as a chip, and Ana then deleted that clause from the Google Doc. When Ana clicks the Liability chip. Then the chip says the clause is no longer in the document, and nothing is selected.

#### google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the sidebar fails, or Google does not answer it within a fixed wait, **then the system shall** ask it once more; after a second failure or silence, Clavia **shall** reply from what it has read so far, or tell the person plainly that reading the Google Doc failed, and the turn **shall not** hang without a reply.
- Status: decided.
- Example google-docs-add-on.ask-clavia.x.google-never-answers: Given the same NDA and sidebar. When Ana asks a question, and Google does not answer Clavia's read of the document, twice. Then Clavia answers from what it already read, or says plainly that reading the document failed; the turn does not hang.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is copied.
- **deleted-link**: [google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone](../part-7-contracts/google-docs-add-on/ask-clavia.md). Given Clavia's answer named the Liability clause as a chip, and Ana then deleted that clause from the Google Doc. When Ana clicks the Liability chip. Then the chip says the clause is no longer in the document, and nothing is selected.
- **empty-input**: [google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way](../part-7-contracts/google-docs-add-on/ask-clavia.md) · The Ask Clavia tab works as the Word pane's Ask tab: the selection chip, clause chips, the thinking line and the skill library (decided).
- **input-while-busy**: n/a, the composer takes the next question after Clavia answers, as the Word pane's does.
- **outside**: [google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to](../part-7-contracts/google-docs-add-on/ask-clavia.md) · The Google Doc's words Clavia reads go to Clavia for the turn only (decided).
- **same-time**: [google-docs-add-on.ask-clavia.r.where-the-chat-is-kept](../part-7-contracts/google-docs-add-on/ask-clavia.md) · Where a chat from the sidebar is kept, and whether History lists it (decided).
- **server-check**: [google-docs-add-on.ask-clavia.r.who-may-ask](../part-7-contracts/google-docs-add-on/ask-clavia.md) · Only the Legal access role may ask Clavia in the sidebar, checked on the server for every call (decided).
- **time**: [google-docs-add-on.ask-clavia.r.where-the-chat-is-kept](../part-7-contracts/google-docs-add-on/ask-clavia.md) · Where a chat from the sidebar is kept, and whether History lists it (decided).
- **who-may**: [google-docs-add-on.ask-clavia.r.who-may-ask](../part-7-contracts/google-docs-add-on/ask-clavia.md) · Only the Legal access role may ask Clavia in the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.google-docs-add-on-ask-clavia-document-text](../part-7-contracts/google-docs-add-on/ask-clavia.md) (one-way door, answered): The words of the Google Doc that Clavia reads for a question go to the platform's agent. Are they sent for that turn only, kept nowhere but in the chat's own turns, as a Playbook run sends them for the run only (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only)? If no answer: wait.
- [q.google-docs-add-on-ask-clavia-edits-as-suggestions](../part-7-contracts/google-docs-add-on/ask-clavia.md) (one-way door, answered): When Clavia proposes an edit in the sidebar's Ask Clavia tab, does it come as a clause card whose Apply has the Playbook card's three ways, a Google suggestion first, with Clavia writing nothing itself, as in the Word pane and the request document? If no answer: wait.
- [q.google-docs-add-on-ask-clavia-where-a-chat-is-kept](../part-7-contracts/google-docs-add-on/ask-clavia.md) (one-way door, answered): Where is a chat from the sidebar's Ask Clavia tab kept? A chat in a request document's Ask tab is kept, reopens only in that document's tab, and History does not list it (dec.2026-11-10.document-ask-chats-stay-out-of-history). If no answer: wait.
- [q.google-docs-add-on-ask-clavia-which-tools](../part-7-contracts/google-docs-add-on/ask-clavia.md) (one-way door, answered): Is the sidebar's Ask Clavia tab the real Clavia agent (clavia_agent) with the Word pane's document tools, each answered by the add-on from the open Google Doc through Google, and nothing else of the person's Google account, as the Word pane's Ask tab and the request document's Ask tab are (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent)? If no answer: wait.
- [q.google-docs-add-on-ask-clavia-who-may](../part-7-contracts/google-docs-add-on/ask-clavia.md) (one-way door, answered): Who may ask Clavia in the sidebar's Ask Clavia tab? On a request's document only the Legal side asks (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and the sidebar's Playbook pane is the Legal access role only (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar). If no answer: wait.
- [q.google-docs-add-on-ask-clavia-a-tool-fails](../part-7-contracts/google-docs-add-on/ask-clavia.md) (two-way door, answered): When a document tool fails, or Google does not answer it, is it asked once more and then answered as a failure, so the turn never hangs, as the Word pane does (dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on)? If no answer: yes: ask once more, then answer as a failure, as the Word pane.
- [q.google-docs-add-on-ask-clavia-same-as-word](../part-7-contracts/google-docs-add-on/ask-clavia.md) (two-way door, answered): Does the sidebar's Ask Clavia tab work as the Word pane's Ask tab: the selection chip, clause chips that select the clause, the one thinking line, the "/" skill library and the picked skill, and Send off while the box is blank? If no answer: yes, as the Word pane's Ask tab.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
