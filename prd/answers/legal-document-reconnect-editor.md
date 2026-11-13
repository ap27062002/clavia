---
id: book.answer-legal-document-reconnect-editor
kind: generated
title: What happens when someone does this: Catch Word up after the workspace's SharePoint sign-in is renewed
status: generated
---

# What happens when: Catch Word up after the workspace's SharePoint sign-in is renewed

Action `legal-document.reconnect-editor`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/reconnect-editor.md](../part-4-requests/legal-document/reconnect-editor.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Check again, in the "Word sync is paused" popup" on Request page (the request page, in a popup shown to a lawyer or legal admin while any Word session of a document on the request is paused (the workspace's SharePoint sign-in expired). The popup says what happened and gives the steps: a legal admin renews the workspace's Microsoft SharePoint connection in the UnifyApps platform's Connections; anyone else asks a legal admin; then Check again. It opens by itself once per paused document, and the row's "Word sync paused" band opens it again. Close closes it; while a check runs, both are off. No control renews a connection. Built in code on feat/lb-561-every-version-editable, not yet proven; the catch-up is draft Legal Document | SharePoint v40, not deployed).
- **Where the code starts it:** `screen.request-page.reconnect-editor`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-4-requests/legal-document/reconnect-editor.md](../part-4-requests/legal-document/reconnect-editor.md))

## 2. Rules it follows

#### legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions · While Word sync is paused, the request page shows a popup with instructions
**While** any Word session of a document on the request is paused, **the system shall** show a lawyer or legal admin on the request page a popup that says Word sync is paused, so edits made in Word are not coming back to Clavia, for every document and not only this one, and **shall** give the steps: a legal admin is told to renew the workspace's SharePoint connection in the UnifyApps platform's Connections (the Microsoft SharePoint connection Word sync signs in through, named on the screen); anyone else is told to ask a legal admin to; then either presses Check again. The popup opens by itself once for each document that pauses, each time the request page is opened; once closed it stays closed for those documents for the rest of that visit, until the band opens it again (legal-document.reconnect-editor.r.the-band-reopens-the-popup), and it opens by itself again when the page's next read of the documents finds another document paused. A requester sees no popup: Word sync is legal's. Built in code, not yet proven.
- Status: decided.
- Example legal-document.reconnect-editor.x.ana-sees-the-popup: Given Ana is a legal admin; the Northwind NDA on RQ-1052 is open in Word; the workspace's SharePoint sign-in expired, so the NDA's Word session is paused. When Ana opens RQ-1052. Then a popup says Word sync is paused, so edits made in Word aren't coming back to Clavia, for every document; its steps tell her to renew the Microsoft SharePoint connection in the UnifyApps platform's Connections, then press Check again; no button in it, or anywhere on the page, renews or makes a connection; she closes it; the NDA's row shows "Word sync paused", and its What to do opens the popup again; read back: after a reload of RQ-1052 the band still shows on the NDA's row, and the popup opens by itself again.
- Example legal-document.reconnect-editor.x.ben-is-told-to-ask-a-legal-admin: Given Ben is a lawyer and not a legal admin; Priya is the requester; the NDA's Word session on RQ-1052 is paused. When Ben opens RQ-1052, and Priya opens it. Then Ben's popup tells him to ask a legal admin to renew the workspace's SharePoint connection, then press Check again; Priya sees no popup.

#### legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document · Check again catches up each paused document, version by version
**When** a lawyer or legal admin presses Check again in the popup, **the system shall** run the catch-up for each of the request's documents that has a paused Word session, one after another, and each catch-up **shall** take that document's paused versions one by one, oldest pause first, as legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued says. Once every paused version is caught up, the popup **shall** close and say Word sync is back, and the rows are read again. While a check runs, Check again and Close are off. Built in code, not yet proven; the catch-up is draft Legal Document | SharePoint v40, not deployed.
- Status: decided.
- Example legal-document.reconnect-editor.x.check-again-after-the-renewal: Given the NDA's v1 and v3 are paused on RQ-1052, and the MSA's v2 is paused too; a legal admin has renewed the workspace's SharePoint connection in the platform. When Ben presses Check again. Then the NDA is caught up, v1 then v3, then the MSA's v2; the popup closes and says Word sync is back; the rows read again with no band.

#### legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open · If the sign-in still does not work, the popup says so and stays open
**If** Check again finds a paused version that still cannot be caught up (the workspace's SharePoint sign-in has not been renewed, or the file still cannot be read), **then the system shall** keep the popup open and say that Word sync is still paused because the SharePoint sign-in still is not working, with the reason for each document; that version stays paused and its band stays. The versions that did catch up stay caught up. Built in code, not yet proven.
- Status: decided.
- Example legal-document.reconnect-editor.x.check-again-before-the-renewal: Given the NDA's v1 is paused on RQ-1052, and nobody has renewed the connection yet. When Ana presses Check again. Then the popup stays open and says Word sync is still paused because the SharePoint sign-in still isn't working, with the NDA's reason; v1 stays paused and its band stays.

#### legal-document.reconnect-editor.r.the-band-reopens-the-popup · The row keeps a small "Word sync paused" band that opens the popup again
**While** a version of a document is paused, **the system shall** show a small "Word sync paused" band on the document's row (naming the version, "v<n>: Word sync paused", when it is not the only version open in Word or not the newest), and for a lawyer or legal admin its "What to do" **shall** open the popup again. Built in code, not yet proven.
- Status: decided.
- Example legal-document.reconnect-editor.x.ana-sees-the-popup: Given Ana is a legal admin; the Northwind NDA on RQ-1052 is open in Word; the workspace's SharePoint sign-in expired, so the NDA's Word session is paused. When Ana opens RQ-1052. Then a popup says Word sync is paused, so edits made in Word aren't coming back to Clavia, for every document; its steps tell her to renew the Microsoft SharePoint connection in the UnifyApps platform's Connections, then press Check again; no button in it, or anywhere on the page, renews or makes a connection; she closes it; the NDA's row shows "Word sync paused", and its What to do opens the popup again; read back: after a reload of RQ-1052 the band still shows on the NDA's row, and the popup opens by itself again.

#### legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection · Nothing in the app renews a connection
**The system shall not** offer any control on the request page that renews, re-authorises or makes a SharePoint connection for Word sync, and **shall not** open the platform's connect-a-new-connection popup from the pause: only a legal admin, in the UnifyApps platform, renews the workspace's connection. Built in code, not yet proven: the Reconnect button that opened the platform's popup for a new connection is gone.
- Status: decided.
- Example legal-document.reconnect-editor.x.ana-sees-the-popup: Given Ana is a legal admin; the Northwind NDA on RQ-1052 is open in Word; the workspace's SharePoint sign-in expired, so the NDA's Word session is paused. When Ana opens RQ-1052. Then a popup says Word sync is paused, so edits made in Word aren't coming back to Clavia, for every document; its steps tell her to renew the Microsoft SharePoint connection in the UnifyApps platform's Connections, then press Check again; no button in it, or anywhere on the page, renews or makes a connection; she closes it; the NDA's row shows "Word sync paused", and its What to do opens the popup again; read back: after a reload of RQ-1052 the band still shows on the NDA's row, and the popup opens by itself again.

#### legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued · Catching up carries over everything queued on either side, in order
**When** the catch-up runs for a document whose Word sessions were paused, **the system shall** carry over every file change and every comment made on either side while it was paused, in the order each happened, so nothing made during the pause is lost or placed out of sequence. Check again starts it (legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document), once a legal admin has renewed the workspace's SharePoint connection in the platform; nothing here renews the connection.
- Status: decided.
- Example legal-document.reconnect-editor.x.reconnecting-catches-up-what-was-queued: Given the workspace's SharePoint sign-in expired an hour ago, and RQ-1052's NDA is paused; in that hour, Ana added a comment in Word and Roger added one in Clavia, in that order; a legal admin has since renewed the connection in the platform. When Ana presses Check again. Then Ana's Word comment and then Roger's Clavia comment sync across, in the order they were made.

#### legal-document.reconnect-editor.r.the-band-clears-once-caught-up · The "Word sync paused" band clears once the catch-up finishes
**When** the catch-up of a version finishes, **the system shall** clear that version's "Word sync paused" band on the document row, so the row's own state always says whether Word sync is live.
- Status: decided.
- Example legal-document.reconnect-editor.x.the-band-clears-once-caught-up: Given the catch-up from the example above has just finished. When Ana looks at the document row again. Then "Word sync paused" is gone, and the row reads normally again; read back: reopening the document pane afterward shows the queued edits already folded into the version, with no band.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is unaffected; only its documents' paused Word sessions, and whatever queued on them, are caught up.
  - Rule [legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued](../part-4-requests/legal-document/reconnect-editor.md) · Catching up carries over everything queued on either side, in order (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open](../part-4-requests/legal-document/reconnect-editor.md) · If the sign-in still does not work, the popup says so and stays open (decided).
- **changed-while-open**: n/a, the band and the popup are read off the document rows on every reload, the same as any other field; there is no edit in progress in the popup to lose.
- **copy**: n/a, catching up copies nothing; it replays what was queued on each paused version.
- **input-while-busy**: [legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document](../part-4-requests/legal-document/reconnect-editor.md) · Check again catches up each paused document, version by version (decided).
- **outside**: [legal-document.reconnect-editor.x.the-band-clears-once-caught-up](../part-4-requests/legal-document/reconnect-editor.md). Given the catch-up from the example above has just finished. When Ana looks at the document row again. Then "Word sync paused" is gone, and the row reads normally again; read back: reopening the document pane afterward shows the queued edits already folded into the version, with no band.
- **same-time**: [q.legal-document-reconnect-pressed-twice](../part-4-requests/legal-document/reconnect-editor.md). Answered question: If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running?
- **time**: n/a, it takes effect the moment Check again is pressed; nothing about the catch-up depends on when that is, beyond the order the queued changes themselves happened in.
- **who-may**: [legal-document.reconnect-editor.x.ben-is-told-to-ask-a-legal-admin](../part-4-requests/legal-document/reconnect-editor.md). Given Ben is a lawyer and not a legal admin; Priya is the requester; the NDA's Word session on RQ-1052 is paused. When Ben opens RQ-1052, and Priya opens it. Then Ben's popup tells him to ask a legal admin to renew the workspace's SharePoint connection, then press Check again; Priya sees no popup.

## 8. Where the screen says something else

- screen.request-page.word-paused-band shows: "Word sync paused", with What to do. What really happens: the version's Word session is paused on the workspace's expired SharePoint sign-in; What to do opens the popup (dec.2026-11-11.word-sync-pause-shows-instructions) (rule [legal-document.reconnect-editor.r.the-band-reopens-the-popup](../part-4-requests/legal-document/reconnect-editor.md)).
- screen.request-page.reconnect-editor shows: "Check again". What really happens: runs SharePoint's catch-up for each paused document; it renews no connection (dec.2026-11-11.word-sync-pause-shows-instructions) (rule [legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document](../part-4-requests/legal-document/reconnect-editor.md)).
- screen.request-page.reconnect-editor shows: "Word sync is still paused. The SharePoint sign-in still isn't working". What really happens: a paused version could not be caught up; the popup stays open (dec.2026-11-11.word-sync-pause-shows-instructions) (rule [legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open](../part-4-requests/legal-document/reconnect-editor.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-reconnect-pressed-twice](../part-4-requests/legal-document/reconnect-editor.md) (one-way door, answered): If two people on the same request both see "Not syncing, reconnect" and press Reconnect within the same few seconds, does the second press run a second catch-up (risking the same queued comment being synced twice), or does the control disable itself once the first press is already running? If no answer: wait.
- [q.legal-document-reconnect-the-shared-login](../part-4-requests/legal-document/reconnect-editor.md) (one-way door, answered): Word sync signs in to SharePoint through one shared workspace login, the same one for every document, not each person's. When that login expires, Word sync stops for every document at once. The plan was a "Not syncing" line on each document open in Word, and a Reconnect button that renews the shared login, after which every paused document catches up version by version; if the platform does not let the app renew the login, the button becomes a link to the connection's settings page, where an admin renews it. Is this plan OK? If no answer: wait.
- [q.legal-document-reconnect-who-may](../part-4-requests/legal-document/reconnect-editor.md) (one-way door, answered): Reconnect re-authorises a connection to the workspace's own SharePoint site or Google shared drive, which is closer to a connector setting than to editing a document. Is Reconnect open to the same two roles as every other document control (lawyer, legal admin), or does it need the workspace's own connector permission, the same gate Settings › Connectors uses for connecting SharePoint or Google in the first place? If no answer: wait.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
