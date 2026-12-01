# What each AI Factory loop step does

One file per step: `<loop>/<step>.md` (build = legal-brain-build-loop, triage = legal-brain-triage-loop,
sweep = legal-brain-sweep-loop, research = legal-brain-research-loop). On AI Factory each step holds only a pointer to its file and a FACTS block,
the run's values that AI Factory fills in. Every run clones `main`, so:

| to change | edit | live when |
|---|---|---|
| what a step does, its words, its answer shape | the step's file here | the PR merges |
| the shared rules (verdicts, what counts as expected) | `../references/legal-brain.md` | the PR merges |
| a new step, a `when`, an action, a FACTS line | `../factory/<loop>/loop.json`, then `node ../factory/factory.mjs push <loop>` | pushed |

Rules for these files, so a small, cheap model (DeepSeek Flash on AI Factory) follows them:
- GOAL, READ, DO (numbered, one action each), ANSWER (one JSON example), STOP. Nothing else.
- Short sentences, about 20 words or fewer. One idea per line. Long steps split into a, b, c.
- One way to do each thing. Ordered questions where the first yes wins, never a list to weigh.
- Plain words. No history of why a rule exists unless the model needs it to act right.
- A step that holds its rules inline in loop.json ("Its rules are below (the same as <file>)"): edit the file, run
  `split_steps.py inline`, then push the loop.
- Never `{{...}}`: only loop.json fills those in. Write "<name> from FACTS" and add the FACTS line in loop.json.
- A new answer key must be in the step's outputSchema if later steps need it.

`python3 .claude/lb-loops/factory/split_steps.py check` checks every pointer has its file, no file holds `{{`, and every
inline copy equals its file.
