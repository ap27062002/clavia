---
description: Learn from finished Legal Brain ticket runs and make the lb loops better, so the same miss does not happen twice. Finds every session that worked a ticket (or the current session, or the last N days), pulls out the runner's corrections, failed gates, tool errors, retries, reopened or QA-rejected tickets and slow stages, finds the root cause of each, and fixes the rule where it lives - lb-build-loop, lb-ticket-loop, lb-sweep-loop, lb-triage-loop, legal-brain.md, a script check, or memory - with a ledger of what was learned. Use when the runner says "learn from this ticket", "improve the loop", "why did this go wrong, fix it for next time", "lb improve", or types /lb-improve-loop <LB-n | this | --since N>. lb-ticket-loop and lb-sweep-loop call it at their end.
argument-hint: <LB-n [LB-m ...] | this | --since <days>> [--dry-run]
---

# lb-improve-loop: every miss becomes a rule, once

The lb loops are only as good as their rules. This loop reads what really happened on a ticket, finds where the loop
failed the runner, and changes the rule in its one home, so the next run does it right without anyone saying it again.

Read `.claude/lb-loops/references/legal-brain.md` and the command files of `lb-build-loop`, `lb-ticket-loop`, `lb-sweep-loop` and `lb-triage-loop`
first: you are changing them. `.claude/lb-loops/references/learned.md` is the ledger of every change so far; read
it too, so a lesson is never added twice.

## Input

- `LB-<n> ...`: the runs of these tickets.
- `this`: the current session only (what lb-ticket-loop and lb-sweep-loop pass at their end).
- `--since <days>`: every Legal Brain session in that window (a weekly pass).
- `--dry-run`: write the findings and the proposed changes, change nothing.

## Stage 1: gather the evidence

```
python3 .claude/lb-loops/scripts/find_runs.py LB-<n> ...        # or --session <id> / --since <days>
```
It prints the sessions, the ones where the ticket was the main job first, and writes one digest each under
`~/.lb-improve/runs/<stamp>/`: the runner's messages with time (`RUNNER*` = correction words), Claude's last text before
each, tool errors and signals, context compactions. Read MAIN digests fully; read a side one only around the ticket's
name. Open the raw `.jsonl` (with grep or python, never whole) only to settle a detail.

Then read what happened after the run:
- the ticket's history and comments (`issue_history`, `fetch_comments`): was it **reopened, QA Rejected or moved
  back** after In QA? That is the strongest signal of a miss, even with no correction in chat;
- the PR (`gh pr view <n> --comments`, `gh pr checks`): human review comments, failed checks, extra fix commits;
- for a sweep: `~/.lb-sweep/state.json` and the run's report.

## Stage 2: list the misses

One row per miss, with evidence:

| # | what happened | the runner's words or the signal (quote, session id, time) | cost (minutes, turns, a reopen) | which loop and stage |
|---|---|---|---|---|

What counts as a miss:
- the runner corrected Claude, repeated an instruction, or asked "why" about something Claude did;
- the runner had to do or say a step the loop should have done (sign in, run the server, move the ticket, ask "merged?");
- a gate failed late (CI slice path, book check, review findings) or a step was retried;
- the ticket came back (reopened, QA Rejected), or Claude said done and it was not;
- a stage took far longer than it needed (waiting, a stuck tool, a long line for a small change);
- Claude asked permission or a question it could have answered itself.

Things that went well and were new are worth one line too (they may need a rule so they keep happening).

## Stage 3: root cause, in general words

For each miss, one line: why the loop let it happen. Pick one kind:

| kind | meaning | the fix is |
|---|---|---|
| `rule-missing` | no rule covers it | add one short rule where the stage is |
| `rule-unclear` | a rule exists but was read another way | rewrite that rule, with a one-line example of the miss |
| `rule-ignored` | a clear rule was skipped | prose will be skipped again: make it a **check** (a script exit code, a gate line, a required report field) |
| `fact-wrong` | a fact in legal-brain.md (id, address, person, port) was wrong or missing | fix the fact |
| `tool-gap` | a tool or the environment failed (sign-in, plugin version, MCP not loaded, server cap) | a preflight check and a clear stop message; a script when the workaround is repeatable |
| `book-gap` | the product book was wrong or silent | not a loop fix: route to `lb-triage-loop` class `book` / write-prd, and note it |
| `skill-upstream` | the miss is in a product-book skill (`.claude/skills/` in the repo) | never edit the copy: propose the change for `unify-apps/product-book` (stage 4) |
| `one-off` | will not repeat (a typo, a broken network) | no change; one line in the ledger |

Group misses with one shared cause into one fix. Three misses with one cause is one rule, not three.

## Stage 4: fix the rule in its one home

| home | what goes there |
|---|---|
| `.claude/lb-loops/references/legal-brain.md` | facts, gates, verdict table, comment formats — shared by all lb loops |
| `.claude/commands/lb-build-loop.md` | how anything is built, checked, reviewed and merged — most build misses land here, and fix every caller at once |
| `.claude/commands/lb-<loop>-loop.md` | how one loop decides, triages or closes out |
| `.claude/lb-loops/scripts/` | a check or a repeatable step that prose did not hold (with a usage line at the top) |
| memory (`feedback` type) | how the runner wants to work, when it is not a loop step |
| product-book (upstream) | a draft issue for `unify-apps/product-book`, in general words, never Legal Brain words — shown to the runner, filed only on their yes |

Rules for the edit:
- **Change the existing line before adding a new one.** Add only when no line covers it. Delete a rule that the
  evidence shows is wrong or no longer needed.
- Short, plain words, same style as the file. A rule says what to do and, in a few words, why (the miss it stops).
- A `rule-ignored` fix is a check, not more words.
- Keep each loop file under about 250 lines; when it grows past that, merge rules instead of adding.
- Never edit the repo's `.claude/skills/` or `.claude/scripts/` (CLAUDE.md).
- The loop files are in the repo, so never edit them in the main checkout: make a `wt-lb-loops-<date>` worktree
  from `origin/main`, change the files and the ledger there, and open one PR (title `lb-loops: <what was learned>`)
  for a person to merge. Memory changes need no PR.
- With `--dry-run`, write the diffs into the report and change nothing.

## Stage 5: prove the fix would have worked

For each change, start a fresh `Agent` (it did not see this session) with: the miss's evidence (the digest lines),
the old rule text and the new rule text. Ask: "Following the new text, what would the loop have done at that moment?"
The fix stays only if the answer is the right action. If not, rewrite and ask again (at most twice), else mark the
miss `open` in the ledger with why.

For a script change: run its own test, or run it once on the case that failed.

## Stage 6: ledger and report

Append one row per miss to `.claude/lb-loops/references/learned.md`:

```
| date | ticket | miss (one line) | kind | change (file: what) | evidence (session id) | proved |
```

Then report, in the chat:

| Miss | Cost | Root cause | Changed | Proved |
|---|---|---|---|---|

Then: upstream drafts waiting for the runner's yes, book gaps routed, and misses left `open`.

## When it runs by itself

- `lb-ticket-loop` (its last step) and `lb-sweep-loop` (stage 6) end with `lb-improve-loop this` **only when the run had a miss** (a
  correction, a failed gate, a retry, a reopen). A clean run adds nothing.
- Once a week, `/lb-improve-loop --since 7` catches what the per-run passes missed, mostly tickets reopened after QA.
