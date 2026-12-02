---
name: legal-brain-research-loop
description: AI Factory loop, started by hand with a feature (an LB ticket key or plain words). Reads our side first (book pages, PM request and answers, earlier research, app code), then what Harvey and Legora show about the feature in public sources, writes how Clavia could do it its own way, compares libraries (licence, price, React fit, upkeep, size, self-hosting), and writes one prd-work/research file whose PM questions carry it into the book. Opens one draft PR with that file only, comments it on the ticket for the PM and adds the file link. Decides no rule and moves no ticket.
---

# legal-brain-research-loop

Runs on AI Factory (`e_6b0be90053d2da44f061a9b2`), started by hand.
Its definition is `loop.json` next to this file. Its step words are in `.claude/lb-loops/steps/research/`.
It follows `.claude/commands/lb-research-loop.md`.

| stage | steps |
|---|---|
| setup | `checkout`: the run's checkout, today's date, and a web probe (one GET to harvey.ai, legora.com, the npm registry) |
| our side | `ticket_get` (when `key` is set; read only, also in a dry run) → `context` (script `research-context.py`: the matching book features with their pages, ids, app files and open questions; earlier research; PM files) → `read` (picks the feature, reads book, PM words, earlier research, code) |
| outside | `competitors` (public pages only, every claim with a URL and a read date) → `our_way` → `libraries` (only when a library is needed) |
| file | `write`: one `prd-work/research/<date>-<slug>.md` from the frame `research-check.py skeleton` makes, checked by `research-check.py check`, committed on the run's branch → `file_check` (the same check as a stage, for the report) |
| PR | `pr_candidate` (the diff must be that one file) → `pr_branch` → `pr_text` → `create_pr` (draft) |
| ticket | `ticket_read` (links) → `ticket_note` → `ticket_comment` (tags the PM) → `ticket_link` (all old links plus the file) |
| end | `report`, then `remember` |

- `dryRun` true is the default. It writes the file in the sandbox and reports. No PR, no ticket writes.
- A step that cannot reach the web stops the run with why. It never writes a claim from memory.
