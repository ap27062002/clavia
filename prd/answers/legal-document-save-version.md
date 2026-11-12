---
id: book.answer-legal-document-save-version
kind: generated
title: What happens when someone does this: Save a document's live doc as its next version
status: generated
---

# What happens when: Save a document's live doc as its next version

Action `legal-document.save-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/save-version.md](../part-4-requests/legal-document/save-version.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.request-page.version-save`.
- **Its own rules:** 7 (7 removed).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Removed on 2026-11-03** (dec.2026-11-03.save-as-version-is-removed): the editor saves as you type, so
Save as Version is no longer in the version menu. Versions come from an upload alone
(legal-document.add); since 2026-11-05 a Word session makes none either
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version). Versions saved before stay. What follows is the action as it was.

A lawyer or a legal admin picks Save as Version in a document's version menu. What they have typed in
place and not yet saved is saved first (legal-document.edit-in-place). Then `Legal Document | Save
Version` freezes the live doc as a new doc version (`POST /api/doc/<id>/versions`), adds it to the
document's versions as the next one, named "Our revision", makes it the current version, and writes one
Version line on the request's Activity. When nothing has changed since the newest version, no version
is made. When an approval was waiting on the version before, the person is then asked whether to ask
the same people again on the new version.

(from [part-4-requests/legal-document/save-version.md](../part-4-requests/legal-document/save-version.md))

## 2. Rules it follows

#### legal-document.save-version.r.save-as-version-freezes-the-live-doc · Save as Version freezes the live doc as the next version
**When** someone picks Save as Version on a document, **the system shall** first save what was typed in place and not yet saved, and refuse to go on if any of it could not be saved; it **shall** then freeze the live doc as a new doc version, add it to the document's versions as the next one, named "Our revision", by the caller, set it as the current version, and write one Version line on the request's Activity.
- Status: removed.
- Example legal-document.save-version.x.ana-saves-v3: Given the Northwind NDA on RQ-1750 has v1 and v2, and Ana has typed "three years" into v2 in place. When Ana opens the version menu and picks Save as Version. Then her last words are saved first, then a toast reads "Saved as v3 of Northwind NDA"; the version menu shows v3, Our revision · Latest, by Ana; read back: the request's Activity has a line "added v3 of Northwind NDA: Our revision".
- Example legal-document.save-version.x.two-saves-at-once: Given the Northwind NDA ends at v3, and Ana and Roger both have it open. When Ana and Roger pick Save as Version at the same moment. Then each press makes one version, one after the other, v4 and v5, numbered from what the document holds when each runs; a second press by Ana while hers still runs does nothing; read back: the version menu lists v4 and v5, and the thread has two Version lines.

#### legal-document.save-version.r.refuses-what-cannot-take-a-version · A document that cannot take a version is refused and nothing is written
**If** the document is gone, deleted, has no live doc, or is out for signature, **then the system shall** refuse with the reason ("no such document", "that document was deleted", "<title> has no text to version (a file, or a comparison)", "<title> is locked while it is out for signature") and write nothing; the version menu does not offer Save as Version on a locked document, a comparison or one with no live doc.
- Status: removed.
- Example legal-document.save-version.x.a-signed-document-is-not-offered: Given the Northwind NDA is signed. When Ana opens its version menu. Then Save as Version is not in the menu; called directly, Legal Document | Save Version answers "Northwind NDA is locked while it is out for signature" and writes nothing.

#### legal-document.save-version.r.a-failed-freeze-writes-nothing · When the freeze fails, nothing is written
**If** the live doc cannot be frozen as a doc version, **then the system shall** answer with the service's error and **shall not** add a version or an Activity line; the screen says "Not saved as a version" with that reason.
- Status: removed.
- Example legal-document.save-version.x.the-freeze-fails: Given the editable-docs service refuses the freeze. When Ana picks Save as Version. Then a toast reads "Not saved as a version" with the service's reason; the version menu still ends at the version it had.

#### legal-document.save-version.r.who-may · Only the legal side saves a version
**The system shall** offer Save as Version only to a signed-in user whose Legal Brain app role is Legal or Admin. `Legal Document | Save Version` itself does not read the caller's role.
- Status: removed.
- Example legal-document.save-version.x.a-requester-has-no-save-as-version: Given Priya has no Legal or Admin app role. When Priya opens the Northwind NDA's version menu. Then Save as Version is not in it.

#### legal-document.save-version.r.the-saved-version-has-no-file · A saved version has no file of its own
**When** a version is saved from the live doc, **the system shall** store it as a doc version with no file, so it is read from the live doc while it is the newest, and an older such version has no Word preview or stored text of its own.
- Status: removed; answered: q.legal-document-save-version-has-no-file.
- Example legal-document.save-version.x.ana-saves-v3: Given the Northwind NDA on RQ-1750 has v1 and v2, and Ana has typed "three years" into v2 in place. When Ana opens the version menu and picks Save as Version. Then her last words are saved first, then a toast reads "Saved as v3 of Northwind NDA"; the version menu shows v3, Our revision · Latest, by Ana; read back: the request's Activity has a line "added v3 of Northwind NDA: Our revision".

