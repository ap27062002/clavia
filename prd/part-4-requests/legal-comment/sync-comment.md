---
id: legal-comment.sync-comment
kind: action
thing: legal-comment
verb: domain
title: Sync a comment with Word or Google Docs
who_may: [actor.editor-connector]
started_from: [6add009cf14ba609d4f88640]
started_by: []
touches: [legal-comment.l.document, legal-comment.l.request]
writes_fields: [legal-comment.f.text, legal-comment.f.author, legal-comment.f.origin, legal-comment.f.external-id, legal-comment.f.quote, legal-comment.f.status, legal-comment.f.replies, legal-comment.f.mentions, legal-comment.f.assignee, legal-comment.f.removed]
writes_history: [kind.legal-activity-ev.event]
edits_kinds: [kind.legal-comment-origin]
reads: [legal-document]
status: draft
old_ids: []
---

# Sync a comment with Word or Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-comment-sync-comment.md](../../answers/legal-comment-sync-comment.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Both directions of WD-3. When a native comment is added,
replied to, resolved or deleted in Word or Google Docs, this creates or updates the matching
`legal_comment` thread in Clavia, tagged with where it came from. When a comment is added,
replied to, resolved or deleted in Clavia on a document that has a live editor session, the same
change is written into the native file as a Word or Google comment, by the same person. Either
direction reaches the other side within a minute.

## 2. Rules

#### legal-comment.sync-comment.r.a-native-comment-becomes-a-thread · A native comment becomes a Clavia thread, tagged where it came from
**When** a comment is added in Word or Google Docs on a document with a live editor session, **the system shall** create a `legal_comment` thread anchored on the same words, tagged `in-word` or `in-google`, carrying the native comment's own id so a later reply or resolve finds the same thread, so Clavia's comments panel shows it within a minute.

```rule
id: legal-comment.sync-comment.r.a-native-comment-becomes-a-thread
ears: event
uses: [legal-comment.f.origin, legal-comment.f.external-id, legal-comment.f.quote]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.a-native-comment-becomes-a-thread]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one · A Clavia comment on a document with a live session becomes a native one
**When** a comment is added in Clavia on a document that has a live editor session, **the system shall** write the same words as a Word or Google comment on the same text, by the same person, so the editor's own comment pane shows it within a minute.

```rule
id: legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one
ears: event
uses: [legal-comment.f.text, legal-comment.f.author, legal-comment.f.quote]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways · A reply, a resolve or a delete on either side reaches the other
**When** somebody replies, resolves, reopens or deletes a synced thread on either side, **the system shall** carry that same change to the other side within a minute, so the two never disagree about whether a thread is open, replied, resolved or gone.

```rule
id: legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways
ears: event
uses: [legal-comment.f.status, legal-comment.f.replies, legal-comment.f.removed]
cases: [same-time]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved, legal-comment.s.removed]
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-comment.sync-comment.r.no-clavia-account-is-tagged-external · A commenter with no Clavia account is shown by name and email, tagged External
**When** a native comment syncs in from somebody who has no Clavia account, **the system shall** store their name and email on the thread and tag it External, and legal-comment.r.origin-does-not-change-who-may-read-it already settles that the tag changes nothing about who may read it.

```rule
id: legal-comment.sync-comment.r.no-clavia-account-is-tagged-external
ears: event
uses: [legal-comment.f.origin, legal-comment.f.author]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
  - pm:answers.md:100 "legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned still decides who may read it, mention by mention, with no special case for a comment that arrived with no Clavia account behind it"
```

#### legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread · Deleting the commented text in the editor keeps the thread, marked
**When** the words a synced thread is anchored on are deleted inside the editor, **the system shall** keep the thread and mark it "text removed", still quoting what it was on, rather than drop the thread or leave it silently unanchored.

```rule
id: legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread
ears: event
uses: [legal-comment.f.quote]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.commented-text-removed-in-the-editor]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes · A connector token expiring pauses the sync and queues what happens meanwhile
**When** the SharePoint or Google connector token expires, **the system shall** stop syncing and show "Not syncing, reconnect" on the document row, and **shall** carry over every comment made on either side while it was paused once legal-document.reconnect-editor runs.

```rule
id: legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes
ears: event
uses: [legal-document.f.editor-file]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.token-expiry-pauses-sync]
proofs: []
sources:
  - pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

## 3. Examples

```example
id: legal-comment.sync-comment.x.a-native-comment-becomes-a-thread
rules: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA is open in Word, inside RQ-1052's folder
when: Roger's own lawyer, who has a Clavia seat, selects the fee clause in Word and leaves a comment
then:
  - a legal_comment thread appears in Clavia's panel within a minute, quoting the fee clause
  - it is tagged "in Word", and its external-id matches the comment's own id in the .docx
