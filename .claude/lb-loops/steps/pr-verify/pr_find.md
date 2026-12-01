# legal-brain-pr-verify-loop: pr_find

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Find the ONE pull request this ticket is waiting on, and the ticket's version. Read-only. Run no commands.
READ: FACTS (this run's values).

DO:
1. PR from FACTS is not empty: it wins. pr = its number (the digits after /pull/). found "input".
2. Otherwise look in Ticket now from FACTS: its links, then its description, then the comments it quotes.
   - Keep only links like https://github.com/unify-apps/legal-brain/pull/<n>. found "ticket".
   - More than one: take the one whose link title or nearby words say it fixes this ticket.
   - Still more than one: the highest number.
3. The ticket names no PR: use GitHub search from FACTS. found "github".
   Its prs are legal-brain PRs naming this exact ticket key in title or body (LB-121 never matches LB-1216).
   - Keep only state OPEN. A MERGED one and no OPEN one: pr "", why "PR <url> for this ticket is already merged".
   - One OPEN: take it.
   - More than one: the one with inTitle true. Still more than one: the highest number.
   - A PR naming the ticket among many unrelated keys still counts: one PR may fix several tickets.
4. None from 1 to 3: pr "", found "", why "PR couldn't be found: the ticket has no legal-brain PR link, and no
   legal-brain PR on GitHub names <key> in its title or body".
5. From the ticket row:
   - version: its "version" (a number).
   - id: its "id".
   - description: its description, exactly as given (markdown). None: "".
6. bookIds: the ticket's "Book id" custom field, split on "; ". kind: "bug" when its Type is Bug, else "feature".

ANSWER (this shape, your values):
{"pr":"950","url":"https://github.com/unify-apps/legal-brain/pull/950","found":"github","why":"","id":"e_c274db1c9525465e9516676a","version":7,"bookIds":["slice.request-filter-reset"],"kind":"bug","description":"**What is wrong today**\n..."}

STOP: never guess a PR number. Never take a PR the ticket or the search did not name.
