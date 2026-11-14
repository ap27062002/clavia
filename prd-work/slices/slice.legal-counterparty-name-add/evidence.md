# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b. Every cell below is copied from the
log, word for word.

Book state: proof.repository-details-counterparty-typed-new-name-trimmed proves this slice's own
`legal-counterparty-name.add.r.a-new-name-is-stored-as-saved`, but its own book row is still
`status: draft` (not agreed) — not something this branch's test/review stage can fix, so
`check_ui_evidence.py` reports it as a fault below (the ticket waits for the proofs step), not as
a test failure of this PR's code. The same is true of
`legal-counterparty-name.add.r.spaces-around-a-name`, which this slice touches but no agreed row
yet proves.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-counterparty-typed-new-name-trimmed | http://localhost:5232/repository/e_6af82245bba6107ebbfa765b | see prd/proofs.md | typed "  QA Details RDTL Co  " + Enter; typed "    " (only spaces) + Enter. Seen: "Counterparty set to QA Details RDTL Co by sujal." (trimmed); only spaces: nothing saved, no message, value unchanged | none: the log records no network call for this row | pass | - |
| proof.repository-details-counterparty-typed-exact-match-adds-nothing | http://localhost:5232/repository/e_6af82245bba6107ebbfa765b | see prd/proofs.md | typed "long  harbour LTD." + Enter. Seen: dropdown offered "Long Harbour Ltd."; "Counterparty set to Long Harbour Ltd. by sujal." (stored spelling). The screen part passed; the stored-name-count part was not read in this run | none: the log says the stored name count was not read, and records no other network call | pass | - |
| proof.repository-details-counterparty-two-near-names-at-once | - | see prd/proofs.md | needs two Legal users saving at the same moment | - | blocked | - |
| proof.repository-details-counterparty-add-fails-leaves-record-saved | - | see prd/proofs.md | needs the name store to fail on purpose | - | blocked | - |
| proof.repository-details-counterparty-drafts-name-joins-only-on-submit | - | see prd/proofs.md | a chat draft on the Intake side, not this page | - | blocked | - |
| proof.repository-details-counterparty-fast-typed-name | - | see prd/proofs.md | would add a permanent 64-character name to the shared list on UAT; left for QA on a test tenant | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | `CounterpartyField`'s `sent`/`merged`/`names` all reset to empty on every `open()`, so the first keystroke's search (no prior `sent.current`) and a later keystroke's search (one already sent) are the two states | opening the box the first time and typing "long  harbour LTD." (no prior `sent`) | within the same open, the box committing on Enter (the typed value already compared to `sent.current`) | dropdown offered "Long Harbour Ltd."; committed as the stored spelling | pass |
| selector | none: the Counterparty box reads one document's own list of stored names; nothing on the page switches what that read shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `CounterpartyField`'s `commit()` (trim, exact-match offer) behind the Counterparty box on /repository/:id | proof.repository-details-counterparty-typed-new-name-trimmed |
| app/src/clavia/shared/Menus.tsx | the Counterparty `Popover`'s Escape vs. outside-press distinction the box's `onClose` reads | proof.repository-details-counterparty-typed-new-name-trimmed |

siblings: trimmed === value
siblings: PopoverClose

Both searches find only files this PR already changes (`RepositoryDocumentPage.tsx` for the
first; `Menus.tsx` for the second — `PopoverClose` is the type `usePopover` uses to tell Escape
from an outside press), so no `| sibling | why no change |` row is needed.
