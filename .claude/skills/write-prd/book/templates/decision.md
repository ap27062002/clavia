---
id: dec.<yyyy-mm-dd>.<slug>
kind: decision
title: <The choice, as a plain sentence>
status: agreed
---
<!-- TEMPLATE for decisions/dec.<yyyy-mm-dd>.<slug>.md. One file per decision; its id is the file name.
     The decision block holds every key below. answers: the q. ids it settles.
     changes: every row id it changes. Each of those rows must say the new choice and name this id
     (a rule with status "decided" names it under decision:). An empty list means no row carries
     the choice (report R16). A row that names another decision may still say the old thing (report R17).
     options: split by "; ". When an option holds a ";", split the whole list by " | " instead.
     chosen: one whole option, copied (report R18). A "(recommended)" note at its end may be left off.
     decided_by: who decided. A person: their name or role.
       When the person handed the choice to an agent ("delegated"), add "; step: <step>" with the
       step that picked the option, the first that fits, in this order (report R19):
         recommended                  the option the question marked recommended
         reference                    the option the reference docs support (the reference's own name also works)
         bug fix                      the option that fixes a bug the code has today
         safest for people's data     the option that keeps the least personal data
         owner rule: <the rule>       a rule the person gave for a group of questions
       Example: decided_by: project owner (delegated in chat 2026-01-15); step: bug fix
     An agent may decide a two-way door only; a one-way door needs a person. A delegated pick on a
     one-way door is still an agent's pick: check K84 blocks it, and the question stays open.
     Optional keys:
       reference: [<aliases>]   a floor decision ("the PM team confirms", "the reference docs are the floor").
                                Every rule that names it quotes one of these aliases (check K46).
                                It needs no changes list: its rules carry it.
       replaces: [<decision ids>]   the older decisions this one ends. No live page may still cite one (check K85):
                                search each changed page and its thing's 00-about.md for the old value and the old id.
       searched: [<terms or pages>]   when the reason says the reference is silent, list 2 or more
                                things you searched for (check K52). A wrong "silent" hid real answers.
     A PM's answer: quote its row in the reason, like pm:answers.md "<words of the answer>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <The choice, as a plain sentence>

## 1. Question
<The question, as the person who decided saw it.>

## 2. Choice

<!-- EXAMPLE block below. Its id must equal the page id. -->
```decision
id: dec.<yyyy-mm-dd>.<slug>
question: Should a task get one reminder or a daily reminder?
options: [one reminder; one reminder each day until done]
chosen: one reminder
reason: daily emails were seen as noise in the first trial
door: two-way
decided_by: <a person's name or role, or "<owner> (delegated <where, when>); step: <step>">
date: <yyyy-mm-dd>
answers: []
changes: [task.remind.r.send-once]
may_change_if: people often miss due dates
```

## 3. Why
<One or two sentences more, if the reason above is not enough.>
