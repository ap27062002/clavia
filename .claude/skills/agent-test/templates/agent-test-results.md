---
slice: <slice-id>
kind: agent-test-results
agent: <agent id or name>
agent_deployed_at: <time this agent version was deployed, e.g. 2026-01-12T09:00:00Z>
model: <the pinned model version, e.g. widgetco-copilot-1-20260110>
tenant: <the fixture tenant host>
tenant_fixture: <the frozen fixture name>
counts_frozen_at: <when its counts were frozen>
content_ticket: <yes or no — yes means the ticket drafts an asset, so C9 runs>
run_by: <tester agent name>
built_by: <names of the agents that built this slice>
graded_by: <grader agent name>
round: 1
status: <draft or done>
---

# Agent test results — <slice-id>

## 1. Environment

| what | value | read from |
|---|---|---|
| model | <pinned version> | <tool and call that read it back> |
| tenant fixture | <name> | <tool and call> |
| frozen count | <the count this suite asserts on> | <tool and call> |

## 2. Results

| check | suite | round | result | bar | measured | evidence | bug |
|---|---|---|---|---|---|---|---|

## 3. Required cases missing

None: every required case kind has a case.

## 4. Grader findings

| check | verdict | what was read again | finding |
|---|---|---|---|

## 5. What went wrong in this run

<one line per problem with this skill, or "nothing">
