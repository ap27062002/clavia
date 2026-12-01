# legal-brain-research-loop: ticket_note

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write ONE comment for the PM, and the ticket's links with the research file added. Read-only. Never move the ticket.
READ: FACTS (this run's values).

DO:
1. prUrl: the pull request link in PR from FACTS ("html_url" or "url"). None: "".
2. fileUrl: File link from FACTS. Empty: "".
3. prUrl and fileUrl both "": body "", links [], addLink false. Answer now.
4. body: under 120 words. Start with "🤖 legal-brain-research-loop: @[apoorva_ankit](user:511370)".
   Then one fact per line:
   - "Research on <feature> is ready to read: <fileUrl>"
   - "PR: <prUrl>"
   - "It reads what Harvey and Legora show in public, how Clavia could do it, and the libraries it may need."
   - "It decides nothing. It has <questions from Written> questions for you in "Questions for the PM"."
   - Last line: "(AI Factory run <runId from FACTS>)"
5. links. Atlas replaces the whole list: a link you leave out is deleted. First case that fits:
   a. Ticket now has no readable links (failed, empty reply): links [], addLink false.
      Add the line "Links not changed: the ticket could not be read." to body.
   b. fileUrl is already in the list: copy the list as it is. addLink true.
   c. Otherwise: copy EVERY link in Ticket now from FACTS, exactly, in order.
      Add {"url":"<fileUrl>","title":"Research: <feature>"} at the end. addLink true.

ANSWER (this shape, your values):
{"addLink":true,"links":[{"url":"https://example.com/spec","title":"Spec"},{"url":"https://github.com/unify-apps/legal-brain/blob/chore/loop-e_6b0d/prd-work/research/2026-11-29-clause-library.md","title":"Research: clause library"}],"body":"🤖 legal-brain-research-loop: @[apoorva_ankit](user:511370)\nResearch on the clause library is ready to read: https://github.com/...\nPR: https://github.com/unify-apps/legal-brain/pull/960\nIt reads what Harvey and Legora show in public, how Clavia could do it, and the libraries it may need.\nIt decides nothing. It has 4 questions for you in \"Questions for the PM\".\n(AI Factory run e_6b0d)"}

STOP: never drop a link. Never set a status.
