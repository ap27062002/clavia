---
id: chg.2026-10-29.submit-with-ai-opens-the-agent
kind: change
title: Submit with AI opens the Clavia Intake agent, and Show earlier activity keeps the reader's row
status: open
---

# Submit with AI opens the Clavia Intake agent, and Show earlier activity keeps the reader's row

## 1. Why

LB-99 and LB-107. Both are app-only: no automation or object changes.

**Submit with AI (LB-99).** The menu item opened a chat thread whose request turn was a simulation. It
filled a draft in the browser and, on Submit, added a row to a browser store and showed a number from
it, so nothing reached Create Request and the request was gone on reload. The real Clavia Intake agent
was already built at `/assistant`, and no control opened it. Submit with AI now navigates there. The
agent stores its draft through `Legal Intake | Update Draft` and submits it through `Legal Intake |
Create Request`, so the number the person is given is the stored one. This answers
q.obj-lb-request-ai-path-reaches-the-automation with its recommended option
(dec.2026-10-29.submit-with-ai-opens-the-agent).

**Show earlier activity (LB-107).** A press asked for a bigger page as a new read, so while it ran the
whole thread was swapped for "Loading the activity…", the scroll box collapsed and the reader lost
their place. The thread already drawn now stays on screen while the bigger page loads, and the press
notes the row the reader is on, so once the rows land the scroll moves by however far that row moved.

**What this note does not change.** The agent's submit tool still calls Create Request directly rather
than the gated wrapper the form calls, so a chat request is routed by Create Request's older rules and
has no undo; the binding is the agent team's (LB-68). What becomes of a draft the person never submits
is undecided. The simulated chat's code is left in place, no longer reached from Intake.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | says the simulated conversation is no longer reached from Intake, and names the decision |
| q.obj-lb-request-ai-path-reaches-the-automation | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | answered by dec.2026-10-29.submit-with-ai-opens-the-agent |
| obj-lb-request.lb-intake-create-request.t.ai-submit | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | the preview is no longer opened from Intake |
| obj-lb-request.lb-intake-create-request.t.new-with-ai | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | the item opens the agent and the request is real; match is now yes |
| feat.intake-submit.scope.ai-path-writes-nothing-real | changed | part-4-requests/feature-intake-submit.md | "Today": the conversation ends in a real request; routing and undo still differ |
| feat.intake-submit.step.say-it | changed | part-4-requests/feature-intake-submit.md | the agent stores a draft as it learns |
| feat.intake-submit.step.submit-draft | changed | part-4-requests/feature-intake-submit.md | the agent submits through Create Request |
| screen.intake-list.new-with-ai | changed | screens/part-4-requests.md | navigates to /assistant |
| obj-lb-request-activity.r.read-caps-at-200 | changed | part-4-requests/obj-lb-request-activity/00-about.md | a press keeps the reader on their row; code source moved |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. Proof: `bun run build`, and
`src/clavia/intake/scrollAnchor.test.ts` (the row anchor's arithmetic and its DOM wrappers).

```change
id: chg.2026-10-29.submit-with-ai-opens-the-agent
why: LB-99 pointed Submit with AI at the real Clavia Intake agent so the conversation ends in a stored request; LB-107 kept the reader on their row when Show earlier activity loads more
decisions: [dec.2026-10-29.submit-with-ai-opens-the-agent]
added: []
changed: [obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit, obj-lb-request.lb-intake-create-request.t.new-with-ai, feat.intake-submit.scope.ai-path-writes-nothing-real, feat.intake-submit.step.say-it, feat.intake-submit.step.submit-draft, screen.intake-list.new-with-ai, obj-lb-request-activity.r.read-caps-at-200]
removed: []
```
