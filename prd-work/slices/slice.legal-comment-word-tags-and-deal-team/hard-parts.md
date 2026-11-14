---
id: hard-parts.legal-comment-word-tags-and-deal-team
kind: hard-parts
slice: slice.legal-comment-word-tags-and-deal-team
status: draft
---

# Hard parts: slice.legal-comment-word-tags-and-deal-team

| id | what is hard | how this slice handles it |
|---|---|---|
| hp.no-schema-change | storing the list must not change the stored data shape | it lives under `word`, which already takes any key (`additionalProperties: true` on legal_comment.word) |
| hp.stale-list | the stored list is only as fresh as the last read of the Word file | the app checks it again against the deal team as it is now, so an add shows at once; the next read rewrites the stored list |
| hp.privacy | a reader outside legal who is mentioned gets the whole stored row | the gated read's non-legal step takes `word.mentionsOutside` off; the app also draws the prompt for legal only |
| hp.depends-on-605 | the list exists only when Word mentions are matched (PR 605) | the PR is stacked on 605 and its automation steps deploy with or after 605 (q.legal-comment-word-tag-before-word-people-proven) |
| hp.dismiss-is-per-browser | no write path exists for a shared Dismiss while comment writing is off | Dismiss is kept in the browser; a shared Dismiss waits for q.legal-comment-word-tag-dismiss |
