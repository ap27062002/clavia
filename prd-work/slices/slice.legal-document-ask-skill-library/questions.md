---
slice: slice.legal-document-ask-skill-library
kind: questions
made_by: make-decisions
date: 2026-11-15
skill_version: git:3c1df3f5 files:a85c1012
---

# Questions for the person: slice.legal-document-ask-skill-library

1 question, open at Sujal Aggarwal's own request. It blocks hp.list-on-the-agent (which skills the Ask
Clavia skill library offers). While nobody answers, the build goes ahead on the recommended option: the
14 legal skills Pranshu Lakhotia attached to Clavia's agent, with Clavia's own 5 working skills hidden.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-ask-in-pane-skill-library-which-skills | hp.list-on-the-agent | the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered | wait |

## q.legal-document-ask-in-pane-skill-library-which-skills

```question
id: q.legal-document-ask-in-pane-skill-library-which-skills
slice: slice.legal-document-ask-skill-library
cases: [hp.list-on-the-agent]
ask: Which skills does the Ask Clavia skill library offer?
options: [the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered | every skill attached to Clavia's agent, Clavia's own 5 included | a short list the PM names]
recommended: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered
default_if_no_answer: wait
reference: silent: whether the skill library should offer every skill attached to the agent or only the legal ones, and who picks the list
searched: [pm:request-2026-11-15-word-ask-skill-library.md, pm:answers.md]
read:
- pm:request-2026-11-15-word-ask-skill-library.md
- pm:answers.md
reference_option: none
door: one-way
asked_by: person: Sujal Aggarwal, 2026-11-15
door_tests:
- stored data: no, the pick rides with one message as a skill id; no new stored shape is added either way
- people part way: no, nobody is mid-chat or mid-run when the skill list changes; a chat just reads whatever list the agent offers at that moment
- deletes data: no, nothing is removed under either option
- sends to real people: no, nothing leaves the app; the menu only shows names already attached to the agent
- money: no, nothing is charged
- law or privacy: no, every skill named is already on the legal team's own agent; no option exposes a skill or its description to someone who may not ask (legal-document.ask-in-pane.r.who-may-ask still guards the tab)
- permissions: no, the same people (actor.lawyer, actor.legal-admin) may ask either way; only the offered skill names change
blocks: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
who: product
batch: 1
status: answered
answer: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered (dec.2026-11-15.the-skill-library-shows-the-14-legal-skills)
```

### 1. Restate the case
Priya, a lawyer, types "/" in the Ask Clavia message box of a request document's side pane. The skill
library opens under the box. The question is which names it lists: every skill Pranshu Lakhotia has
attached to `clavia_agent` (14 legal skills plus Clavia's own 5 working skills), or only some of them.
Covers hard part hp.list-on-the-agent and the open part of rule
legal-document.ask-in-pane.r.slash-opens-the-skill-library.

### 2. Who is hurt, and how many
Every person who may ask (actor.lawyer, actor.legal-admin) sees whichever list is picked. On QA, that is
14 legal skills (legal-nda-triage, legal-contract-summary and 12 more) plus Clavia's own 5 working skills
(word-add-in, document-review, clause-guidance, request-assistant, intake-drafting): 19 skills today,
growing as Pranshu Lakhotia attaches more. Nobody is blocked either way; the only cost is a longer, more
confusing menu if Clavia's own 5 (meant for other surfaces) are offered here too.

### 3. What the reference product does
This is a new app with no reference docs; the PM team is the reference (CLAUDE.md "The PM team is the
reference. Legal Brain copies no other product."). Searched pm:request-2026-11-15-word-ask-skill-library.md
(Apoorva Ankit's request that started this change) and pm:answers.md (every PM answer on record) for
"which skills", "skill library" and "offer". Neither settles which list to show: the request names the 14
legal skills as "the skills meant", read plainly as what should be in the library, but it does not say
whether Clavia's own 5 should also show, and no answers.md row speaks to this at all. Silent.

### 4. What our code does today
legal-document.ask-in-pane.r.slash-opens-the-skill-library (status: decided for the open-on-"/" behaviour,
but this part open) says plainly: "Which skills it offers... are open (q.legal-document-ask-in-pane-skill-library-which-skills...)."
Today the tab is drawn turned off end to end (fe:clavia/intake/CommentsPane.tsx "The tabs under a
document's side pane: Playbook, Ask Clavia, Comments"); once it is built, nothing on the agent today
limits the list to the 14 legal skills over Clavia's own 5 — that limit does not exist in code yet.

### 5. Options
1. **The legal skills only, Clavia's own 5 hidden (recommended).** The person sees just the 14 skills
   written for this kind of work; Clavia's own working skills (meant for its other jobs) never clutter
   the menu.
2. **Every skill attached to the agent, Clavia's own 5 included.** The person sees all 19+; simplest to
   build (no filter), but mixes skills meant for different jobs into one menu.
3. **A short list the PM names.** The PM hand-picks which of the 19+ show, fewer than "every" and not
   necessarily the same as "the 14 legal ones".

### 6. Cost to people part way through
Nobody is mid-run or mid-chat when the shown list changes: a chat reads whichever list the agent offers
at the moment "/" is typed, not a list frozen earlier. No part-way state is touched either way.

### 7. Data shape and undo
Nothing new is stored under any option: the picked skill rides with the one message as a skill id
(prd-work/slices/.../hard-parts.md, prompt "How the data is stored" — does not apply). Switching the
answer later only changes which names the agent's own skill-attachment list shows; it is fully reversible
with no stored-data move.

### 8. Law and privacy
n/a: no personal data is shown or sent; every skill named is already attached to the legal team's own
agent, and legal-document.ask-in-pane.r.who-may-ask already keeps the tab, and so the library, closed to
anyone outside actor.lawyer and actor.legal-admin.

### 9. Pick and why
Not picked here: this question is kept open for the PM at the developer's own request (Sujal Aggarwal,
2026-11-15), even though every door test above says "no" (a two-way door by the tests). Apoorva Ankit was
asked it on Atlas LB-840 on 2026-11-15 and has not yet answered. The build goes ahead on the recommended
option (the 14 legal skills; Clavia's own 5 hidden) so LB-840 is not blocked, but the choice of list stays
the PM's call, since it is their product to shape and their agent's skill set growing week to week.
Pre-mortem: three months from now the legal skill count has grown past 30 and the menu is unreadable, or
Clavia's own 5 turn out useful here too and someone re-asks for them back. Guard: nothing about the pick
is hard-coded — the list is read live off the agent (hp.list-on-the-agent), so answering later, either way,
needs no code change.

### 10. Proof that it works
Given Clavia's agent on QA has the 14 legal skills (legal-nda-triage, legal-contract-summary and the
other 12) attached and offered, and its own 5 working skills (word-add-in, document-review,
clause-guidance, request-assistant, intake-drafting) attached but marked hidden
When a lawyer types "/" at the start of a word in the Ask Clavia message box
Then the skill library lists the 14 legal skills and none of Clavia's own 5
