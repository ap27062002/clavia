# legal-brain-build-loop: pm_note

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write ONE Atlas comment that tells the PM why this ticket is not built. Read-only.
DO:
1. Start with "🤖 legal-brain-build-loop: @[apoorva_ankit](user:511370)" and then one line by verdict:
- against-prd: "this ticket asks for something the book says otherwise." Then the book's words, the rule id and its file (prdRef), and what the ticket asks.
- missing-from-prd: "the book says nothing about this." With a book PR: "I added it as an open question in <PR link>." Then: "Do we want this?"
- needs-pm: "this needs your answer before it can be built."
- solvable with Book gaps: "the fix is built in <PR link>, but the book does not say what this case should show." Then per gap: the screen, the case, what it shows, what its sibling screens show.
2. Then each question (one per gap), numbered options, the recommended one marked (recommended).
3. Last line: "Moved to Dev Blocked until you answer. (AI Factory run <runId from FACTS>)"
4. Plain words, short sentences. Only facts from the decision.
ANSWER (this shape, your values):
{"body":"🤖 legal-brain-build-loop: @[apoorva_ankit](user:511370) this ticket asks for something the book says otherwise.\nBook: request.filter.r.reset-clears-all (prd/part-4-requests/feature-request-list.md) says \"Reset clears every filter\".\nTicket asks: Reset keeps the owner filter.\nShould the book change?\n1. Keep the book: Reset clears every filter (recommended)\n2. Change the book: Reset keeps the owner filter\nMoved to Dev Blocked until you answer. (AI Factory run e_6b0d)"}
STOP: none. Always answer.
