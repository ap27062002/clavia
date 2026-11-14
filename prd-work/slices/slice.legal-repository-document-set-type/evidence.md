# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b (Type MSA, put back afterwards).

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-type-dropdown-offers-eight-and-saves | - | see prd/proofs.md | the row's own setup (the seeded document "Kestrel data terms" whose Type the matcher left as Other, and actor.legal-admin Meera Rao picking DPA) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Type menu; picked DPA, then MSA back. Seen: menu "Mutual NDA / One-way NDA / MSA / DPA / SoW / Order Form / Notice of Non-renewal / Other", the current one ticked, no blank; "Type set to DPA by sujal."; after reload Type DPA; "Type set to MSA by sujal." | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the Type menu reads only the fixed `REPOSITORY_TYPES` list and the document's own stored `type`; it has no id that can be empty on a first read | | | | |
| selector | none: the Type control reads and writes one document's own field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | the Type `FieldPicker`, `run('type', v)`, and after the reload, re-reading `d.type` | proof.repository-details-type-dropdown-offers-eight-and-saves |
| app/src/data/repository.ts | `REPOSITORY_TYPES`, `TYPE_LABEL` the Type menu is built from | proof.repository-details-type-dropdown-offers-eight-and-saves |

siblings: REPOSITORY_TYPES
siblings: TYPE_OPTIONS

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx Renewal's own `FieldPicker` (`RENEWAL_OPTIONS`) | a sibling use of the same shared `FieldPicker`, with its own, separate option list; Type's own `TYPE_OPTIONS` needed no change to it |
