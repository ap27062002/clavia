---
nebula: 3
slug: "legal-intake-update-draft-whose-paper"
name: "Intake asks whose paper (Legal Intake | Update Draft)"
summary: "An NDA, a Drafting request and a Privacy request carry Whose paper on their checklist, so intake asks it and asks for their document when it is theirs. LB-427."
entities: [{"kind":"automation","name":"Legal Intake | Update Draft"},{"kind":"object","name":"legal_intake_settings"}]
planIds: []
updatedAt: "2026-11-04T12:00:00.000Z"
---
## What changed
`Legal Intake | Update Draft` (6adcfd7f230de622dde3affc, version 17, deployed on orbit as v18), step `n_merge`:
- `LABEL_FIELD` maps `'Whose paper'` to `paper`, so the label is measured like any other detail.
- The fallback `DEFAULT_DETAILS` lists it for NDA (after Mutual or one-way), Drafting (after Counterparty) and
  Privacy (first).

orbit's `legal_intake_settings` row (`e_6ae1c9e541396c4fb6aa5e86`, record version 875) lists it for the same three
types; that row overrides the fallback, so both carry it. The settings row is not exported in this repo.

When the person answers theirs, `paper` is `theirs` and the existing rule adds "Their document" to `blocking`
until a file is noted, so intake asks them to attach it. A paper left blank still falls back to ours at routing
and submit.

## Proof (orbit, 2026-11-04)
Chat "create a msa for Globex Corporation" (case e_6aea450c3dcf95617384d357): update_draft reported missing
["Whose paper","The deal","What it's for","When it's needed"]; Clavia asked "Whose paper will this MSA start
from? [Ours | Globex Corporation's]"; answering Globex Corporation's stored paper = theirs, and Clavia asked
"Can you attach Globex Corporation's MSA document? [Attach a file]".

Before: case e_6aea22243dcf95617380a21e ("create a msa and mnda for unifyapps") was reported missing only the
deal, purpose and needed-by, and was submitted without the question.
