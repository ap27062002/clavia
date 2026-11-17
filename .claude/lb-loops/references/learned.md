# What the lb loops have learned

One row per miss, newest last. Read before adding a rule, so a lesson is never added twice.

| date | ticket | miss (one line) | kind | change (file: what) | evidence (session id) | proved |
|---|---|---|---|---|---|---|
| 2026-11-17 | LB-595 | code written before the slice; CI "slice path" failed, short path then impossible | rule-ignored | lb-ticket-loop: stage 3 "slice first" before any code | b139c487 | seed |
| 2026-11-17 | many | full `check.py prd` blocks on main itself (K83/K87/K92), so "exit 0" never passes | fact-wrong | legal-brain.md gate 2 + sync_main.sh: `--changed-since origin/main` | 5f396dd1 | yes (ran) |
| 2026-11-17 | many | "should I merge / merge if safe / move to In QA" asked 60+ times | rule-missing | legal-brain.md: merge gates; lb-ticket-loop stage 7-8 merge and move by themselves | session mining 2026-11-17 | seed |
| 2026-11-17 | many | fixes checked on UAT while the bug was on QA; stale deployed app | rule-missing | lb-triage-loop: reproduce where reported; layers 1-2 | 1d154377, dd16badd | seed |
| 2026-11-17 | many | old sweeper retried dead tickets 3 times with no comment | rule-missing | lb-sweep-loop: state.json, no retry until the ticket changes | ticket-sweeper runs 11-12..11-16 | seed |
