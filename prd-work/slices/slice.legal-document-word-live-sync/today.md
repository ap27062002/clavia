---
slice: slice.legal-document-word-live-sync
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-433-535-line
made_at: 2026-11-10T19:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-10.lb-535-lb-433-word-live-sync
skill_version: git:none files:e3b0c442
---

# Today: with the Clavia pane open in Word, Word and the request page meet in seconds

The code below is the PR branch `lb-433-535-word-addin-live-sync` (PR #452) at 2640b86b. The book rows came in first
through write-prd's way for a feature (chg.2026-11-10.lb-535-lb-433-word-live-sync), from the PM's words in
prd-work/pm/request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md. The inventory is from 2026-11-02 and does not list
the two new automations (`Legal Document | Sync Now`, `Legal Document | Word Add-in`) or `app/src/word/live`; the reader
added them by hand.

## 1. The ask
> make it even less than 10s

> these sync time is still very high make it less than 10 s

Seeds given to find_touched.py: legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open, legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name, legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row the seeds reach (changes a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (thing of a seed); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.c.mine | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.history.activity-line | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (history rule of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.keep.with-request | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (keep rule of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.l.assignee | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.l.author | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (points at legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.l.mentions | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.l.reply-author | part-4-requests/legal-comment/00-about.md | reads | Clavia keeps the true reply author; Word shows the Word user | t.15 |
| legal-comment.l.request | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.s.open | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.s.removed | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.s.replied | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.s.resolved | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (row of legal-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (changes a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.k.copy | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.k.outside | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.k.same-time | part-4-requests/legal-comment/sync-comment.md | reads | a comment change on both sides in one round | t.08 |
| legal-comment.sync-comment.k.time | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.k.who-may | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.a-reopen-while-open-in-word | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait | part-4-requests/legal-comment/sync-comment.md | reads | keeps its words: the page cannot tell whether the pane is open (decision page) | t.09 |
| legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.no-clavia-account-is-tagged-external | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways | part-4-requests/legal-comment/sync-comment.md | changes | the same book change added one sentence pointing at the pane's timing; the old timing stands with the pane closed | t.08 |
| legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | part-4-requests/legal-comment/sync-comment.md | changes | seed; the comments half of the PR, added by the same book change; text kept | t.08, t.09, t.10, t.16 |
| legal-comment.sync-comment~kind.legal-comment-origin.in-google | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment~kind.legal-comment-origin.in-word | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-comment.sync-comment~legal-comment.l.request | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (row of legal-comment.sync-comment); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (thing of a seed); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (changes a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (seed action); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.call-fails | part-4-requests/legal-document/edit-in-place.md | reads | a failed round backs off; a failed ask never stops the page's read | t.14 |
| legal-document.edit-in-place.k.changed-while-open | part-4-requests/legal-document/edit-in-place.md | reads | Word's typing is sent before the page's changes are written over it | t.03 |
| legal-document.edit-in-place.k.copy | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.deleted-link | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.empty-input | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.input-while-busy | part-4-requests/legal-document/edit-in-place.md | reads | one call at a time; a busy apply is sent again a second later | t.16 |
| legal-document.edit-in-place.k.outside | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.same-time | part-4-requests/legal-document/edit-in-place.md | reads | Word and the page typing at once: the cursor's paragraph is not written | t.04 |
| legal-document.edit-in-place.k.time | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.too-many | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.k.who-may | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.a-clash-asks-whose-words-stay | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.a-failed-read-or-save-says-why | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it | part-4-requests/legal-document/edit-in-place.md | reads | a paragraph both sides changed still crosses at the old timing (book note under the new rule) | t.05 |
| legal-document.edit-in-place.r.a-read-only-document-says-why | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.compare-with-edits | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.each-save-records-its-editor | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.names-on-paragraphs | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | part-4-requests/legal-document/edit-in-place.md | reads | the page's own 5 s read; while Word is live it runs every 2 s after the Sync Now ask | t.11 |
| legal-document.edit-in-place.r.paragraphs-and-headings-only | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.restart-approval-after-a-closed-tab | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | part-4-requests/legal-document/edit-in-place.md | changes | seed; the page's half of the PR, added by the same book change; text kept | t.11, t.12, t.13, t.14 |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.typing-makes-no-version | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | part-4-requests/legal-document/edit-in-place.md | changes | seed; unknown, waits on q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name; its text describes what the code does today | t.07, t.15 |
| legal-document.edit-in-place.r.who-may | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | part-4-requests/legal-document/edit-in-place.md | changes | seed; the rule this PR builds, added by chg.2026-11-10.lb-535-lb-433-word-live-sync; its text is kept and the code follows it | t.01, t.02, t.03, t.04, t.05, t.06 |
| legal-document.edit-in-place.r.word-and-the-page-edit-at-once | part-4-requests/legal-document/edit-in-place.md | reads | Word and the page editing at once is what the pane makes fast; its own text is unchanged | t.01 |
| legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.clash | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.edited-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.lost | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.names | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.read-only | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.restart-approval | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.save-line | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place.t.word-clash | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place~legal-activity.l.request | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.edit-in-place~legal-document.l.artifact | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (history rule of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (keep rule of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (changes a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (ripple on a link to legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | a row the seeds reach (points at legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | a row the seeds reach (points at legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | a row the seeds reach (points at legal-document); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| screen.request-page.comment-status | screens/part-4-requests.md | reads | the comments pane whose resolve, reply and reopen the pane carries to Word | t.09 |
| screen.request-page.live-doc | screens/part-4-requests.md | reads | the editable page that reads Word's words; wordLive is set from its row | t.12 |
| screen.request-page.live-doc-clash | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| screen.request-page.live-doc-names | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| screen.request-page.live-doc-toolbar | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| screen.request-page.live-doc-word-clash | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |
| screen.request-page.restart-approval-prompt | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the live sync does not change it | n/a: the pane and the page's 2 s ask leave this row as it is |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | yes | the Sync Now automation: one sync of a document at a time; a call under 1500 ms after the last is busy |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | yes | the Word Add-in automation: find, apply, changes, comments; puts the author's name in front of a comment Word gets |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | the round: asks Sync Now while Word is live, then reads what changed |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | passes wordLive from the document row's Word line |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_comment; the live sync neither reads nor changes it |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_comment; the live sync neither reads nor changes it |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the live sync neither reads nor changes it |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names table legal_document; the live sync neither reads nor changes it |
| fe:data/liveSync.ts | n/a | n/a | yes | the page's round timings: 5 s, 2 s while Word is live, back-off to a minute |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names table legal_comment; the live sync neither reads nor changes it |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; the live sync neither reads nor changes it |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; the live sync neither reads nor changes it |
| fe:word/live/loop.ts | n/a | n/a | yes | added by reader: the pane's loop: find, apply after typing settles, a 2 s poll for the page's changes and comments, busy retries, back-off |
| fe:word/live/plan.ts | n/a | n/a | yes | added by reader: where an edit goes among Word's paragraphs; Word's comments signature; which occurrence a new comment goes on |
| fe:word/live/officePort.ts | n/a | n/a | yes | added by reader: the Office.js writes: edits between neighbours, tracked under the Word user, never in the cursor's paragraph; comment ops |
| fe:data/wordAddinSync.ts | n/a | n/a | yes | added by reader: the two calls: Word Add-in for the pane, Sync Now for the page (source page, every change merged) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | While the pane is in view it polls every 2 seconds for the page's changes and comment changes. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/loop.ts "export const POLL_EVERY_MS = 2000" | yes |
| t.02 | A paragraph event waits about 1 second for typing to settle, then Word's file is sent to Clavia. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/loop.ts "export const EDIT_SETTLE_MS = 1000" | yes |
| t.03 | A hidden pane makes no calls; it catches up on the next poll after it is shown. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/loop.ts "if (visible()) await exclusive(poll)" | yes |
| t.04 | An edit from the page is not written into a paragraph the Word user's cursor is in; it waits for the next poll. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/officePort.ts "const where = old.map((p) => p.getRange('Whole').compareLocationWith(selection))" | yes |
| t.05 | An edit whose neighbour paragraphs Word no longer has finds no place, and waits for the next poll. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/plan.ts "if (!best) return null" | yes |
| t.06 | Each poll first sends Word's text when it changed since the last send, before any page change is written. | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | fe:word/live/loop.ts "nothing from the page is written over a Word edit not yet sent" | yes |
| t.07 | The page's tracked changes are written by turning Word's Track Changes on, so Word credits them to whoever has Word open. | legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | fe:word/live/officePort.ts "if (canTrack) doc.changeTrackingMode = (on ? 'TrackAll' : 'Off') as Word.ChangeTrackingMode" | yes |
| t.08 | Each poll reads Word's comments and, when they differ from the last ones sent, sends Word's file with its comments. | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | fe:word/live/loop.ts "if (commentsSignature(word) !== sentComments) {" | yes |
| t.09 | Otherwise the pane asks Word Add-in which comment changes Word lacks and makes them in the open document. | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | fe:word/live/loop.ts "const res = await call({ op: 'comments', documentId, word })" | yes |
| t.10 | A new Clavia comment goes on the given occurrence of its quoted words; with no hit it is skipped until a later poll. | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | fe:word/live/plan.ts "return occurrence !== null && occurrence >= 0 && occurrence < hits ? occurrence : 0" | yes |
| t.11 | While a Word session is live on the document, the page's round runs every 2 seconds instead of 5. | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | fe:data/liveSync.ts "export const WORD_LIVE_SYNC_EVERY_MS = 2000" | yes |
| t.12 | The page counts the document as in Word while its row has an editor session. | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | fe:clavia/intake/RequestPage.tsx "the page asks for a sync every 2 s (LB-535)" | yes |
| t.13 | The page's ask is Sync Now with source page and every change merged. | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | fe:data/wordAddinSync.ts "return { documentId, source: 'page', mergeEveryChange: true }" | yes |
| t.14 | A failed ask waits longer each time, up to a minute, and the round's own read still runs. | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | fe:data/liveSync.ts "export const SYNC_BACKOFF_MAX_MS = 60_000" | yes |
| t.15 | A comment or reply the pane writes for another person carries that person's name in front of its words. | legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "(name + ': ' + text)" | yes |
| t.16 | A busy answer to the pane's apply is sent again after about a second. | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | fe:word/live/loop.ts "export const BUSY_RETRY_MS = 1000" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the json paths find_touched.py listed (legal-comment author.userId, legal-comment mentions[].userId, legal-comment replies[].author.userId, legal-comment word.importedBy.userId, legal-document lastEdited.userId, legal-document signing.envelopeId); the pane writes no id; Word Add-in reads replies[].author to match a reply Word already has, by the author's name in front of its words | 1 |
| used-by | grep for useWordAddinSync, useSyncDocumentNow, WORD_ADDIN_SYNC and SYNC_DOCUMENT_NOW in app/src: only word/live, WordPane.tsx, LiveDocEditor.tsx, data/wordAddinSync.ts, data/callables.ts | 0 |
| history | the pane and the page write no history row of their own; a merge Sync Now makes writes the same version line as the scheduled sync (legal-document.history.version-line) | 0 |
| timer | the pane's 2 s poll, the page's 2 s round, and the scheduled Editor Sync (about every 2 minutes on orbit) all reach the same document | 1 |
| shared-code | syncEvery and nextSyncDelay are shared by the page's normal 5 s round and the 2 s round while Word is live | 0 |
| copy | a Clavia comment or reply copied into Word under the Word user's name, with the author's name in front | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | a reply the pane wrote into Word | the Clavia reply it copies | legal-comment `replies[].author.userId` | Word shows the reply under the Word user; without the name match it would come back to Clavia as a second reply by that user | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "!have.contains(nk(nm + ': ' + t))" |
| h.02 | timer | the page's 2 s Sync Now ask | the scheduled Editor Sync and the pane's apply | Sync Now's lease on the document | two syncs of one document at once would merge twice; Sync Now answers busy to a call under 1500 ms after the last | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "1500 ms ago (a page's call): nothing is done now" |
| h.03 | copy | a Clavia comment | its copy in Word | the Word file's comments | the copy is credited to the Word user; Clavia keeps the true author | legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | fe:word/live/officePort.ts "const comment = hits.items[k].insertComment(op.text)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main none of it is there: `app/src/word/live` does not exist and `data/liveSync.ts` has no 2 s round, so Word's words reach the page in about a minute and the page's changes reach Word only at the next Open in Word. The claims t.01 to t.16 are read on the PR branch, which adds the pane's loop (t.01 to t.10, t.16), the page's 2 s ask (t.11 to t.14) and the author name on what the pane writes (t.15). The line runs to plan and prove that build.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Whose name is on the tracked changes, comments and replies the pane writes into Word: the Word user's (today, Office.js cannot name another author), untracked writes, or no writes into an open Word. q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name is open for Apoorva Ankit. | yes | t.07, t.15 |