proof: none
```

```example
id: legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one
rules: [legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has the Northwind NDA open in Word; the same document is also open in Clavia's own pane
when: Ana selects the same fee clause in Clavia and leaves a comment there instead
then:
  - a Word comment appears on the same text within a minute, under Ana's own name
proof: none
```

```example
id: legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia
rules: [legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways]
case: same-time
states: [legal-comment.s.resolved]
given:
  - a synced thread is open on both sides
when: somebody marks the Word comment resolved
then:
  - the Clavia thread moves to Resolved within a minute, and its Open/Replied/Resolved counts update
  - read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before
proof: none
```

```example
id: legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external
rules: [legal-comment.sync-comment.r.no-clavia-account-is-tagged-external]
case: outside
states: []
given:
  - the Northwind NDA is shared as a Google Doc with the counterparty's own lawyer, who has no Clavia seat
when: that lawyer leaves a comment in the Google Doc
then:
  - the thread syncs into Clavia's panel with their name and email shown, tagged External
  - who may read it is unchanged by the tag — legal-comment.r.origin-does-not-change-who-may-read-it still decides that on the mention list alone
  - read back: reopening the comments panel afterward still shows the thread tagged External, with the counterparty lawyer's name and email on it
proof: none
```

```example
id: legal-comment.sync-comment.x.commented-text-removed-in-the-editor
rules: [legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread]
case: outside
states: []
given:
  - a synced thread quotes a sentence in the fee clause
when: somebody deletes that sentence while editing in Word
then:
  - the thread is kept, marked "text removed", and still shows the words it was on
  - it is not deleted and not silently reattached to different words
  - read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document
proof: none
```

```example
id: legal-comment.sync-comment.x.token-expiry-pauses-sync
rules: [legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes]
case: outside
states: []
given:
  - RQ-1052's SharePoint connection token has expired
when: Ana adds a comment in Word, and separately Roger adds one in Clavia
then:
  - neither comment reaches the other side yet; the document row shows "Not syncing, reconnect"
  - once legal-document.reconnect-editor runs, both comments sync across in whichever order they were made
  - read back: reopening the comments panel after reconnecting shows both Ana's and Roger's comments, on both sides
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-comment.sync-comment~legal-comment.l.document | legal-comment.l.document | keep | the document is unaffected; only the comment thread is created or updated | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment~legal-comment.l.request | legal-comment.l.request | keep | the request is unaffected | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |

## 5. People part way through
No queue or wait state of its own, but this action steps `kind.legal-comment-origin`, and two of
its values have an outside effect — a real comment is written into a real Word or Google file —
so each gets its own row.

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-comment.sync-comment~kind.legal-comment-origin.in-word | kind.legal-comment-origin.in-word | n/a: not a wait state | the commenter sees their own words land in Clavia's panel within a minute | n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment~kind.legal-comment-origin.in-google | kind.legal-comment-origin.in-google | n/a: not a wait state | the same, for a Google Doc comment | n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-comment.sync-comment.k.same-time | same-time | legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia |
| legal-comment.sync-comment.k.copy | copy | n/a: syncing a comment never copies a document or a request; it creates or updates one legal_comment row |
| legal-comment.sync-comment.k.outside | outside | legal-comment.sync-comment.x.commented-text-removed-in-the-editor |
| legal-comment.sync-comment.k.who-may | who-may | n/a: no person calls this directly; it runs off the editor connector's webhook, under actor.editor-connector, triggered by whichever side a person actually commented on |
| legal-comment.sync-comment.k.time | time | n/a: it takes effect within the minute the spec names; nothing about the sync itself depends on when that minute falls |

## 7. Screen text that must match
None: this action is started by the editor connector, not a screen control. The comments panel's
own "in Word" / "in Google Docs" / "External" tags are described on
[kinds-legal-comment-origin.md](../kinds-legal-comment-origin.md), not here.

## 8. Open questions
None of its own: the depth and the external-visibility questions this feature raised are both
answered, on [legal-comment/00-about.md](00-about.md) and
[../decisions/dec.2026-10-31.comment-word-sync-in-full.md](../../decisions/dec.2026-10-31.comment-word-sync-in-full.md).
What a half-finished sync run leaves behind, and the exact shape of the "queued while paused"
list, are owed by the developers once there is code to read, the same way
`legal-comment.conflict.assignee-means-three-things` already treats other id-shaped details on
this record as a question for whoever builds it rather than a guess this book makes.
