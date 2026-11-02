---
id: book.readme
kind: front
title: Taskboard product book (sample)
status: draft
---

# Taskboard product book (sample)

This is a made-up sample book for a small projects-and-tasks app. The scripts test themselves on it.
It is the only source of truth for what Taskboard does.

## How to read it
Front to back: start at [part-0-front/overview.md](part-0-front/overview.md), then the glossary, then one part at a time.
Each part opens with its feature pages. Then comes one folder per thing: `00-about.md` first, then one file per action.

## How to jump in
**Any "what happens if someone does Y to X?" question: open `answers/<x>-<y>.md` first.** The list of all of them is [answers/index.md](answers/index.md).

| I have | Open | Then |
|---|---|---|
| "What happens when someone does Y to X?" | `answers/<x>-<y>.md` | Read it top to bottom. |
| A button I see in the app | [screens/index.md](screens/index.md) | Follow the control to its answer page. |
| A thing (project, task, label) | `part-*/<thing>/00-about.md` | Its "Points at me" part lists what reaches it. |
| A word I do not know | [part-0-front/glossary.md](part-0-front/glossary.md) | Follow its thing. |
| "What is still open?" | [generated/questions.md](generated/questions.md) | One-way doors first. |

## How to write in it
- One fact, one home. Any other row says `see <id>`.
- Never edit `00-contents.md`, `generated/`, `answers/`, or a block between the `made by build.py` marks. Run the build instead.
- A number in prose next to its list must match the list.
- A new feature comes as a change note in `changes/open/`, with added, changed and removed rows by id.

### Sources
A source is `<alias>:<path> "<3 to 8 words copied from one line of the file>"`. Several sources in one cell are split by ` · `.

| alias | path |
|---|---|
| app | ../sample-src |
| pm | ../sample-src/pm |

## Checks
Run `python3 build.py <book>` and then `python3 check.py <book> --inventory <inventory.json>`. Every blocking count must be 0.
