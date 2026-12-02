# The chat input, v1 (prototype)

The new chat composer prototype, copied on 2026-11-30 from
https://claude.ai/artifact/SYVmFyaPkiyA6rx6aHhsKH (version 1795999249-3737), at Apoorva Ankit's
word ("move this as new chat input prototype in the prototype folder of repo").

It is the clickable companion to the PRD she wrote on 2026-11-28,
`prd-work/pm/request-2026-11-28-chat-composer-and-prompts.md`, and to the feature that PRD became,
`prd/part-1-chat/feature-chat-composer.md`.

The book reads it as a screens source, quoted as `proto:chat-input-v1/chat-input.html "<words>"`:
how the composer bar is laid out, what each menu and picker holds, and how its screen text is
worded. What any of it does is the PM's to decide (check K67). Its people, companies, documents
and numbers are sample data.

**What the PM typed wins.** Where this file disagrees with her PRD or her answers in
`prd-work/pm/answers.md`, her words win, and a decision she has already made wins over a control
still drawn here. The same rule as `prototype/slack-v2` and `prototype/teams-v1`.

`chat-input.html` is the file as published, changed in exactly two ways and no others: Claude's
artifact frame runtime is stripped from the head, and one line is indented by a single space.
**Both changes are listed below** so a reader can tell a faithful copy from an edited one. It is
one self-contained file: no build step, no local assets, and the only things it fetches are the
three Google Fonts its head names. It is not part of `build.mjs` and is not deployed. Open it in a
browser on its own.

**The two changes.** The frame runtime was the one `<!-- frame-runtime -->` block Claude's artifact
host injects at the top of the head; it is the host's code, not hers, and it does nothing outside
that host. The single space goes on line 1276, the closing rule of a CSS comment banner, which
read `================================================================ */` at the very start of
the line. The product-book check reads seven or more `=` at the start of a line as a git conflict
marker and blocks the PR, so the line is indented one space to get past it. It is inside a CSS
comment: nothing renders differently, and no quote of this file is affected.

## What it shows

**The first-turn bar**, left to right: Add files (`+`), Add context (`@`), Improve prompt, Save as
prompt, the model picker, Dictate, Send. Save as prompt is not drawn until the box holds at least
20 characters, and goes again once the prompt is already in the library.

**The docked bar**, once a conversation starts: Add, Improve prompt, Prompts, the model picker.
The prompt library is reached from the docked bar, not from the first-turn one.

**The Add menu**: Upload file, Web search, Deep research, Apps; then *Use* — Skills, Agents,
Projects; then *Create* — Document, Presentation, Sheet, App, Routine.

**Add context** opens the sources picker, with an All tab and a count per tab over Playbooks,
Templates, Review tables, Artifacts and Projects — though its search box is worded "Search your
playbooks, templates and documents". **Add from Repository** is its own window, searchable and
filtered by counterparty, type, format, owner and modified date.

## Read this part first: three controls here are already decided out

Her answers of 2026-11-28 came after this prototype was drawn, so the book and the file have
parted company in three places. **The book is right and this file is stale on all three.** None of
them is a question to re-ask.

- **The model picker.** It is drawn in both bars, labelled "Auto", with a menu of its own.
  `dec.2026-11-28.the-new-composer-replaces-the-old-one` takes it out. She reversed her own earlier
  answer to do it, and `chat-thread.ask.r.the-model-choice-never-reaches-the-turn` is `removed`.
- **The Apps menu.** It sits in the Add menu reading "1 connected", over a submenu of Gmail, Google
  Drive, Salesforce and Slack. The same decision takes it out, and
  `chat-thread.ask.r.the-apps-menu-connects-nothing` is `removed`: no record ever backed those
  ticks.
- **Create — Document, Presentation, Sheet, App, Routine.** Five entries no rule in the book
  covers and no decision asks for. Later work at best, to be looked at then, as for the other
  prototypes' extra features. Nothing is taken from them.

**One thing that reads like a contradiction and is not.** Skills appear under *Use* in the Add
menu. Her answer on `q.chat-composer-skills-left-out-against-the-skill-chip` was to keep Skills
out of the **`@` menu**, and the sources picker here has no Skills tab. The two are deliberately
separate ways in, and both stand.

## One number worth knowing it is the prototype's, not hers

The save-prompt offer appears here at **20 characters**. She never named a figure for that
threshold, and the book's rule carries its own default and says so in its own prose. Quote this
file for the figure only as the prototype's, never as her answer.
