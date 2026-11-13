---
id: legal-document.reconnect-editor
kind: action
thing: legal-document
verb: domain
title: Catch Word up after the workspace's SharePoint sign-in is renewed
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

# Catch Word up after the workspace's SharePoint sign-in is renewed

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-reconnect-editor.md](../../answers/legal-document-reconnect-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Word sync signs in to SharePoint through one workspace connection, the same one for every document
and every person, not the request's and not each person's
(legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection). When that
sign-in expires, every Word session of every document pauses
(legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session).

While any Word session on a request is paused, the request page shows a popup to legal that says
what happened and what to do (legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions):
a legal admin renews the workspace's SharePoint connection in the UnifyApps platform, and anyone
else asks a legal admin to. Then a lawyer or legal admin presses Check again, which catches up each
of the request's paused documents, version by version
(legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document). Nothing in the app
renews the connection (legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection).
The document row keeps a small "Word sync paused" band that opens the popup again
(legal-document.reconnect-editor.r.the-band-reopens-the-popup). This is the PM's answer, "popup with
instructions on what to do" (dec.2026-11-11.word-sync-pause-shows-instructions). The page side is in
the code of the LB-561 branch and has no proof yet. The catch-up itself is SharePoint
`op: "reconnect"`, saved in a draft of that automation that nobody has deployed. Google Docs is not
built (`ours: no-code-yet`).

## 2. Rules

#### legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions · While Word sync is paused, the request page shows a popup with instructions
**While** any Word session of a document on the request is paused, **the system shall** show a lawyer or legal admin on the request page a popup that says Word sync is paused, so edits made in Word are not coming back to Clavia, for every document and not only this one, and **shall** give the steps: a legal admin is told to renew the workspace's SharePoint connection in the UnifyApps platform's Connections (the Microsoft SharePoint connection Word sync signs in through, named on the screen); anyone else is told to ask a legal admin to; then either presses Check again. The popup opens by itself once for each document that pauses, each time the request page is opened; once closed it stays closed for those documents for the rest of that visit, until the band opens it again (legal-document.reconnect-editor.r.the-band-reopens-the-popup), and it opens by itself again when the page's next read of the documents finds another document paused. A requester sees no popup: Word sync is legal's. Built in code, not yet proven.

```rule
id: legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions
ears: state
uses: [legal-document.f.editor-file]
cases: [who-may, outside]
states: []
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.reconnect-editor.x.ana-sees-the-popup, legal-document.reconnect-editor.x.ben-is-told-to-ask-a-legal-admin]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

#### legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document · Check again catches up each paused document, version by version
**When** a lawyer or legal admin presses Check again in the popup, **the system shall** run the catch-up for each of the request's documents that has a paused Word session, one after another, and each catch-up **shall** take that document's paused versions one by one, oldest pause first, as legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued says. Once every paused version is caught up, the popup **shall** close and say Word sync is back, and the rows are read again. While a check runs, Check again and Close are off. Built in code, not yet proven; the catch-up is draft Legal Document | SharePoint v40, not deployed.

```rule
id: legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document
ears: event
uses: [legal-document.f.editor-file]
cases: [who-may, input-while-busy]
states: []
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.reconnect-editor.x.check-again-after-the-renewal]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

#### legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open · If the sign-in still does not work, the popup says so and stays open
**If** Check again finds a paused version that still cannot be caught up (the workspace's SharePoint sign-in has not been renewed, or the file still cannot be read), **then the system shall** keep the popup open and say that Word sync is still paused because the SharePoint sign-in still is not working, with the reason for each document; that version stays paused and its band stays. The versions that did catch up stay caught up. Built in code, not yet proven.

```rule
id: legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open
ears: unwanted
uses: [legal-document.f.editor-file]
cases: [call-fails]
states: []
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.reconnect-editor.x.check-again-before-the-renewal]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

#### legal-document.reconnect-editor.r.the-band-reopens-the-popup · The row keeps a small "Word sync paused" band that opens the popup again
**While** a version of a document is paused, **the system shall** show a small "Word sync paused" band on the document's row (naming the version, "v<n>: Word sync paused", when it is not the only version open in Word or not the newest), and for a lawyer or legal admin its "What to do" **shall** open the popup again. Built in code, not yet proven.

```rule
id: legal-document.reconnect-editor.r.the-band-reopens-the-popup
ears: state
uses: [legal-document.f.editor-file]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.reconnect-editor.x.ana-sees-the-popup]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

#### legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection · Nothing in the app renews a connection
**The system shall not** offer any control on the request page that renews, re-authorises or makes a SharePoint connection for Word sync, and **shall not** open the platform's connect-a-new-connection popup from the pause: only a legal admin, in the UnifyApps platform, renews the workspace's connection. Built in code, not yet proven: the Reconnect button that opened the platform's popup for a new connection is gone.

```rule
id: legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection
ears: ubiquitous
uses: []
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.reconnect-editor.x.ana-sees-the-popup]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

#### legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued · Catching up carries over everything queued on either side, in order
**When** the catch-up runs for a document whose Word sessions were paused, **the system shall** carry over every file change and every comment made on either side while it was paused, in the order each happened, so nothing made during the pause is lost or placed out of sequence. Check again starts it (legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document), once a legal admin has renewed the workspace's SharePoint connection in the platform; nothing here renews the connection.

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

#### legal-document.reconnect-editor.r.the-band-clears-once-caught-up · The "Word sync paused" band clears once the catch-up finishes
**When** the catch-up of a version finishes, **the system shall** clear that version's "Word sync paused" band on the document row, so the row's own state always says whether Word sync is live.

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
id: legal-document.reconnect-editor.x.ana-sees-the-popup
rules: [legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions, legal-document.reconnect-editor.r.the-band-reopens-the-popup, legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection]
case: outside
states: []
given:
  - Ana is a legal admin; the Northwind NDA on RQ-1052 is open in Word
  - the workspace's SharePoint sign-in expired, so the NDA's Word session is paused
when: Ana opens RQ-1052
then:
  - a popup says Word sync is paused, so edits made in Word aren't coming back to Clavia, for every document
  - its steps tell her to renew the Microsoft SharePoint connection in the UnifyApps platform's Connections, then press Check again
  - no button in it, or anywhere on the page, renews or makes a connection
  - she closes it; the NDA's row shows "Word sync paused", and its What to do opens the popup again
  - read back: after a reload of RQ-1052 the band still shows on the NDA's row, and the popup opens by itself again
proof: none
```

```example
id: legal-document.reconnect-editor.x.ben-is-told-to-ask-a-legal-admin
rules: [legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions]
case: who-may
states: []
given:
  - Ben is a lawyer and not a legal admin; Priya is the requester
  - the NDA's Word session on RQ-1052 is paused
when: Ben opens RQ-1052, and Priya opens it
then:
  - Ben's popup tells him to ask a legal admin to renew the workspace's SharePoint connection, then press Check again
  - Priya sees no popup
proof: none
```

```example
id: legal-document.reconnect-editor.x.check-again-after-the-renewal
rules: [legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document]
case: n/a: an always-true rule, not a case
states: []
given:
  - the NDA's v1 and v3 are paused on RQ-1052, and the MSA's v2 is paused too
  - a legal admin has renewed the workspace's SharePoint connection in the platform
when: Ben presses Check again
then:
  - the NDA is caught up, v1 then v3, then the MSA's v2
  - the popup closes and says Word sync is back; the rows read again with no band
proof: none
```

```example
id: legal-document.reconnect-editor.x.check-again-before-the-renewal
rules: [legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open]
case: call-fails
states: []
given:
  - the NDA's v1 is paused on RQ-1052, and nobody has renewed the connection yet
when: Ana presses Check again
then:
  - the popup stays open and says Word sync is still paused because the SharePoint sign-in still isn't working, with the NDA's reason
  - v1 stays paused and its band stays
proof: none
```

