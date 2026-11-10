---
id: dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable
kind: decision
title: Until every version is editable, Apply is off on an older version, with the page's older-version line, and nothing is written
status: agreed
---

# Until every version is editable, Apply is off on an older version, with the page's older-version line, and nothing is written

## 1. Question
Apoorva Ankit asked for every version of a document to be editable, with all the actions of the latest version (prd-work/pm/request-2026-11-10-every-version-editable.md); Sujal Aggarwal ruled it a feature of its own (feat.every-version-editable). Until it is built, a document has one editable doc, the newest version's, and an older version is shown read only (legal-document.edit-in-place.r.a-read-only-document-says-why). The book asked what Apply on a playbook or Ask Clavia card does while an older version is on show, until then.

## 2. Choice

```decision
id: dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable
question: Until every version is editable, what does Apply on a card do while an older version of the document is on show?
options: [an apply writes the live document, the newest version, at the same clause, as typing does today, and the older version stays as it was saved (recommended); Apply is off on an older version, with the page's older-version line, and nothing is written, until every version is editable]
chosen: Apply is off on an older version, with the page's older-version line, and nothing is written, until every version is editable
reason: pm:answers.md "Apply is off on an older version, with the page's line"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-older-version-until-every-version-editable]
changes: [legal-document.apply-suggestion.r.an-older-version-takes-an-apply]
may_change_if: every version is editable (feat.every-version-editable is built), when Apply works on the version on show
```

## 3. Why
Apoorva Ankit answered "0B" on Atlas LB-542 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), the second option, not the recommended one. It replaces the older-version half of dec.2026-11-10.apply-only-on-older-versions ("only the older versions" still took an apply): now no document that cannot be typed into takes an apply. The reason on the cards is the line the document pane already draws on an older version (legal-document.edit-in-place.r.a-read-only-document-says-why), and Back to v<n> (screen.request-page.back-to-latest) turns Apply on again. In the same reply he answered that, once every version is editable, a run, Apply and Undo work on the version on show (q.every-version-editable-playbook-and-ask, "9 A"); that is the later feature, not today's rule.

**Replaced.** dec.2026-11-10.the-side-pane-works-on-the-version-on-show replaces this decision once every version is editable (feat.every-version-editable, chg.2026-11-10.every-version-editable): a run, Apply and Undo work on the version on show, and Apply stays off only on an older version stored before then. The rule this decision changed was renamed then, from legal-document.apply-suggestion.r.an-older-version-takes-an-apply to legal-document.apply-suggestion.r.apply-works-on-the-version-on-show. This page stays as the record of the interim rule, which is what the code does until the feature is built.
