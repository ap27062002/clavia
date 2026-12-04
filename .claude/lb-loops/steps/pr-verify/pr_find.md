# legal-brain-pr-verify-loop: pr_find

GOAL: Name the ONE pull request this ticket waits on, and copy the ticket's version, id, description, book ids and kind.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- Search from FACTS: a script already searched GitHub. inputPr is the loop's own PR input. pick is the PR it chose.
- Ticket now from FACTS: the ticket row (links, description, custom fields).
- Nothing else. This step is read-only. Run no commands.

DO:
1. Find the PR. Take the FIRST line that holds, then go to step 2.
   a. Search inputPr is not "": pr = inputPr. found "input".
   b. Ticket now has a link like `https://github.com/unify-apps/legal-brain/pull/<n>` (links, then description, then quoted comments): pr = that n. found "ticket".
   c. Search pick.pr is not "": pr = pick.pr. found "github".
   d. Search pick.why is not "": pr "". found "". why = pick.why, as given.
   e. Nothing: pr "". found "". why = "PR couldn't be found: the ticket has no legal-brain PR link, and no legal-brain PR on GitHub names <key> in its title or body".
2. Only for 1b, when the ticket holds more than one such link:
   a. Take the one whose link title or nearby words say it fixes this ticket.
   b. Still more than one: take the highest number.
3. url = `https://github.com/unify-apps/legal-brain/pull/<pr>`. pr "": url "".
4. Copy from the ticket row in Ticket now:
   a. version: its "version", a number.
   b. id: its "id".
   c. description: its description, exactly as given, markdown and all. None: "".
   d. bookIds: its "Book id" custom field, split on "; ". None: [].
   e. kind: "bug" when its Type is Bug. Else "feature".

ANSWER (this shape, your values):
{"pr":"950","url":"https://github.com/unify-apps/legal-brain/pull/950","found":"github","why":"","id":"e_c274db1c9525465e9516676a","version":7,"bookIds":["slice.request-filter-reset"],"kind":"bug","description":"**What is wrong today**\n..."}

STOP:
- Never guess a PR number.
- Never take a PR that the input, the ticket or the Search pick did not name.
- Only legal-brain PRs count. A link to another repo is not a PR for this ticket.
