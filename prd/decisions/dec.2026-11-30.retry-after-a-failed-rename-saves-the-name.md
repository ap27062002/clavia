---
id: dec.2026-11-30.retry-after-a-failed-rename-saves-the-name
kind: decision
title: Retry after a failed rename in the header saves the name, and the header shows the stored one until it does
status: agreed
---

# Retry after a failed rename in the header saves the name, and the header shows the stored one until it does

## 1. Question
The header's rename failure line said "Couldn't rename this artifact. Try again." with Retry, and
pressing Retry sent nothing: the draft still held the name that failed, so the save had nothing new to
write, and the header went on showing that name while the records kept the old one. What do Retry and
the header do between the failure and the name landing?

## 2. Choice

```decision
id: dec.2026-11-30.retry-after-a-failed-rename-saves-the-name
question: After a rename typed in the header fails, what does Retry do and what name does the header show until it lands?
options: [Retry sends the rename again and stores the name, and until the save succeeds the header shows the stored name (recommended); Retry only re-shows the failure line, and the next edit anywhere on the playbook saves the name]
chosen: Retry sends the rename again and stores the name, and until the save succeeds the header shows the stored name
reason: engineering decided it on Atlas LB-1373 on 2026-11-30 (Harshal Kotti): "Retry must save the name. Keep the header words Couldn't rename this artifact. Try again., as the book gives them for the header." The failure line is a button that says what it does, and the header never shows a name the records do not hold.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.rename.r.a-failed-rename-says-so, obj-lb-playbook.rename.t.failed-header]
may_change_if: the PM wants the failed name kept on screen until the person tries again, or wants Retry to re-open the rename field instead of sending the name
```

## 3. Why
A rename that fails must not leave the header claiming a name the records do not hold: the header is the
playbook's name, and the playbook's name is what is stored. So the header goes back to the stored name
the moment the write fails, and it shows the new name only once the write has landed.

The failure line keeps the header's own words, "Couldn't rename this artifact. Try again.", which is the
row `obj-lb-playbook.rename.t.failed-header` and what the rule's own sentence gives for the header. The
word "artifact" there, where the dialog says "playbook" for the same failure, is recorded in the book as
a mismatch and is not this change's business.

Retry puts the name that was typed back in the draft — which is what marks it changed, so the save sends
the `rename` op — and saves again. Nothing else about the save changes: the same op, the same name, and
a failure shows the same line again with Retry.

Atlas LB-1373, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
