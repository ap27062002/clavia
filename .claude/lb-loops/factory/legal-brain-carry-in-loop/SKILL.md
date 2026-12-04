---
name: legal-brain-carry-in-loop
description: AI Factory loop. Carries the PM answers a ticket lists into the Legal Brain book. The ticket says "Run this ticket with legal-brain-carry-in-loop" and lists each question with its saved answer (pm-loop's paste files it). The loop checks those answers are on main, carries them in with one agent turn, checks the book, and opens one pull request that lists what was carried in, what went back to the PM, and the new questions. Each question goes from answered to verified. Fails, so the router tries again, until the answers pull request is merged. Never merges.
---

# legal-brain-carry-in-loop

Runs on AI Factory (loop `e_6b11fbdc331ccc395a015fc0`). Started by the router for an `LB-` ticket whose text
says "Run this ticket with legal-brain-carry-in-loop", or by hand with the ticket text as `task`.

Its steps and scripts come from the product-book skill copy in this repo:
`.claude/skills/pm-loop/loop/carry-in-loop.md` says what each step does, and
`.claude/skills/pm-loop/scripts/carry_in_loop.py` runs them. Change them in unify-apps/product-book, never here.
This folder holds only the loop's definition with this app's ids, so `factory.mjs` can pull and push it.

| step | what it does |
|---|---|
| `start` | main's tip; the ticket's questions (15 at most); fails while an answer is not on main or a carry-in PR is open |
| `carry` | one agent turn, `.claude/skills/pm-loop/loop/carry.md`, 60 minutes at most |
| `finish` | checks every answer and the book; writes the PR text |
| `pr_branch`, `create_pr` | one PR on `carry-in/<run id>`; a draft when the book check blocks |
