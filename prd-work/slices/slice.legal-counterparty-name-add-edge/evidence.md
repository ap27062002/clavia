# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b.

Book state: `legal-counterparty-name.add.r.spaces-around-a-name` has no agreed proof row yet (the
only candidate, proof.repository-details-counterparty-typed-new-name-trimmed, is still `status:
draft`); this is a pre-existing book-wiring gap, not something this branch's test/review stage
can close.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-counterparty-typed-new-name-trimmed | http://localhost:5232/repository/e_6af82245bba6107ebbfa765b | see prd/proofs.md | typed "  QA Details RDTL Co  " + Enter; typed "    " (only spaces) + Enter. Seen: "Counterparty set to QA Details RDTL Co by sujal." (trimmed); only spaces: nothing saved, no message, value unchanged | none: the log records no network call for this row | pass | - |
| proof.repository-details-counterparty-drafts-name-joins-only-on-submit | - | see prd/proofs.md | a chat draft on the Intake side, not this page | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the trim guard reads only the typed string itself, which is never empty-as-an-id; it has no first-use key | | | | |
| selector | none: the Counterparty box reads one document's own list of stored names; nothing on the page switches what that read shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `CounterpartyField`'s `commit()` trim-and-no-op-on-blank guard | proof.repository-details-counterparty-typed-new-name-trimmed |

siblings: trimmed === value

| sibling | why no change |
|---|---|
| app/src/clavia/intake/common.tsx `FieldText` | its own trim-before-compare guard for custom fields; the Counterparty box is a separate control with its own `commit()`, not a `FieldText` caller |
