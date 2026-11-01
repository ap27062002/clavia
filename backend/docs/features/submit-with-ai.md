# Submit with AI

The chat behind Intake's New Request › Submit with AI (`/assistant`), and what it needs on orbit.

## The agent and its tools

The chat talks to `clavia_agent` ("Clavia"). Its `intake-drafting` skill builds the request one
question at a time and stores every fact with `update_draft`. Until 2026-11-01 the agent had the
skill but none of its tools (they stayed on the old `legal_intake_agent` when Intake moved to
`clavia_agent` in commit acab5d4), so it could not make a draft.

On 2026-11-01 these tools were added to `clavia_agent`, each running the same automation the old
agent used. They are on the agent's **saved draft and not yet published**.

| Tool | Tool record | Automation |
|---|---|---|
| update_draft | e_6ae6b6407a5baa53a9c527e8 | Legal Intake \| Update Draft `6adcfd7f230de622dde3affc` |
| submit_request | e_6ae6b640b4f0d14b27d13fe7 | Legal Intake \| Create Request (gated) `6ae307518ca2527ac1dab5bb` |
| list_templates | e_6ae6b640b4f0d14b27d13fea | `6add09274c0e205463f33859` |
| get_request | e_6ae6b640b4f0d14b27d13fed | `6adca357a9322f77ca4a339d` |
| update_request | e_6ae6b640b4f0d14b27d13ff0 | `6adca4097922217b4163b717` |
| add_note | e_6ae6b640b4f0d14b27d13ff3 | `6add009a4c0e205463f23018` |
| add_document | e_6ae6b640417713780e42b305 | `6add049cf14ba609d4f92000` |
| export_document | e_6ae6b640417713780e42b308 | `6add049f4c0e205463f2d4f5` |
| compare_versions | e_6ae6b640417713780e42b30b | `6add049d4c0e205463f2d4de` |
| comment | e_6ae6b640b4f0d14b27d13ff6 | `6add009cf14ba609d4f88640` |

The agent's test runner refuses `clavia_agent` (it needs the newer agent runtime), so the tools
can be tried only once the agent is published. Its export goes in `backend/entities/ai_agent/`
after that publish.

## How the screen finds the draft

`Legal Intake | Update Draft` makes one `legal_request` row on the agent's first call and stamps it
with `draftCaseId`, the chat's id; every later call patches that row. The request card beside the
chat (`ChatRequestArtifact`) reads the row by `properties.draftCaseId`, again every 2.5 seconds
while the agent answers and once when it stops. Submit Request sends "Submit the request" into the
chat; the agent then calls `submit_request`, which gives the row its RQ number.
