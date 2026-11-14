---
id: tasks.legal-comment-word-tags-and-deal-team
kind: tasks
slice: slice.legal-comment-word-tags-and-deal-team
change: chg.2026-11-14.word-tags-and-deal-team
status: draft
---

# Tasks: slice.legal-comment-word-tags-and-deal-team

| # | task | side | entity | rows | proof | state |
|---|---|---|---|---|---|---|
| 1 | Word Comments: keep `said` on each mention (n_parse, n_w4ypr) | backend | automation 6ae5dd923687116aedc93336 | legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows | backend/tests/word-comments-people (offline) | draft, not deployed (tests/word-comments-people/draft) |
| 2 | Word Comments: work out `word.mentionsOutside` against the deal team on every read; clear it when nobody is off the team (n_w4ypr) | backend | automation 6ae5dd923687116aedc93336 | legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them | test_word_tags_deal_team.py (offline) | draft, not deployed (tests/word-comments-people/draft) |
| 3 | List Comments (gated): take `word.mentionsOutside` off for a reader outside legal (n_n1s46) | backend | automation 6ae7293f2d67f044dba616d4 | legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | test_word_tags_deal_team.py (offline) | deployed on orbit UAT (v5) |
| 3b | Get Request: take `word.mentionsOutside` off for a reader outside legal (n_assemble, includeComments) | backend | automation 6adca357a9322f77ca4a339d | legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | test_word_tags_deal_team.py GetRequest (offline) | deployed on orbit UAT (v9) |
| 4 | App: read `said` and the list (adaptComment), draw `said` as the name (mentionParts) | frontend | app | legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows | app/src/clavia/intake/wordTags.test.ts | built |
| 5 | App: the "Tagged in Word" prompt on a thread (legal only), Add to deal team, Dismiss, and the Comments tab count | frontend | app | legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them, legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention | wordTags.test.ts; by hand on the test tenant | built |
| 6 | Tell the tagged person | both | n/a | legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told | none | scoped, waits for q.legal-comment-word-tag-tell-the-person |
| 7 | Deploy 1 to 3 after PR 605, link to the solution, prove on the test tenant | backend | both automations | all above | proofs to be written once the PM answers | not started (main session) |
