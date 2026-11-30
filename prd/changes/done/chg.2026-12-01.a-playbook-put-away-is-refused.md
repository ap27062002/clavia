---
id: chg.2026-12-01.a-playbook-put-away-is-refused
kind: change
title: A run on a playbook put away between the pick and Run is refused in plain words, with no playbook key
status: open
---

# A run on a playbook put away between the pick and Run is refused in plain words, with no playbook key

## 1. Why
LB-1300 (automated QA run of 2026-11-28, case
qa.flow.request-doc-playbook-ask.playbook-archived-between-pick-and-run): a playbook put away after a
lawyer picked it was refused at Run, rightly, but in words that named its inside key ("Refused:
playbook playbook-rradb8 is archived, not live. Nothing was written."). The book said nothing about
this case. Harshal Kotti decided it for engineering on Atlas LB-1300 on 2026-11-29
(dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused): the run keeps stopping the way every
automation stops, and only its words change. The rule and its example are added to
legal-document.run-playbook.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-playbook-put-away-is-refused | added | part-4-requests/legal-document/run-playbook.md | the new rule: refused on the server, nothing written, the decided words with no playbook key |
| legal-document.run-playbook.x.the-playbook-is-put-away-before-run | added | part-4-requests/legal-document/run-playbook.md | its example |
| dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused | added | decisions/dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused.md | the engineering decision from Atlas LB-1300 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.a-playbook-put-away-is-refused
why: the book said nothing about a playbook put away between the pick and Run; engineering decided the words on Atlas LB-1300
bug: bug.a-playbook-put-away-shows-its-key
decisions: [dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused]
added: [legal-document.run-playbook.r.a-playbook-put-away-is-refused, legal-document.run-playbook.x.the-playbook-is-put-away-before-run, dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused]
changed: []
removed: []
```

The rows are written in full on their pages: the rule and the example in
part-4-requests/legal-document/run-playbook.md, sections 2 and 3, and the decision in its own page.
