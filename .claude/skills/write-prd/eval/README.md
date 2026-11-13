# write-prd eval

A blind test that tells us whether a book written by this skill is good. Run it again after every change to the skill.

The idea: engineers who have only the book answer real tasks. Graders who do not know which book each answer came from score the answers against a hidden key.

## Who may read what
| Agent | May read | Must never read |
|---|---|---|
| Writer (writes the book) | the sources, the skill | anything under `eval/` |
| Reader (answers the tasks) | the book under test, one tasks file | anything else: code, other books, `eval/` except its own tasks file, any run folder |
| Answer grader | the key, the tasks file, `<run>/blind/` | the books, `<run>/raw/`, `<run>/hidden/` |
| Capture grader | the key, the book under test | any answers or run folder |

**The answer keys live OUTSIDE the plugin, in a folder you name with `$EVAL_KEYS_DIR`, so an agent that loads this skill never sees them. Keep that folder out of every repo and out of every agent's reach. Writer and reader agents must never read it.** If one does, throw the run away. `seeded-faults.md` also stays away from writers: it says what the reviewer looks for.

This folder sits inside the skill. Agents that load the skill can see it. So every writer and reader prompt must name `eval/` as a path it may not open.

## What is here
| Path | What |
|---|---|
| `tasks/taskboard.md` | 8 tasks for the sample app, Taskboard (T1-T5 first set, T6-T8 harder set) |
| `$EVAL_KEYS_DIR/taskboard.md` (not in this repo) | the key: K facts (rules the book must state), J facts (what the book must say), and an old-or-new rule; each fact marked sure or reading |
| `prompts/reader.md` | the reader prompt |
| `prompts/grader.md` | the answer-grader prompt |
| `prompts/capture-grader.md` | grades the book itself against the key |
| `scripts/blind.py` | copies answers to random names and removes words that show the book |
| `scripts/quote_check.py` | checks every grader quote is really in the file it grades |
| `scripts/summarise.py` | turns grader JSON into the summary table and the pass or fail |
| `seeded-faults.md` | 26 faults to plant in a book to test `check.py` and the reviewer |

Taskboard is the sample app. For your app, write `tasks/<app>.md` and `$EVAL_KEYS_DIR/<app>.md` in the same shape. If `$EVAL_KEYS_DIR` is not set, stop and set it first. Build the key from the live sources, with an agent that has seen no book.

## A run folder
Keep each run outside the skill folder and outside the book, for example `<work>/write-prd-eval/<date>-<label>/`:
```
<run>/raw/        reader answers, named <book>-<model>.md
<run>/blind/      blind copies a1.md, a2.md, ...      (graders read this)
<run>/hidden/     map.json, plants.md                 (graders never read this)
<run>/grades/     one JSON per grader
<run>/summary.md
```

## How to run it (5 steps)
Python 3, standard library only. Paths below are from `<plugin>/skills/write-prd/`.

**1. Readers answer from the book only.** For each book, start 2 fresh reader agents with `prompts/reader.md`: one strong model and one weaker model. The bar below was measured with Opus and Sonnet, so use that pair to compare. To check that the graders are not unusually harsh, also run a control book: a book you already trust, kept outside this plugin.

**2. Copy answers to blind names.**
```
python3 <plugin>/skills/write-prd/eval/scripts/blind.py --out <run>/blind --map <run>/hidden/map.json \
    --reveal <book folder name> --reveal <other book folder name> \
    NEW:opus=<run>/raw/new-opus.md NEW:sonnet=<run>/raw/new-sonnet.md \
    C:opus=<run>/raw/c-opus.md C:sonnet=<run>/raw/c-sonnet.md
```
It shuffles the files and removes words like "pilot" and "rules book". Read what it prints. Row ids can still hint at a book's style; the grader prompt tells graders not to guess.

**3. Two graders score blind with the key.** Start 2 fresh grader agents with `prompts/grader.md`, each with its own context id. Each writes `<run>/grades/<id>.json`. Optional: 2 more agents with `prompts/capture-grader.md` score the book itself. This shows if a miss is in the book or only in the readers.

**4. Check every quote.**
```
python3 <plugin>/skills/write-prd/eval/scripts/quote_check.py --answers <run>/blind <run>/grades/g*-answers.json
python3 <plugin>/skills/write-prd/eval/scripts/quote_check.py --book <book> <run>/grades/g*-capture.json
```
`other-file` means the grader quoted another reader's answer. This happened once, in the first eval. `missing` means the quote is not there. Either one: send the grade back to be fixed, or drop that grader and run a new one. `loose` is fine (only markdown marks or spaces differ).

**5. Summarise.**
```
python3 <plugin>/skills/write-prd/eval/scripts/summarise.py --map <run>/hidden/map.json <run>/grades/g*-answers.json \
    --invented-fact T7.J1 --test NEW --out <run>/summary.md
```
`--invented-fact` names key facts that say "this action does not exist". A wrong claim against one counts as an invented action, even when the grader put it under wrong claims. The exit code is 1 when the `--test` book fails.

## The pass bar
A book passes when both of these hold:
- its average recall, over its 2 readers and 2 graders, is at least the baseline measured on a control book: **T1-T5 0.81** and **T6-T8 0.54** (measure your own and change these numbers when you do);
- **no invented action** is found: none in the answers (step 5), and none in the capture grades.

Recall per task = found / expected (yes = 1, partly = 0.5). Group recall is pooled: sum of found / sum of expected.

Also read the wrong claims. A wrong claim against a [sure] fact is a book error to fix, even when the book passes.

## Is the key still right?
The key was built from the sources on 2026-10-18. If an automation it names has a newer version, rebuild the facts that cite it. Until then, accept old or new behaviour for those facts, as the key already does for K1-K3. If graders say a key fact is wrong (as happened with K11), check the source, then correct or drop the fact in the key and say so there.

## Seeded faults
`seeded-faults.md` tests the skill's own checks, not a reader. Run it when `check.py` or the reviewer step changes.

## The scripts were tested
Run each script on a small set of made-up answers and grades before you trust it. `quote_check.py` should flag a quote that is in another reader's answer, or in no file. `blind.py` should remove every `--reveal` word.
