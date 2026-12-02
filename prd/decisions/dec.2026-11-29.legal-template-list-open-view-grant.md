---
id: dec.2026-11-29.legal-template-list-open-view-grant
kind: decision
title: The template object's open view stays as Intake's does, with only the list's read applying the test, until slice.legal-template-close-open-view closes it
status: agreed
---

# The template object's open view stays as Intake's does, with only the list's read applying the test, until slice.legal-template-close-open-view closes it

## 1. Question
Should this slice close the template object's open view, and how do the runs a Non-legal person starts keep reading? (q.legal-template-list-open-view-grant, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-open-view-grant
question: Should this slice close the template object's open view, and how do the runs a Non-legal person starts keep reading?
options: [close the open view on the template object in this slice, so a read sent straight to it shows a person only what legal-template.c.may-see lets them see, and let the template reads inside runs a Non-legal person starts (Legal Document Add from Create Request, Update Draft, Show Request) run as the app, skipping the permission filter for that read only, so her own submit still drafts from a Published template | close the open view in this slice and give those runs nothing special, accepting that a run started by a person who may not see a template reads nothing of it | keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read (findings F-2026-11-29-418796)]
chosen: keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read
reason: the person's answer on a card, pm:answers.md "keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read"
door: one-way
decided_by: person: Vinay Khatri, 2026-11-29
date: 2026-11-29
answers: [q.legal-template-list-open-view-grant]
changes: [legal-template.share~legal-template.l.shared-with, legal-template.share.k.runs-still-read-after-the-grant-narrows]
row_answer: keep
may_change_if: every reader of the template object has moved to a gated read and slice.legal-template-close-open-view closes the view
```

## 3. Why
Vinay Khatri answered on 2026-11-29, picking the recommended option. The object's open view stays as Intake's request object's does, and only the list's read applies who may see each template. The view is closed in slice.legal-template-close-open-view once every reader has moved to a gated read. Finding F-2026-11-29-418796 in prd-work/findings/part-3-templates.md records this, so it is not lost. No run is changed in this slice. The runs a Non-legal person starts (Legal Document Add from Create Request, Update Draft, Show Request) keep reading as they do today. The view is not narrowed here, so legal-template.share.k.runs-still-read-after-the-grant-narrows has nothing to change until that later slice. The ripple on legal-template.l.shared-with keeps its answer.
