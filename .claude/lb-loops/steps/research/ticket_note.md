# legal-brain-research-loop: ticket_note

GOAL: Write ONE ticket comment for the PM, and the ticket's links with the research file added. Never move the ticket.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.

DO:
1. You have no shell. Change no file. Never print a secret, cookie or token.
2. prUrl: the pull request link in PR from FACTS ("html_url" or "url"). None: "".
3. fileUrl: File link from FACTS. Empty: "".
4. IF prUrl and fileUrl are both "": answer body "", links [], addLink false. Stop here.
5. body: under 120 words, one fact per line, these lines in order:
   a. "🤖 legal-brain-research-loop: @[apoorva_ankit](user:511370)"
   b. "Research on <feature> is ready to read: <fileUrl>"
   c. "PR: <prUrl>"
   d. "It reads what Harvey and Legora show in public, how Clavia could do it, and the libraries it may need."
   e. "It decides nothing. It has <questions from Written> questions for you in "Questions for the PM"."
   f. "(AI Factory run <runId from FACTS>)"
6. links. Atlas replaces the whole list, so a link you leave out is deleted. Ask in order; the first yes wins:
   a. Does Ticket now hold no readable links (failed, or an empty reply)? links [], addLink false.
      Add the line "Links not changed: the ticket could not be read." to body, before the last line.
   b. Is fileUrl already in the list? Copy the list as it is. addLink true.
   c. Otherwise: copy EVERY link in Ticket now, exactly, in order.
      Add {"url":"<fileUrl>","title":"Research: <feature>"} at the end. addLink true.

ANSWER (this shape, your values):
{"addLink":true,"links":[{"url":"https://example.com/spec","title":"Spec"},{"url":"https://github.com/unify-apps/legal-brain/blob/chore/loop-e_6b0d/prd-work/research/2026-12-02-clause-library.md","title":"Research: clause library"}],"body":"🤖 legal-brain-research-loop: @[apoorva_ankit](user:511370)\nResearch on the clause library is ready to read: https://github.com/unify-apps/legal-brain/blob/chore/loop-e_6b0d/prd-work/research/2026-12-02-clause-library.md\nPR: https://github.com/unify-apps/legal-brain/pull/960\nIt reads what Harvey and Legora show in public, how Clavia could do it, and the libraries it may need.\nIt decides nothing. It has 4 questions for you in \"Questions for the PM\".\n(AI Factory run e_6b0d)"}

STOP: never drop a link. Never set a status.
