---
id: scope.legal-comment-word-tags-and-deal-team
kind: scope
slice: slice.legal-comment-word-tags-and-deal-team
status: draft
---

# Scope: Word tags and the "Add to deal team?" prompt

Request: "try scoping for the comment mention handle and deal team add popover and start working on those too"
(Vinay Khatri, 2026-11-14). Needs PR 605 (Word people matched to app users) deployed first.

## (a) A Word tag of someone on the deal team reaches their Messages

Path, end to end, with PR 605:

1. Word's file is read (Legal Document | Add step 7, or Editor Sync then SharePoint op sync) by
   `Legal Document | Word Comments`. `n_parse` reads each @mention (picker: a mailto link; typed: `@Name`).
2. `n_w4ypr` matches it to one app user (email, exact full name, or a first name only one of the request's own
   people has) and stores `mentions: [{userId, name, said}]`. `said` (new here) is the words Word shows.
3. `Legal Intake | List Comments (gated)` gives a reader outside legal the threads whose `mentions.userId` is
   theirs (`n_9x041`), if they are the person who asked or on the deal team.
4. The requester view's Messages list (`RequesterPortal.tsx`) draws those threads with `CommentCard`; the
   request page's Comments tab draws every thread for legal. Both draw the words through `mentionParts`.

Fixed here: a typed "@Riya" matched to Riya Sen, or a picker mention whose words are not "@" + the app's full
name, was drawn as plain words. `mentionParts` now also draws a mention's `said` as the name.

## (b) A Word tag of someone off the deal team asks legal to add them (built)

- Word Comments `n_w4ypr` works out the deal team (submitter, assignee, stakeholders; by user id, or email for a
  stakeholder saved by email only, the same as the app's `outsideDealTeam`) and stores
  `word.mentionsOutside: [{userId, name}]` on a new thread, and again on every read of the file for a stored one
  (written only when it changed; removed when empty). `word` takes any key, so the object is unchanged.
- List Comments (gated) `n_n1s46` (readers outside legal) takes `word.mentionsOutside` off.
- The app (`wordTagPrompt.tsx`): on each such thread in the read-only Comments tab, legal sees "Tagged in Word:
  <name> is not on the deal team, so they cannot read this thread yet." with **Add to deal team** (the
  Change Deal Team add the Deal Team tab and the composer use; on success the prompt goes at once because the list
  is checked against the deal team as it is now) and **Dismiss** (hides it for this reader in this browser; the
  mention stays and the person still cannot read until added). The Comments tab shows a count of such threads.
  Nobody outside legal sees it. It works with COMMENT_WRITING and SIDE_PANE off.

## (c) Telling the tagged person (scoped, not built)

| way | what | effort | needs |
|---|---|---|---|
| in-app line | Word Comments writes a legal_activity line per newly matched mention of someone who may read it ("Ana tagged you in a comment on NDA v2"), shown in their Messages list. `n_w4ypr` already returns `acts`, which `n_rLog` writes | about 1 day with proofs | q.legal-comment-word-tag-tell-the-person; no comment words in the line |
| email | Legal Email sends "You were tagged on RQ-…", with a link | 2 to 3 days | the same question, and whether the email may quote the comment (privacy) |
| Teams | a Teams message | 3 to 5 days | a Teams connection on the tenant |

Also owed by LB-42: the note box's tags tell nobody either (pm:answers.md "the name is stored, and the person named is told").

## PM questions

q.legal-comment-word-tag-off-the-team-stored, q.legal-comment-word-tag-dismiss, q.legal-comment-word-tag-who-is-asked,
q.legal-comment-word-tag-add-grants-the-request, q.legal-comment-word-tag-tell-the-person,
q.legal-comment-word-tag-before-word-people-proven, q.legal-comment-word-mention-drawn-as-written.
