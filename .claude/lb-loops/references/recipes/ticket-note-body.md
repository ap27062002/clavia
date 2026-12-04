# Recipe: the build loop's ticket comment body

The build loop's ticket_note step writes `body` by these rules, for the case it picked.

1. Start with "🤖 legal-brain-build-loop:". Plain words, short sentences, one fact per line.
- READY: "PR ready for review: <prUrl>."
  Then: Cause, Fix, Checked on the dev server (what was seen), How to test (numbered), CI: green.
- NOT-READY: "PR opened: <prUrl>." Then Cause, Fix, Checked.
  Then "Not ready yet:" and what is left (each red check by name, or CI still running).
- PM: start "@[apoorva_ankit](user:511370)" and one line by reason:
  against-prd: "this ticket asks for something the book says otherwise."
    Then the book's words, rule id and file (prdRef), and what the ticket asks.
  missing-from-prd: "the book says nothing about this."
    With a PR: "I added it as an open question in <prUrl>." Then "Do we want this?"
  needs-pm: "this needs your answer before it can be built."
  Book gaps: "the fix is built in <prUrl>, but the book does not say what this case should show."
    Then per gap: the screen, the case, what it shows, what its sibling screens show.
  Then each question, numbered options, the recommended one marked (recommended).
  Last line: "Moved to Dev Blocked until you answer."
- Base from FACTS is not "main" (READY or NOT-READY): add
  "Built on <base>, the shared part's branch. This PR moves to main when that one merges; the book check runs then."
- Every body ends with "(AI Factory run <runId from FACTS>)".
