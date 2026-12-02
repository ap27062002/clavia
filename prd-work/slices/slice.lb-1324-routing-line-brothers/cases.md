---
id: cases.lb-1324-routing-line-brothers
kind: cases
slice: slice.lb-1324-routing-line-brothers
change: chg.2026-12-01.lb-1324-routing-line-brothers
status: done
---

# Cases: slice.lb-1324-routing-line-brothers

Fixture on QA, "QA test only - LB-1324 brothers R1 requester read" (RQ-91324, e_6b0df39ed35a2d505df3aab7),
raised by 19752 (no Legal side role, no Admin role), assigned to hk2 (531623, Legal side and Admin). Lines
L1 submit (19752), L2 legal reply marked for the requester, L3 internal note naming 19752, L4 internal note
naming nobody, L5 19752's reply under L3 (internal, replyTo), L6 routing line by Clavia for 19752, L7 routing
line with 19752 as writer, L8 internal Clavia note for 19752 naming nobody, L9 19752's own field line (no
mark), L10 19752's reply under L2 (marked false).

| id | case | answer | where |
|---|---|---|---|
| c.gr-requester | Get Request, the person who asked | L1 L2 L3 L5 L9 L10; no L4 L6 L7 L8 (before: L6 L7 L8 sent) | v42 run 6b0df3bc3f3b26613f92d90d (before); v43 test 6b0df40e3f3b26613f92e305, 6b0df60a3f3b26613f930f5f; deployed 6b0df8693f3b26613f933f8e |
| c.gr-real-routing | Get Request on RQ-2799, real routing line by Clavia for 19752 | no routing line (before: "could not route this request", internal) | deployed v41 6b0df4aa3f3b26613f92f16f (before); v43 test 6b0df4893f3b26613f92ede1; deployed v43 6b0df8f33f3b26613f934b0e |
| c.gr-old-routing | Get Request on RQ-2749, routing line with 19752 as writer | no routing line | v43 test 6b0df4903f3b26613f92ee84 |
| c.gr-legal | Get Request as a legal reader (hk2, through Clavia's get_request on screen) | all ten lines, L6 L7 L8 included | deployed v43 run 6b0df94fbd719918f3b77a15 |
| c.gr-not-found | an id that does not exist; no id; a draft request the reader is only on the deal team of | Request not found, as before | v43 tests 6b0df4983f3b26613f92efd0, 6b0df49b3f3b26613f92f019, 6b0df4973f3b26613f92efb5 |
| c.bt-requester | Before Turn first-turn brief for the person who asked | today: lists L8, both routing lines; with the change: L10 L9 only | v148 test 6b0df6b03f3b26613f931bd3 (before); change not saved: QA's compiler refuses Before Turn (hp.bt-compiler) |
| c.bt-legal | Before Turn brief for a legal reader | whole: L10 L9 L8 L7 L6 | deployed v148 run 6b0df67abd719918f3b7799f (hk2 on screen); unchanged |
| c.bt-later-turn | Before Turn's later-turn note (n_note) | same test as the brief | written, not saved (hp.bt-compiler) |
| c.part-way | people part way through | none: a read holds nobody | n/a |
| c.history | history | a read writes none | n/a |
