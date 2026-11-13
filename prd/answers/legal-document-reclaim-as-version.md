---
id: book.answer-legal-document-reclaim-as-version
kind: generated
title: What happens when someone does this: Close an idle editor session
status: generated
---

# What happens when: Close an idle editor session

Action `legal-document.reclaim-as-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/reclaim-as-version.md](../part-4-requests/legal-document/reclaim-as-version.md).

## In short

- **Who may:** Editor connector (`actor.editor-connector`), timer.editor-idle (`timer.editor-idle`).
- **Started from:** Editor connector (outside).
- **Where the code starts it:** `timer.editor-idle`.
- **Its own rules:** 7 (3 decided, 3 removed, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When editing stops — 30 seconds pass with no change reaching Clavia from the file, the same for both
editors (q.legal-document-editor-idle-is-30-seconds; 10 minutes until 2026-11-05) — Clavia closes
the live session on `legal-document.f.editor-file` by stamping its reclaimed time. No version is
made: the session's edits land on the newest version's live doc as the session closes (or as a
closed session's file takes new text), exactly as typing on the page does, and versions come from
uploads alone (legal-document.add). That is the PM's
ruling of 2026-11-05 (q.legal-document-a-word-session-makes-no-version); until then this page had
the close save the file as a new version "Edited in Word" or "Edited in Google Docs", which is the
superseded rule kept below, and the action's id keeps the name that behaviour gave it.

Built for Word: `Legal Document | Editor Sync` runs every minute and calls `Legal Document |
SharePoint` `sync`. Since LB-493 (SharePoint v18, Add v15, deployed 2026-11-05) the sync makes
no version: when the file's text changed, it calls `Legal Document | Add` with `intoLiveDoc`, which
writes the text onto the newest version's live doc with the guarded replace, credits the person who
opened the file as the last editor and adds one Activity line "edited <title> in Word", and then
stamps the close (`f.2026-11-05-editor-sync-still-makes-a-version` in `prd-work/findings.md`, fixed).
When the live doc moved since the Word file was last in step with it (typing on the page after a
close), what is on it is first kept as a snapshot on the newest version, the shape an upload keeps
(legal-document.edit-in-place.r.typed-text-stays-on-its-version). Since LB-507 (#406) a session
with a starting revision is merged paragraph by paragraph instead, a paragraph both sides changed
waiting as a clash (legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it;
`f.2026-11-05-word-text-replaces-the-live-doc-wholesale`, fixed). A file made from an older version than
the newest (an upload since the open) is not brought in: the session closes with the reason. Once
every version is editable (feat.every-version-editable, not built yet), such a file is brought into
the version it was made from, when that version has its own editable doc
(legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version). A file
with no text closes the session without writing. A write the live doc refuses leaves the session
open for the next sync, and after 5 failures in a row the reason is kept for the screen. Google Docs has no
open yet (legal-document.open-in-editor), so there is no Google session to close.

(from [part-4-requests/legal-document/reclaim-as-version.md](../part-4-requests/legal-document/reclaim-as-version.md))

## 2. Rules it follows

#### legal-document.reclaim-as-version.r.a-session-close-makes-no-version · A session close stamps the time and makes no version
**When** an editor file has had no change reach Clavia for 30 seconds, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed, and **shall not** save a version: the session's edits land on the newest version's live doc as the session closes (once every version is editable, on the editable doc of the version the file was made from, legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version), exactly as words typed on the page do (legal-document.edit-in-place.r.typing-makes-no-version), and a version comes from an upload alone (legal-document.add).
- Status: decided.
- Example legal-document.reclaim-as-version.x.an-edited-session-closes-on-the-same-version: Given the Northwind NDA's newest version is v3, and Ana adds a sentence to it in Word; nobody touches the file for the next 30 seconds. When the editor timer's sync finds the file idle. Then the session is closed: the document's editor-file carries a reclaimed time later than its opened time, and the band showing who has it open disappears; no version is saved: Ana's sentence lands on v3's live doc as the session closes, exactly as if she had typed it on the page; the Activity thread gets one line, "edited Northwind NDA in Word", by Ana, who is also the document's last editor; read back: the version menu, opened after a reload, still ends at v3, and v3 shows Ana's sentence.
- Example legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version: Given Ana opens the Northwind NDA in Word and closes it without typing anything. When the editor timer's sync finds the file idle for 30 seconds. Then the session is closed: the document's editor-file carries a reclaimed time later than its opened time; no version is added — a close never adds one; read back: the document can now be sent for signature.

#### legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version · A Word file's words come back into the version it was made from
**When** a session's file was made from a version that has its own editable doc, **the system shall** bring the file's words into that version's editable doc as the session closes, as legal-document.reclaim-as-version.r.a-session-close-makes-no-version does for the newest, even when newer versions were added since the file was opened, and **shall not** write them into the newest or any other version; a file made from an older version that has no editable doc of its own (one stored before every version was editable, and older than the newest then) **shall** close with the reason, as today. A file made from the version that was the newest when every version became editable, which holds the document's one live doc, is legal-document.add.r.the-last-version-stored-before. Not built yet.
- Status: decided.
- Example legal-document.reclaim-as-version.x.v2s-file-closes-after-v3-came: Given the Northwind NDA had v1 and v2, both added after every version became editable; Ana opened v2 in Word; while she was in Word, Roger uploaded v3. When Ana changes "one year" to "two years" in her v2 file and stops; 30 seconds pass. Then the session closes, and no version is made; read back: Ana reloads the request page and v2 reads "two years"; v3 reads as Roger uploaded it.

#### legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send · Which Word sessions refuse sending a version for signature
**If** somebody sends a version of a document for signature while a Word session is open on that document, **then the system shall** do what q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send decides. A session on the version being sent refuses the send, as legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open does for the document's one file today. This rule used to refuse a session on any other version too, because the send locked every version; since the PM's ruling of 2026-11-09 the send locks the version sent alone (legal-document.r.the-signing-lock-covers-the-version-sent), so a session on another version no longer races the lock, and whether it still refuses the send is the open question. Not built yet.
- Status: unknown; open: q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send.
- Example legal-document.reclaim-as-version.x.v1-in-word-stops-v3-going-out: Given the Northwind NDA has v1 and v3, both added after every version became editable; Ana has v1 open in Word. When Roger sends v3 for signature, which runs the signing action (legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open names the refusal). Then whether the send is refused while Ana's v1 session is open is q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send; under the recommended option it goes through, v3 alone is locked, and Ana keeps editing v1 in Word; had Ana had v3 open in Word, the send would be refused and no version locked.

#### legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · An idle editing session is closed, and saved as a new version when its text changed
**When** an editor file has had no change reach Clavia for 10 minutes, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed; **and when** its text did change, **the system shall** also save its contents as a new version named for the editor it came from, carrying every editor's name who had the session open, so the document's version list always reflects what the outside file last held.
- Status: removed.
- Example legal-document.reclaim-as-version.x.idle-session-becomes-a-version: Given Ana and Roger both have the Northwind NDA open in Word, inside RQ-1052's folder; neither has typed anything for the idle length the connector watches for. When the idle timeout fires. Then under the removed rule, a new version was saved, named "Edited in Word", carrying both Ana's and Roger's names; since the 2026-11-05 ruling no version is made; legal-document.reclaim-as-version.x.an-edited-session-closes-on-the-same-version is the behaviour now.

#### legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it · The version from the editor names the person who opened the file, who becomes the document's last editor
**When** an editor session's text is saved as a new version, **the system shall** credit the version to the person who last opened the file in Clavia during that session (when nobody opened it since the last close, the last person who ever did), list everyone who opened it during the session on the version, name that person on the request's Activity line, and set the document's last editor to that person, at the moment the editor last saved the file.
- Status: removed.
- Example legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it: Given Ana opens the Northwind NDA in Word from Clavia and adds a sentence; Word saves it at 10:02; nobody touches the file for the idle length. When the editor timer's sync finds the file idle. Then under the removed rule, v4 "Edited in Word" was saved, by Ana, with Ana as its only editor, and the Activity read "added v4 of Northwind NDA: Edited in Word", by Ana; since the 2026-11-05 ruling no version is made, and how the session's edits stamp the document's last editor is the developers' mechanics.

#### legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval · Reclaiming a new version leaves any approval waiting on the one before it exactly as it is
**When** a reclaimed version is saved and the document's last version had an approval waiting on it, **the system shall not** replace, reset or otherwise touch that approval — an in-place Word edit is not treated as a fresh upload, on the ground that small wording changes should not restart a sign-off every time.
- Status: removed.
- Example legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval: Given v3 of the Northwind NDA has an approval waiting on Roger's manager; Ana opens v3 in Word and edits it; the idle timeout closes the session. When the session closes. Then under the removed rule, the reclaim saved v4 and left the approval waiting on v3 exactly as it was; since the 2026-11-05 ruling no version is made at all, so nothing can disturb the approval; the re-ask hangs on uploads alone.

#### legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open · Sending for signature is refused while anybody has the document open for editing
**When** somebody tries to send a document for signature while it has a live editor session open, **the system shall** refuse the send, so a document can never become locked while an editing session is still open to race the reclaim this page performs. A locked document's session is therefore never reclaimed into a new version — not because the session is silently dropped, but because it was never there to begin with by the time the document locks.
- Status: decided.
- Example legal-document.reclaim-as-version.x.sending-for-signature-is-refused-while-a-session-is-open: Given Ana has the Northwind NDA open in Word, mid-edit. When Roger tries to send the same document for signature while her session is still open. Then the send is refused, with a reason naming Ana and the open session; Ana's session continues; nothing about it is closed or saved; the document never reaches legal-document.s.out-for-signature with a session still open on it; today the editor session runs, and the refusal is saved in a Signing draft that is not deployed yet.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is unaffected: the close stamps a time on the one document's editor-file and writes nothing else.
  - Rule [legal-document.reclaim-as-version.r.a-session-close-makes-no-version](../part-4-requests/legal-document/reclaim-as-version.md) · A session close stamps the time and makes no version (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, closing a session copies nothing; it stamps a time on the one row the session was on.
- **outside**: n/a, the close writes no version since q.legal-document-a-word-session-makes-no-version, so there is nothing outside it to disturb; the pending-approval rule it once carried is removed above.
- **part-done**: [q.legal-document-editor-idle-is-30-seconds](../part-4-requests/legal-document/reclaim-as-version.md). Answered question: q.legal-document-reclaim-idle-minutes settled the idle at 10 minutes on 31 Oct, the spec's own number. Does that stand?
- **same-time**: [q.legal-document-reclaim-while-locking](../part-4-requests/legal-document/reclaim-as-version.md). Answered question: A document can be sent for signature while somebody still has it open for editing — legal-document.open-in-editor.r.a-locked-document-opens-read-only only covers opening it locked, not a session that was already open when the lock landed. If Ana is mid-edit in Word when Roger sends the document for signature, what happens to her open session?
- **time**: n/a, it takes effect the moment the connector or the timer fires; nothing about the stamp itself depends on when that is.
- **who-may**: n/a, no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-a-word-session-makes-no-version](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): The 2026-10-30 spec's 9.9 line, adopted on 31 Oct, has a session close save the file as a new version "Edited in Word" or "Edited in Google Docs" — one Word session, one new version. Should the close make a version, or should the edits land on the same version, as in-app typing does? If no answer: wait.
- [q.legal-document-approve-and-a-reclaimed-version](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): q.legal-document-reclaim-and-pending-approval deferred this to the approvals pass itself, rather than answering it from the reclaim side. When that pass writes the "approve" verb on legal-document's own actions table, does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload? If no answer: wait.
- [q.legal-document-reclaim-and-pending-approval](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): the "approve" verb on legal-document's own actions table is itself not written yet, and dec.2026-10-30.intake-documents-back-in already owes it with its own one-way doors. Does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, once that approval action exists — or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload? If no answer: wait.
- [q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, open): A send for signature is refused while the document is open in Word. Each version now opens as its own Word file, and since 2026-11-09 a send locks only the version sent. If somebody has v1 open in Word and another person sends v3 for signature, is the send refused? If no answer: wait.
- [q.legal-document-reclaim-session-close-trigger](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): This page already decided a session closes on 10-minute idle or the file being closed. The live code only sets `reclaimedAt` when the document's TEXT changed — a session where somebody only left a comment, or changed nothing at all, never closes, which blocks the already-written "refuse send-for-signature while a session is open" rule from shipping: there is no way to tell a truly-closed session from a comment-only or untouched one. What should actually close a session? If no answer: wait.
- [q.legal-document-reclaim-session-state-is-the-timestamp](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): This page's rule says reclaiming "clears the session off the document." The code only stamps `reclaimedAt` — there is no separate "live session" flag that gets cleared. Is `reclaimedAt` being set itself what "cleared" means, or should there be an explicit separate session-state field? If no answer: wait.
- [q.legal-document-reclaim-while-locking](../part-4-requests/legal-document/reclaim-as-version.md) (one-way door, answered): A document can be sent for signature while somebody still has it open for editing — legal-document.open-in-editor.r.a-locked-document-opens-read-only only covers opening it locked, not a session that was already open when the lock landed. If Ana is mid-edit in Word when Roger sends the document for signature, what happens to her open session? If no answer: wait.
- [q.legal-document-editor-idle-is-30-seconds](../part-4-requests/legal-document/reclaim-as-version.md) (two-way door, answered): q.legal-document-reclaim-idle-minutes settled the idle at 10 minutes on 31 Oct, the spec's own number. Does that stand? If no answer: 10 minutes, the same for both editors, as answered on 31 Oct.
- [q.legal-document-reclaim-idle-minutes](../part-4-requests/legal-document/reclaim-as-version.md) (two-way door, answered): The 2026-10-30 spec's own number for the idle timeout is 10 minutes with no change reaching Clavia from the open file. Is that the number to build, or should it be something else — and should it be the same for both SharePoint and Google Docs, or different per editor? If no answer: 10 minutes, the same for both editors, as the spec already says.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
