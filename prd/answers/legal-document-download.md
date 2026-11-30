---
id: book.answer-legal-document-download
kind: generated
title: What happens when someone does this: Download a version as a Word file with the comments the person may read
status: generated
---

# What happens when: Download a version as a Word file with the comments the person may read

Action `legal-document.download`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/download.md](../part-4-requests/legal-document/download.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Download (aria-label)" on A request's document beside a chat (the panel's header); ""Updating to the latest edits…", or "The latest edits couldn’t be shown: <reason>" with Try again" on A request's document beside a chat (above the Word file in the panel, as screen.request-page.version-docx-behind on the request page: since dec.2026-11-14.the-latest-edits-show-on-their-own the panel follows the live doc on its own (legal-document.edit-in-place.r.the-latest-edits-show-on-their-own), one file per person per revision shared with the request page; drawn while the DOCUMENT_EDITING build switch is off (the default)); "Download (aria-label), and Download on the document's ⋯ menu for the newest version" on Request page (the toolbar of the document pane); "a line above the version's Word file: "Updating to the latest edits…" while the Word file with the latest words is made on its own; "The latest edits couldn’t be shown: <reason>" with Try again when that fails; a line saying the file on show lacks edits, with Show with edits (a version typed into before the next upload) or Show with latest edits (a live doc whose revision cannot be read)" on Request page (above the version's Word file. Since dec.2026-11-14.the-latest-edits-show-on-their-own the latest edits show on their own (legal-document.edit-in-place.r.the-latest-edits-show-on-their-own): when the live doc moves past the file on show, the Word file is made a few seconds after the edits stop and swapped in, the file on show kept until the new one is drawn (with no file on show yet, the pane says Opening the document… instead of this line, screen.request-page.version-docx); the stored upload stays while the live doc has not moved. Show with edits and Show with latest edits remain clicks; the view is decided by dec.2026-11-13.the-request-document-is-view-only and drawn while the DOCUMENT_EDITING build switch is off (the default); with it on, the kept editor is drawn instead (screen.request-page.live-doc). The file is the one Download gives (`Legal Document | Word Comments` op write), for the person viewing).
- **Where the code starts it:** `screen.request-page.download`.
- **Its own rules:** 7 (1 decided, 6 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Somebody on a request presses Download on the version the document pane shows, or on the
document's ⋯ menu for its newest version. `Legal Document | Word Comments` (`op: "write"`) makes a
Word copy of that version for the person who pressed it, at that moment, with the comment threads
they may read on that version and no others. The copy is stored nowhere: the link it answers is for
that person only and a new one is made on every press, so the screen never keeps it. The app saves
the file under the document's own name and the version number. A signed copy, or a PDF, is never
rewritten: the server answers `skipped` and the app saves the stored file as it is.

It writes nothing: no field, no history row. The request, the document and its comments are the
same after a download as before it.

(from [part-4-requests/legal-document/download.md](../part-4-requests/legal-document/download.md))

## 2. Rules it follows

#### legal-document.download.r.a-word-copy-made-for-the-person-who-pressed · Download makes a Word copy of the version for the person who pressed it, kept nowhere
**When** somebody presses Download, **the system shall** make a Word copy of the version on show for that person at that moment, answer a link only that person can open, and keep neither the copy nor the link, so every press gets a fresh copy and nobody can reuse another person's.
- Status: today.
- Example legal-document.download.x.a-word-copy-made-for-the-person-who-pressed: Given RQ-1138 has the document Lumen-Acme-Mutual-NDA-TEST, version 1 a .docx. When somebody on the request presses Download on v1. Then a file named "Lumen-Acme-Mutual-NDA-TEST v1.docx" is saved, and no tab is left open; read back: pressing Download again answers a different link, and the first link opens for nobody else.

#### legal-document.download.r.the-copy-holds-only-threads-the-person-may-read · The copy holds every thread for legal, and only their own for anyone else
**Where** the person who pressed Download is legal (they hold an app Legal role, read from the platform; no member record is read, dec.2026-11-02.no-member-records), **the system shall** put every thread on that version into the copy; **where** they are anyone else — the request's assignee or delegate included (dec.2026-11-01.teams-and-roles-decide-visibility) — **the system shall** put in only the threads that mention them or that they wrote, so a Word file never shows a comment the screen would hide (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).
- Status: today; answered: q.legal-document-download-assignee-reads-all.
- Example legal-document.download.x.legal-gets-every-thread: Given v1 of a document has two threads, one mentioning the person who asked and one that does not. When a lawyer, who holds the Legal access role, presses Download on v1. Then the Word file holds both threads with their replies; read back: the person who asked holds no Legal access role, so their page draws no Download and the same call sent by hand answers a file holding only the thread that mentions them.
- Example legal-document.download.x.someone-not-on-the-request-gets-none: Given v1 of Lumen-Acme-Mutual-NDA-TEST has one thread, written by a lawyer and mentioning nobody. When a signed-in user who holds no Legal access role, does not have the request and is not named in it sends a Download for v1 by hand. Then the Word file holds the document and no comment.
- Example legal-document.download.x.a-non-legal-assignee-gets-only-their-threads: Given v1 of a document has three threads: an internal one written by a lawyer that mentions nobody, one that mentions Zoe, and one Zoe wrote; the request is assigned to Zoe, who is on the Non-Legal side (no Legal access role). When Zoe, who holds no Legal access role, sends a Download for v1 by hand, since the page she is shown draws no Download (dec.2026-11-23.a-shared-document-posts-no-update). Then the Word file holds the thread that mentions her and the one she wrote, and not the internal one; read back: a lawyer pressing Download on v1 gets all three.

#### legal-document.download.r.only-the-threads-of-that-version · The copy holds the threads made on that version only
**When** a version is downloaded, **the system shall** put in only the threads made on that version (or carried onto it from Word) and leave out deleted threads, so an older version's copy never carries comments about words it does not have.
- Status: today.
- Example legal-document.download.x.only-the-threads-of-that-version: Given a document has a thread made on v1 and another made on v3. When a lawyer downloads v1. Then the file holds the v1 thread only.

#### legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored · A signed copy or a PDF is saved as it is stored, and a version with nothing in it saves nothing
**When** the version is a signed copy or a PDF, **the system shall** not rewrite it and shall save the stored file as it is; **when** the version has no file and no text, **the system shall** save nothing and say there is nothing to download, rather than save an empty file.
- Status: today.
- Example legal-document.download.x.a-pdf-is-saved-as-stored: Given Need_To_Read's v2 is a PDF, Aadhaar_Consent_Form_(1)_(2).pdf.pdf. When somebody presses Download on v2. Then the stored PDF is saved under its own name, unchanged.

#### legal-document.download.r.a-refusal-is-shown-as-it-comes · A document that is gone, or a copy that could not be made, shows the server's reason
**If** the document was deleted, the version does not exist, or the copy could not be made, **then the system shall** save nothing and show the reason the server gave, and leave the Download control usable for another try.
- Status: today.
- Example legal-document.download.x.a-deleted-document-shows-the-reason: Given a document was deleted in another tab after this page loaded. When somebody presses Download on it here. Then nothing is saved and the screen shows "no such document".

#### legal-document.download.r.one-copy-at-a-time · One copy at a time per page
**While** a copy is being made, **the system shall** hold the Download control and refuse a second press, so a double click makes one copy (dec.2026-10-29.one-call-at-a-time-per-control).
- Status: today.
- Example legal-document.download.x.a-double-click-makes-one-copy: Given a lawyer is looking at v2 of a document. When they double-click Download. Then one Word copy is made and one file is saved.

#### legal-document.download.r.an-edited-older-version-leaves-as-it-stands · An edited older version leaves the app as it stands now
**When** somebody downloads a version, attaches it to an email or sends it for signature, once every version is editable, **the system shall** send that version as it stands now, with its edits: the same words the page shows on that version, in all three; any version, a comparison included, **may** be sent for signature, picked from the dropdown of versions in the send dialog, not only the newest, under the lock of legal-document.r.the-signing-lock-covers-every-version, and a send **shall** be refused while that version is open in Word (legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send). This follows legal-request.r.a-send-starts-two-places-on-any-open-request, which offers any version since the PM's LB-595 answer. LB-595 builds that dropdown and the send of any version; on top of it, once its Signing is deployed, feat.every-version-editable puts the lock of every version and the Word refusal. Not built yet.
- Status: decided; answered: q.legal-document-download-an-edited-older-version.
- Example legal-document.download.x.ana-downloads-an-edited-v1: Given the Northwind NDA has v1 and v2, both added after every version became editable; v1 read "one year" when it was added, and Ana has since typed "two years" into it. When Ana goes back to v1 and presses Download. Then the Word copy reads "two years", the words the page shows on v1; read back: Ana opens the downloaded file and its term clause reads "two years".
- Example legal-document.download.x.ana-sends-an-edited-v1-for-signature: Given the Northwind NDA has v1 and v2, both added after every version became editable, and Ana has typed "two years" into v1. When Ana opens the send dialog, picks v1 from its dropdown of versions and sends it for signature. Then v1 is offered and sent, and the envelope's file reads "two years"; read back: had v1 been open in Word, the send would have been refused and no envelope made; read back: while the envelope is out, v1 and v2 are both read only with "Out for signature or signed, so it is read only.".

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is read for who handles it and is not changed.
  - Rule [legal-document.download.r.a-word-copy-made-for-the-person-who-pressed](../part-4-requests/legal-document/download.md) · Download makes a Word copy of the version for the person who pressed it, kept nowhere (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-document.download.r.a-refusal-is-shown-as-it-comes](../part-4-requests/legal-document/download.md) · A document that is gone, or a copy that could not be made, shows the server's reason (today).
- **changed-while-open**: n/a, the copy is made on the server at the press, so a thread added since the page loaded is in it.
- **copy**: n/a, the copy is made for one person and kept nowhere, so there is no stored copy to duplicate.
- **empty**: [legal-document.download.x.a-pdf-is-saved-as-stored](../part-4-requests/legal-document/download.md). Given Need_To_Read's v2 is a PDF, Aadhaar_Consent_Form_(1)_(2).pdf.pdf. When somebody presses Download on v2. Then the stored PDF is saved under its own name, unchanged.
- **input-while-busy**: [legal-document.download.x.a-double-click-makes-one-copy](../part-4-requests/legal-document/download.md). Given a lawyer is looking at v2 of a document. When they double-click Download. Then one Word copy is made and one file is saved.
- **not-found**: [legal-document.download.x.a-deleted-document-shows-the-reason](../part-4-requests/legal-document/download.md). Given a document was deleted in another tab after this page loaded. When somebody presses Download on it here. Then nothing is saved and the screen shows "no such document".
- **outside**: n/a, the copy is made inside the app's own storage and nothing is sent outside it; the file goes only to the person who pressed.
- **same-time**: n/a, a download writes nothing, so two people downloading at once each get their own copy.
- **time**: n/a, the copy is made at the press, from the version and threads as they are then.
- **who-may**: [legal-document.download.x.legal-gets-every-thread](../part-4-requests/legal-document/download.md). Given v1 of a document has two threads, one mentioning the person who asked and one that does not. When a lawyer, who holds the Legal access role, presses Download on v1. Then the Word file holds both threads with their replies; read back: the person who asked holds no Legal access role, so their page draws no Download and the same call sent by hand answers a file holding only the thread that mentions them.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-download-an-edited-older-version](../part-4-requests/legal-document/download.md) (one-way door, answered): Once every version is editable, an older version can be typed into after it was added. When somebody downloads it, attaches it to an email to the other side, or sends it for signature, which words go: the version as it stands now, with its edits, or as it was added? If no answer: wait.
- [q.legal-document-download-asset-retention](../part-4-requests/legal-document/download.md) (one-way door, answered): This page's own rule says the Word copy a download makes is "stored nowhere." A 2026-11-01 Claude Code audit (reported by Vinay Khatri) found that every `write` op nonetheless makes a new per-person `e_asset` platform file underneath, and nothing ever deletes it. How long should these be kept? If no answer: wait.
- [q.legal-document-download-assignee-reads-all](../part-4-requests/legal-document/download.md) (one-way door, answered): The server also gives every thread to whoever the request is assigned or delegated to, even when that person is not legal. The comment rule names only legal and the person who asked. Should the assignee or delegate read every thread when they are not legal? If no answer: wait.
- [q.legal-document-download-invited-legal](../part-4-requests/legal-document/download.md) (one-way door, answered): The server counts a member as legal by role alone (admin or lawyer) and never reads the member's status, so a lawyer who was invited and has not joined, or a member taken off, still gets every thread in a downloaded Word file. Should only a member whose status is member count as legal? If no answer: wait.
- [q.legal-email-attachment-keeps-the-words-sent](../part-4-requests/legal-document/download.md) (one-way door, answered): Once a version can be edited after it was mailed, should the email keep a record of the exact words that left? If no answer: keep today: the email keeps only the document id and the version number, and nothing new is written.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