#### legal-document.save-version.r.skips-when-nothing-changed · A save with nothing new is skipped
**If** the live doc's revision is the one the newest version already froze, **then the system shall** make no version and say "Nothing has changed since v<n>, so no new version was made."
- Status: removed; answered: q.legal-document-save-version-skips-no-change.
- Example legal-document.save-version.x.saved-twice-with-no-change: Given Ana has just saved the Northwind NDA as v3, and typed nothing since. When Ana picks Save as Version again. Then a toast reads "Nothing has changed since v3, so no new version was made."; read back: the version menu still ends at v3, and the thread has no second Version line.

#### legal-document.save-version.r.asks-to-restart-a-waiting-approval · After the version is saved, the person is asked whether to ask for a waiting approval again
**When** a version is saved and an approval was waiting on the version before it, **the system shall** ask "v<from> was waiting for approval from <names>. You edited the document: ask them again on v<n>?" with Restart approval, which stops the ask on v<from> and asks the same people, level by level and with the same number of days, on v<n>, and Keep it on v<from>, which changes nothing; typing in place never touches an approval.
- Status: removed; answered: q.legal-document-edit-restarts-approval.
- Example legal-document.save-version.x.an-approval-is-asked-again: Given v3 of the Northwind NDA is waiting for approval from Asha; Ana edits the payment clause in place. When Ana picks Save as Version, then Restart approval on the question that follows. Then v4 is saved, and the toast asks "v3 was waiting for approval from Asha. You edited the document: ask them again on v4?"; after Restart approval, Asha is asked to approve v4, and the ask on v3 is stopped; read back: the thread reads "stopped asking for approval of v3 of Northwind NDA: v4 replaced it" and "asked Asha to approve v4 of Northwind NDA".

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps its thread and gains one Version line; a refused save writes no line.
  - Rule [legal-document.save-version.r.save-as-version-freezes-the-live-doc](../part-4-requests/legal-document/save-version.md) · Save as Version freezes the live doc as the next version (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is not changed; one of its documents gains a version.
  - Rule [legal-document.save-version.r.save-as-version-freezes-the-live-doc](../part-4-requests/legal-document/save-version.md) · Save as Version freezes the live doc as the next version (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.
- Status (kind.legal-activity-ev.status). Triggers that listen: none.
- Email (kind.legal-activity-ev.email). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Status (kind.legal-activity-ev.status); see [kind.legal-activity-ev.status](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Email (kind.legal-activity-ev.email); see [kind.legal-activity-ev.email](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-document.save-version.x.the-freeze-fails](../part-4-requests/legal-document/save-version.md). Given the editable-docs service refuses the freeze. When Ana picks Save as Version. Then a toast reads "Not saved as a version" with the service's reason; the version menu still ends at the version it had.
- **changed-while-open**: n/a, the documents and Activity are read again after the save, so the open page shows the new version.
- **copy**: n/a, a version is never copied; the doc version is a frozen copy the service keeps, not a new document.
- **deleted-link**: [legal-document.save-version.r.refuses-what-cannot-take-a-version](../part-4-requests/legal-document/save-version.md) · A document that cannot take a version is refused and nothing is written (removed).
- **empty-input**: n/a, it takes no input from the person; with no name given the version is named "Our revision" (legal-document.save-version.r.save-as-version-freezes-the-live-doc).
- **input-while-busy**: [legal-document.save-version.r.skips-when-nothing-changed](../part-4-requests/legal-document/save-version.md) · A save with nothing new is skipped (removed; answered: q.legal-document-save-version-skips-no-change).
- **outside**: [legal-document.save-version.x.a-signed-document-is-not-offered](../part-4-requests/legal-document/save-version.md). Given the Northwind NDA is signed. When Ana opens its version menu. Then Save as Version is not in the menu; called directly, Legal Document | Save Version answers "Northwind NDA is locked while it is out for signature" and writes nothing.
- **part-done**: n/a, the doc version is frozen before the row is written; if the row write then fails, the service holds a doc version no row names, which the next save does not reuse.
- **same-time**: [legal-document.save-version.x.two-saves-at-once](../part-4-requests/legal-document/save-version.md). Given the Northwind NDA ends at v3, and Ana and Roger both have it open. When Ana and Roger pick Save as Version at the same moment. Then each press makes one version, one after the other, v4 and v5, numbered from what the document holds when each runs; a second press by Ana while hers still runs does nothing; read back: the version menu lists v4 and v5, and the thread has two Version lines.
- **time**: n/a, the version is written at once.
- **who-may**: [legal-document.save-version.r.who-may](../part-4-requests/legal-document/save-version.md) · Only the legal side saves a version (removed).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-edit-restarts-approval](../part-4-requests/legal-document/save-version.md) (one-way door, answered): Does an inline edit restart a pending approval? A Word edit does not. If no answer: wait.
- [q.legal-document-save-version-has-no-file](../part-4-requests/legal-document/save-version.md) (two-way door, answered): A version saved from the live doc is a doc version with no Word file and no stored text. While it is the newest it is read from the live doc; once a newer version comes, it has nothing of its own to show, and Download has no file to give. Should Save as Version also store a Word file and the text of the version? If no answer: leave it: an older saved version says it has no text to show.
- [q.legal-document-save-version-is-removed](../part-4-requests/legal-document/save-version.md) (two-way door, answered): The editor saves as you type. Should the version menu still offer Save as Version? If no answer: no: take it out; versions come from uploads and from Word.
- [q.legal-document-save-version-skips-no-change](../part-4-requests/legal-document/save-version.md) (two-way door, answered): If someone saves as a version twice with no change in between, is the second save made? If no answer: skipped: no version is made, and the person is told nothing changed.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
