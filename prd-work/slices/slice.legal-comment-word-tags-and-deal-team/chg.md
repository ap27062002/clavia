---
id: chg.2026-11-14.word-tags-and-deal-team
kind: change
title: A Word tag of someone off the deal team asks legal to add them; Word mentions are drawn as written
slice: slice.legal-comment-word-tags-and-deal-team
status: open
---

# A Word tag of someone off the deal team asks legal to add them

## 1. Why
Vinay Khatri, 2026-11-14: "try scoping for the comment mention handle and deal team add popover and start working on those too"
(`prd-work/pm/request-2026-11-14-word-tags-and-deal-team.md`). In Phase 1 comments are written in Word only, so the app's
"Add to the deal team?" step is never reached, and a Word tag of someone off the deal team is stored silently.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them | added, unknown | part-4-requests/legal-comment/sync-comment.md | Word Comments lists who a tag leaves off the deal team; legal is asked on the thread, with Add to deal team and Dismiss |
| legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | added, unknown | part-4-requests/legal-comment/sync-comment.md | the gated read strips the list for a reader outside legal |
| legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention | added, unknown | part-4-requests/legal-comment/sync-comment.md | Dismiss hides it for this reader; the mention stays |
| legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told | added, unknown | part-4-requests/legal-comment/sync-comment.md | scoped only, not built |
| legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows | added, unknown | part-4-requests/legal-comment/sync-comment.md | a mention keeps Word's words (`said`), drawn as the name |
| q.legal-comment-word-tag-off-the-team-stored, q.legal-comment-word-tag-dismiss, q.legal-comment-word-tag-who-is-asked, q.legal-comment-word-tag-add-grants-the-request, q.legal-comment-word-tag-tell-the-person, q.legal-comment-word-tag-before-word-people-proven, q.legal-comment-word-mention-drawn-as-written | added, open | part-4-requests/legal-comment/sync-comment.md | the PM's questions |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.word-tags-and-deal-team
why: comments are written only in Word in Phase 1, so the app's deal-team step for a tag never runs
decisions: []
added: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them, legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team, legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention, legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told, legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows]
changed: []
removed: []
```
