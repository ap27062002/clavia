---
id: book.readme
kind: front
title: <App> product book
status: draft
---
<!-- TEMPLATE for README.md, at the root of the book. Replace every <...>.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <App> product book

<One sentence: what this book is.> It is the only source of truth for what <App> does.

## How to read it
Front to back: start at [part-0-front/overview.md](part-0-front/overview.md), then the glossary, then one part at a time.
Each part opens with its feature pages. Then comes one folder per thing: `00-about.md` first, then one file per action.

## How to jump in
**Any "what happens if someone does Y to X?" question: open `answers/<x>-<y>.md` first.** The list is [answers/index.md](answers/index.md).

| I have | Open | Then |
|---|---|---|
| "What happens when someone does Y to X?" | `answers/<x>-<y>.md` | Read it top to bottom. |
| A button I see in the app | [screens/index.md](screens/index.md) | Follow the control to its answer page. |
| A thing | `part-*/<thing>/00-about.md` | Its "Points at me" part lists what reaches it. |
| A word I do not know | [part-0-front/glossary.md](part-0-front/glossary.md) | Follow its thing. |
| "What is still open?" | [generated/questions.md](generated/questions.md) | One-way doors first. |

## How to write in it
- One fact, one home. Any other row says `see <id>`.
- Never edit `00-contents.md`, `generated/`, `answers/`, or a block between the `made by build.py` marks. Run the build.
- A number in prose next to its list must match the list.
- A new feature comes as a change note in `changes/open/`, with added, changed and removed rows by id.

### Sources
A source is `<alias>:<path> "<3 to 8 words copied from one line of the file>"`. Several sources in one cell are split by ` · `.
A path in the table may start with `~`, be a full path, or be relative to this book's folder.

Five alias names have a fixed meaning: `pm` (the PM team's answer rows and the request), `fig` (frames.md from the frames reader), `proto` (a clickable prototype's folder), `shot` (notes of what was seen in the real product), `web` (saved help pages). Any other alias is code or reference docs. Only code makes a rule `today`.

<!-- EXAMPLE ROWS below. Keep one row per source folder the book really uses; delete the others. -->
| alias | path |
|---|---|
| app | ~/code/taskboard/src |
| pm | ../prd-work/pm |
| fig | ../prd-work |

## Checks
Run `python3 <skill>/book/scripts/build.py <book>`, then `python3 <skill>/book/scripts/check.py <book> --inventory <inventory.json>`.
Every blocking count must be 0 before a change is merged.

While you are editing one page, `python3 <skill>/book/scripts/check.py <book> --changed <page path>`
(or `--changed-since <git ref>`) narrows the report to that page and the pages that link to or from
it, so you get an answer in seconds instead of minutes. It does not replace the full command above;
run that one, with no flags, before you merge.

Before the book is called done, run `check.py` once more with `--done`. Then every one-way door must have a person's answer.
