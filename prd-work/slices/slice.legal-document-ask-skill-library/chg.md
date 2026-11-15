---
id: chg.2026-11-15.word-ask-skill-library
kind: change
title: A "/" in the Ask Clavia message box opens the skill library, and a picked skill is the one Clavia works with
slice: slice.legal-document-ask-skill-library
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# A "/" in the Ask Clavia message box opens the skill library, and a picked skill is the one Clavia works with

## 1. Why
Apoorva Ankit asked, in Slack, to enable the skill library in the Word add-in's Ask Clavia tab (pm:request-2026-11-15-word-ask-skill-library.md). write-prd's way for a feature already wrote the two new rules, three examples, three open questions and one screen control onto `part-4-requests/legal-document/ask-in-pane.md` and `screens/part-4-requests.md` (chg.2026-11-15.word-ask-skill-library, open). This slice's job is to read what the code does today against that target text: the Word pane's composer turns every extra button off (t.01), so "/" opens nothing and no skill can be picked (t.04). Every row the target already holds is kept word for word; the code must follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, d.01; decided: dec.2026-11-15.the-skill-library-shows-the-14-legal-skills: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered |
| legal-document.ask-in-pane.r.a-picked-skill-is-loaded | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request, d.02 |
| legal-document.ask-in-pane.x.ana-opens-the-skill-library | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| legal-document.ask-in-pane.x.the-skill-library-cannot-be-read | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| q.legal-document-ask-in-pane-skill-library-which-skills | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| q.legal-document-ask-in-pane-skill-library-opens | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| q.legal-document-ask-in-pane-picked-skill | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: request |
| screen.request-doc-ask.skill-library | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.word-ask-skill-library
why: target text kept; the code must follow it (request)
decisions: [dec.2026-11-15.the-skill-library-shows-the-14-legal-skills]
added: []
changed: [legal-document.ask-in-pane.r.slash-opens-the-skill-library, legal-document.ask-in-pane.r.a-picked-skill-is-loaded, legal-document.ask-in-pane.x.ana-opens-the-skill-library, legal-document.ask-in-pane.x.the-skill-library-cannot-be-read, legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill, q.legal-document-ask-in-pane-skill-library-which-skills, q.legal-document-ask-in-pane-skill-library-opens, q.legal-document-ask-in-pane-picked-skill, screen.request-doc-ask.skill-library]
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.slash-opens-the-skill-library · A "/" in the Ask Clavia message box opens the skill library
**When** a person who may ask types "/" at the start of a word in the Ask Clavia message box, **the system shall** open the skill library under the box, opened only by typing "/" with no Skills button: the 14 legal skills attached to Clavia's agent that are offered to people, the same list everywhere, each with its name, narrowed as the person types; Clavia's own 5 working skills stay hidden; a row the person hovers, or moves to with the up and down arrow keys, **shall** show the start of its description in a small card beside that row, inside the pane and over the menu, never under it; picking one **shall** take the "/" and the typed words back out of the box and put the skill in as one "/name" chip, which also shows the description on hover. When no skill is offered it says so, and when the list cannot be read it says that, in the box's own menu, and the message box still sends.

#### legal-document.ask-in-pane.r.a-picked-skill-is-loaded · A skill picked in the Ask Clavia message box is the one Clavia works with on that turn
**When** a person sends a question in the Ask Clavia tab with a skill chip in it, **the system shall** send the skill's id with the question, so Clavia loads that skill before it answers, and the sent message **shall** show the chip as "/name"; the next question carries no skill unless the person picks one again. Whether a pick loads the skill, or only puts its name in the words as the New Chat composer does today (chat-thread.ask.x.pills-are-flattened-into-the-text), is open (q.legal-document-ask-in-pane-picked-skill).

### part-4-requests/legal-document/ask-in-pane.md, 3. Examples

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

### part-4-requests/legal-document/ask-in-pane.md, 8. Open questions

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
status: open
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
status: open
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
status: open
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-doc-ask.skill-library | / at the start of a word, then a skill's own name from the menu under the box | target, no code yet: typed into the Ask Clavia composer; the menu opens under it (legal-document.ask-in-pane.r.slash-opens-the-skill-library) | no action: opens the skill library and puts the picked skill in the box as one chip. It is not pressed: typing opens it | actor.lawyer, actor.legal-admin | pm:request-2026-11-15-word-ask-skill-library.md "It should open the skill library." |
