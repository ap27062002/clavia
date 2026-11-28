---
name: legal-brain-triage-loop
description: AI Factory loop. Triages one Legal Brain bug from an Atlas ticket, a Slack thread, a link or plain text - reads it all, asks back when something is missing, checks it is not already fixed, reproduces it on the dev server or QA, proves the single root cause with evidence and a class, hunts similar misses, and hands a confirmed code or book cause to legal-brain-build-loop to build, test and open the PR; anything else stops with one report and a drafted Slack reply.
---

# legal-brain-triage-loop

Runs on AI Factory (loop `e_6b0b0a6ad8aa736e989a349b`), started by the router for an `LB-` ticket, by
`legal-brain-sweep-loop`, or by hand with `report` set to a ticket key, an Atlas or Slack link, or text. Its
definition is `loop.json` next to this file. Shaped like www's `nocode-triage-loop`.

| step | what it does |
|---|---|
| `setup` | `.claude/lb-loops/scripts/sandbox-setup.sh`: bun installs `app/`, headless Chromium, a first start of the dev server; stops the run when not green |
| `read` | reads the ticket with comments and history, the whole Slack thread, every link; names what was seen, expected, where and the book pages |
| `ask_back` + `wait_for_info` | one question on the ticket and to the person when something must-have is missing |
| `settled` | open or merged PR, duplicate, or the book already says so |
| `reproduce` | once, in a headless browser on the dev server (proxying to QA) or QA, with screenshots, network calls and run ids; it runs `bash .loop/dev.sh <route>` first and signs in with `pw-login.mjs` (Playwright), its own browser tools as the fallback |
| `cause` | the single root cause, proven not inferred, classed code, book, environment drift, data, permission, backend or platform |
| `similar` | the same miss elsewhere in the code, board and book |
| `route` + `handoff` | a **confirmed** code or book cause starts `legal-brain-build-loop` with a brief that needs no re-debugging |
| `report` | one plain-words report, who acts next, and a drafted Slack reply (never sent) |

A dev server does not live from one loop step to the next, so there is no dev server stage: `reproduce` starts it
with `.loop/dev.sh`, and runs the setup script again when the sandbox was replaced. It changes no code and pushes
nothing. With `dryRun` true (the default) it starts no build and posts no comment.
