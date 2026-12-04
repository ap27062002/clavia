# Legal Brain loops on AI Factory

The AI Factory copies of the Legal Brain loops. Each folder holds the loop's definition (`loop.json`, as
`GET /api/loops/<id>` returns it, without run counters) and a `SKILL.md` that the AI Frontend Engineer's route
check reads (`routes.json` in `unify-apps/ai-frontend-engineer` lists this folder as the repo's skill folder).

| loop | id | started by |
|---|---|---|
| `legal-brain-triage-loop` | `e_6b0b0a6ad8aa736e989a349b` | the router (`LB-`), the sweep, by hand with a ticket, Slack link or text |
| `legal-brain-build-loop` | `e_6b0b103709ddfd3dc5532c86` | the Frontend Router (`LB-` UI), triage after a confirmed cause, the sweep, by hand |
| `legal-brain-sweep-loop` | `e_6b0b10da09ddfd3dc553363a` | by hand only, to clear one person's board now |
| `legal-brain-research-loop` | `e_6b0be90053d2da44f061a9b2` | by hand, with a feature: an LB key or plain words |
| `legal-brain-pr-verify-loop` | `e_6b0bef4609ddfd3dc55f0372` | by hand, with an LB ticket that has a PR: rebuild it as one commit on its base, checks, one review agent, then a script pushes with a lease and merges, or notes what is left. With `verify: "false"` it only rebases: merges the latest base into the PR's branch, settles the conflicts and pushes, nothing else |
| `legal-brain-generate-test-loop` | `e_6b0c14743ef01156dc50783d` | by hand: write or refresh the QA cases (scope `since`, a part or features; at most `max` features a run), one draft PR of `prd-work/qa/` |
| `legal-brain-validate-test-loop` | `e_6b0c14743ef01156dc50783f` | by hand: run the QA cases on the sandbox dev server against QA, as the test users of `qa-users.json` (AI Factory secrets); report, and a draft PR of the run summary |
| `legal-brain-carry-in-loop` | `e_6b11fbdc331ccc395a015fc0` | the router, for an `LB-` ticket that names it and lists saved PM answers (pm-loop's paste files it), or by hand: carries those answers into the book and opens one PR. Its steps live in the product-book copy, `.claude/skills/pm-loop/loop/` |

All of them run on `unify-apps/legal-brain` in workspace `e_6afc21a42f94fa6a745d5434` and follow the repo's own
`.claude/commands/lb-*-loop.md`. They default to `dryRun` true.

**The PR verify loop** reviews one PR like one local Claude Code session, in about 5 minutes for a book-only PR and 15
to 25 for an app change. `rebuild` squashes the PR's net change into ONE commit on the latest base (mechanical
conflicts settled by script, as `sync_main.sh` does), `checks` runs only what the change touches, ONE `review` agent
(no AI judge) understands, resolves any real conflict, checks the screen and reads the diff, and `push_merge` is a
script: it refuses markers or a second commit, force-pushes with a lease on the head the run read, waits for CI and
merges. The rebuild writes `.loop/squash.sh` and `.loop/checks.sh`, which the review agent and `push_merge` run again.

**The research loop** needs no app install, dev server or browser: its `checkout` stage only probes the web (one GET
to harvey.ai, legora.com and the npm registry, saved as `web` and `webCodes` in `.loop/checkout.json`). Its web steps
(`competitors`, `libraries`) run as `coder`, the one agent with a shell, so they can `curl` a public page when the
agent has no web tool of its own. **Web access on AI Factory sandboxes is unverified**: outbound HTTPS is known to work
for the Playwright download in `chrome-ensure.sh`, but no step has read a public web page yet, and no agent in
`agents` is known to carry a web search or fetch tool. The first dry run proves it; when the web is not reached the
step stops with why and never writes from memory. `factory.mjs` skips a loop with no `id`: create it on AI Factory
by hand first, put its id in `loop.json`, then `pull`.

**Screens match the prototype.** The build loop treats `prototype/` as the design of every screen
(`references/prototype.md`). The build step finds the prototype screen with `scripts/proto.mjs find` (from
`references/proto-map.json`), reads its source and builds the same look. Verify pictures both pages
(`proto.mjs shot`, `pw-check.mjs --dump`) and `proto.mjs compare` writes a table of every difference: missing or extra
controls, order, font, colour, size, padding, radius, border, icons, plus a pixel score. A difference fails unless it is
sample data, a decided book row, or a prototype control the book has no rule for (a PM question). verify_fix fixes the
looks in up to 3 measured rounds, final_verify checks a review fix did not undo it, and the PR carries
`.loop/proof/match/parity.md`. The prototype runs in the sandbox with no install (`node prototype/dev-server.mjs`).
All of this lives in step files and scripts, so it is live on merge; no loop.json push is needed for it.

## In the sandbox

AI Factory runs each loop in a Linux sandbox with a fresh checkout. The `setup` stage of the build and triage loops
runs `.claude/lb-loops/scripts/sandbox-setup.sh`, which writes everything under `.loop/` (kept out of git):

| file | what it is |
|---|---|
| `setup.json` | `{green, installed, bun, chrome, chromeVersion, devserver, baselineTypes, failed}`; the run stops when green is not true |
| `env.sh` | PATH (bun, node, `app/node_modules/.bin`), `CHROME_PATH`, `NO_PROXY`; every step sources it first |
| `dev.sh` | `bash .loop/dev.sh <route>` starts Vite on 127.0.0.1:5173 when it is down and warms the route |
| `chrome`, `pw/`, `ms-playwright/` | Headless Chromium wrapped with `--no-zygote --no-sandbox --disable-gpu --disable-dev-shm-usage` (user namespaces are off), and `playwright-core` for the scripts. `scripts/chrome-ensure.sh` makes it: the image's own `/opt/ua-browser` Chromium first, then any Playwright shell on the machine, else a resumable `curl` of Playwright's build into this run's `ms-playwright/`. It proves a real Playwright launch. Setup starts it first and waits up to 6 minutes |
| `context/` | `open-prs.tsv`, `branches.txt`, `main-log.txt`: what steps without a shell (investigator, reviewer) read instead of `gh` and `git` |

The app installs with bun from `app/bun.lock`, never pnpm or npm. A dev server does not survive from one step to the
next, so each browser step runs `dev.sh` itself, and a step that finds `.loop/` gone runs the setup script again.
`sandbox-checks.sh <out> book types lint tests build` runs the check stages. `pw-login.mjs <secret>` (one Bash
command run with that secret) signs a QA test user in on the dev server and saves the session; `pw-check.mjs` opens a
route with it, saves `.loop/proof/<name>.png` and lists console errors and failed requests. Long commands run in the
background and are polled, since the sandbox kills a command silent for 5 minutes. The first dry run proves the
browser path and the secret's field names.

## Pull and push

`factory.mjs` keeps these files and AI Factory the same. It needs `UA_AT`, your AI Factory session cookie.

```bash
node .claude/lb-loops/factory/factory.mjs pull            # AI Factory -> loop.json
node .claude/lb-loops/factory/factory.mjs push --check    # validate loop.json, change nothing
node .claude/lb-loops/factory/factory.mjs push            # validate, then save loop.json to AI Factory
```

`push` keeps each loop's live status (on hold stays on hold) and refuses a definition AI Factory calls invalid.

**Who runs a step.** Only the `coder` agent has a shell in the sandbox, so every step that runs `dev.sh`,
`chrome-ensure.sh` or the Playwright scripts (triage `reproduce`; build `build`, `verify`, `verify_again`,
`regression_browser`, the fix steps, `final_verify`; pr-verify `review`) runs as `coder`, as figma-build-ui-loop does. The
investigator and reviewer steps read files only.

**Step text.** Every agent step has one shape a small model can follow: GOAL, READ, DO (numbered, exact
commands), ANSWER (one filled-in example of the JSON to return), STOP. The rules every step shares are in
`.claude/lb-loops/references/sandbox.md`; each step points to it by rule number.

**Browser steps sign in first.** The platform gives a step's secret only to commands before the first one
that runs past 120 s or in the background. So `pw-login.mjs` is the first command of a browser step: it gets
Chromium and starts the dev server itself, reads the secret once and removes every `SECRET_*` from its env,
and saves `.loop/auth/<secret>.json` for `pw-check.mjs`, which needs no secret. The platform Browser tools
cannot open 127.0.0.1 (`ERR_BLOCKED_BY_CLIENT`); they are only for read-only looks at hosted QA.