```example
id: legal-document.reconnect-editor.x.reconnecting-catches-up-what-was-queued
rules: [legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued]
case: n/a: an always-true rule, not a case
states: []
given:
  - the workspace's SharePoint sign-in expired an hour ago, and RQ-1052's NDA is paused
  - in that hour, Ana added a comment in Word and Roger added one in Clavia, in that order
  - a legal admin has since renewed the connection in the platform
when: Ana presses Check again
then:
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
  - "Word sync paused" is gone, and the row reads normally again
  - read back: reopening the document pane afterward shows the queued edits already folded into the version, with no band
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.reconnect-editor~legal-document.l.request | legal-document.l.request | keep | the request is unaffected; only its documents' paused Word sessions, and whatever queued on them, are caught up | legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | decided | see legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued |

## 5. People part way through
None: this action edits no kind list of its own; it runs legal-document.reclaim-as-version and
legal-comment.sync-comment for the catch-up, and each of those owns its own part-way rows. People
in Word while the sign-in is expired keep typing; what they type comes back at the catch-up.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.reconnect-editor.k.same-time | same-time | q.legal-document-reconnect-pressed-twice |
| legal-document.reconnect-editor.k.copy | copy | n/a: catching up copies nothing; it replays what was queued on each paused version |
| legal-document.reconnect-editor.k.outside | outside | legal-document.reconnect-editor.x.the-band-clears-once-caught-up |
| legal-document.reconnect-editor.k.who-may | who-may | legal-document.reconnect-editor.x.ben-is-told-to-ask-a-legal-admin |
| legal-document.reconnect-editor.k.call-fails | call-fails | legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open |
| legal-document.reconnect-editor.k.time | time | n/a: it takes effect the moment Check again is pressed; nothing about the catch-up depends on when that is, beyond the order the queued changes themselves happened in |
| legal-document.reconnect-editor.k.changed-while-open | changed-while-open | n/a: the band and the popup are read off the document rows on every reload, the same as any other field; there is no edit in progress in the popup to lose |
| legal-document.reconnect-editor.k.input-while-busy | input-while-busy | legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.reconnect-editor.t.band | screen.request-page.word-paused-band | "Word sync paused", with What to do | the version's Word session is paused on the workspace's expired SharePoint sign-in; What to do opens the popup (dec.2026-11-11.word-sync-pause-shows-instructions) | legal-document.reconnect-editor.r.the-band-reopens-the-popup | yes, in code on feat/lb-561-every-version-editable, not yet proven |
| legal-document.reconnect-editor.t.check-again | screen.request-page.reconnect-editor | "Check again" | runs SharePoint's catch-up for each paused document; it renews no connection (dec.2026-11-11.word-sync-pause-shows-instructions) | legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document | yes, in code on feat/lb-561-every-version-editable, not yet proven |
| legal-document.reconnect-editor.t.still-paused | screen.request-page.reconnect-editor | "Word sync is still paused. The SharePoint sign-in still isn't working" | a paused version could not be caught up; the popup stays open (dec.2026-11-11.word-sync-pause-shows-instructions) | legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open | yes, in code on feat/lb-561-every-version-editable, not yet proven |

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
answer: deferred to Settings — pm:answers.md "whoever can reach Settings › Connectors, not a document-page question". Not the recommended option, and not decided here: who may reconnect is a connector-permission question for the Settings chapter (part-9-settings) to settle alongside its other connector rules, once that chapter is written. Until then this page asserts no gate; who_may above is the document-page default and not a confirmed answer. Since 2026-11-11 the app renews no connection at all (dec.2026-11-11.word-sync-pause-shows-instructions): renewing happens only in the UnifyApps platform, which is where this answer put it, and the popup tells a legal admin to do it there and anyone else to ask a legal admin. Check again, which renews nothing, is open to lawyers and legal admins, as Open in Word is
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

```question
id: q.legal-document-reconnect-the-shared-login
blocks: [legal-document.reconnect-editor.k.who-may]
ask: Word sync signs in to SharePoint through one shared workspace login, the same one for every document, not each person's. When that login expires, Word sync stops for every document at once. The plan was a "Not syncing" line on each document open in Word, and a Reconnect button that renews the shared login, after which every paused document catches up version by version; if the platform does not let the app renew the login, the button becomes a link to the connection's settings page, where an admin renews it. Is this plan OK?
options: [yes, as above; something else (tell us)]
recommended: yes, as above
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: something else, in his own words — pm:answers.md "popup with instructions on what to do". Apoorva Ankit, Atlas LB-561, 2026-11-11 (comment e_6af4a7f42a78505607e4dcfd, a reply to e_6af4a30c808b9a35b8c221f3). Not the recommended option. No Reconnect button renews the shared login: while Word sync is paused the page shows a popup that says what happened and what to do, and Check again catches up. This makes that comment's question 1, who may press a Reconnect that renews the login, moot. Recorded as dec.2026-11-11.word-sync-pause-shows-instructions, carried by legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions and the four rules after it
```
