---
id: dec.2026-11-26.owner-or-legal-admin-publishes
kind: decision
title: The owner or a Legal Admin publishes a template, with no approval, and three statuses replace the live switch
status: agreed
---

# The owner or a Legal Admin publishes a template, with no approval, and three statuses replace the live switch

## 1. Question
dec.2026-10-31.legal-template-is-the-library had a Legal Admin approve a template by making it live. The request has the owner or a Legal Admin publish, with versions and the statuses Draft, Published and Archived. Replace the old decision?

## 2. Choice

```decision
id: dec.2026-11-26.owner-or-legal-admin-publishes
question: dec.2026-10-31.legal-template-is-the-library had a Legal Admin approve a template by making it live. The request has the owner or a Legal Admin publish, with versions and the statuses Draft, Published and Archived. Replace the old decision?
options: [replace it: the owner or a Legal Admin publishes, with no approval in this version; Draft, Published and Archived and versions replace the live switch | keep it: a Legal Admin makes a template live, and the screens follow]
chosen: replace it: the owner or a Legal Admin publishes, with no approval in this version; Draft, Published and Archived and versions replace the live switch
reason: Hitansh Chandra answered in chat on 2026-11-26, pm:request-2026-11-26-templates.md "Replace both (Recommended)", read in the same line as pm:request-2026-11-26-templates.md "the owner or a Legal Admin publishes, with no approval in this version" and pm:request-2026-11-26-templates.md "Draft / Published / Archived and versions replace the live switch".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-26
replaces: [dec.2026-10-31.legal-template-is-the-library]
answers: [q.legal-template-who-writes-one]
changes: [feat.templates-library.scope.live-is-the-only-filter, feat.templates-library.scope.statuses, feat.templates-library.scope.who-writes-one, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.who-may, legal-template-version.publish.t.publish-v1-box, legal-template-version.publish.t.published, legal-template-version.publish.t.replace-box, legal-template-version.publish~legal-request.l.templates, legal-template-version.publish~legal-template-version.l.template, legal-template.archive.r.who-may, legal-template.conflict.screens-read-another-store, legal-template.delete.r.who-may, legal-template.f.live, legal-template.f.status, legal-template.r.three-statuses, legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.t.band, legal-template.restore.r.who-may, legal-template.s.archived, legal-template.s.draft, legal-template.s.live, legal-template.s.not-live, legal-template.s.published, legal-template.update.r.who-may]
may_change_if: the approval flow of section 15 is built, when owners who are not Legal Admins send a template for approval and the In Approval status returns (feat.templates-library.scope.approval-flow)
```

## 3. Why
One-way: it changes who may put wording in use, and the stored shape (a status and published versions in place of the `live` flag). What still stands of dec.2026-10-31.legal-template-is-the-library is its first half: the stored object is the library and the browser list goes. Its approval half, a Legal Admin making a template live, ends here.
