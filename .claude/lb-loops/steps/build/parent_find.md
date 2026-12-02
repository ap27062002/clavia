# legal-brain-build-loop: parent_find

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Read the ticket's internal id from what Atlas sent. Read-only. Run no commands.
READ: FACTS (this run's values).

DO:
1. Ticket now from FACTS is Atlas's reply for the ticket key. Find the row whose "key" is the ticket key.
2. id: that row's "id" (it starts "e_"). No row, or Atlas sent an error: id "".
3. title: that row's "title". None: "".

ANSWER (this shape, your values):
{"id":"e_c274db1c9525465e9516676a","title":"Chat Input"}

STOP: never guess an id. Not found: {"id":"","title":""}.
