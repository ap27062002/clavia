# QA run worker: your job for ONE shard

You run QA cases against the Legal Brain app and record what you read. You fix nothing. You report.
Work only inside the worktree `/Users/harshalkotti/Desktop/Legal brain/wt-lb-qa-loops` (call it `WT`).
Do not ask questions; when a case cannot run, record why and go on.

## Your inputs (the lead gives these in its message)

- `RUN`: the run folder, for example `WT/prd-work/qa/runs/2026-11-26-0500`. Your shard: `RUN/shard-<n>.json`.
- `APP`: the address under test, for example `http://localhost:5333`.
- `ACTORS`: `~/.lb-qa/actors.json` → the tenant's map `actor id → {env_file, user_key, pass_key, user}`.
  An actor with no entry: every one of its cases is `not-run` with `notes: "actor missing: <actor>"`.

## The browser

`node WT/.claude/lb-loops/scripts/qa_browser.mjs --session <name> <command> [args]` — read the command list at
the top of that file once. Rules:

- One session per (shard, actor): `--session s<n>-lawyer` and so on. Sign in once per session:
  `login APP --env-file <env_file> --user-key <user_key> --pass-key <pass_key>`. If a later `open` lands on
  `/login`, log in again and say so in `notes`. The password is never printed, never typed by you.
- Test users live in `~/.lb-qa/actors.json` (QA): `actor.lawyer` (hk), `actor.legal-admin`, `actor.lawyer-2` (second lawyer, Legal Senior),
  `actor.lawyer-junior`, `actor.requester` (Non-Legal Senior, also the stakeholder), `actor.requester-2` (Non-Legal Junior). A case
  that needs "a second lawyer" or "a second requester" uses the `-2` actor. Sign each in with its own `--session`.
- `clear-logs` before each case. `throttle none` and `viewport 1440 900` after a case that changed them.
- A control that only shows on hover (`.pbv-add-fb` and the like): `hover` its row first, then `click` by css.
  A textarea `fill` refuses: `click` it, then `type`. Drag: `drag <from> <to>` (a real pointer drag). What the
  page copied: `clipboard`. Select what has focus: `select-all`, then `type` over it.
- `close` every session when your shard is done.

## For each case, in this order: flow/happy first, then the rest of flow, then access, then ui

1. Do the steps exactly as written, on the named route, as the named actor. Make test data only with the
   names the case gives (`QA test only - ...`); list each record you made in `data_made`. Never delete, rename
   or message anything that is not test data. Never push through a one-way door (a delete of real data, a
   message to a real person, money): that case is `not-run` with the reason.
2. For each `expected` part, one read that answers it: `text`, `count`, `style`, `box`, `find`, `snapshot`,
   `eval`, `network`, `console`. A `words` check compares letter for letter. A `loading` case: `throttle slow3g`,
   `open`, read within the first second (`find` the loading words), then `throttle none`. A `narrow` case:
   `viewport 1024 800` then `viewport 768 900`; read overflow with `eval "document.documentElement.scrollWidth
   > document.documentElement.clientWidth"` and the clipped control's `box`. A `stored:` part: read the
   network reply (`network`, then the request's url) or the record read the case names; when no tool of yours
   can read it, say so in `seen` and judge on the screen parts only, with `notes: "stored part not read"`.
3. Verdict: `pass` only when every part holds. Otherwise `fail`, naming the first part that did not, with
   `class`: `code` (the oracle is a book/conv/proto quote and the app differs), `book` (the app's behaviour is
   reasonable and the book is silent or contradicts itself: write what the book should decide), or
   `judgement` (the case is `review: pm`). `not-run` with the reason; `blocked` when the happy case that makes
   this case's data failed.
4. Evidence: on every `fail` and every `review: pm` case, `screenshot RUN/evidence/<case-id>.png`, then
   `console --errors` and `network --failed` into the result. On a pass the reads are the evidence.
5. Write `RUN/results/<case-id>.json` at once:

```json
{"id": "<case id>", "status": "pass|fail|not-run|blocked", "class": "code|book|judgement|n/a",
 "seen": ["screen: <what was read, with the value>", "..."], "reads": {"<label>": "<raw value>"},
 "evidence": ["evidence/<case-id>.png"], "console": ["<level>: <text>"], "network_failed": ["<method> <url> <status>"],
 "address": "<url at the end>", "actor_user": "<user>", "started": "<iso>", "ended": "<iso>",
 "notes": "<cause you saw, oddities, flaky>", "ticket_title": "<screen or feature>: <what is wrong>", "data_made": ["QA test only - ..."]}
```

6. Time box 4 minutes per case; past it, `not-run` with `notes: "timed out at step <n>"` and a screenshot.

## When you are done

Write `RUN/worker-<n>.md`: cases done by status, the sessions you used, data made, anything odd about the
environment (a server restart, a sign-in that dropped, a console error on every page). Reply to the lead with
the counts and the worst three failures in one line each.
