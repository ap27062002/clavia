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

- **Who may:** Editor connector (`actor.editor-connector`), timer.editor-idle (`timer.editor-idle`).
- **Started from:** Editor connector (outside).
- **Where the code starts it:** `6add009cf14ba609d4f88640`, `timer.editor-idle`.
- **Its own rules:** 15 (12 decided, 3 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 2 rows.
- **At a glance:** legal-comment.l.document → keep; legal-comment.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Built for SharePoint/Word; Google Docs is owed (see §2's own rule on that). Both directions of
WD-3. When a native comment is added, replied to, resolved or deleted in Word, this creates or
updates the matching `legal_comment` thread in Clavia, tagged with where it came from, at the
next sync, which runs every minute; the file does not have to be idle first (its new text still
waits for legal-document.reclaim-as-version's 10-minute idle window). When a comment is added, replied to,
resolved or deleted in Clavia on a document that has a live editor session, the same change is
written into the native file as a Word comment, by the same person, but held back while Word still
has unsaved changes open, so a push is never lost to a save Word has not made yet.
**This page's own rules said "within a minute" until q.legal-comment-sync-timing-matches-the-code
settled it otherwise on 2026-11-01; LB-422 brought the pull direction back to about a minute on
2026-11-03 (dec.2026-11-03.word-comments-come-back-at-the-next-sync).**

(from [part-4-requests/legal-comment/sync-comment.md](../part-4-requests/legal-comment/sync-comment.md))

## 2. Rules it follows

#### legal-comment.sync-comment.r.a-native-comment-becomes-a-thread · A native comment becomes a Clavia thread, tagged where it came from, at the next sync
**When** a comment is added in Word on a document with a live editor session, **the system shall** create a `legal_comment` thread anchored on the same words, tagged `in-word`, carrying the native comment's own id so a later reply or resolve finds the same thread, at the next sync — within a minute or two, without waiting for the file to go idle.
- Status: decided.
- Example legal-comment.sync-comment.x.a-native-comment-becomes-a-thread: Given the Northwind NDA is open in Word, inside RQ-1052's folder. When Roger's own lawyer, who has a Clavia seat, selects the fee clause in Word and leaves a comment. Then a legal_comment thread appears in Clavia's panel at the next sync, within a minute or two, quoting the fee clause; it is tagged "in Word", and its external-id matches the comment's own id in the .docx.

#### legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one · A Clavia comment on a document with a live session becomes a native one, held while Word has unsaved changes
**When** a comment is added in Clavia on a document that has a live editor session, **the system shall** write the same words as a Word comment on the same text, by the same person, and **shall** hold the push back while Word still has unsaved changes open, sending it once Word has none, rather than promise it lands within a minute regardless.
- Status: decided.
- Example legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one: Given Ana has the Northwind NDA open in Word; the same document is also open in Clavia's own pane. When Ana selects the same fee clause in Clavia and leaves a comment there instead. Then a Word comment appears on the same text once Word has no unsaved changes left open, under Ana's own name.

#### legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways · A reply, a resolve or a delete on either side reaches the other, on each direction's own timing
**When** somebody replies, resolves, reopens or deletes a synced thread on either side, **the system shall** carry that same change to the other side — the pull direction at the next sync, within a minute or two, the push direction once Word has no unsaved changes left open — so the two never disagree about whether a thread is open, replied, resolved or gone, even though neither direction is promised within a fixed minute. While somebody has the document open in Word, SharePoint refuses Clavia's write, so a change made in Clavia does not reach Word until everyone has closed it, and a resolve says so on screen (legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait). With the Clavia pane open in Word, the change crosses in seconds instead (legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds).
- Status: decided.
- Example legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia: Given a synced thread is open on both sides. When somebody marks the Word comment resolved. Then the Clavia thread moves to Resolved at the next sync, within a minute or two, and its Open/Replied/Resolved counts update; read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before.

#### legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait · A resolve in Clavia while the document is open in Word says Word shows it once everyone has closed it
**When** somebody resolves a thread in Clavia's comments pane on a document that is open in Word, **the system shall** say "Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word." in place of "Thread resolved.", because SharePoint refuses Clavia's write while Word holds the file and `Legal Document | SharePoint` does not save it until the file is released, which can be up to an hour after Word is closed. "Open in Word" is the document's live editor session, the same test that draws the "Editing in Word since … by …" band, and the thread must be on the version the Word file holds (`editorFile.version`, else the newest), since a thread on another version is not in the file; otherwise the pane says "Thread resolved." as before. Changes made in Word keep coming back to Clavia within a minute or two.
- Status: decided; answered: q.legal-comment-a-resolve-while-open-in-word.
- Example legal-comment.sync-comment.x.a-resolve-while-open-in-word-says-close-and-wait: Given Ana has the Northwind NDA open in Word, and its row says "Editing in Word since … by Ana"; Roger has the same document's comments pane open in Clavia, with an open thread on the fee clause. When Roger resolves the thread in Clavia. Then the thread moves to Resolved in Clavia at once; the toast says "Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word."; with nobody's session open in Word, or on a thread of an older version than the one in the Word file, the same resolve says "Thread resolved."; read back: after everyone has closed the document and SharePoint releases the file, the Word comment shows as resolved.

#### legal-comment.sync-comment.r.a-reopen-while-open-in-word · What a reopen in Clavia says while the document is open in Word
**When** somebody reopens a thread in Clavia's comments pane on a document that is open in Word, **the system shall** say what q.legal-comment-a-reopen-while-open-in-word decides. The same lock holds the reopen back from Word until everyone has closed it, but the PM's answer names a resolve only, so the pane still says "Thread reopened." today.
- Status: unknown; open: q.legal-comment-a-reopen-while-open-in-word.
- Example legal-comment.sync-comment.x.a-reopen-while-open-in-word: Given Ana has the Northwind NDA open in Word, and a thread on the fee clause is resolved on both sides. When Roger reopens the thread in Clavia. Then the thread is open again in Clavia at once, and the toast says "Thread reopened." until q.legal-comment-a-reopen-while-open-in-word is answered; read back: after everyone has closed the document and SharePoint releases the file, the Word comment is no longer marked done.

#### legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds · With the Clavia pane open in Word, comment changes cross in seconds both ways
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** every 2 seconds compare Word's comments with Clavia's threads, and **shall** carry a resolve, a reopen, a reply, a new comment or a delete made on either side to the other within seconds, in place of the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways: a change made in Word goes to Clavia with Word's file, and a change made in Clavia is made in the open document by the pane. A new Clavia comment goes on the words it quotes, at the same occurrence; one whose words Word no longer has waits for the next round. **While** the pane is closed or hidden, the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways stands.
- Status: decided.
- Example legal-comment.sync-comment.x.with-the-pane-open-a-reply-reaches-word-in-seconds: Given Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open; the counterparty's comment on "injunctive relief without posting a bond" is a thread in Clavia and a comment in Word. When Ana replies "Fees are out." and resolves the thread in Clavia's comments pane; later Roger reopens the comment in Word. Then within seconds Word shows the comment resolved, with a reply "Ana Ortiz: Fees are out." under Roger's name; within seconds of Roger's reopen, Clavia's pane shows the thread open again; read back: Roger closes the pane; a reply Ana makes after that reaches Word on the old timing, not in seconds.

#### legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads · A version's working Word file carries that version's threads, both ways
**When** a comment is added in a version's own working Word file, once every version is editable, **the system shall** make its thread on that version; **and when** a thread is added, replied to, resolved, reopened or deleted in Clavia on a version, **the system shall** carry it into that version's working Word file alone, never into another version's, on the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways. Not built yet: a document's one Word file today is made from its newest version.
- Status: decided.
- Example legal-comment.sync-comment.x.a-comment-in-v1s-word-file: Given the Northwind NDA has v1 and v3, both added after every version became editable; Roger has v1 open in Word. When Roger adds a Word comment "Check this term" on v1's term clause. Then at the next sync a thread "Check this term" by Roger is on v1, on the term clause; v3's working Word file, and v3's comments pane, do not show it; read back: after a reload the comments pane on v1 lists Roger's thread, and the pane on v3 does not.

#### legal-comment.sync-comment.r.no-clavia-account-is-tagged-external · A commenter with no Clavia account is stored by name and email and marked external, and shown by name alone
**When** a native comment syncs in from somebody who has no Clavia account, **the system shall** store their name and email on the thread and mark its author external on the record, and legal-comment.r.origin-does-not-change-who-may-read-it already settles that the mark changes nothing about who may read it. **The comments pane shall** show such a commenter by their name alone: no External tag, and no position or designation in brackets after the name, as Word often writes it ("Priya Nair (Customer Counsel)" reads "Priya Nair"). Changed 2026-11-03 at the PM's ask (LB-423); before that the pane drew an External tag.
- Status: decided.
- Example legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external: Given the Northwind NDA is shared as a Google Doc with the counterparty's own lawyer, who has no Clavia seat. When that lawyer leaves a comment in the Google Doc. Then the thread syncs into Clavia's panel under their name alone, with no External tag and no position after the name; their email is kept on the record; who may read it is unchanged by the external mark — legal-comment.r.origin-does-not-change-who-may-read-it still decides that on the mention list alone; read back: reopening the comments panel afterward still shows the thread under the counterparty lawyer's name, untagged, and the stored author still carries their email and the external mark.

#### legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name · A Word author with no email match may still be matched by an exact, unambiguous full name
**When** a Word comment's author has no email that matches exactly one app user (a platform user of the app; since dec.2026-11-02.no-member-records no member record is read), **the system shall** also try their full name, and **shall** treat it as that user only when exactly one app user shares that exact full name, so a name shared by two or more app users, or matching nobody, still falls back to external.
- Status: decided.
- Example legal-comment.sync-comment.x.a-word-author-matches-by-unique-name: Given a Word comment's author shows as "Ana Flores" with no email, and exactly one app user is named Ana Flores. When the file syncs in. Then the comment's author is stored as that app user, by name, not as External; read back: reopening the thread in Clavia shows it authored by Ana Flores, the app user.
- Example legal-comment.sync-comment.x.a-word-author-with-a-shared-name-stays-external: Given a Word comment's author shows as "Sam Patel" with no email, and two app users are named Sam Patel. When the file syncs in. Then the comment's author is stored as External, by name alone, since the name does not pick out one app user; read back: reopening the thread in Clavia shows it under the name Sam Patel, untagged, and the stored author is marked external, naming nobody's account.

#### legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user · A Word author who is an app user is stored as that user, not as an outside person
**When** a Word comment or a reply to one is read in, **the system shall** store its author as the app user they are, by that user's platform id, name and email, and not mark them external, whenever legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name's tests pick out exactly one person: an email the file gives for them that exactly one of them has, else an exact full name exactly one of them has. The people compared are the platform users a search by name finds and the request's own people (its submitter, deal team and assignee), so the request's people are found even when the search answers nothing. An email two of them share, a deleted user, a first name and initials match nobody, and the author stays external by name and email; whether an email the file gives that matches nobody keeps the author external without trying the name is legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name. Asked on LB-506; before it, every Word author read since 2026-11-02 was stored external (f.2026-11-14-word-comment-people-matched-nobody).
- Status: decided.
- Example legal-comment.sync-comment.x.a-word-author-on-the-request-is-that-user: Given Riya Sen asked for the request, and her Word comment "Please check the term" is in the .docx she uploads, under her name with her work email in the file's people list. When the file is added to the request and its comments are read in. Then the thread is stored with Riya Sen's platform user id, name and email as its author, and is not marked external; read back: reopening the comments pane shows the thread under Riya Sen, and she may edit or delete it as her own.

#### legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name · A Word author whose email no app user has stays external, open
**When** a Word comment's author comes with an email that no app user has, **the system shall** keep the author external by name and email and not try their full name, if the PM answers q.legal-comment-word-author-unknown-email that way; it is open. dec.2026-11-01.word-author-exact-name-matching-allowed lets a full name match when the email "matches no app user", which also lets an outside person who shares an app user's full name, writing from their own email, be stored as that user. The step prepared for LB-506 keeps such an author external and does not try the name (`ours`, not yet deployed); the PM decides which stands.
- Status: unknown; open: q.legal-comment-word-author-unknown-email.
- Example legal-comment.sync-comment.x.an-outsider-sharing-a-name-stays-external: Given an outside lawyer named Vinay Khatri writes a Word comment from vinay@northwind-legal.com, an email no app user has, and exactly one app user is named Vinay Khatri. When the file's comments are read in. Then the thread's author is stored external, as Vinay Khatri with vinay@northwind-legal.com, and carries no user id; read back: reopening the comments pane shows the thread under Vinay Khatri, and the app user Vinay Khatri is not offered Edit or Delete on it.

#### legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read · A thread stored with outside people before LB-506 is matched again on its next read, open
**When** a Word file is read again that carries a thread stored before LB-506 with an external author or no Word mentions, **the system shall** store the app users its author, reply authors and @mentions now match, adding mentions and taking none out, if the PM answers q.legal-comment-word-rematch-stored-threads that way; it is open. Threads read since 2026-11-02 are stored with external authors and no Word mentions. Whether the next read of their file changes the stored author and reply authors, and adds mentions (never taking one out), is a one-way door on stored data and on who may read those threads. The step prepared for LB-506 can do it but ships with it off (`REMATCH_STORED = false`); until answered, a stored thread keeps what it was stored with, as before.
- Status: unknown; open: q.legal-comment-word-rematch-stored-threads.
- Example legal-comment.sync-comment.x.a-thread-stored-external-is-put-right: Given a thread read from Word on 2026-11-05 is stored with its author "Vinay Khatri" marked external, and exactly one app user is named Vinay Khatri. When the document's Word file is read again with the thread still in it. Then the thread's author becomes that app user, with their id, name and email; read back: the stored author carries the user id and no external mark.

#### legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches · A Word @mention names the app user it picks out, and nobody when it is unsure
**When** a Word comment names someone with @, **the system shall** add that person to the thread's mentions, which is what lets someone outside legal read it, only when it picks out exactly one app user: when Word's mention picker links an email to the name, by that email alone, when exactly one of them has it, and nobody otherwise (the name is not tried); with no email, by the name, trimmed, inner spaces of any kind collapsed and in any case, when exactly one of them has that full name; else, for a one-word typed "@First", when exactly one of the request's own people (its submitter, deal team and assignee) has that first name. A first name alone is never matched against anyone outside the request, and a two-word name is never matched by its first word. An email or a name two people share, an email nobody has, and a deleted user name nobody, and the words stay as typed. A person a mention names still reads the thread only if they may read the request (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).
- Status: decided.
- Example legal-comment.sync-comment.x.a-word-mention-of-a-deal-team-member: Given Tom Hale is on the request's deal team and is not legal; a counterparty's Word comment says "@Tom, can you confirm?" typed with no picker, and no one else on the request is called Tom. When the file's comments are read in. Then the thread's mentions hold Tom Hale's user id and name; read back: signed in as Tom Hale, the request's comments pane lists that thread.
- Example legal-comment.sync-comment.x.a-word-mention-of-a-shared-name-names-nobody: Given two app users are named Sam Patel; a Word comment says "@Sam Patel to review" with no email behind the name. When the file's comments are read in. Then the thread's mentions name nobody, and the words stay as typed; read back: signed in as either Sam Patel, if they are not legal, the comments pane does not list that thread.

#### legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread · Deleting the commented text in the editor keeps the thread, marked
**When** the words a synced thread is anchored on are deleted inside the editor, **the system shall** keep the thread and mark it "text removed", still quoting what it was on, rather than drop the thread or leave it silently unanchored.
- Status: decided.
- Example legal-comment.sync-comment.x.commented-text-removed-in-the-editor: Given a synced thread quotes a sentence in the fee clause. When somebody deletes that sentence while editing in Word. Then the thread is kept, marked "text removed", and still shows the words it was on; it is not deleted and not silently reattached to different words; read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document.

#### legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes · A connector token expiring pauses the sync and queues what happens meanwhile
**When** the workspace's SharePoint connection sign-in expires (Word sync signs in through that one connection for every document, legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection), **the system shall** stop syncing every paused version and show "Word sync paused" on its document row, and **shall** carry over every comment made on either side while it was paused once legal-document.reconnect-editor runs (Check again, after a legal admin renews the connection in the platform).
- Status: decided.
- Example legal-comment.sync-comment.x.token-expiry-pauses-sync: Given the workspace's SharePoint connection sign-in has expired. When Ana adds a comment in Word, and separately Roger adds one in Clavia. Then neither comment reaches the other side yet; the document row shows "Word sync paused"; once legal-document.reconnect-editor runs, both comments sync across in whichever order they were made; read back: reopening the comments panel after reconnecting shows both Ana's and Roger's comments, on both sides.

## 3. What happens to linked things

### Links this action changes

- **legal-comment.l.document** (legal-comment → legal-document): **keep**. The document is unaffected; only the comment thread is created or updated.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from, at the next sync (its words are above).
- **legal-comment.l.request** (legal-comment → legal-request): **keep**. The request is unaffected.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from, at the next sync (its words are above).

## 4. People part way through

- **in Google Docs (Legal comment origin kinds)** (`kind.legal-comment-origin.in-google`): **n/a: not a wait state**. The same, for a Google Doc comment.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from, at the next sync (its words are above).
- **in Word (Legal comment origin kinds)** (`kind.legal-comment-origin.in-word`): **n/a: not a wait state**. The commenter sees their own words land in Clavia's panel at the next sync, within a minute or two.
  - Rule [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread](../part-4-requests/legal-comment/sync-comment.md) · A native comment becomes a Clavia thread, tagged where it came from, at the next sync (its words are above).

## 5. Step kinds and triggers it reaches

It edits a list that people walk through (kind.legal-comment-origin). Each kind with an outside effect has its row in section 4.

History types it writes, and the triggers that listen to them:

- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, syncing a comment never copies a document or a request; it creates or updates one legal_comment row.
- **outside**: [legal-comment.sync-comment.x.commented-text-removed-in-the-editor](../part-4-requests/legal-comment/sync-comment.md). Given a synced thread quotes a sentence in the fee clause. When somebody deletes that sentence while editing in Word. Then the thread is kept, marked "text removed", and still shows the words it was on; it is not deleted and not silently reattached to different words; read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document.
- **same-time**: [legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia](../part-4-requests/legal-comment/sync-comment.md). Given a synced thread is open on both sides. When somebody marks the Word comment resolved. Then the Clavia thread moves to Resolved at the next sync, within a minute or two, and its Open/Replied/Resolved counts update; read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before.
- **time**: [legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways](../part-4-requests/legal-comment/sync-comment.md) · A reply, a resolve or a delete on either side reaches the other, on each direction's own timing (decided).
- **who-may**: n/a, decided by the developers in dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act: `sync` runs for the editor timer (no signed-in person) or a signed-in lawyer or legal admin; `read` for the timer or whoever legal-document.add lets add a document to that request; `push` is unchanged and still runs under whoever replied.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-comment-a-reopen-while-open-in-word](../part-4-requests/legal-comment/sync-comment.md) (one-way door, open): A reopen in Clavia is held back from an open Word file by the same lock as a resolve. Your LB-433 answer gave the words for a resolve. Should a reopen say the same kind of thing? If no answer: wait.
- [q.legal-comment-a-resolve-while-open-in-word](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): A thread resolved in Clavia does not show as resolved in Word while the document is open there, because SharePoint locks the file and refuses Clavia's write until everyone has closed it (up to an hour after). What should Clavia do? If no answer: wait.
- [q.legal-comment-google-docs-build-now](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): dec.2026-10-31.comment-word-sync-in-full already decided "both editors" in full, but only the SharePoint/Word half is built — nothing for Google Docs exists. The 2026-11-01 audit asked the PM to reconfirm: build Google now, completing the decided scope, or put it off? If no answer: wait.
- [q.legal-comment-sharepoint-library-privacy](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): The shared .docx that backs Word sync holds every comment thread on it — including ones legal keeps to itself — and anyone with access to the SharePoint library can open the file and read them, appearing under the shared service account's name rather than the real author. Should the library be restricted to legal only, or should the file leave out threads a reader isn't meant to see? If no answer: wait.
- [q.legal-comment-sync-timing-matches-the-code](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): This page's rules said a change reaches the other side "within a minute," both directions. The live code instead waits until the Word file has been idle 10 minutes before pulling it in — the same window legal-document.reclaim-as-version already uses — and holds Clavia-side pushes while Word still has unsaved changes open. Which timing should the book say? If no answer: wait.
- [q.legal-comment-word-author-name-matching](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): When a synced Word comment's author has no email match to a member, may it be matched by an exact full name that only one member shares, or should it stay email-only as today? The risk of name-matching: an outside person with the same name is stored as that member, who can then edit or delete words they didn't write. If no answer: wait.
- [q.legal-comment-word-author-unknown-email](../part-4-requests/legal-comment/sync-comment.md) (one-way door, open): A Word comment's author comes with an email no app user has, but with the exact full name of one app user (say an outside lawyer also called Vinay Khatri). Today's rule tries the name and saves them as the app user, who can then edit or delete it. Should an email that matches nobody keep the author as an outside person instead? If no answer: wait.
- [q.legal-comment-word-people-are-app-users](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): Comments written in Word come in with their authors marked as outside people. We have not checked that a person named with @ in Word is matched to the right app user. This matters because people outside legal only see threads that name them. Check and fix before Monday? If no answer: wait.
- [q.legal-comment-word-rematch-stored-threads](../part-4-requests/legal-comment/sync-comment.md) (one-way door, open): Threads read from Word since 2 Nov are saved with their authors as outside people and with no Word @mentions. When their Word file is read again, should Clavia put them right: the author and reply authors become the app users they match, and people now matched by an @mention are added (none taken out), so those people can start reading the thread? If no answer: wait.
- [q.legal-document-editor-sync-who-may](../part-4-requests/legal-comment/sync-comment.md) (one-way door, answered): `f.editor-sync-who-may-has-no-platform-caller` in prd-work/findings.md records that this page's own `who_may` names only actor.editor-connector, but the real calls run under a person's own session: Document Add calls Word Comments' read op under the uploader, and replying to or resolving a synced comment calls SharePoint's push op under whoever did it — even someone only mentioned, not legal. Should `who_may` widen to name that person, with the call itself testing them the way other document actions do? If no answer: wait.

See also: [the legal-comment page](../part-4-requests/legal-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
