---
id: dec.2026-10-29.submit-with-ai-opens-the-agent
kind: decision
title: Submit with AI opens the Clavia Intake agent, which submits through Create Request and shows the stored number
status: agreed
---

# Submit with AI opens the Clavia Intake agent, which submits through Create Request and shows the stored number

## 1. Question
Intake's New Request menu has two ways in. "Fill in a form" calls the create automation. "Submit with
AI" opened a chat thread whose request turn was a simulation: it filled a draft in the browser, and on
Submit it added a row to a browser store and showed a number from it. Nothing was stored, and the request
was gone on reload. Meanwhile the real Clavia Intake agent had been built at `/assistant` (LB-78, LB-81),
with its own tools that write a draft request and submit it through `Legal Intake | Create Request`. No
control in the app opened it. Should the conversation call the create automation, and if so at which
moment?

## 2. Choice

```decision
id: dec.2026-10-29.submit-with-ai-opens-the-agent
question: Should the conversation behind Submit with AI call the create automation, and if so at which moment?
options: [the conversation calls the create automation when the person submits, and the number it shows is the stored one; the conversation keeps its draft in the browser and the person is handed to the form to submit it; the conversation stores a draft request on the server from the first answer, and submitting only moves it out of draft]
chosen: the conversation calls the create automation when the person submits, and the number it shows is the stored one
reason: the recommended option, and the PM's default if no answer came. It is met by pointing Submit with AI at the agent that already exists rather than by teaching the simulated chat to call the automation: the agent's submit tool calls Legal Intake | Create Request, which allocates the number, so the number the person is given is the stored one. Rebuilding the simulation would have made a second conversation to keep in step with the first. The menu item is the only thing that changes in the app.
door: two-way
decided_by: build agent for LB-99 (delegated by Sujal Aggarwal, 2026-10-29); step: recommended
date: 2026-10-29
answers: [q.obj-lb-request-ai-path-reaches-the-automation]
changes: [obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit, obj-lb-request.lb-intake-create-request.t.new-with-ai, feat.intake-submit.scope.ai-path-writes-nothing-real, feat.intake-submit.step.say-it, feat.intake-submit.step.submit-draft]
door_tests:
- stored data: no new shape. The agent's draft row (legal-request.s.draft) and Create Request's row already exist and are already reached at /assistant; this changes which screen the menu item opens
- people part way: no. A chat started in the old simulated thread lived only in the browser, so nobody has a stored request part way
- deletes data: no
- sends to real people: no new send. Whatever Create Request sends when a request is made, it already sends for the form and for the agent at /assistant
- money: no
- law or privacy: no new data is collected; the agent asks for the same facts the form does. What happens to a draft the person leaves without submitting is not decided here (see below)
- permissions: no change; the same people reach the same automations
may_change_if: the agent is retired or moved, or the PM wants the conversation to hand over to the form instead
```

## 3. Why
The menu item now navigates to `/assistant`. The simulated request turn (`chatStore.requestThread`,
`requestDraft.ts`, `draftStore.ts`, `RequestArtifact.tsx`) is no longer reached from Intake; its code is
left in place for a separate clean-up, since other chats share the store.

**What this does not settle.** Three things stay open, each with its owner:

- **Routing and undo differ from the form.** The agent's submit tool is bound to Create Request
  directly, not to the gated wrapper the form calls, so a chat request is routed by Create Request's
  older rules and has no undo. The tool binding is the agent team's (LB-68); the ticket for it is in the
  LB-99 report.
- **A draft left behind.** The agent stores a draft row from its first answer (the third option's first
  half, built by LB-78). What becomes of a draft the person never submits is a privacy and stored-data
  question, so a one-way door for the PM.
- **Who may change a draft.** q.legal-request-update-draft-who-may is still open.
