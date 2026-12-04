---
id: dec.2026-11-27.the-word-file-holds-every-waiting-suggestion
kind: decision
title: The Word file shows every waiting suggestion as a tracked change, and the owner or a Legal Admin may settle them in Word
status: agreed
---

# The Word file shows every waiting suggestion as a tracked change, and the owner or a Legal Admin may settle them in Word

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
A template has one Word file. Does it show the suggestions waiting in Clavia, and may they be accepted or rejected in Word?

## 2. Choice

```decision
id: dec.2026-11-27.the-word-file-holds-every-waiting-suggestion
question: A template has one Word file. Does it show the suggestions waiting in Clavia, and may they be accepted or rejected in Word?
options: [the file shows every waiting suggestion as a tracked change; the owner or a Legal Admin may accept or reject in Word (Editors cannot), and it syncs back to Clavia | the file holds the draft without anyone's waiting suggestions, and suggestions are settled only in Clavia]
chosen: the file shows every waiting suggestion as a tracked change; the owner or a Legal Admin may accept or reject in Word (Editors cannot), and it syncs back to Clavia
reason: Hitansh Chandra in chat on 2026-11-27, picking the recommended answer, pm:request-2026-11-26-templates.md "the file shows every waiting suggestion as a tracked change; the owner or a Legal Admin may accept or reject in Word (Editors cannot), and it syncs back to Clavia."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds]
may_change_if: tracked changes made in Clavia read badly in Word
```

## 3. Why
Since later on 2026-11-27 its "(Editors cannot)" half ends: whatever Word lets a person do in the
file, an Editor's accept or reject included, counts (dec.2026-11-27.word-is-trusted-as-it-is). The
file still shows every waiting suggestion as a tracked change.

One-way: it decides who may settle a suggestion from where, a permission. It replaces the earlier answer that the shared file holds the draft without suggestions (q.legal-template-open-in-word-open-points).
