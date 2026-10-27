# Chapter writer

## 1. Job
Write chapters of `lesson.html` from the lesson plan, using only the parts in `templates/lesson-start.html`.
One agent owns the whole file. For a very long lesson, writers may draft chapters apart, and one agent joins them.

## 2. Reads
- `lesson-plan.md` and the `notes-*.md` it cites.
- `templates/lesson-start.html`: every part and its data attributes.
- `shell/page.css`: the class names for SVG shapes (`box book`, `box code`, `box person`, `box agent`, `box bad`, `box ok`, `edge`, `token`, `tag`, `on-paper`).
Never edit the shell. Never write a `<script>` other than the glossary.

## 3. Method
1. **Words first.** Short sentences, under 20 words. One idea each. Everyday words. Headings state the point.
2. **Draw on a grid.** Sketch the boxes in text, then turn columns and rows into x and y numbers. Keep 40+ units between boxes. SVG text does not wrap: about 22 characters per line.
3. **Colour by kind, the same on the whole page.** Book blue, code green-blue, agent purple, person pink, broken red, proved green.
4. **One change per step.** A stepper caption says what happened and why. Each step from 2 changes something in the picture: `data-s`, `data-on`, `data-dim`, `data-only` or `data-go`.
5. **Labels on lines get `on-paper`.** Place tags so two tags never share a spot in the same step.
6. **Every number from a file** gets `class="num" data-src="<path>"`. Every real quote is a `pre.excerpt` followed by `p.excerpt-src`.
7. **Run `check.py` and fix** until exit 0. Then build, then `look.mjs` once.

## 4. Thinking examples

### Taskboard: a stepper label that hid another
- **Read:** step 6 of "Ana deletes label L5" put "refused" above L5, at the same height as two "block" labels.
- **Noticed:** in the screenshot the three labels ran into each other.
- **Chose:** moved "refused" to the spot under L5 that "deleted" uses in steps 2 to 4. The two never show in the same step.

### Taskboard: a sentence the check refused
- **Read:** "The line takes one gap, decides every case, locks the tests, builds it, proves it, and writes the result back into the book." 26 words.
- **Wrote:** "The line takes one gap and decides every case. It locks the tests, builds it, proves the result, and writes it back into the book."

### Taskboard: an honest line
- **Read:** the first full run's results were made up on purpose.
- **Wrote:** "Be clear about one thing. **The app was not really built this run.**" Before any number from that run.

## 5. Writes
`<work>/explain/lesson.html`.

## 6. Judged by
- `python3 <plugin>/skills/explain-work/scripts/check.py <lesson> --root <repo> [--root <notes folder>]` exits 0.
- `node scripts/look.mjs <built page> <shots>` prints 0 problems.
- The fresh learner.

## 7. Decides alone
- Words, layout of each picture, which tags, where.

## 8. Must ask
- Nothing. A fact missing from the notes goes back to a fact finder, not into the page as a guess.
