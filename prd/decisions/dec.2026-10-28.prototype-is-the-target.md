---
id: dec.2026-10-28.prototype-is-the-target
kind: decision
title: Where the prototype is ahead of the app, the prototype is the target
status: agreed
---

# Where the prototype is ahead of the app, the prototype is the target

## 1. Question
The prototype that was walked through on 2026-10-28 has things the live Intake code does not: Follow and Delete on a list row, a Cancelled status, an assignee picker, the "Needs My Approval" view, the Due filter, "Add a stakeholder" on the Deal Team tab, a five-step progress tracker on the requester view, and Clavia doing its first pass with nobody clicking anything. Does the book write each of these as a target the app must reach, or drop them as sketches?

## 2. Choice

```decision
id: dec.2026-10-28.prototype-is-the-target
question: Should the book write the prototype's way as the target for the things the live app does not have yet?
options: [all of them are targets, written as rules marked ours no-code-yet; only the ones that change who sees or owns a request are targets, and the rest are dropped: the assignee picker, Delete, Cancelled and Clavia's own first pass; none of them are targets, and the book writes only what the code does today]
chosen: all of them are targets, written as rules marked ours no-code-yet
reason: the prototype is what the product team showed and what the walkthrough was written against, so dropping any of it would make the book promise less than the product the team has already agreed. Writing each one as a target marked ours no-code-yet keeps the gap visible instead of hiding it, and the record is already shaped for most of them: it carries a Following field, a routing-rule link and a nine-value stage list that nothing on screen writes.
door: two-way
decided_by: project owner (delegated in chat 2026-10-28); step: recommended
date: 2026-10-28
answers: [q.intake-prototype-is-the-target]
changes: [feat.intake-list.scope.prototype-controls, feat.intake-work.scope.prototype-controls, feat.intake-requester-view.scope.progress-tracker, feat.intake-requester-view.scope.status-words, feat.intake-triage.scope.clavia-first-pass, actor.clavia]
may_change_if: the prototype is cut back before the first release, or a control turns out to have been a sketch nobody asked for
```

## 3. Why
The option the question marked recommended was taken, which is step 1 of the order the project owner gave when handing the choice over. The step is not "bug fix": none of these is a bug in code that exists, they are things the code has never had.

Two consequences for whoever writes the action and thing pages.

The request record declares no Cancelled status at all, so that target needed a new stored value and not just a new control. That half has since been met: the status list on the record Intake writes now declares `cancelled` among its eight values.

**Corrected 2026-10-30.** This paragraph used to end "Follow, Delete, the assignee picker and Add a stakeholder have no code of any kind behind them, so each one is a page marked `ours: no-code-yet`." That is no longer true of any of the four, and it was never going to stay true of a decision whose whole point was that the prototype is the target. What the four are now, each a different thing:

* **Follow, Delete and the assignee picker have code a person can reach.** All three are cases of `Legal Intake | Update Field`, which the frontend imports and calls: following writes a list of people on the request, the assignee case sets and unsets the owner, and the `removed` case sets a flag. So these three are no longer `ours: no-code-yet`. Two of them disagree with a decision while they do it, and those disagreements are written where the rules are, not here.
* **Add a stakeholder has code that no screen reaches.** A deployed automation records the part each person plays on a request's deal team, and no screen can start it. Three ways of looking agree: the callables the frontend declares, every edge of the platform's wiring graph, and the automation's own trigger. That is a fourth state this decision did not have a word for, and it is not the same as either of the other two: `ours: no-code-yet` would be false, because the code exists, and writing a `today` rule on the strength of it would assert behaviour no person can trigger. It has a not-written row on `part-0-front/features.md` whose reason is the absence of a caller, and the full reading of the automation is kept whole in `prd-work/notes/uncalled-legal-automations.md` against the day a caller arrives.

Nothing in the chosen option changes. The prototype is still the target for all four; what changed is that three of them stopped being targets with nothing behind them, and the fourth became a target with something behind it that no screen can start.

Clavia's unattended first pass is a different shape and must not be written the same way. The two actions it needs, `obj-lb-request.lb-intake-route-request` and `obj-lb-request.lb-intake-check-details`, are live saved automations that the inventory gives starts for, so neither page is `ours: no-code-yet` and neither may be marked so. What is missing is not the action but the **start**: today every start of both is a screen control or the create automation, and nothing fires either one on its own. The target is a new start, and the book carries it in two places only: `actor.clavia` names both actions in its "starts actions" cell, and `feat.intake-triage` has one row per action under "Work with no screen". Neither action page should claim a start the code does not have.

Where the delegation itself is written down: `prd-work/notes/front-pages.md`, under "The delegated scope calls of 2026-10-28". It records the project owner's own words in chat on 2026-10-28 and the three choices taken under them. There is no PM answer row behind this decision and there is meant not to be: it settles scope, not behaviour, and no rule anywhere is `decided` on it.
