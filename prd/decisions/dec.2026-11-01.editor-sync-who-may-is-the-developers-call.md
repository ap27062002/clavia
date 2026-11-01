---
id: dec.2026-11-01.editor-sync-who-may-is-the-developers-call
kind: decision
title: Who may start the Word/SharePoint sync and read it is the developers' call
status: agreed
---

# Who may start the Word/SharePoint sync and read it is the developers' call

## 1. Question
legal-comment.sync-comment's own `who_may` names only `actor.editor-connector` (a webhook or
timer), but `f.editor-sync-who-may-has-no-platform-caller` in `prd-work/findings.md` records that
the real calls run under a person's own session: `Legal Document | Add` calls `Legal Document |
Word Comments`' read op under the uploader, and `Legal Intake | Change Comment` calls `Legal
Document | SharePoint`'s push op under whoever replied to or resolved a synced thread — even
someone only mentioned in it, not legal. Should `who_may` widen to name that person, with the
automation itself testing them, or stay as it is?

## 2. Choice

```decision
id: dec.2026-11-01.editor-sync-who-may-is-the-developers-call
question: Should sync and read widen who_may to the person whose own action triggers them, tested by the automation?
options: [widen who_may and test the caller the same way other document actions do (recommended); keep who_may as actor.editor-connector only, and leave the person-triggered calls unmodeled; leave it for devs]
chosen: leave it for devs
reason: pm:answers.md:181 "leave it for devs"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-document-editor-sync-who-may]
changes: [q.legal-document-editor-sync-who-may, legal-comment.sync-comment.k.who-may]
may_change_if: a concrete authorization gap is found through this path — someone reading or syncing a document they should not reach — at which point this is asked again with that case in hand
```

## 3. Why

**Not the recommended option, and deliberately left to whoever writes the test.** The same way
[legal-document.open-in-editor](../part-4-requests/legal-document/open-in-editor.md)'s
folder-made-then-file-fails question was left to whoever writes the real two-step write to record
from its own behaviour, this book asserts no test here: whether to gate on legal, on the deal team,
or on something narrower is for whoever closes `f.editor-sync-who-may-has-no-platform-caller` to
decide from the shapes those calls actually need to support (a mentioned non-legal replier among
them).

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
