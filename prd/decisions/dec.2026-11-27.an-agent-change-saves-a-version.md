---
id: dec.2026-11-27.an-agent-change-saves-a-version
kind: decision
title: Each change Clavia makes to a template saves a new numbered version, and Publish puts the latest in use
status: agreed
---

# Each change Clavia makes to a template saves a new numbered version, and Publish puts the latest in use

## 1. Question
The request wrote no version for Clavia's changes: everything went into the draft, and only Publish made a version (dec.2026-11-26.word-edits-go-into-the-draft). The PM then asked that every change by an agent be a new version too. How do Clavia's versions work beside Publish?

## 2. Choice

```decision
id: dec.2026-11-27.an-agent-change-saves-a-version
question: Apart from Publish, every change by an agent is to be a new version. Does each change Clavia makes save a numbered version, marked as made by Clavia, while Intake keeps the published version until Publish puts the latest version in use, and typing by hand and Word edits stay in the draft with no new number?
options: [each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number | only Publish makes a version, as the request wrote]
chosen: each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number
reason: Hitansh Chandra in chat on 2026-11-27, pm:request-2026-11-26-templates.md "apart from publish, every change by an agent would also be considered as a new version." and, picking the recommended answer, pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template-version.r.each-clavia-change-saves-a-version, legal-template-version.r.who-sees-a-clavia-version, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template-version.c.is-the-last-published, legal-template.r.every-change-goes-into-the-draft, legal-template.c.has-unpublished-changes, legal-template.r.the-version-cell, legal-template.r.the-version-detail, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, feat.templates-library.scope.versions, feat.template-edit-with-chat.scope.into-the-draft, legal-template.edit-with-chat-land-the-change~legal-template-version.l.template, legal-template.start-reworking-with-chat~legal-template-version.l.template, legal-template.take-a-new-version-from-a-file~legal-template-version.l.template]
may_change_if: Versions ▸ fills with Clavia's versions so that people cannot find the published ones, or a person's own changes must be kept as versions too
```

## 3. Why
One-way: it changes the stored history of a template. It replaces one part of dec.2026-11-26.word-edits-go-into-the-draft: there, only Publish made a version; now Clavia's changes do too, while Word changes still go into the draft with no number and the library folder stays. The same change for Playbooks was asked in the same answer, and is a separate change to the Playbooks part, not made here. What Publish does when changes by hand follow a version Clavia saved, whether an Editor's ask of Clavia saves one, Versions ▸'s words and Activity are two-way questions on the version's pages.
