# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-terminated-and-undone | - | see prd/proofs.md | the row's own setup (the seeded documents "Birch Labs NDA", Active, Renewal Manual, "Orbit MSA", expired 1 Apr 2020, and "Kestrel DPA 2015", rolled over every year since 2016, and actors Ana and Meera terminating each) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Status menu "Active / Terminated"; picked Terminated; Undo. Seen: "Status set to Terminated by sujal.", Status "Terminated · 14 Nov 2026" with Undo; "Status set to Active by sujal.", Status "Active". The "Orbit MSA" / "Kestrel DPA 2015" cases (an already-expired document, and one rolled over many renewals) need seeded documents not on UAT, so only the first document's Terminated-then-Undo ran | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the Status menu reads only the document's own stored `status`/`terminatedOn`, which is never an id waiting on a first record | | | | |
| selector | none: the Status control reads and writes one document's own field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `StatusField`'s Terminated menu and Undo, `run('terminated', 'terminated')`/`run('terminated', '')` | proof.repository-details-terminated-and-undone |

siblings: onPickTerminated
siblings: run\('terminated'

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx `StatusCell` (./marks) | the shared status-label/colour renderer the Status row and the list both use; this slice's change is only in `StatusField`'s menu and Undo button, not in how a status is drawn |
