# Fix round after rebasing onto main (2026-11-13)

`main` brought two changes that touch part-6. Each owner fixes only its own pages, then runs `check.py prd --changed <page>`. Never edit `.claude/`.

## 1. Backend now at the QA versions (PR #523): K24 blocks 5

`be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json` (Legal Intake | DocuSign Sync) no longer holds the deploymentNotes line "every hour instead of every 15 minutes: the backstop for a missed DocuSign webhook…". It now says:

- `"title": "Every 20 minutes (DocuSign is read at most once per envelope in 16)"`
- `"description": "Every 20 minutes, reads back the DocuSign envelopes of every request with a signature request out…"`

DocuSign Connect events still drive Intake. They arrive through:

- `be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_1.json` "Legal Intake | DocuSign Event | everyone signed" (envelope-completed)
- `6aeb7544a3092015b2aaa423_1.json` "Legal Intake | DocuSign Event | a signer signed" (recipient-completed)

So the Repository's model holds: Connect events first, with the Sync as backstop, but now every 20 minutes, not hourly. Replace every "hourly" or "every hour" in part-6 rows, prose and examples with "every 20 minutes". Re-quote from the new lines: the Sync's title for the 20 minutes, and the "everyone signed" event automation's name for the event. Open each file and quote exactly.

- **repository-thing-writer:** `legal-repository-import.r.signed-documents-are-fetched-like-intake` and any import-page prose or example.
- **repository-import-writer:** `add-signed-in-clavia.md` (`.r.a-signed-fetch-starts-the-checks`, `.r.only-docusign-may-start-it`, `started_from` if it should name the event automation, and the examples and cases), plus the screens page if it says hourly.
- **repository-front-pages:** `actors.md:34` `actor.docusign-connect`, and `dec.2026-11-13.signed-documents-are-fetched-like-intake.md:20`.
- **repository-journey-writer:** any Repository step that says hourly or every hour.

## 2. New check K93 (choice values): blocks 4

A rule or example that sets a choice field must use one of its type's values. Read K93 in `.claude/skills/write-prd/book/scripts/check.py` for how it reads prose.

- `legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so`: reads as setting `f.renewal` to 'auto-renewed'. Reword so no prose sets Renewal to a value outside auto, manual and none. "Auto-renewed on <date>" is Last renewal's text, not a Renewal value.
- `legal-repository-document.r.type-is-matched-once-at-50-percent`: reads as setting `f.type` to 'never'. Reword.
- **repository-thing-writer:** both of the above.
- **repository-import-writer:** `legal-repository-import.check.r.a-step-that-fails` and `.check.r.unreadable-is-not-added` read as setting `f.reason` to 'could'. Either reword ("is Not added with the reason unreadable, shown as Could not be read") or check that `f.reason`'s values cover it (thing writer's field).

## 3. New check K96 (cases): 27 against 25 known

Part-6 added two:

- `legal-repository-document.add.k.numeric-range`
- `legal-repository-document.delete.k.confirm-first`

**repository-writer:** add both case rows, in the shape K96 asks (read its text in check.py):

- **numeric-range:** which number fields add writes and their range. If none, n/a with the reason.
- **confirm-first:** the delete dialog, `screen.repository-delete-dialog`, citing its rule.

Do the same for any other part-6 live action K96 would ask. Also check `erase-after-retention`.

## Then

**repository-integrator:** rebuild, full check, compare with clean `origin/main` at `ad15da40`, and confirm K24, K93 and K96 show no part-6 item.
