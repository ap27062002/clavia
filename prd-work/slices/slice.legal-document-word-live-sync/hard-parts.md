---
id: hard-parts.slice.legal-document-word-live-sync
kind: hard-parts
slice: slice.legal-document-word-live-sync
change: chg.2026-11-10.legal-document-word-live-sync
judge: hard-part-judge-lb535
status: done
skill_version: git:none files:e3b0c442
---

# Hard parts: slice.legal-document-word-live-sync

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 8 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 10 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 10 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.pane-writes-under-word-user | what the pane writes into Word (the page's tracked changes, Clavia comments and replies) is credited to the Word user, with the author's name in front of comments | Office.js cannot name another author, and tracked changes in a legal document are evidence of who changed what; the rule is unknown | book.3, findings.4 | legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | kept |
| hp.cursor-or-neighbour-waits | a page change to the paragraph holding Word's cursor, or one whose neighbours Word lost, waits every 2 s round with no limit and no message | the 2 to 4 second promise holds only when the cursor is elsewhere and the neighbours are there; a skipped edit is asked for again each round | book.1, scale.7 | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | proof: a page change to the paragraph holding Word's cursor reaches Word on the first round after the cursor leaves it, and an edit whose neighbour Word deleted never lands elsewhere | kept |
| hp.not-live-cases | tables, a paragraph both sides changed, and a Word without WordApi 1.4 or 1.6 still cross at the old timing or without tracking | the rule's own build note says so; more clashes are likely when both sides move every 2 s | book.2, findings.6 | legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it | proof: a table cell changed on the page and a paragraph both sides changed cross at the old timing, and the clash line still shows | kept |
| hp.comment-echo | a reply or comment the pane wrote into Word, with the author's name in front, could come back to Clavia as a second reply or thread | both directions run on one 2 s round; only a name match keeps the copy from being imported | book.4, findings.3 | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "!have.contains(nk(nm + ': ' + t))" | proof: a reply Ana makes in Clavia shows once in Word and stays one reply in Clavia after the next rounds, and a comment edited in Word stays one thread | kept |
| hp.close-and-wait-text | the close-and-wait message on a resolve is not true while the pane is open | the page cannot tell whether the pane is open; the PM's decision keeps the words | book.5 | legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait | proof: with Word open and the pane closed, a resolve still says close and wait, and the resolve reaches Word at the next open | kept |
| hp.page-asks-without-pane | the page asks Sync Now every 2 s for any live Word session, with or without the pane, from every tab in view, under whoever has the page open | the page cannot see the pane; a never-reclaimed session counts as live; a stakeholder's ask may be refused by the read gate | book.6, code.2, findings.9, scale.5 | fe:clavia/intake/RequestPage.tsx "the page asks for a sync every 2 s (LB-535)" | legal-document.edit-in-place.k.asks-without-the-pane; proof: with Word open and the pane closed, two tabs on the page ask every 2 s, Sync Now answers busy to the second within 1500 ms, and the page keeps reading | kept |
| hp.locked-while-pane-open | a document sent for signature while the pane is open must take no more writes; after the signing is cancelled the pane stays off until Word is reopened | the pane writes straight into Word, past the page's read-only check; a failed find stops the pane for good | book.7, code.8 | fe:word/live/loop.ts "if (found.readOnly === true) {" | proof: a document sent for signature while the pane is open gets no more writes from the pane, and the pane says why; out of slice: slice.legal-document-word-pane-starts-again | kept |
| hp.pane-merge-history | Word's words the pane sends are merged with no person's save; which editor and history line they write is not said on the new rows | the pane is a new writer of words to the live doc | book.8 | legal-document.edit-in-place.r.each-save-records-its-editor | legal-document.edit-in-place.k.pane-merge-history; q.legal-document-what-a-pane-merge-records-as-its-editor | kept |
| hp.clavia-thread-deleted-in-word | a thread made in Clavia and deleted in Word may not be carried back | deletion was keyed on Word-imported threads; the new rule promises a delete on either side crosses in seconds | findings.2 | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | proof: with the pane open, a thread made in Clavia and deleted in Word is removed in Clavia within seconds | kept |
| hp.idle-close-with-pane | pane writes every 2 s may keep the file looking changed, so the idle close of the Word session fires late or never | signing refuses a send while a session is open | findings.5 | legal-document.f.editor-file | out of slice: slice.word-sync-timer-and-session-close | kept |
| hp.numbering-round-trip | the page's words carry no Word numbering and old tracked changes arrive as plain text, so writing the page back can double numbers or re-mark old changes | the pane writes the page's edits into Word every 2 s | findings.7 | legal-document.edit-in-place.r.the-page-follows-the-files-layout | proof: a numbered clause changed on the page shows in Word once, with Word's own number and no number typed as text | kept |
| hp.older-word-file | a Word file older than the newest version is refused, and a 2 s loop meets the same refusal each round | the page backs off only on failure | findings.8 | legal-document.edit-in-place.r.a-failed-read-or-save-says-why | proof: a Word file older than the newest version is refused, the pane says why, and the page's round backs off instead of asking every 2 s | kept |
| hp.sessions-open-at-release | Word sessions already open when this goes live: those people get seconds timing once they open the pane | a change for people part way through is a one-way door, even when only timing changes | findings.10 | legal-document.f.editor-file | legal-document.edit-in-place.k.sessions-open-at-release; q.legal-document-word-sessions-open-when-the-pane-ships | kept |
| hp.busy-lease-starves-pane | the pane's apply and the page's Sync Now share one lease; a busy apply resends the whole file up to 10 times, then the pane backs off up to 30 s | with several tabs asking every 2 s, Word's words may miss the 6 to 8 second promise | code.1, scale.3 | fe:word/live/loop.ts "export const BUSY_RETRY_MS = 1000" | proof: with two page tabs open and Roger typing in Word with the pane open, his words reach the page within 8 seconds | kept |
| hp.two-sources-of-word-text | the page's own sync reads the SharePoint file, up to a minute older than what the pane sent | merging the older file could undo or clash with words the pane just took in | code.3 | fe:data/wordAddinSync.ts "return { documentId, source: 'page', mergeEveryChange: true }" | proof: after the pane sends Roger's words, the page's next sync does not take them out or mark them as a clash | kept |
| hp.word-typing-during-a-write | words typed in Word while the page's change is fetched can be written over | the unsent check runs before the changes call, and only the cursor paragraph is guarded | code.4 | fe:word/live/loop.ts "nothing from the page is written over a Word edit not yet sent" | legal-document.edit-in-place.k.word-typing-during-a-write; proof: Roger types in a clause, moves out of it, and Ana's change to the same clause does not take his words out | kept |
| hp.repeated-paragraphs | an edit is placed by a key of a paragraph's last 60 letters, so repeated boilerplate can put it in the wrong place | legal text repeats paragraphs; the paragraphs in the gap are deleted | code.5 | fe:word/live/plan.ts "if (!best) return null" | proof: with two identical paragraphs, a page change to the second lands on the second in Word | kept |
| hp.accept-reject-not-seen | accepting a page change in Word, or a bold or style change, leaves the text alike and is not seen until Word saves the file | the poll compares body text only | code.6 | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | proof: an accept in Word of the page's tracked change shows on the page by the next file save, about a minute | kept |
| hp.quote-not-found | a Clavia comment whose quote Word cannot find (over 255 characters, across paragraphs) is skipped and asked for again every 2 s | the rule says such a comment waits for the next round, with no limit | code.7, scale.10 | fe:word/live/plan.ts "return occurrence !== null && occurrence >= 0 && occurrence < hits ? occurrence : 0" | proof: a Clavia comment on a clause over 255 characters lands in Word on that clause | kept |
| hp.pane-cost-per-tick | each send carries the whole .docx as base64, about five automation runs per 2 s tick per pane, and a lease of 60 s a long sync can outlive | cost grows with file size, panes and tabs | scale.1, scale.2, scale.4, scale.6 | fe:word/live/loop.ts "export const POLL_EVERY_MS = 2000" | proof: a 10 MB contract still reaches the page within 8 seconds of Roger stopping; out of slice: slice.legal-document-word-pane-sends-less | kept |
| hp.thread-read-500 | the threads the comment compare reads are capped at 500, so a document with more looks to have new comments | a 2 s compare meets the cap every round | scale.8 | legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | out of slice: slice.legal-comment-thread-read-past-500 | kept |
| hp.addin-file-copies-kept | every comment change in Word stores a new copy of the whole file, and the sweep does not match its name | the store grows with every comment change in a review | scale.9 | legal-document.keep.for-ever | out of slice: slice.legal-document-word-addin-copies-swept | kept |
| hp.push-waits-for-word | the SharePoint push waits while Word has unread changes | about the pane-closed path only | findings.1 | legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways | dropped: with the pane open, Clavia's comment changes are made in Word by the pane (t.09), not pushed to the file, so this guard does not apply; with it closed, the old timing stands as the rule says | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.addin-file-copies-kept, hp.numbering-round-trip |
| Scale and read limits | hp.pane-cost-per-tick, hp.thread-read-500, hp.busy-lease-starves-pane |
| Abuse | does not apply: the pane and the page call automations that check the signed-in user as before; this change adds no new call a person could not already make |
| Who may do it | hp.page-asks-without-pane |
| How it reaches people | hp.pane-writes-under-word-user, hp.close-and-wait-text |
| Links to other things | hp.comment-echo, hp.clavia-thread-deleted-in-word |
| History that must survive a delete | hp.pane-merge-history |
| People part way through | hp.sessions-open-at-release |
| Different behaviour per kind | hp.not-live-cases, hp.accept-reject-not-seen |
| Two things at the same time | hp.word-typing-during-a-write, hp.two-sources-of-word-text, hp.cursor-or-neighbour-waits |
| A trigger or timer that runs twice | hp.quote-not-found, hp.older-word-file, hp.idle-close-with-pane |
| Old data and the move to the new rule | hp.sessions-open-at-release; nothing stored is moved |
