---
id: book.readme
kind: front
title: Legal Brain product book
status: draft
---

# Legal Brain product book

This book says what Legal Brain (the product people see as Clavia) must do. It is the only source of truth for what Legal Brain does.

The PM team decides what is true here. See [dec.2026-10-27.pm-is-the-reference](decisions/dec.2026-10-27.pm-is-the-reference.md).

## How to read it
Front to back: start at [part-0-front/overview.md](part-0-front/overview.md), then the glossary, then one part at a time.
Each part opens with its feature pages. Then comes one folder per thing: `00-about.md` first, then one file per action.

There is one part per main menu item, in menu order:

| Part | Menu item |
|---|---|
| `part-0-front` | the overview, features, people, goals and glossary |
| `part-1-chat` | Chat |
| `part-2-playbooks` | Playbooks |
| `part-3-templates` | Templates (in the rail again since 2026-11-26, between Playbooks and Intake, for everyone: dec.2026-11-26.templates-is-in-the-menu-now) |
| `part-4-requests` | Requests |
| `part-5-agents` | Agents |
| `part-6-vault` | Repository (it replaced the Vault on 2026-11-12, dec.2026-11-12.repository-replaces-vault; the folder keeps its fixed name) |
| `part-7-contracts` | Contracts |
| `part-8-projects` | Projects |
| `part-9-settings` | Settings |
| `part-10-review-tables` | Review Tables (new on 2026-11-30, in the rail after Repository, for Legal people only; Hitansh Chandra: "you first have to create a new part for the review tables feature") |

Each part maps to an Atlas Area option in `product-book.json`. A new part needs a new Area option.

Every part holds pages except `part-5-agents` and `part-8-projects`, and some parts hold only a few. Which parts are written, and why the rest are not, is under "Not written" on [part-0-front/features.md](part-0-front/features.md).

## How to jump in
**Any "what happens if someone does Y to X?" question: open `answers/<x>-<y>.md` first.** The list is `answers/index.md`, made by the build.

| I have | Open | Then |
|---|---|---|
| "What happens when someone does Y to X?" | `answers/<x>-<y>.md` | Read it top to bottom. |
| A button I see in the app | `screens/index.md` | Follow the control to its answer page. |
| A thing | `part-*/<thing>/00-about.md` | Its "Points at me" part lists what reaches it. |
| A word I do not know | `part-0-front/glossary.md` | Follow its thing. |
| "What is still open?" | `generated/questions.md` | One-way doors first. |

## How to write in it
- One fact, one home. Any other row says `see <id>`.
- Never edit `00-contents.md`, `generated/`, `answers/`, or a block between the `made by build.py` marks. Run the build.
- A number in prose next to its list must match the list.
- A new feature comes as a change note in `changes/open/`, with added, changed and removed rows by id.

### Sources
A source is `<alias>:<path>:<line> "<3 to 8 words copied from that line>"`. Several sources in one cell are split by ` · `.
A path in the table may start with `~`, be a full path, or be relative to this book's folder.

Five alias names have a fixed meaning: `pm` (the PM team's answer rows and the request), `fig` (frames.md from the frames reader), `proto` (a clickable prototype's folder), `shot` (notes of what was seen in the real product), `web` (saved help pages). Any other alias is code or reference docs. Only code makes a rule `today`.

- `pm` decides behaviour. A rule becomes `decided` only when it quotes a PM answer row.
- `proto` shows screens only: which screens exist, their buttons, what starts an action, and the text on screen. It never decides behaviour on its own (check K67). Its sample data is never a rule.
  Review tables (part-10-review-tables) quotes the PM requests of 2026-11-30 and 2026-12-02. Its design is one file, `prototype/review-tables/review-tables.html` (the 2 Dec 2026 design, which replaced the 30 Nov source files), quoted with the `proto` alias and the path review-tables/review-tables.html, for screens only; it reaches this book's branch with the prototype swap, so no part-10 page quotes it yet. The Vault the design shows is a later store, separate from the Repository, and nothing of it is in the book yet (dec.2026-12-02.repository-is-import-only-and-the-vault-is-later).
- `be` and `fe` are code. They say what runs now, so they and `live` below are the only aliases that make a rule `today`. They never make a rule `decided`: what the code does is a candidate for a PM question, not a fact about what the app must do.
- `live` is code too: the TypeScript of six automations, read from the tenant on 2026-11-02 with the automation tool. It is newer than `backend/entities`, so where both exist a page quotes `live`. Like `be` and `fe`, it may make a rule `today`.

| alias | path |
|---|---|
| pm | ../prd-work/pm |
| proto | ../prototype |
| be | ../backend |
| fe | ../app/src |
| live | ../prd-work/spec/live-2026-11-02 |

## Checks
From the repo root:

- `python3 .claude/skills/write-prd/book/scripts/build.py prd`
- `python3 .claude/skills/write-prd/book/scripts/check.py prd`

Every blocking count must be 0 before a change is merged.

While you are editing one page, `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed <page path>`
(or `--changed-since <git ref>`) narrows the report to that page and the pages that link to or from
it, so you get an answer in seconds instead of minutes. It does not replace the full command above;
run that one, with no flags, before you merge.

Before the book is called done, run `check.py` once more with `--done`. Then every one-way door must have a person's answer.
