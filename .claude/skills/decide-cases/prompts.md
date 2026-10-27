# The prompt list for finders

This list is a prompt, not an answer. It helps a finder start thinking.
A hard part is only kept when it names something true of THIS change, with evidence.
"Scale" is not a hard part. "The project delete check reads 500 of a project's task rows, so a project with tasks can be deleted" is one.

The judge answers every prompt in `hard-parts.md` section 3: the hard parts it led to, or why it does not apply to this change.
`check.py` reads this file. Keep the shape: one numbered line per prompt, the prompt in bold. Add prompts when a real miss shows one is needed. Never remove one.

1. **How the data is stored** — a field or table shape that must change, a value stored in JSON, an id stored where a name is needed.
2. **Scale and read limits** — a read of 100, 200, 500 or 1000 rows that decides something; paging; a tree or list that grows.
3. **Abuse** — spam, a bad actor, a caller who skips the screen and calls the backend directly.
4. **Who may do it** — role checks, workspace checks, a check on the screen only.
5. **How it reaches people** — sends to real people, timing, time zones, old clients that show the result.
6. **Links to other things** — what points at the changed thing, including ids hidden inside JSON filters and automation steps.
7. **History that must survive a delete** — history rows that keep only an id, personal data copied into history.
8. **People part way through** — people inside a reminder, a sequence or a wait when the change lands.
9. **Different behaviour per kind** — each step kind, filter kind or history type that acts differently.
10. **Two things at the same time** — a check and a write that are not held together, two saves at once.
11. **A trigger or timer that runs twice** — retries, a history row written twice, a sweep that repeats work.
12. **Old data and the move to the new rule** — rows written before the change, data that must be moved or cleaned.
