---
slice: slice.legal-comment-word-people-are-app-users
kind: today
from: both
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: today-reader-lb506
made_at: 2026-11-14T12:00:00Z
status: draft
slice_kind: bug
---

# Today: Word comment authors come in as outside people, and Word @mentions name nobody

The code was read on origin/main 6c7d6811, in the export of `Legal Document | Word Comments`
(6ae5dd923687116aedc93336, saved v25, the deployed one).

## 1. The ask
> Comments written in Word come in with their authors marked as outside people. We have not checked that a person
> named with @ in Word is matched to the right app user. This matters because people outside legal only see threads
> that name them. Check and fix before Monday? Recommended: yes.

Atlas LB-506. Apoorva Ankit answered: "no marking , yes" (q.legal-comment-word-people-are-app-users).

## 2. What the code does
- Upload: `Legal Document | Add` step 7 reads a .docx's Word comments into threads by calling Word Comments `op: read`
  (backend/docs/automations/legal-document-add.md "reads its Word comments into threads"). The live Word file's sync
  calls the same op.
- `n_parse` (Python) reads each comment's `w:author`, its email from `word/people.xml` (`w15:presenceInfo w15:userId`,
  "S::<email>::<id>"), and its mentions: a `w:hyperlink` to `mailto:` in comments.xml.rels, else a typed `@Name`.
- `n_jbqw0` and `n_g67ih` search the platform users by `contactDetails.email` IN and `lcName` REGEX under the app's id,
  continue on error. Inside a run this answers nobody (lb-document-word-comments.md "Every Word comment since
  2026-11-02 is External, app users' included").
- `n_w4ypr` matches by email, then exact unique full name, against that empty list: every author is
  `{name, external: true}` and every mention list is empty.
- `Legal Intake | List Comments (gated)` shows someone outside legal only threads whose `mentions` hold their id
  (`properties_mentions_userId`), so a Word @mention of them never reaches them.

## 3. Bug class
Code error: the book's rules (legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name and
r.no-clavia-account-is-tagged-external) were right; the candidate search returned nobody. The book missed it because
no proof row ran a Word file by an app user against the deployed step (the test rows' note says "Proved by code
read, not by a row"); see f.2026-11-14-word-comment-people-matched-nobody.
