---
id: chg.2026-11-30.lb-1373-retry-saves-the-renamed-header
kind: change
title: Retry after a failed header rename writes the rename once more, and the header shows the name the records hold until it lands
slice: slice.lb-1373-retry-saves-the-renamed-header
status: open
---

# Retry after a failed header rename writes the rename once more, and the header shows the name the records hold until it lands

## 1. Why
The automated QA run of 2026-11-28 found that a name typed in the playbook header's title menu, whose
write failed, left the header showing the new name while the records still held the old one, and that
pressing Retry on "Couldn't rename this artifact. Try again." did nothing at all (Atlas LB-1373, case
qa.ui.playbooks-build.header-rename-fails). Engineering decided the change on 2026-11-30 (Harshal
Kotti, pm:engineering-2026-11-30-lb-1373.md "Keep the header words"), carried by
dec.2026-11-30.retry-after-a-failed-rename-saves-the-name: Retry writes the rename once more so the new
name lands, and until that write lands the header shows the name the records hold. The rule's own words
for the header's failure line stay exactly as they are; the code follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.rename.r.a-failed-rename-says-so | changed | part-2-playbooks/obj-lb-playbook/rename.md | the rule now says what a failed rename does to the header and to Retry: the header shows the name the records hold, not the one that failed, until a write lands, and pressing Retry writes the rename once more so the new name lands; the rule names dec.2026-11-30.retry-after-a-failed-rename-saves-the-name and quotes the engineering answer; why: rule-differs:obj-lb-playbook.rename.r.a-failed-rename-says-so.lb-1373, rule-differs:obj-lb-playbook.rename.t.failed-header.lb-1373, d.01, d.02, t.02, t.03 |

The rule's proof row (proof.retry-after-a-failed-rename-saves-the-name) and the decision that carries
the answer (dec.2026-11-30.retry-after-a-failed-rename-saves-the-name) are written into the book with
this change, not by a later write-prd step, so they are not rows of this note.

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1373-retry-saves-the-renamed-header
why: a failed header rename left the header showing a name the records did not hold, and Retry did nothing; engineering decided on LB-1373 that Retry writes the rename once more and the header shows the name the records hold until it lands
decisions: [dec.2026-11-30.retry-after-a-failed-rename-saves-the-name]
added: []
changed: [obj-lb-playbook.rename.r.a-failed-rename-says-so]
removed: []
```

### part-2-playbooks/obj-lb-playbook/rename.md, 2. Rules

#### obj-lb-playbook.rename.r.a-failed-rename-says-so · A rename that fails keeps the old name and says so
**If** the rename write fails, **then the system shall** keep the stored name and say "Couldn't rename this playbook. Try again." in the dialog, or "Couldn't rename this artifact. Try again." with Retry in the header; in the header it **shall** show the name the records hold, not the one that failed, until a save succeeds, and **when** Retry is pressed it **shall** write the rename once more so the new name lands (dec.2026-11-30.retry-after-a-failed-rename-saves-the-name).
