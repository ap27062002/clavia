# Intake gap tickets (filed as LB-320 to LB-344)

One Atlas ticket draft per slice of the 46 confirmed intake gaps (scan of 2026-11-03). 41 gaps are in the 25 drafts below. The other 5 are old `LB | intake.*` automations that nothing starts: they belong to LB-74, which already exists to delete them, so they get no new ticket.

Each `<slice>.json` is the ticket. Each `<slice>.call.json` is the exact call `sync_atlas.py ticket` printed. `fields.json` holds the 5 fields, the priority and the assignee to set right after filing. Filed on 2026-11-03 with all fields set at creation (`filed.json` maps each slice to its key). Intake tickets go to Vinay Khatri, now the part-4 owner in `atlas.assignee_by_part`; the Playbook comments ticket (LB-341) goes to the Playbooks owner.

Title · gaps · severity · waits on a person's decision

1. LB-320 · Only people on a request can post on it, and the reply message is true · 3 · normal · no
2. LB-321 · Adding to the deal team keeps the role, and works for every lawyer · 2 · normal · no (test one gap again on the test site first)
3. LB-322 · Decide what to do with the DocuSign run nothing starts · 1 · normal · yes: deleting a run
4. LB-323 · Decide what to do with the old run that wipes words from done requests · 1 · normal · yes: deleting a run
5. LB-324 · Mark as Completed uses the right word, and every change shows · 2 · normal · no
6. LB-325 · People named in a note are stored as people, and as personal data · 1 · privacy · yes: stored data shape
7. LB-326 · A person named on a request sees that line, and can reply to it · 3 · normal · no
8. LB-327 · The person who asked sees when their request changes status · 1 · normal · no
9. LB-328 · The contract page shows the whole request thread, not only 50 lines · 1 · normal · no
10. LB-329 · Deleting a document asks first, then removes it and its versions · 1 · privacy · no
11. LB-330 · A Word download holds only comments the person may read · 1 · privacy · no
12. LB-331 · A Word edit brought back records who last edited it · 2 · normal · no
13. LB-332 · A document that stopped syncing with Word says so, with Reconnect · 1 · normal · no (one open two-way question on re-reading)
14. LB-333 · Late email replies are logged, and only Word files offer a version · 3 · normal · no
15. LB-334 · Every email sent from Outlook gets its Emailed line · 3 · normal · no
16. LB-335 · New requests use the saved routing rules and the true name · 3 · normal · no
17. LB-336 · Settle how a request is deleted, and who may do it · 2 · normal · yes: the PM, two decisions disagree
18. LB-337 · A request keeps one list of the people who follow it · 1 · normal · no
19. LB-338 · Submit with AI saves only real fields, and its agent is saved · 2 · normal · yes: stored data shape
20. LB-339 · The server checks who is reading before it returns any request data · 1 · privacy · no (try the call on the test site first)
21. LB-340 · Send papers to be signed from a request, with DocuSign first · 2 · normal · no (big: split it)
22. LB-341 · Comments on a Playbook show an error on a failed read, not old threads · 1 · normal · yes, in part: the book needs a page first
23. LB-342 · The request page shows errors, not an empty documents tab · 1 · normal · no
24. LB-343 · The requester view says who is working on a request, Clavia too · 1 · normal · no
25. LB-344 · The requester view shows errors, not an empty list · 1 · normal · no
