---
id: dec.2026-11-14.word-people-are-app-users
kind: decision
title: A Word comment's author and @mentions are the app users they match, not outside people
status: agreed
---

# A Word comment's author and @mentions are the app users they match, not outside people

## 1. Question
Since 2026-11-02 every comment read in from a Word file came in with its author marked as an outside
person, app users' included, because the search for the app's users that `Legal Document | Word
Comments` makes found nobody inside a run (f.2026-11-14-word-comment-people-matched-nobody). The same
search feeds the @mention matcher, and people outside legal read only the threads that name them
(legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned). Asked on Atlas LB-506 before the
Monday release.

## 2. Choice

```decision
id: dec.2026-11-14.word-people-are-app-users
question: Should a Word comment's author and @mentions be matched to the app users they are, checked and fixed before Monday?
options: [yes: match a Word author and a Word @mention to the app user they are, and fix it before Monday (recommended); no: leave Word authors marked as outside people for now]
chosen: yes: match a Word author and a Word @mention to the app user they are, and fix it before Monday
reason: pm:answers.md "no marking , yes"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-people-are-app-users]
changes: [legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user, legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches]
may_change_if: a Word @mention or author is matched to the wrong person, which would let that person read or change a thread that is not theirs
```

## 3. Why
**Her words.** "no marking , yes": a Word author who is an app user is not marked as an outside
person, and yes, the @mention matching is checked and fixed before Monday.

**What her answer settles, and no more.** A Word author who is an app user is not marked as an outside
person, and a Word @mention is matched to the app user it names, fixed before Monday. How a person is
matched stays with the rules already decided (dec.2026-11-01.word-author-exact-name-matching-allowed: an
email exactly one app user has, else an exact unique full name, never a first name or initials).

**What the developers chose inside it, recorded for the PM.** The candidates are the app's users a name
search finds plus the request's own people (submitter, deal team, assignee). A mention with a picker email
is matched by that email alone; a typed one-word "@First" only within the request's own people
(f.2026-11-14-word-mention-first-name-scope). Each narrows a match; none widens who may read a thread.

**Not settled here, open as one-way doors:** whether threads stored before the fix are matched again on
their next read, adding mentions and never taking one out (q.legal-comment-word-rematch-stored-threads;
the step ships with it off), and whether an author whose email no app user has is kept outside rather
than matched by name (q.legal-comment-word-author-unknown-email; the step keeps them outside meanwhile).

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
