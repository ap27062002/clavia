---
id: book.answer-legal-comment-sync-comment
kind: generated
title: What happens when someone does this: Sync a comment with Word or Google Docs
status: generated
---

# What happens when: Sync a comment with Word or Google Docs

Action `legal-comment.sync-comment`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-comment/sync-comment.md](../part-4-requests/legal-comment/sync-comment.md).

## In short

- **Who may:** Editor connector (`actor.editor-connector`).
- **Started from:** Editor connector (outside).
- **Where the code starts it:** `6add009cf14ba609d4f88640`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 2 rows.
- **At a glance:** legal-comment.l.document → keep; legal-comment.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). Both directions of WD-3. When a native comment is added,
replied to, resolved or deleted in Word or Google Docs, this creates or updates the matching
`legal_comment` thread in Clavia, tagged with where it came from. When a comment is added,
replied to, resolved or deleted in Clavia on a document that has a live editor session, the same
change is written into the native file as a Word or Google comment, by the same person. Either
direction reaches the other side within a minute.

(from [part-4-requests/legal-comment/sync-comment.md](../part-4-requests/legal-comment/sync-comment.md))

## 2. Rules it follows

#### legal-comment.sync-comment.r.a-native-comment-becomes-a-thread · A native comment becomes a Clavia thread, tagged where it came from
**When** a comment is added in Word or Google Docs on a document with a live editor session, **the system shall** create a `legal_comment` thread anchored on the same words, tagged `in-word` or `in-google`, carrying the native comment's own id so a later reply or resolve finds the same thread, so Clavia's comments panel shows it within a minute.
- Status: decided.
- Example legal-comment.sync-comment.x.a-native-comment-becomes-a-thread: Given the Northwind NDA is open in Word, inside RQ-1052's folder. When Roger's own lawyer, who has a Clavia seat, selects the fee clause in Word and leaves a comment. Then a legal_comment thread appears in Clavia's panel within a minute, quoting the fee clause; it is tagged "in Word", and its external-id matches the comment's own id in the .docx.

#### legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one · A Clavia comment on a document with a live session becomes a native one
**When** a comment is added in Clavia on a document that has a live editor session, **the system shall** write the same words as a Word or Google comment on the same text, by the same person, so the editor's own comment pane shows it within a minute.
- Status: decided.
- Example legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one: Given Ana has the Northwind NDA open in Word; the same document is also open in Clavia's own pane. When Ana selects the same fee clause in Clavia and leaves a comment there instead. Then a Word comment appears on the same text within a minute, under Ana's own name.

#### legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways · A reply, a resolve or a delete on either side reaches the other
**When** somebody replies, resolves, reopens or deletes a synced thread on either side, **the system shall** carry that same change to the other side within a minute, so the two never disagree about whether a thread is open, replied, resolved or gone.
- Status: decided.
- Example legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia: Given a synced thread is open on both sides. When somebody marks the Word comment resolved. Then the Clavia thread moves to Resolved within a minute, and its Open/Replied/Resolved counts update; read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before.

#### legal-comment.sync-comment.r.no-clavia-account-is-tagged-external · A commenter with no Clavia account is shown by name and email, tagged External
**When** a native comment syncs in from somebody who has no Clavia account, **the system shall** store their name and email on the thread and tag it External, and legal-comment.r.origin-does-not-change-who-may-read-it already settles that the tag changes nothing about who may read it.
- Status: decided.
- Example legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external: Given the Northwind NDA is shared as a Google Doc with the counterparty's own lawyer, who has no Clavia seat. When that lawyer leaves a comment in the Google Doc. Then the thread syncs into Clavia's panel with their name and email shown, tagged External; who may read it is unchanged by the tag — legal-comment.r.origin-does-not-change-who-may-read-it still decides that on the mention list alone; read back: reopening the comments panel afterward still shows the thread tagged External, with the counterparty lawyer's name and email on it.

#### legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread · Deleting the commented text in the editor keeps the thread, marked
**When** the words a synced thread is anchored on are deleted inside the editor, **the system shall** keep the thread and mark it "text removed", still quoting what it was on, rather than drop the thread or leave it silently unanchored.
- Status: decided.
- Example legal-comment.sync-comment.x.commented-text-removed-in-the-editor: Given a synced thread quotes a sentence in the fee clause. When somebody deletes that sentence while editing in Word. Then the thread is kept, marked "text removed", and still shows the words it was on; it is not deleted and not silently reattached to different words; read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document.

#### legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes · A connector token expiring pauses the sync and queues what happens meanwhile
**When** the SharePoint or Google connector token expires, **the system shall** stop syncing and show "Not syncing, reconnect" on the document row, and **shall** carry over every comment made on either side while it was paused once legal-document.reconnect-editor runs.
- Status: decided.
- Example legal-comment.sync-comment.x.token-expiry-pauses-sync: Given RQ-1052's SharePoint connection token has expired. When Ana adds a comment in Word, and separately Roger adds one in Clavia. Then neither comment reaches the other side yet; the document row shows "Not syncing, reconnect"; once legal-document.reconnect-editor runs, both comments sync across in whichever order they were made; read back: reopening the comments panel after reconnecting shows both Ana's and Roger's comments, on both sides.

## 3. What happens to linked things

### Links this action changes

- **legal-comment.l.document** (legal-comment → legal-document): **keep**. The document is unaffected; only the comment thread is created or updated.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from (its words are above).
- **legal-comment.l.request** (legal-comment → legal-request): **keep**. The request is unaffected.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from (its words are above).

## 4. People part way through

- **in Google Docs (Legal comment origin kinds)** (`kind.legal-comment-origin.in-google`): **n/a: not a wait state**. The same, for a Google Doc comment.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from (its words are above).
- **in Word (Legal comment origin kinds)** (`kind.legal-comment-origin.in-word`): **n/a: not a wait state**. The commenter sees their own words land in Clavia's panel within a minute.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from (its words are above).

## 5. Step kinds and triggers it reaches

It edits a list that people walk through (kind.legal-comment-origin). Each kind with an outside effect has its row in section 4.

History types it writes, and the triggers that listen to them:

- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, syncing a comment never copies a document or a request; it creates or updates one legal_comment row.
- **outside**: [legal-comment.sync-comment.x.commented-text-removed-in-the-editor](../part-4-requests/legal-comment/sync-comment.md). Given a synced thread quotes a sentence in the fee clause. When somebody deletes that sentence while editing in Word. Then the thread is kept, marked "text removed", and still shows the words it was on; it is not deleted and not silently reattached to different words; read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document.
- **same-time**: [legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia](../part-4-requests/legal-comment/sync-comment.md). Given a synced thread is open on both sides. When somebody marks the Word comment resolved. Then the Clavia thread moves to Resolved within a minute, and its Open/Replied/Resolved counts update; read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before.
- **time**: n/a, it takes effect within the minute the spec names; nothing about the sync itself depends on when that minute falls.
- **who-may**: n/a, no person calls this directly; it runs off the editor connector's webhook, under actor.editor-connector, triggered by whichever side a person actually commented on.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-comment page](../part-4-requests/legal-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
