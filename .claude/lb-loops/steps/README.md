# What each AI Factory loop step does

One file per step: `<loop>/<step>.md` (build = legal-brain-build-loop, triage = legal-brain-triage-loop,
sweep = legal-brain-sweep-loop, research = legal-brain-research-loop). On AI Factory each step holds only a pointer to its file and a FACTS block,
the run's values that AI Factory fills in. Every run clones `main`, so:

| to change | edit | live when |
|---|---|---|
| what a step does, its words, its answer shape | the step's file here | the PR merges |
| the shared rules (verdicts, what counts as expected) | `../references/legal-brain.md` | the PR merges |
| a new step, a `when`, an action, a FACTS line | `../factory/<loop>/loop.json`, then `node ../factory/factory.mjs push <loop>` | pushed |

Rules for these files, so a small model follows them:
- GOAL, READ, DO (numbered, one action each), ANSWER (one JSON example), STOP. Nothing else.
- Short sentences. One way to do each thing. Ordered questions where the first yes wins, never a list to weigh.
- Never `{{...}}`: only loop.json fills those in. Write "<name> from FACTS" and add the FACTS line in loop.json.
- A new answer key must be in the step's outputSchema if later steps need it.

`python3 .claude/lb-loops/factory/split_steps.py check` checks every pointer has its file and no file holds `{{`.
