---
id: dec.2026-11-10.every-version-stays-editable-when-saved
kind: decision
title: Every version stays editable once saved; Save version still adds the next version from the newest
status: agreed
---

# Every version stays editable once saved; Save version still adds the next version from the newest

## 1. Question
Once every version can change, is a version still frozen when saved, and what does Save version add (feat.every-version-editable.scope.saving)? This changes a decided rule, so it is a one-way door.

## 2. Choice

```decision
id: dec.2026-11-10.every-version-stays-editable-when-saved
question: Once every version can change, what does saving do?
options: [every version stays editable, and Save version still adds the next version from the newest (recommended); editing an older version saves the result as a new version]
chosen: every version stays editable, and Save version still adds the next version from the newest
reason: pm:answers.md "every version stays editable, and Save version still adds the next version from the newest"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.every-version-editable-saving]
changes: [feat.every-version-editable.scope.saving, legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version, legal-document.add.r.a-new-version-is-the-next-after-the-newest]
may_change_if: the PM answers question 2 in his own words with another choice
```

## 3. Why
Apoorva Ankit skipped question 2 in his reply on Atlas LB-542 (comment e_6af31a50fca19c09b4c26217). The asking comment, Sujal Aggarwal's e_6af318082a78505607d04675, said: anything you skip goes with the recommended option. So the recommended option is taken as his answer by default. These are not his own words; the answers.md row says so, and the may_change_if line is why this can be reopened. Save as Version was removed on 2026-11-03 (dec.2026-11-03.save-as-version-is-removed), so a version comes from an upload alone; the rules that carry this, written by chg.2026-11-10.every-version-editable (LB-561), are legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version and legal-document.add.r.a-new-version-is-the-next-after-the-newest. None of it is built yet.
