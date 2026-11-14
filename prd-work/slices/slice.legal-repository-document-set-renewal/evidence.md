# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b (End date 2 May 2027, put back
afterwards).

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-renewal-picked-reworks-status | - | see prd/proofs.md | the row's own setup (the seeded documents "Acme MSA", End date 31 Dec 2025, Renewal Auto, Last renewal already set, and "Birch Labs NDA 2015", End date 30 Apr 2018, blank Renewal, due for the retention erase from tomorrow, and actors Ana and Raj picking Renewal on each) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Renewal menu "Auto / Manual / None"; picked Manual, Auto, None. Seen: "Renewal set to Manual by sujal.", "Renewal set to Auto by sujal.", "Renewal set to None by sujal."; Status Active, Last renewal "—" (End date 2 May 2027 not yet past) | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the Renewal menu reads only the document's own stored `renewal` value, which is never an empty id waiting on a first record | | | | |
| selector | none: the Renewal control reads and writes one document's own field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | the Renewal `FieldPicker`, `run('renewal', v)` | proof.repository-details-renewal-picked-reworks-status |

siblings: RENEWAL_OPTIONS
siblings: run\('renewal'

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx Type's own `FieldPicker` (`TYPE_OPTIONS`) | a sibling use of the same shared `FieldPicker`, with its own, separate option list (`TYPE_OPTIONS`); Renewal's own `RENEWAL_OPTIONS` needed no change to it |
