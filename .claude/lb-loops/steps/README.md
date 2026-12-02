# What each AI Factory loop step does

One file per step: `<loop>/<step>.md` (build = legal-brain-build-loop, triage = legal-brain-triage-loop,
sweep = legal-brain-sweep-loop, research = legal-brain-research-loop, pr-verify, generate-test, validate-test).
On AI Factory each step holds only a pointer to its file and a FACTS block, the run's values that AI Factory fills
in. Every run clones `main`, so:

| to change | edit | live when |
|---|---|---|
| what a step does, its words, its answer shape | the step's file here | the PR merges |
| the shared sandbox rules | `../references/sandbox.md` | the PR merges |
| a new step, a `when`, an action, a FACTS line | `../factory/<loop>/loop.json`, then `node ../factory/factory.mjs push <loop>` | pushed |

## How to write a step for a small model

The loops run on DeepSeek Flash on AI Factory, and the model cannot be changed. A small model follows short,
flat, concrete steps. It skips long reading, loses rules in the middle of long files, and does not chase
references. So:

1. **Shape.** `# title`, then GOAL (one line), READ (a short list), DO (numbered), ANSWER (one JSON example), STOP. Nothing else.
2. **Size.** A step file stays under about 600 words. A step with more work is split into two loop steps.
3. **One action per line.** About 20 words or fewer per sentence. Sub-steps a, b, c, never deeper.
4. **No nested IFs.** One `IF ... :` per line. Ordered questions where the first yes wins, never a list to weigh.
5. **Say it here, do not point.** Never "see rule 7" or "as decide.md says". Name a sandbox rule by its NAME
   ("Do SETUP", "Do SIGN IN") or write the needed line in the step. A rule used by one step lives in that step.
6. **Read little.** READ lists only files the step needs. Never send the model to a whole skill (`.claude/skills/*/SKILL.md`)
   or to `references/legal-brain.md`. Put the few rules it needs in the step, or in a short recipe in `../references/recipes/`.
7. **Scripts decide facts.** Anything a script can find (an earlier PR, a file list, a count, a missing file,
   a JSON shape) is found by a script before the agent step, and the agent reads its JSON. The agent only judges.
8. **Exact commands.** Give the exact command to run, with every flag. Never "run the checks".
9. **Exact output.** The ANSWER example uses this run's keys and real-looking values. Every key a later step needs
   is in the step's outputSchema. Answers the gate scripts read are also written to `.loop/out/<step>.json`.
10. **Words for the reason, only when it changes what the model does.** No history.
11. **Never `{{...}}`.** Only loop.json fills those in. Write "<name> from FACTS" and add the FACTS line in loop.json.
12. A step that holds its rules inline in loop.json ("Its rules are below (the same as <file>)"): edit the file, run
    `split_steps.py inline`, then push the loop.

`python3 .claude/lb-loops/factory/split_steps.py check` checks every pointer has its file, no file holds `{{`, every
inline copy equals its file, and every step file follows rules 1, 2 and 5 (`lint`).
