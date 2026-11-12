---
id: book.answer-legal-document-reconnect-editor
kind: generated
title: What happens when someone does this: Reconnect the editor connector after a token expires
status: generated
---

# What happens when: Reconnect the editor connector after a token expires

Action `legal-document.reconnect-editor`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/reconnect-editor.md](../part-4-requests/legal-document/reconnect-editor.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Reconnect, inside a "Not syncing, reconnect" band" on Request page (target, no code yet: the document pane, beside the "Editing in Word since …" band, while the editor connector's token has expired. Neither the band nor the control exists today).
- **Where the code starts it:** `screen.request-page.reconnect-editor`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). When a document's row shows "Not syncing, reconnect", a
lawyer or legal admin presses Reconnect, which re-authorises the SharePoint or Google connection
and then runs legal-document.reclaim-as-version and legal-comment.sync-comment for everything that
happened on either side while the connector was paused, in the order it happened.

(from [part-4-requests/legal-document/reconnect-editor.md](../part-4-requests/legal-document/reconnect-editor.md))

## 2. Rules it follows

#### legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued · Reconnecting catches up everything queued on either side, in order
**When** a person presses Reconnect on a document whose connector token had expired, **the system shall** re-authorise the connection and then carry over every file change and every comment made on either side while it was paused, in the order each happened, so nothing made during the pause is lost or placed out of sequence.
- Status: decided.
- Example legal-document.reconnect-editor.x.reconnecting-catches-up-what-was-queued: Given RQ-1052's SharePoint token expired an hour ago; in that hour, Ana added a comment in Word and Roger added one in Clavia, in that order. When Ana presses Reconnect. Then the connection is re-authorised; Ana's Word comment and then Roger's Clavia comment sync across, in the order they were made.

#### legal-document.reconnect-editor.r.the-band-clears-once-caught-up · The "Not syncing" band clears once the catch-up finishes
**When** the catch-up finishes, **the system shall** clear the "Not syncing, reconnect" band on the document row, so the row's own state always says whether the connector is live.
- Status: decided.
- Example legal-document.reconnect-editor.x.the-band-clears-once-caught-up: Given the catch-up from the example above has just finished. When Ana looks at the document row again. Then "Not syncing, reconnect" is gone, and the row reads normally again; read back: reopening the document pane afterward shows the queued edits already folded into the latest version, with no band and no reconnect control.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is unaffected; only the one document's connector state and whatever queued on it are caught up.
  - Rule [legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued](../part-4-requests/legal-document/reconnect-editor.md) · Reconnecting catches up everything queued on either side, in order (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the band is read off the document row on every reload, the same as any other field; there is no edit in progress on the Reconnect control itself to lose.
- **copy**: n/a, reconnecting copies nothing; it re-authorises one connection and replays queued changes.
- **input-while-busy**: [q.legal-document-reconnect-pressed-twice](../part-4-requests/legal-document/reconnect-editor.md). Answered question: If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running?
- **outside**: [legal-document.reconnect-editor.x.the-band-clears-once-caught-up](../part-4-requests/legal-document/reconnect-editor.md). Given the catch-up from the example above has just finished. When Ana looks at the document row again. Then "Not syncing, reconnect" is gone, and the row reads normally again; read back: reopening the document pane afterward shows the queued edits already folded into the latest version, with no band and no reconnect control.
- **same-time**: [q.legal-document-reconnect-pressed-twice](../part-4-requests/legal-document/reconnect-editor.md). Answered question: If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running?
- **time**: n/a, it takes effect the moment the person presses Reconnect; nothing about the catch-up depends on when that is, beyond the order the queued changes themselves happened in.
- **who-may**: [q.legal-document-reconnect-who-may](../part-4-requests/legal-document/reconnect-editor.md). Answered question: Reconnect re-authorises a connection to the workspace's own SharePoint site or Google shared drive, which is closer to a connector setting than to editing a document. Is Reconnect open to the same two roles as every other document control (lawyer, legal admin), or does it need the workspace's own connector permission, the same gate Settings › Connectors uses for connecting SharePoint or Google in the first place?

## 8. Where the screen says something else

- screen.request-page.reconnect-editor shows: "Not syncing, reconnect". What really happens: not built yet: the band, the connector pause and the catch-up it describes do not exist in code today (rule [legal-document.reconnect-editor.r.the-band-clears-once-caught-up](../part-4-requests/legal-document/reconnect-editor.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-reconnect-pressed-twice](../part-4-requests/legal-document/reconnect-editor.md) (one-way door, answered): If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running? If no answer: wait.
- [q.legal-document-reconnect-who-may](../part-4-requests/legal-document/reconnect-editor.md) (one-way door, answered): Reconnect re-authorises a connection to the workspace's own SharePoint site or Google shared drive, which is closer to a connector setting than to editing a document. Is Reconnect open to the same two roles as every other document control (lawyer, legal admin), or does it need the workspace's own connector permission, the same gate Settings › Connectors uses for connecting SharePoint or Google in the first place? If no answer: wait.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
