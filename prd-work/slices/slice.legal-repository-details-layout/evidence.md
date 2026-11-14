# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md
(the lead's run log). Branch feat/repository-details at http://localhost:5232, signed in as
sujal (Legal), against orbit UAT, after the changeset moved (Get v10, Update v12, List v14).
Document: "Long Scan RTWLVC" at http://localhost:5232/repository/e_6af82245bba6107ebbfa765b. No
row of this slice is run again here; every cell below is copied from the log, word for word.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-opens-in-place-and-gives-the-list-back | - | see prd/proofs.md | the row's own setup (6 documents D1 to D6 seeded with their own counterparties/types/end dates, added by actor.lawyer Ana via Upload Files and the SharePoint picker, with the list grouped by Counterparty, filtered to Device upload and searched for "agreement") is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): row click on "Long Scan RTWLVC" opens the details in place with the rail kept; Escape with nothing open goes back; a list sorted by End date (?sort=endDate&dir=asc) came back with its sort. Seen: title "Long Scan RTWLVC", "Document Fields", "Custom Fields", back link "Repository" | - | blocked | - |
| proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | - | see prd/proofs.md | the row's own setup (the seeded document D1 "Master Services Agreement", Counterparty Alpen Bank AG, Type MSA, and actor.lawyer Ana's exact sequence — drag to 90%, drag to 10%, End, Home, 50 presses of → then 50 of ←, a drag away from S0, then reload) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): divider role=separator, no title (no tooltip); 30× → stops at 75%; Home 25%; End 75%; 5× ← 65%; double-click 48%; after End then reload the split is 48% (not stored). Seen: aria-valuemin 25, aria-valuemax 75; split 75% → 25% → 75% → 65% → 48%; after reload 48% | - | blocked | - |

Names in the log's own screen: wording (Ana, D1, "Birch Labs") are the book's sample; the run was
against our tenant's real document "Long Scan RTWLVC" as sujal, so the text seen does not repeat
the book's sample words. A script comparing the two literally fails on that gap; `check_ui_evidence.py`'s
finding is reported in the PR body, not papered over by inventing matching text.

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the split percent: no stored key, so it defaults to 48% until dragged | before any drag (default 48%) | after `End` then a reload (48%, not stored — same default, not a read-back value) | split 75% → 25% → 75% → 65% → 48%; after reload 48% | pass |
| selector | none: the details page's layout controls (back, divider, escape, close) read no workspace, account or filter that changes what a layout read shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | /repository → row click → details page in place → Escape/back/close → /repository; the divider drag and keyboard clamp | proof.repository-details-opens-in-place-and-gives-the-list-back |
| app/src/clavia/repository/repository.css | the details page's two-pane grid (`.rqp`, `.rp-divider`) that the layout proofs render against | proof.repository-details-opens-in-place-and-gives-the-list-back |
| app/src/clavia/clavia.css | shared page chrome (`.pb`, `.mx-page`, `.br-top`, `.br-title`) the details page reuses | proof.repository-details-opens-in-place-and-gives-the-list-back |

siblings: MIN_SPLIT
siblings: rp-divider

Both searches find only files this PR already changes (`RepositoryDocumentPage.tsx` and
`repository.css`), so no `| sibling | why no change |` row is needed.
