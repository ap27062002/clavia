---
who: Apoorva Ankit
date: 2026-11-05
kind: request
part: part-4-requests
source: said in chat, answering two open questions on legal-document.edit-in-place
---

# Request: Word and the request page edit together, and the clash offer is confirmed

The PM was shown the two open questions with their options and answered both.

## 1. Open in Word no longer locks the page (q.legal-document-edit-in-place-while-in-word)

Her words, as given:

The alternative on the table is both-at-once with the Word copy merged back.

She chose the alternative, not the recommended option. Read plainly: while someone has the document
open in Word, it may also be typed into on the request page, both at once, and the Word copy coming
back is merged with what was typed in the app. The read-only state and the "Open in Word by
<names>. Edit it there, or wait until it comes back." line go.

**What she did not say:** how the merge resolves when the Word copy and the app's typing touched
the same paragraph. The existing per-paragraph clash handling (Use theirs / Keep mine,
legal-document.edit-in-place.r.a-clash-asks-whose-words-stay) is the natural shape, but the
mechanics are the developers'.

## 2. The clash offer stands as drafted (q.legal-document-edit-in-place-clash)

Her words, as given:

this is fine

She confirmed the drafted behaviour exactly: a per-paragraph save guarded by the revision and
paragraph hash as read; a refused save keeps the person's words on the page, marks the paragraph,
and shows "Someone else changed a paragraph you were editing" with Use theirs / Keep mine; any
other failure says Not saved with the reason and a Try again. The Ana-and-Roger example stands.

## Her second follow-up, 2026-11-05: the same version

Her words, as given:

this is wrong it should be the same version

Said about the reclaim-as-version behaviour, with this in front of her: the spec 9.9 line "When
editing stops (the file is closed, or there's been no change for 10 minutes), Clavia saves the
result as a new version called 'Edited in Word' or 'Edited in Google Docs', with the editors'
names", her 31 Oct adoption of it, and the explanation that one Word session = one new version.

Read plainly: a Word or editor session ending creates no new version. The edits land on the same
version — the newest version's live doc — exactly as in-app typing does
(legal-document.edit-in-place.r.typing-makes-no-version is the model, and the both-at-once answer
above already has the Word copy merging into what was typed on the page). The idle close still
happens: reclaimedAt still stamps, and the 10-minute idle and the meaning of a session are
untouched — those are her separate standing answers. What goes is the version made at reclaim.
Versions now come from uploads alone (legal-document.add). This overrides the spec's 9.9
version-on-close line and changes the version half of dec.2026-11-02.an-editor-session-closes-on-idle;
it is hers to make — the 2 Nov decision was the developers', delegated, two-way and explicitly hers
to change, and the spec adoption was hers, one line of which she is re-ruling.

**What she did not say:**

1. **What the Activity thread says when a session closes with changed text.** The old version line
   (kind.legal-activity-ev.version) was written at reclaim. The plain reading: the edits are already
   recorded per save by legal-document.edit-in-place.r.each-save-records-its-editor, and whether a
   session-closed line remains is the developers' call.
2. **What happens to approvals that re-asked on a new version from Word.** The re-ask now hangs on
   uploads alone — noted, not ruled.

## Her third follow-up, 2026-11-05: the idle drops to 30 seconds

Her words, as given, two lines a moment apart:

make the 10 minutes idle to 1 minute

to 30 sec

Read plainly: the editor-session idle timeout drops from 10 minutes to 30 seconds, the same for
both SharePoint and Google Docs. The final value is 30 seconds. This changes her own 31 Oct answer
(q.legal-document-reclaim-idle-minutes, "10 minutes, the same for both SharePoint and Google Docs,
as the 2026-10-30 spec already says") — her own answer, hers to change.

**What she did not say:** how often the sync checks. The timer cadence stays the developers' call
(dec.2026-11-02.an-editor-session-closes-on-idle chose the trigger), but it must now look at least
about every 30 seconds for the number to mean anything: the deployed Editor Sync runs once a
minute, so a close would land between 30 and roughly 90 seconds after the last change, and the
deployed idle test counts whole minutes (`idleMinutes`, default 10), so 30 seconds cannot even be
configured today. Both are the developers' mechanics.
