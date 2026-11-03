# Intake gap tickets (drafts, not filed)

One Atlas ticket draft per slice of the 46 confirmed intake gaps (scan of 2026-11-03). 41 gaps are in the 25 drafts below. The other 5 are old `LB | intake.*` automations that nothing starts: they belong to LB-74, which already exists to delete them, so they get no new ticket.

Each `<slice>.json` is the ticket. Each `<slice>.call.json` is the exact call `sync_atlas.py ticket` printed. `fields.json` holds the 5 fields, the priority and the assignee to set right after filing. Intake has no row in `atlas.assignee_by_part`, so its tickets have no assignee yet; the Playbook comments ticket goes to the Playbooks owner. None is filed yet.

Title · gaps · severity · waits on a person's decision

1. Only people on a request can post on it, and the reply message is true · 3 · normal · no
2. Adding to the deal team keeps the role, and works for every lawyer · 2 · normal · no (test one gap again on the test site first)
3. Decide what to do with the DocuSign run nothing starts · 1 · normal · yes: deleting a run
4. Decide what to do with the old run that wipes words from done requests · 1 · normal · yes: deleting a run
5. Mark as Completed uses the right word, and every change shows · 2 · normal · no
6. People named in a note are stored as people, and as personal data · 1 · privacy · yes: stored data shape
7. A person named on a request sees that line, and can reply to it · 3 · normal · no
8. The person who asked sees when their request changes status · 1 · normal · no
9. The contract page shows the whole request thread, not only 50 lines · 1 · normal · no
10. Deleting a document asks first, then removes it and its versions · 1 · privacy · no
11. A Word download holds only comments the person may read · 1 · privacy · no
12. A Word edit brought back records who last edited it · 2 · normal · no
13. A document that stopped syncing with Word says so, with Reconnect · 1 · normal · no (one open two-way question on re-reading)
14. Late email replies are logged, and only Word files offer a version · 3 · normal · no
15. Every email sent from Outlook gets its Emailed line · 3 · normal · no
16. New requests use the saved routing rules and the true name · 3 · normal · no
17. Settle how a request is deleted, and who may do it · 2 · normal · yes: the PM, two decisions disagree
18. A request keeps one list of the people who follow it · 1 · normal · no
19. Submit with AI saves only real fields, and its agent is saved · 2 · normal · yes: stored data shape
20. The server checks who is reading before it returns any request data · 1 · privacy · no (try the call on the test site first)
21. Send papers to be signed from a request, with DocuSign first · 2 · normal · no (big: split it)
22. Comments on a Playbook show an error on a failed read, not old threads · 1 · normal · yes, in part: the book needs a page first
23. The request page shows errors, not an empty documents tab · 1 · normal · no
24. The requester view says who is working on a request, Clavia too · 1 · normal · no
25. The requester view shows errors, not an empty list · 1 · normal · no
