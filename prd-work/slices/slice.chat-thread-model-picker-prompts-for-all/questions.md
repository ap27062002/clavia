---
slice: slice.chat-thread-model-picker-prompts-for-all
kind: questions
made_by: make-decisions
date: 2026-12-01
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.chat-thread-model-picker-prompts-for-all

One question, found by the decision review on 2026-12-01 (rv2.01). It blocked chat-thread.pick-a-model.k.open-page-and-a-turned-off-model; Harshal Kotti answered it on 2026-12-01 (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads): a page keeps the list it read at load until it reloads.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.chat-thread-pick-a-model-open-page-and-a-turned-off-model | chat-thread.pick-a-model.k.open-page-and-a-turned-off-model | each send checks the pick against the workspace's list first | wait |

## q.chat-thread-pick-a-model-open-page-and-a-turned-off-model

```question
id: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model
slice: slice.chat-thread-model-picker-prompts-for-all
cases: [chat-thread.pick-a-model.k.open-page-and-a-turned-off-model, hp.stale-kept-model]
ask: When the workspace turns a model off, what happens to a person who has a page open with that model picked?
options: [a page keeps the list it read at load, so a model turned off while it is open still goes with messages until it reloads; each send checks the pick against the workspace's list first, so a model turned off never gets another message; a page re-reads the list when the workspace changes it, and drops a turned-off pick to Auto at once]
recommended: each send checks the pick against the workspace's list first, so a model turned off never gets another message
default_if_no_answer: wait
reference: silent: what an open page does when the workspace turns a model off
searched: [turned off, enabled models, open page, reload]
read:
- pm:answers.md
- pm:request-2026-11-28-chat-composer-and-prompts.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the pick stays a browser key
- people part way: yes, people with a page open get a different model than the workspace now allows
- deletes data: no, nothing is removed
- sends to real people: no, messages go only to the platform's own agent
- money: no, not by itself
- law or privacy: yes, legal text keeps reaching a model the workspace took away
- permissions: yes, the workspace's list of models is the admin's permission over which models answer
blocks: [chat-thread.pick-a-model.k.open-page-and-a-turned-off-model]
who: the PM team
asked_by: make-decisions
batch: 1
status: answered
answer: a page keeps the list it read at load, until it reloads (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads)
```

### 1. Restate the case
A person has New Chat open with Model B picked (chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser). The workspace turns Model B off. Their page read the model list when it loaded. Does their next message still go with Model B? Case row chat-thread.pick-a-model.k.open-page-and-a-turned-off-model.

### 2. Who is hurt, and how many
Every signed-in person with a New Chat page open and that model picked at the moment it is turned off: lawyers, legal admins and requesters. On a tenant of 200 people with a tenth of them picking one model, about 20 people keep sending to it until they reload, which for a tab left open all day is all day.

### 3. What the reference product does
Silent. The PM's answer names the list and the send only (pm:answers.md "Build it working: picker under the box like the prototype"); the prototype has no workspace list at all.

### 4. What our code does today
The list is read once when the page loads, and the pick is checked against that read: fe:data/modelPick.ts "return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO".

### 5. Options
- Keep the list read at load: simple, one read per page, and a turned-off model keeps answering open pages until they reload.
- Check the pick against the workspace's list before each send: a turned-off model never gets another message, at the cost of one small read per send.
- Re-read the list when the workspace changes it, and drop a turned-off pick to Auto at once: the same result with no read per send, but each page must listen for the change.

### 6. Cost to people part way through
This is the part-way case itself: people with an open page. Under the first option they go on with the old model; under the other two their next message goes as Auto, and a reply already running keeps its model (chat-thread.pick-a-model~chat-turn.s.running).

### 7. Data shape and undo
Nothing stored changes under any option; the pick stays a browser key. A message already sent to a turned-off model cannot be unsent, which is why a person decides.

### 8. Law and privacy
A firm may turn a model off because its terms or its data home no longer suit privileged text; under the first option privileged text keeps reaching it. n/a: no law and no duty in goals-duties-cost.md names which model may read a message; the weight is the firm's own policy on where privileged text may go.

### 9. Pick and why
Recommended: check the pick against the workspace's list before each send. It honours the admin's choice at once and costs one small read. Pre-mortem: it failed because the read per send slowed sending; then the listen-for-changes option keeps the result with no per-send read.

### 10. Proof that it works
Given Ana (actor.lawyer) has New Chat open with Model B picked, and the workspace has Model A and Model B turned on
When the workspace turns Model B off and Ana, without reloading, sends a message
Then under the recommended option the message goes with no model and the button reads Auto, and under the first option it still goes with Model B

The slice's two one-way doors were answered by a person before it started: Harshal Kotti, acting for the PM team, on 2026-12-01
(q.chat-composer-model-picker-comes-back in dec.2026-12-01.a-model-choice-comes-back-under-the-box, and
q.chat-composer-prompts-for-every-signed-in-person in dec.2026-12-01.prompts-are-for-every-signed-in-person, each quoting his row of
prd-work/pm/answers.md). Apoorva Ankit is asked to confirm both in prd-work/findings/part-1-chat.md (F-2026-12-01-884853); that does
not block the slice.
