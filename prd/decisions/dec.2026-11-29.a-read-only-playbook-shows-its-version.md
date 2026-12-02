---
id: dec.2026-11-29.a-read-only-playbook-shows-its-version
kind: decision
title: A read-only playbook marks the version it is reading in its header, and the list counts that version's clauses
status: agreed
---

# A read-only playbook marks the version it is reading in its header, and the list counts that version's clauses

## 1. Question
Atlas LB-1277, filed from the QA run of 2026-11-28 (case
qa.flow.playbooks-list.open-anothers-published-row-shows-published): a lawyer who is not the owner
opens a colleague's published playbook from the Playbooks list. The list's Version column names a
version, and the open playbook names none at all, so the reader cannot tell which version they are
reading. The same run read the row's Clauses figure against the playbook they were shown and could
not tell which clauses it counted. The book said nothing about either: the canvas rule on opening a
playbook said which version a person is shown and never that the canvas says so on screen, and the
list's figures rule said a row shows its clause count without saying whose clauses those are when
the row is not the reader's own.

## 2. Choice

```decision
id: dec.2026-11-29.a-read-only-playbook-shows-its-version
question: What does a playbook opened read-only show about the version it is reading, and which clauses does the Playbooks list count for a person who is not the playbook's owner?
options: [the read-only canvas marks the version being read in its header as v<n>, the same number the list's Version column shows for that playbook, and the list counts the clauses of the published version that person may open (recommended) | the read-only canvas shows no version mark, and the list counts every clause row of the playbook however many versions it has]
chosen: the read-only canvas marks the version being read in its header as v<n>, the same number the list's Version column shows for that playbook, and the list counts the clauses of the published version that person may open
reason: Harshal Kotti decided this for engineering on 2026-11-29, on Atlas LB-1277: a reader who is not the owner is shown the published version, so that version's number belongs on the canvas's own header and the list's Clauses figure has to count that same version's clauses, or the two screens tell the reader two different things about one playbook. The list already names the published version in its Version column (obj-lb-playbook.r.the-list-figures), so the canvas follows the list rather than the other way round. A playbook with nothing published is shown as the live draft to anyone let in, so the draft's own clauses are what that person sees and what the list counts
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [canvas.open-playbook.r.always-starts-at-the-latest-version, canvas.open-playbook.t.playbook-chat-shortcut, canvas.set-version.r.an-older-version-is-read-only, canvas.set-version.t.version-row, canvas.set-version~canvas.l.playbook, obj-lb-playbook.r.the-list-figures]
may_change_if: the PM asks for the mark to read the latest version number instead of the version being read, or for the list to count every clause row of the playbook whoever is reading it
```

## 3. Why
Neither half is a one-way door. The mark shows a version number the person may already open — the
published version is exactly what they are reading — and the Clauses figure counts the clauses of
that same version, so nothing new is shown to anybody. No record is written, nothing is sent to
anyone, no field or stored shape changes, and no permission moves. Either half can be swapped back
by a code change with nothing lost, which is why engineering could decide it.
