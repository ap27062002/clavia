---
id: legal-document.reconnect-editor
kind: action
thing: legal-document
verb: domain
title: Reconnect the editor connector after a token expires
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.reconnect-editor]
started_by: []
touches: [legal-document.l.request]
writes_fields: [legal-document.f.editor-file]
writes_history: []
edits_kinds: []
reads: [legal-request]
status: draft
old_ids: []
---

# Reconnect the editor connector after a token expires

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-reconnect-editor.md](../../answers/legal-document-reconnect-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When a document's row shows "Not syncing, reconnect", a
lawyer or legal admin presses Reconnect, which re-authorises the SharePoint or Google connection
and then runs legal-document.reclaim-as-version and legal-comment.sync-comment for everything that
happened on either side while the connector was paused, in the order it happened.

## 2. Rules

#### legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued · Reconnecting catches up everything queued on either side, in order
**When** a person presses Reconnect on a document whose connector token had expired, **the system shall** re-authorise the connection and then carry over every file change and every comment made on either side while it was paused, in the order each happened, so nothing made during the pause is lost or placed out of sequence.

```rule
id: legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued
ears: event
uses: [legal-document.f.editor-file]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-document.reconnect-editor.x.reconnecting-catches-up-what-was-queued]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-document.reconnect-editor.r.the-band-clears-once-caught-up · The "Not syncing" band clears once the catch-up finishes
**When** the catch-up finishes, **the system shall** clear the "Not syncing, reconnect" band on the document row, so the row's own state always says whether the connector is live.

```rule
id: legal-document.reconnect-editor.r.the-band-clears-once-caught-up
ears: event
uses: [legal-document.f.editor-file]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-document.reconnect-editor.x.the-band-clears-once-caught-up]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

## 3. Examples

```example
id: legal-document.reconnect-editor.x.reconnecting-catches-up-what-was-queued
rules: [legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052's SharePoint token expired an hour ago
  - in that hour, Ana added a comment in Word and Roger added one in Clavia, in that order
when: Ana presses Reconnect
then:
  - the connection is re-authorised
  - Ana's Word comment and then Roger's Clavia comment sync across, in the order they were made
proof: none
```

```example
id: legal-document.reconnect-editor.x.the-band-clears-once-caught-up
rules: [legal-document.reconnect-editor.r.the-band-clears-once-caught-up]
case: outside
states: []
given:
  - the catch-up from the example above has just finished
when: Ana looks at the document row again
then:
  - "Not syncing, reconnect" is gone, and the row reads normally again
  - read back: reopening the document pane afterward shows the queued edits already folded into the latest version, with no band and no reconnect control
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.reconnect-editor~legal-document.l.request | legal-document.l.request | keep | the request is unaffected; only the one document's connector state and whatever queued on it are caught up | legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | decided | see legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued |

## 5. People part way through
None: this action edits no kind list of its own; it runs legal-document.reclaim-as-version and
legal-comment.sync-comment for the catch-up, and each of those owns its own part-way rows.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.reconnect-editor.k.same-time | same-time | q.legal-document-reconnect-pressed-twice |
| legal-document.reconnect-editor.k.copy | copy | n/a: reconnecting copies nothing; it re-authorises one connection and replays queued changes |
| legal-document.reconnect-editor.k.outside | outside | legal-document.reconnect-editor.x.the-band-clears-once-caught-up |
| legal-document.reconnect-editor.k.who-may | who-may | q.legal-document-reconnect-who-may |
| legal-document.reconnect-editor.k.time | time | n/a: it takes effect the moment the person presses Reconnect; nothing about the catch-up depends on when that is, beyond the order the queued changes themselves happened in |
| legal-document.reconnect-editor.k.changed-while-open | changed-while-open | n/a: the band is read off the document row on every reload, the same as any other field; there is no edit in progress on the Reconnect control itself to lose |
| legal-document.reconnect-editor.k.input-while-busy | input-while-busy | q.legal-document-reconnect-pressed-twice |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.reconnect-editor.t.band | screen.request-page.reconnect-editor | "Not syncing, reconnect" | not built yet: the band, the connector pause and the catch-up it describes do not exist in code today | legal-document.reconnect-editor.r.the-band-clears-once-caught-up | no, not yet — see `ours: no-code-yet` above |

## 8. Open questions

```question
id: q.legal-document-reconnect-who-may
blocks: [legal-document.reconnect-editor.k.who-may]
ask: Reconnect re-authorises a connection to the workspace's own SharePoint site or Google shared drive, which is closer to a connector setting than to editing a document. Is Reconnect open to the same two roles as every other document control (lawyer, legal admin), or does it need the workspace's own connector permission, the same gate Settings › Connectors uses for connecting SharePoint or Google in the first place?
options: [the same two roles as every other document control, lawyer and legal admin (recommended); only whoever can reach Settings › Connectors, since re-authorising touches the workspace's own connection and not just this one document; either: a lawyer may reconnect if they are signed in to a Microsoft or Google account the workspace already trusts, and an admin may always reconnect regardless]
recommended: the same two roles as every other document control, lawyer and legal admin
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred to Settings — pm:answers.md "whoever can reach Settings › Connectors, not a document-page question". Not the recommended option, and not decided here: who may reconnect is a connector-permission question for the Settings chapter (part-9-settings) to settle alongside its other connector rules, once that chapter is written. Until then this page asserts no gate; who_may above is the document-page default and not a confirmed answer
```

```question
id: q.legal-document-reconnect-pressed-twice
blocks: [legal-document.reconnect-editor.k.same-time, legal-document.reconnect-editor.k.input-while-busy]
ask: If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running?
options: [the control disables and shows "Reconnecting…" the moment the first press starts, and the second person's press does nothing until it finishes (recommended); the second press is allowed and the catch-up itself is written to tolerate running twice, so neither press is ever lost; whichever the platform's own call semantics naturally give, recorded once there is code to read]
recommended: the control disables and shows "Reconnecting…" the moment the first press starts, and the second person's press does nothing until it finishes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' own call — pm:answers.md "let devs decide these". Not the recommended option. This book asserts neither a disabling control nor a tolerant catch-up: which way the second press behaves is left to whoever builds this page, the same way the create and update pages leave their own same-time races to the developers
```
