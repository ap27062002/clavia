---
id: dec.2026-11-29.the-skill-boxes-show-their-length
kind: decision
title: A skill's name and description boxes show how much they hold as the text nears the limit, and the three limits stand
status: agreed
---

# A skill's name and description boxes show how much they hold as the text nears the limit, and the three limits stand

## 1. Question
Create a skill refuses a name over 100 characters, a description over 1024 and a whole skill over 100,000. The
developer set those limits and nobody had decided them (q.skill-length-limits). Worse, the two boxes silently stop
at the limit: a person typing a long description sees the text stop with nothing saying why (Atlas LB-1379, from the
automated QA run: the name box holds 100 characters and the description box 1024, and no line says the text was cut).
Do the limits stand, and what does a box show as the text nears one?

## 2. Choice

```decision
id: dec.2026-11-29.the-skill-boxes-show-their-length
question: Do the three skill limits stand, and what does a box show as the text nears one?
options: [the three limits stand at 100, 1024 and 100,000, and the box shows under itself a count of the characters it holds and the limit, such as 100 of 100, once the text is close to the limit, from 90 of 100 and from 920 of 1024 | the three limits stand, and nothing is shown: the box stops at the limit silently | the limits change: other numbers, to be named | no limit beyond what the store takes]
chosen: the three limits stand at 100, 1024 and 100,000, and the box shows under itself a count of the characters it holds and the limit, such as 100 of 100, once the text is close to the limit, from 90 of 100 and from 920 of 1024
reason: engineering decided this on Atlas LB-1379 (Harshal Kotti, 2026-11-29): the limits stay as they are, and the box shows its count as the text nears the limit, so a person sees the limit before the text stops. The ticket was filed as a PM question, and the decision closes it
door: two-way
decided_by: engineering
date: 2026-11-29
answers: [q.skill-length-limits]
changes: [skill.create-skill.r.length-limits, screen.settings.skills-create-submit]
may_change_if: the PM wants other limits, or another point at which the count shows
```

## 3. Why
The three limits do not change, so nothing about who may add a skill or how much the store takes moves: the row was
only ever waiting for someone to say the numbers stand, and this says they do. What is new is what a person sees —
the two boxes cut the text at their limit with no line saying so, which a proof on the create dialog read as a long
description losing its last characters with nothing on screen to explain it. From 90 of 100 characters in Skill name,
and from 920 of 1024 in Description, the box shows a small count of what it holds and the limit (`100 of 100`), tied
to the box for a screen reader, so the limit is seen before the text stops. The count is a display of a limit that
already stood: it is a two-way door, and the PM may ask for other numbers or another point later.
