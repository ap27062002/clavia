# rt-fixer-3: fix round 3 of the Review tables book run (2026-11-30)

What was fixed, finding by finding: `prd-work/review/fix-round-review-tables-3.md`.
Check: `prd-work/check/round-review-tables-8.txt` (exit 0, 0 blocking); journeys.py check prd exit 0. Nothing committed.

## For the person
- r3.05, open: q.legal-review-chat-who-reads-a-deleted-tables-chat (one-way, waits). Who reads a chat after its
  table is deleted: recommended, the people who could read it at the delete, kept as a list on the chat.

## For the coordinator
- `open_findings.py` reads only `review/round-<n>.md` (the highest n), and `prd-work/review/` holds another run's
  round-1..4.md. Run it on a copy: round-review-tables-{1,2,3}.md as round-{1,2,3}.md in a scratch folder
  (done: exit 0, 1 handed, 0 faults).
- The script counts a finding as still open while its blocking cell reads `yes`, so the six fixed findings'
  cells in round-review-tables-3.md now read "fixed (blocking; rt-fixer-3)".
