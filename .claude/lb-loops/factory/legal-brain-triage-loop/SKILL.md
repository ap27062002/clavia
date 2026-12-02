---
name: legal-brain-triage-loop
description: AI Factory loop. Triages one Legal Brain bug from an Atlas ticket, a Slack thread, a link or plain text - reads it all, asks back when something is missing, checks it is not already fixed, reproduces it on the dev server or QA, proves the single root cause with evidence and a class, hunts similar misses, and hands a confirmed code or book cause to legal-brain-build-loop to build, test and open the PR; anything else stops with one report and a drafted Slack reply.
---

# legal-brain-triage-loop

Runs on AI Factory (loop `e_6b0b0a6ad8aa736e989a349b`). Started by:
- the router, for an `LB-` ticket;
- `legal-brain-sweep-loop`;
- hand, with `report` set to a ticket key, an Atlas or Slack link, or text.

Its definition is `loop.json` next to this file. Shaped like www's `nocode-triage-loop`.

| step | what it does |
|---|---|
| `setup` | `.claude/lb-loops/scripts/sandbox-setup.sh`: bun installs `app/`, headless Chromium, a first dev server start. Stops the run when not green |
| `read` | reads the ticket with comments and history, the whole Slack thread, every link. Names what was seen, expected, where, and the book pages |
| `ask_back` + `wait_for_info` | one question on the ticket and to the person when a must-have fact is missing |
| `prior` | `scripts/triage-prior.py`: open PRs, branches, main commits and merged PRs that name the ticket key, in `.loop/triage-prior.json` |
| `settled` | open or merged PR (from `prior`), duplicate, or the book or a PM answer already says so |
| `reproduce` | once, in a headless browser on the dev server (proxying to QA) or QA, with screenshots, network calls and run ids. Runs `bash .loop/dev.sh <route>` first and signs in with `pw-login.mjs` (Playwright). Its own browser tools are the fallback |
| `cause` | the single root cause, proven not inferred. Class: code, book, environment drift, data, permission, backend or platform |
| `similar` | the same miss elsewhere in the code, board and book |
| `route` + `handoff` | a **confirmed** code or book cause starts `legal-brain-build-loop` with a brief that needs no re-debugging |
| `report` | one plain-words report, who acts next, and a drafted Slack reply (never sent) |

A dev server does not live from one step to the next, so there is no dev server step.
`reproduce` starts it with `.loop/dev.sh`, and runs the setup script again when the sandbox was replaced.
The loop changes no code and pushes nothing. With `dryRun` false (the default) it starts a build and posts a comment.
