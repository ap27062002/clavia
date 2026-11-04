---
id: book.answer-legal-document-reclaim-as-version
kind: generated
title: What happens when someone does this: Reclaim an editor session as a new version
status: generated
---

# What happens when: Reclaim an editor session as a new version

Action `legal-document.reclaim-as-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/reclaim-as-version.md](../part-4-requests/legal-document/reclaim-as-version.md).

## In short

- **Who may:** Editor connector (`actor.editor-connector`), timer.editor-idle (`timer.editor-idle`).
- **Started from:** Editor connector (outside).
- **Where the code starts it:** `timer.editor-idle`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.last-edited-by → keep; legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When editing stops — 10 minutes pass with no change reaching Clavia from the file, the same for both
editors — Clavia pulls the file's current contents in as a new version, named "Edited in Word" or
"Edited in Google Docs", with the editors' names, and closes the live session on
`legal-document.f.editor-file`. The version is credited to the person who opened the file in Clavia,
and the document's last editor (`legal-document.f.last-edited`) becomes that person, at the moment the
editor last saved the file.

Built for Word: `Legal Document | Editor Sync` runs every minute and calls `Legal Document |
SharePoint` `sync`, which saves the version through `Legal Document | Add` with `fromEditor` set
(LB-331). Google Docs has no open yet (legal-document.open-in-editor), so there is no Google session
to bring back.

(from [part-4-requests/legal-document/reclaim-as-version.md](../part-4-requests/legal-document/reclaim-as-version.md))

## 2. Rules it follows

#### legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · An idle editing session is closed, and saved as a new version when its text changed
**When** an editor file has had no change reach Clavia for 10 minutes, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed; **and when** its text did change, **the system shall** also save its contents as a new version named for the editor it came from, carrying every editor's name who had the session open, so the document's version list always reflects what the outside file last held.
- Status: decided.
- Example legal-document.reclaim-as-version.x.idle-session-becomes-a-version: Given Ana and Roger both have the Northwind NDA open in Word, inside RQ-1052's folder; neither has typed anything for the idle length the connector watches for. When the idle timeout fires. Then a new version is saved, named "Edited in Word", carrying both Ana's and Roger's names; the document's editor-file is cleared, so the band showing who has it open disappears; approvals and comparisons on this new version work exactly as they would on an uploaded one.
- Example legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version: Given Ana opens the Northwind NDA in Word and closes it without typing anything. When the editor timer's sync finds the file idle for 10 minutes. Then the session is closed: the document's editor-file carries a reclaimed time later than its opened time; no new version is added, since the text did not change; read back: the document can now be sent for signature.

#### legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it · The version from the editor names the person who opened the file, who becomes the document's last editor
**When** an editor session's text is saved as a new version, **the system shall** credit the version to the person who last opened the file in Clavia during that session (when nobody opened it since the last close, the last person who ever did), list everyone who opened it during the session on the version, name that person on the request's Activity line, and set the document's last editor to that person, at the moment the editor last saved the file.
- Status: decided.
- Example legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it: Given Ana opens the Northwind NDA in Word from Clavia and adds a sentence; Word saves it at 10:02; nobody touches the file for the next 10 minutes. When the editor timer's sync finds the file idle. Then v4 "Edited in Word" is saved, by Ana, with Ana as its only editor; the request's Activity reads "added v4 of Northwind NDA: Edited in Word", by Ana; read back: the document's last editor is Ana, at 10:02.

#### legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval · Reclaiming a new version leaves any approval waiting on the one before it exactly as it is
**When** a reclaimed version is saved and the document's last version had an approval waiting on it, **the system shall not** replace, reset or otherwise touch that approval — an in-place Word edit is not treated as a fresh upload, on the ground that small wording changes should not restart a sign-off every time.
- Status: decided.
- Example legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval: Given v3 of the Northwind NDA has an approval waiting on Roger's manager; Ana opens v3 in Word and edits it; the idle timeout reclaims it as v4. When v4 is saved. Then the approval waiting on v3 is left exactly as it is — not replaced, not reset; Roger's manager is not asked again just because v4 now exists; today the reclaim runs, but the approve action does not exist yet, so there is no waiting approval for it to leave alone.

#### legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open · Sending for signature is refused while anybody has the document open for editing
**When** somebody tries to send a document for signature while it has a live editor session open, **the system shall** refuse the send, so a document can never become locked while an editing session is still open to race the reclaim this page performs. A locked document's session is therefore never reclaimed into a new version — not because the session is silently dropped, but because it was never there to begin with by the time the document locks.
- Status: decided.
- Example legal-document.reclaim-as-version.x.sending-for-signature-is-refused-while-a-session-is-open: Given Ana has the Northwind NDA open in Word, mid-edit. When Roger tries to send the same document for signature while her session is still open. Then the send is refused, with a reason naming Ana and the open session; Ana's session continues; nothing about it is closed or saved; the document never reaches legal-document.s.out-for-signature with a session still open on it; today the editor session runs, and the refusal is saved in a Signing draft that is not deployed yet.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.last-edited-by** (legal-document → n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book): **keep**. The document's last editor now points at the person who opened the file; the platform user itself is not changed.
  - Rule [legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it](../part-4-requests/legal-document/reclaim-as-version.md) · The version from the editor names the person who opened the file, who becomes the document's last editor (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is unaffected; only the one document gains a version, or only its session closes.
  - Rule [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version](../part-4-requests/legal-document/reclaim-as-version.md) · An idle editing session is closed, and saved as a new version when its text changed (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, reclaiming never copies a document; it adds one version to the one row the session was on.
- **outside**: [legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval](../part-4-requests/legal-document/reclaim-as-version.md) · Reclaiming a new version leaves any approval waiting on the one before it exactly as it is (decided).
- **part-done**: [q.legal-document-reclaim-idle-minutes](../part-4-requests/legal-document/reclaim-as-version.md). Open question: The 2026-10-30 spec's own number for the idle timeout is 10 minutes with no change reaching Clavia from the open file. Is that the number to build, or should it be something else — and should it be the same for both SharePoint and Google Docs, or different per editor?
- **same-time**: [q.legal-document-reclaim-while-locking](../part-4-requests/legal-document/reclaim-as-version.md). Open question: A document can be sent for signature while somebody still has it open for editing — legal-document.open-in-editor.r.a-locked-document-opens-read-only only covers opening it locked, not a session that was already open when the lock landed. If Ana is mid-edit in Word when Roger sends the document for signature, what happens to her open session?
- **time**: n/a, it takes effect the moment the connector or the timer fires; nothing about the save itself depends on when that is.
- **who-may**: n/a, no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-approve-and-a-reclaimed-version](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): q.legal-document-reclaim-and-pending-approval deferred this to the approvals pass itself, rather than answering it from the reclaim side. When that pass writes the "approve" verb on legal-document's own actions table, does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload? If no answer: wait.
- [q.legal-document-reclaim-and-pending-approval](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): the "approve" verb on legal-document's own actions table is itself not written yet, and dec.2026-10-30.intake-documents-back-in already owes it with its own one-way doors. Does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, once that approval action exists — or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload? If no answer: wait.
- [q.legal-document-reclaim-session-close-trigger](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): This page already decided a session closes on 10-minute idle or the file being closed. The live code only sets `reclaimedAt` when the document's TEXT changed — a session where somebody only left a comment, or changed nothing at all, never closes, which blocks the already-written "refuse send-for-signature while a session is open" rule from shipping: there is no way to tell a truly-closed session from a comment-only or untouched one. What should actually close a session? If no answer: wait.
- [q.legal-document-reclaim-session-state-is-the-timestamp](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): This page's rule says reclaiming "clears the session off the document." The code only stamps `reclaimedAt` — there is no separate "live session" flag that gets cleared. Is `reclaimedAt` being set itself what "cleared" means, or should there be an explicit separate session-state field? If no answer: wait.
- [q.legal-document-reclaim-while-locking](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): A document can be sent for signature while somebody still has it open for editing — legal-document.open-in-editor.r.a-locked-document-opens-read-only only covers opening it locked, not a session that was already open when the lock landed. If Ana is mid-edit in Word when Roger sends the document for signature, what happens to her open session? If no answer: wait.
- [q.legal-document-reclaim-idle-minutes](../part-4-requests/legal-document/reclaim-as-version.md) (two-way door, answered): The 2026-10-30 spec's own number for the idle timeout is 10 minutes with no change reaching Clavia from the open file. Is that the number to build, or should it be something else — and should it be the same for both SharePoint and Google Docs, or different per editor? If no answer: 10 minutes, the same for both editors, as the spec already says.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
