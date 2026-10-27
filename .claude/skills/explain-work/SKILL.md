---
name: explain-work
description: Use when someone asks to explain, teach or walk them through work done in this repo (the product book, the line skills, a run, a new way of working) so they understand it end to end, or asks for a learning page, explainer or course with diagrams and motion about a system, its skills or its history.
---

# explain-work

Makes one web page that teaches a body of work end to end: text, step-by-step diagrams, motion, guess and check questions, and word help.
Folders written as `<book>/`, `<work>/` come from `product-book.json` (`folders.*`, see SETTINGS.md in the plugin). `<plugin>` is the plugin folder.

In three sentences:
1. Fact finders read the sources and write notes in which every number has a file. A planner turns the notes into key ideas, chapters, pictures and questions.
2. A writer fills `lesson.html` with fixed page parts only. `build.py` joins it with the shell (all style and behaviour) into one HTML file.
3. `check.py` and `look.mjs` decide "done" by counting, a fresh learner answers questions from the page alone, and then the page is published as an Artifact.

## What it reuses
- **The line's habits** (`<plugin>/skills/LINE.md`): scripts count, agents judge; an 8-part card per agent; a fresh agent checks; a test with planted faults; one check output shape `<ID> <block|report> <count> <first 5>`.
- **The Artifact tool** to publish. Load the `artifact-design` skill before the first publish of a new page. The shell already follows its page contract: tokens on `:root`, both themes, phone width, Google Fonts only, no outside scripts.
- **Ideas from other explainer skills** (see `research.md` part 2): a fixed shell so the agent writes only content (codebase-to-course); a stepper with `data-s` steps and a script that decides "done" (visual-explainer); key ideas before visuals (explain-ladder).

New here: the **lesson file**, content only, wired with `data-*` attributes. Earlier skills wrote whole pages each time, so the look and the behaviour changed from page to page and could not be checked by one script.

## What is in this folder

| Path | What it is |
|---|---|
| `shell/page.css`, `shell/page.js` | the fixed style and behaviour. Never edited per page |
| `templates/lesson-start.html` | every page part, with its data attributes. Copy it to start |
| `templates/lesson-plan.md` | the plan: key ideas, chapters, main picture, words, status, learner questions |
| `scripts/check.py` | 17 blocking checks (E01 to E17) and 2 reports on a lesson file |
| `scripts/build.py` | joins a lesson with the shell into one HTML file |
| `scripts/look.mjs` | opens the built page in a hidden browser at 1280 px light and 400 px dark; clicks every stepper and question; saves screenshots |
| `scripts/test_check.py` | plants 20 faults in the starter lesson; each must fire its check |
| `agents/` | `fact-finder`, `lesson-planner`, `chapter-writer`, `fresh-learner` |
| `research.md` | the learning research and the GitHub research behind every rule here |

## Steps

All paths are relative to the repo root. `<work>` is the work folder (`folders.work`).

1. **Find facts.** Start 2 to 4 `fact-finder` agents at once, one per source set (skills, story, outputs). Each writes `notes-<set>.md` in the scratchpad.
2. **Plan.** One `lesson-planner` writes `<work>/explain/lesson-plan.md`.
3. **Write.** One `chapter-writer` copies `templates/lesson-start.html` to `<work>/explain/lesson.html` and fills it.
4. **Check.** `python3 <plugin>/skills/explain-work/scripts/check.py <work>/explain/lesson.html --root . --root <notes folder>`. Fix until exit 0.
5. **Build.** `python3 <plugin>/skills/explain-work/scripts/build.py <work>/explain/lesson.html <work>/explain/<name>.html`.
6. **Look once.** `node <plugin>/skills/explain-work/scripts/look.mjs <work>/explain/<name>.html <scratchpad>/shots`. It must print `0 problems`. Look at the screenshots once, fix what they show, build again. Do not loop.
7. **Fresh learner.** One new `fresh-learner` agent reads only the built page and answers the plan's questions. When the page must serve two readers (a beginner and an engineer), start one learner per reader; give the engineer real tasks to do from the page, like writing a correct row. Each wrong or missing answer sends its chapter back to step 3. At most 2 rounds.
8. **Publish** with the Artifact tool (`icon` on the first publish). Republish the same path to update the same link.

If `look.mjs` cannot load Playwright, set `PLAYWRIGHT_DIR` to a folder that holds it (for example one under `~/.npm/_npx/*/node_modules`).

## Page parts

| Part | Markup | Rule |
|---|---|---|
| Chapter | `section.chapter#id[data-short]` with one `h2` | the heading states the point |
| Word help | `<span class="term">word</span>` plus the glossary JSON | every term has a meaning; every meaning is used |
| Stepper | `figure[data-stepper]` with an `svg` and `ol.captions` | one change per step; `data-s`, `data-on`, `data-dim`, `data-only`, `data-go` |
| Moving token | `circle.token[data-go=n]` with `style="offset-path: path('...')"` | only for things that really move |
| Guess | `.quiz.guess[data-quiz]` | before the idea; a real result to predict |
| Check | `.quiz[data-quiz]` | after the idea; "what would you do" in a new case |
| Calculator | `.calc[data-calc]` with named inputs and `output[data-formula]` | formulas use only input names and Math |
| Real quote | `pre.excerpt` then `p.excerpt-src` | copied exactly, with path and line |
| Number | `span.num[data-src]` | every number from a file names it |
| Why | `details.why` | extra reasons, never a key fact |
| Recap | `aside.recap` with 3 to 5 `li` | ends every chapter |
| Simple box | `div.simple` with 1 to 2 `p` | opens a chapter for a beginner: a teaching comparison, no ids |
| File shape | `pre.tree` | a folder tree, a command, or a file shape; scrolls on its own |
| Colours | `box book / code / agent / person / bad / ok`, `k-book` ... in text | one colour, one kind of thing, on the whole page |

## Rules from the research (full list in `research.md`)

- Start with a real problem and one picture of the whole system. Keep that picture's shapes in every later figure.
- Concrete case first, then the diagram, then the one-line rule.
- One new idea per step. The reader presses Next. Nothing moves by itself. Reduced motion turns movement off.
- Labels sit inside the picture, next to the part. The caption says what to look at.
- Guess before, check after, with feedback that says why.
- All words stay as text. Sentences under 20 words. One word for one thing.
- The page teaches fully even if the reader never clicks. No key fact hides behind a click.
- Say what is not done. A lesson that hides open work teaches the wrong picture.

## Done

| What | Must be |
|---|---|
| `check.py` exit code | 0 |
| `test_check.py` | 20 planted faults, 0 not caught |
| `look.mjs` | 0 problems |
| fresh learner wrong or missing answers | 0, or written down as known after 2 rounds |
| published | an Artifact link the person can open |

## Common mistakes
- **Writing CSS or JS in the lesson.** The check fails (E13). Add a general part to the shell instead, with a test.
- **Labels that collide in one step.** Two tags can share a spot only if they never show in the same step.
- **Captions with many inline tags.** Fine now; the caption is a block, not a grid. Do not change it back.
- **A number from memory.** Every number needs `data-src`. With `--root`, the file must exist.
- **Treating made-up test results as real.** Say so in bold before the numbers.
