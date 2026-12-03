---
name: ticket
description: Runs when a feature's confirmed gap rows need a ticket, when someone reports a bug in words, or when a ticket already exists in the tracker and needs its reach and proof rows.
---

# Ticket

## In three sentences
1. A ticket is one action of a feature, or one bug. It holds its rules, its proof rows and its reach.
2. The reach is every book row and code file the change may touch, listed by a script and judged once by one agent.
3. A fresh agent that did not build writes the proof rows, a second one agrees them, and one check looks at the PR.

In the commands below, `<plugin>` is the plugin folder (`.claude` in an app repo), `S` is `<plugin>/skills/ticket/scripts`, and `D` is `<plugin>/skills/write-prd/book/scripts/data.py`.

## Steps
1. **Find or attach the ticket.** The ticket-maker agent does this.
   - A feature: `python3 S/tickets.py list <book> --group engineering`, then `python3 S/tickets.py make <book> <action id> --gaps <ids>`.
   - A bug in words: the agent finds the rule the code breaks. If the book is right, it writes a gap row of kind `rule-differs` with `python3 D set <book> gaps --json -` (the row on stdin), then runs `make` with `--kind bug`. If the book is wrong or silent, it writes a question block on the rule's page and files a question ticket (step 5).
   - A tracker key that exists: `python3 S/tickets.py attach <book> <key> --gaps <ids>`. Save the ticket as the tracker gives it (`fetch_issue_details`) for `--existing` in step 5. To fill rows from the tracker first: `python3 S/tickets.py sync <book> --tickets <list_issues reply>`.
2. **Reach.** `python3 S/reach.py <book> --ticket <id> --inventory <work>/inventory.json`. Without `--inventory` it lists book rows only, no code. For a bug add `--pattern "<the wrong code shape, one line>"`. The ticket-maker names the shape.
3. **Hunt.** The hunt-judge reads the reach rows of kind `pattern` and `caller`. It confirms or rejects each one with evidence. It writes a gap row through `D set` for each confirmed place. Then run step 2 again, so the new rows join the reach. When the ticket's questions are answered, a hunt-judge reads the rejected rows once more under the answers.
4. **Proof rows.** `python3 S/proofs.py missing <book> --ticket <id>` lists the rules with no agreed row.
   - The proof-writer writes rows with `D set <book> proofs`.
   - A fresh proof-reviewer reads them. It runs `python3 S/proofs.py agree <book> <proof ids> --by <its name>`, or sends a row back with one reason. `agree` refuses a row that names an undefined id or a field the app does not carry, and a run, api or stored check that names no field.
   - A row sent back goes to a fresh writer once, with the reason, and then to a fresh reviewer. Sent back a second time, the developer decides: agree it with `--by <their name>`, or drop it and write a new row. There is no third agent round.
   - `proofs.py missing` lists every rule with no agreed row and every row still a draft.
5. **Ticket text.** The ticket-maker writes the ticket JSON. Run `python3 S/sync_atlas.py ticket --ticket <file> --book <book>` and make exactly the call it prints. Never type a ticket into the tracker by hand.
   - A ticket that cannot start before other tickets are done names their keys in `blocked_by`. It is filed in Dev Blocked with a "Blocked by" list, and AI Factory moves it to Dev Todo once they are done.
   - For a ticket already filed: `python3 S/sync_atlas.py blocked-by --issue <key> --keys <keys> --existing <rows>`.
6. **Build.** The developer builds, or the agent they run. The ticket does not say how. The builder never writes the proof rows.
7. **PR check.** `python3 S/check_pr.py <book> --files <a file of changed paths, or a comma list> --body <pr body file> --ticket <id>`. It needs the PR to name the ticket, stay inside the reach (or say why on a line `outside reach: <path>: <why>`), and have every proof row agreed.

## Who decides
- **Two-way door.** An agent decides it and writes a decision page in `<book>/decisions/`, in the shape of `write-prd/book/templates/decision.md`. Check the book with `python3 <plugin>/skills/write-prd/book/scripts/check.py <book>`.
- **One-way door.** Stored data shape, sends to real people, people part way through, deleting data, money, law, privacy, permissions, lost history. An agent never decides it. It writes a `question` block on the rule's page. The ticket waits while that question is open at the main level. An edge question never makes it wait.
- "Apply the recommended option" is refused for a one-way door. `D set <book> answers` refuses an answer from an agent, or from a person outside the question's group.
- A bug where the book is wrong or silent is a question, not a code fix.

## Done
| Measure, counted by | Done when |
|---|---|
| `tickets.py done` | every proof row of the ticket passes |
| `proofs.py missing` | every rule of the ticket has an agreed row, and no row of it is a draft |
| `proofs.py stale` | no agreed row went stale after its rule changed |
| `check_fields.py` | every field a proof row names is one the app carries |
| `check_pr.py` | the PR names its ticket, stays in the reach, and its rows are agreed |

## What went wrong in this run
Write one line for each problem, through `python3 D set <book> lessons --json -` with the row on stdin. The row holds `id` (starts `todo.`), `skill` (`ticket`), `step`, `what`, `smallest_fix`, `evidence`, `date` and `status` (`open`). If nothing went wrong, write no row and say so in your last message.
