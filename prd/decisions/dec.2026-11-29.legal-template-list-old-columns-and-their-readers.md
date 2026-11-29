---
id: dec.2026-11-29.legal-template-list-old-columns-and-their-readers
kind: decision
title: The old columns live, kind, requestType and version stay stored beside the new ones, live in step with Published, until each reader moves in a slice of its own
status: agreed
---

# The old columns live, kind, requestType and version stay stored beside the new ones, live in step with Published, until each reader moves in a slice of its own

## 1. Question
What happens to the old columns live, kind, requestType and version, and to the nine automations that read them, when the status, type and version rows land? (q.legal-template-list-old-columns-and-their-readers, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-old-columns-and-their-readers
question: What happens to the old columns live, kind, requestType and version, and to the nine automations that read them, when the status, type and version rows land?
options: [keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves | move all nine readers to the status, the type and the version rows in this slice and drop the old columns in the same release | drop the old columns in this slice and let each reader be fixed in its own slice, so the Slack form, the agent and the standard pick offer nothing until then]
chosen: keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves
reason: the person's answer on a card, pm:answers.md "keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves"
door: one-way
decided_by: person: Vinay Khatri, 2026-11-29
date: 2026-11-29
answers: [q.legal-template-list-old-columns-and-their-readers]
changes: [legal-template.f.live, legal-template.f.kind, legal-template.f.request-type, legal-template.f.version, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, legal-template-version.publish.k.slack-request-type, legal-template.archive.k.request-card-names-an-archived-template, legal-template-version.publish.k.agent-list-templates-shape, legal-template.make-a-draft.k.request-form-hands-on-the-key]
row_answer: keep
may_change_if: the last reader has moved to the status, the type and the version rows in slice.intake-template-readers-read-status, and the PM team drops the old columns
```

## 3. Why
Vinay Khatri answered on 2026-11-29, picking the recommended option. The four old columns stay stored as they are beside the new status, type and version rows, and live is on exactly when the status is Published, so the six automations that fetch only live rows, the standard pick by fixed keys, the Slack form's typing by requestType, the agent's list_templates row shape and the New Request picker all keep working unchanged and offer what the list shows as Published. Each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status). Until then every writer of the status (legal-template-version.publish, legal-template.archive, legal-template.restore, and the one-off move of the stored rows) writes live in the same write. The columns go only after the last reader moves.

The four field rows change from "removed" to "kept until the last reader moves": legal-template.f.live, legal-template.f.kind, legal-template.f.request-type and legal-template.f.version. The answer binds the writers of the status to live only; kind, requestType and version stay as they are stored. No rule's sentence changes, so there is no rule_text. The six case rows keep their answer, keep.
