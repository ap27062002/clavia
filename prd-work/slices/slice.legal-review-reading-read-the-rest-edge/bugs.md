---
id: bugs.legal-review-reading-read-the-rest-edge
slice: slice.legal-review-reading-read-the-rest-edge
---

# Bugs found during slice.legal-review-reading-read-the-rest-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.no-read-the-other-n | S1 | A reading that was stopped offers nothing more: its row reads Stopped after N of M with the bar, no Read the other N is drawn, and no function starts, queues or resumes the rest of a stopped reading; no stored reading records that a rest is already being read or read, and nothing works out what a stopped reading left (Atlas LB-1894) | fe:data/reviewTables.ts "if (running) return { ...running }" | code | book is right: legal-review-reading.read-the-rest | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's own, not a person's report, so the line already caught this itself
(`bugs.py` "a bug the line caught itself starts no hunt"). The one brother found by reading: the stopped reading's
row was built for LB-1989 with Stop alone, and the read-the-rest action of the same page is the only control the
book offers from that row; nothing else in `app/src` draws a control for an action the book marks `no-code-yet`.
