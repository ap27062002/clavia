---
id: legal-document.download
kind: action
thing: legal-document
verb: domain
title: Download a version as a Word file with the comments the person may read
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.download]
started_by: []
touches: [legal-document.l.request]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request, legal-comment]
status: draft
old_ids: []
---

# Download a version as a Word file with the comments the person may read

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-download.md](../../answers/legal-document-download.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-document.download.r.a-word-copy-made-for-the-person-who-pressed · Download makes a Word copy of the version for the person who pressed it, kept nowhere
**When** somebody presses Download, **the system shall** make a Word copy of the version on show for that person at that moment, answer a link only that person can open, and keep neither the copy nor the link, so every press gets a fresh copy and nobody can reuse another person's.

```rule
id: legal-document.download.r.a-word-copy-made-for-the-person-who-pressed
ears: event
uses: [legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: today
questions: []
examples: [legal-document.download.x.a-word-copy-made-for-the-person-who-pressed]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "op write: a Word copy for the person asking, made now and stored nowhere, with the threads they may see"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "publicAcl: false, accessScope: 'USER'"
  - fe:data/intakeActions.ts "only({ op: 'write', documentId: input.documentId, version: input.version })"
  - fe:clavia/intake/requestDocuments.ts "const wordFile = async (d: IntakeDocument, v: LiveVersion) => {"
```

**The platform file underneath is swept after a day.** Each press still makes a platform file. Since
[dec.2026-11-02.download-copies-are-swept-after-a-day](../../decisions/dec.2026-11-02.download-copies-are-swept-after-a-day.md),
`write` marks the file as Download's own, and the editor timer (`Legal Document | Editor Sync`) deletes
marked files older than 24 hours; files made before the marker, and every file another feature made,
are never touched. A person whose link is older than a day presses Download again.

#### legal-document.download.r.the-copy-holds-only-threads-the-person-may-read · The copy holds every thread for legal, and only their own for anyone else
**Where** the person who pressed Download is legal (they hold an app Legal role, read from the platform; no member record is read, dec.2026-11-02.no-member-records), **the system shall** put every thread on that version into the copy; **where** they are anyone else — the request's assignee or delegate included (dec.2026-11-01.teams-and-roles-decide-visibility) — **the system shall** put in only the threads that mention them or that they wrote, so a Word file never shows a comment the screen would hide (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).

```rule
id: legal-document.download.r.the-copy-holds-only-threads-the-person-may-read
ears: optional
uses: [legal-comment.f.mentions, legal-comment.f.author]
cases: [who-may]
states: []
status: today
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: [q.legal-document-download-assignee-reads-all]
examples: [legal-document.download.x.legal-gets-every-thread, legal-document.download.x.someone-not-on-the-request-gets-none, legal-document.download.x.a-non-legal-assignee-gets-only-their-threads]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "boolean legal = me != '' && me != '-1' && me != '0' && me != 'null'"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "boolean limited = !legal"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "def mayRead = { Map c -> !limited || (readsReq && namesMe(c)) }"
```

**The assignee half is settled since 2026-11-01 and built since 2026-11-04 (LB-330).** Under
dec.2026-11-01.teams-and-roles-decide-visibility a Non-Legal reader, assignee or delegate or not,
reads only the comments they are tagged in. Until `Legal Document | Word Comments` version 25 the server
handed every thread to whoever the request was assigned or delegated to; that carve-out is gone, and
`f.download-hands-a-non-legal-assignee-every-thread` is fixed. Who counts as legal is no longer a member's role
or status: since dec.2026-11-02.no-member-records it is whoever holds an app Legal role, which
answers q.legal-document-download-invited-legal. Since dec.2026-11-19.side-and-level-roles-given-by-six-teams
legal means the Legal side: the Legal access role, at any level, read against `legalSideRoleIds` in the
settings row's `legalAccess`, with an empty or unreadable setting refusing; a Non-Legal Admin and a
share role Admin are not legal. The run's read of the app's Legal role is a gap until it reads the
side role.

```example
id: legal-document.download.x.a-non-legal-assignee-gets-only-their-threads
rules: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
case: who-may
states: []
given:
  - v1 of a document has three threads: an internal one written by a lawyer that mentions nobody, one that mentions Zoe, and one Zoe wrote
  - the request is assigned to Zoe, who is on the Non-Legal side (no Legal access role)
when: Zoe, who holds no Legal access role, sends a Download for v1 by hand, since the page she is shown draws no Download (dec.2026-11-23.a-shared-document-posts-no-update)
then:
  - the Word file holds the thread that mentions her and the one she wrote, and not the internal one
  - read back: a lawyer pressing Download on v1 gets all three
proof: none
```

#### legal-document.download.r.only-the-threads-of-that-version · The copy holds the threads made on that version only
**When** a version is downloaded, **the system shall** put in only the threads made on that version (or carried onto it from Word) and leave out deleted threads, so an older version's copy never carries comments about words it does not have.

```rule
id: legal-document.download.r.only-the-threads-of-that-version
ears: event
uses: [legal-comment.f.text]
cases: []
states: []
status: today
questions: []
examples: [legal-document.download.x.only-the-threads-of-that-version]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "List ts = !withComments ? [] : rows.findAll { it.removed != true && onVersion(it) && mayRead(it) }"
```

#### legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored · A signed copy or a PDF is saved as it is stored, and a version with nothing in it saves nothing
**When** the version is a signed copy or a PDF, **the system shall** not rewrite it and shall save the stored file as it is; **when** the version has no file and no text, **the system shall** save nothing and say there is nothing to download, rather than save an empty file.

```rule
id: legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored
ears: event
uses: [legal-document.f.versions]
cases: [empty]
states: []
status: today
questions: []
examples: [legal-document.download.x.a-pdf-is-saved-as-stored]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "boolean signed = str(v.signedCopy) != '' || v.pdf == true"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "nothing to make: a signed copy, or a version with no file and no text"
  - fe:clavia/intake/requestDocuments.ts "if (v.url) name = await saveFromUrl(v.url, base)"
  - fe:clavia/intake/requestDocuments.ts "This version has no file and no text, so there is nothing to download."
```

#### legal-document.download.r.a-refusal-is-shown-as-it-comes · A document that is gone, or a copy that could not be made, shows the server's reason
**If** the document was deleted, the version does not exist, or the copy could not be made, **then the system shall** save nothing and show the reason the server gave, and leave the Download control usable for another try.

```rule
id: legal-document.download.r.a-refusal-is-shown-as-it-comes
ears: unwanted
uses: [legal-document.f.removed]
cases: [not-found, call-fails]
states: [legal-document.s.live]
status: today
questions: []
examples: [legal-document.download.x.a-deleted-document-shows-the-reason]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "return no + [error: 'no such document']"
  - fe:clavia/intake/requestDocuments.ts "result.error || 'Could not make the Word file. Try again.'"
```

#### legal-document.download.r.one-copy-at-a-time · One copy at a time per page
**While** a copy is being made, **the system shall** hold the Download control and refuse a second press, so a double click makes one copy (dec.2026-10-29.one-call-at-a-time-per-control).

```rule
id: legal-document.download.r.one-copy-at-a-time
ears: state
uses: []
cases: [input-while-busy]
states: []
status: today
questions: []
examples: [legal-document.download.x.a-double-click-makes-one-copy]
proofs: []
sources:
  - fe:clavia/intake/requestDocuments.ts "const download = (d: IntakeDocument, v: LiveVersion) => void gate.run(() => wordFile(d, v))"
  - fe:clavia/intake/RequestPage.tsx "onClick={() => download(doc, ver)}"
```

#### legal-document.download.r.an-edited-older-version-leaves-as-it-stands · An edited older version leaves the app as it stands now
**When** somebody downloads a version, attaches it to an email or sends it for signature, once every version is editable, **the system shall** send that version as it stands now, with its edits: the same words the page shows on that version, in all three; any version, a comparison included, **may** be sent for signature, picked from the dropdown of versions in the send dialog, not only the newest, under the lock of legal-document.r.the-signing-lock-covers-every-version, and a send **shall** be refused while that version is open in Word (legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send). This follows legal-request.r.a-send-starts-two-places-on-any-open-request, which offers any version since the PM's LB-595 answer. LB-595 builds that dropdown and the send of any version; on top of it, once its Signing is deployed, feat.every-version-editable puts the lock of every version and the Word refusal. Not built yet.

```rule
id: legal-document.download.r.an-edited-older-version-leaves-as-it-stands
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [outside]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-11.an-edited-version-leaves-as-it-stands
questions: [q.legal-document-download-an-edited-older-version]
examples: [legal-document.download.x.ana-downloads-an-edited-v1, legal-document.download.x.ana-sends-an-edited-v1-for-signature]
proofs: []
sources:
  - pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three"
  - pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest"
  - pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog"
  - pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version"
```

## 3. Examples

```example
id: legal-document.download.x.a-word-copy-made-for-the-person-who-pressed
rules: [legal-document.download.r.a-word-copy-made-for-the-person-who-pressed]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1138 has the document Lumen-Acme-Mutual-NDA-TEST, version 1 a .docx
when: somebody on the request presses Download on v1
then:
  - a file named "Lumen-Acme-Mutual-NDA-TEST v1.docx" is saved, and no tab is left open
  - read back: pressing Download again answers a different link, and the first link opens for nobody else
proof: none
```

```example
id: legal-document.download.x.legal-gets-every-thread
rules: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
case: who-may
states: []
given:
  - v1 of a document has two threads, one mentioning the person who asked and one that does not
when: a lawyer, who holds the Legal access role, presses Download on v1
then:
  - the Word file holds both threads with their replies
  - read back: the person who asked holds no Legal access role, so their page draws no Download and the same call sent by hand answers a file holding only the thread that mentions them
proof: none
```

```example
id: legal-document.download.x.someone-not-on-the-request-gets-none
rules: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
case: who-may
states: []
given:
  - v1 of Lumen-Acme-Mutual-NDA-TEST has one thread, written by a lawyer and mentioning nobody
when: a signed-in user who holds no Legal access role, does not have the request and is not named in it sends a Download for v1 by hand
then:
  - the Word file holds the document and no comment
proof: none
```

```example
id: legal-document.download.x.only-the-threads-of-that-version
rules: [legal-document.download.r.only-the-threads-of-that-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - a document has a thread made on v1 and another made on v3
when: a lawyer downloads v1
then:
  - the file holds the v1 thread only
proof: none
```

```example
id: legal-document.download.x.a-pdf-is-saved-as-stored
rules: [legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored]
case: empty
states: []
given:
  - Need_To_Read's v2 is a PDF, Aadhaar_Consent_Form_(1)_(2).pdf.pdf
when: somebody presses Download on v2
then:
  - the stored PDF is saved under its own name, unchanged
proof: none
```

```example
id: legal-document.download.x.a-deleted-document-shows-the-reason
rules: [legal-document.download.r.a-refusal-is-shown-as-it-comes]
case: not-found
states: []
given:
  - a document was deleted in another tab after this page loaded
when: somebody presses Download on it here
then:
  - nothing is saved and the screen shows "no such document"
proof: none
```

```example
id: legal-document.download.x.a-double-click-makes-one-copy
rules: [legal-document.download.r.one-copy-at-a-time]
case: input-while-busy
states: []
given:
  - a lawyer is looking at v2 of a document
when: they double-click Download
then:
  - one Word copy is made and one file is saved
proof: none
```

```example
id: legal-document.download.x.ana-downloads-an-edited-v1
rules: [legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
case: outside
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable; v1 read "one year" when it was added, and Ana has since typed "two years" into it
when: Ana goes back to v1 and presses Download
then:
  - the Word copy reads "two years", the words the page shows on v1
  - read back: Ana opens the downloaded file and its term clause reads "two years"
proof: none
```

```example
id: legal-document.download.x.ana-sends-an-edited-v1-for-signature
rules: [legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
case: outside
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable, and Ana has typed "two years" into v1
when: Ana opens the send dialog, picks v1 from its dropdown of versions and sends it for signature
then:
  - v1 is offered and sent, and the envelope's file reads "two years"
  - read back: had v1 been open in Word, the send would have been refused and no envelope made
  - read back: while the envelope is out, v1 and v2 are both read only with "Out for signature or signed, so it is read only."
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.download~legal-document.l.request | legal-document.l.request | keep | the request is read for who handles it and is not changed | legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | today | see legal-document.download.r.a-word-copy-made-for-the-person-who-pressed |

## 5. People part way through
None: a download writes nothing and edits no kind list, so nobody part way through anything is moved.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.download.k.who-may | who-may | legal-document.download.x.legal-gets-every-thread |
| legal-document.download.k.not-found | not-found | legal-document.download.x.a-deleted-document-shows-the-reason |
| legal-document.download.k.empty | empty | legal-document.download.x.a-pdf-is-saved-as-stored |
| legal-document.download.k.input-while-busy | input-while-busy | legal-document.download.x.a-double-click-makes-one-copy |
| legal-document.download.k.same-time | same-time | n/a: a download writes nothing, so two people downloading at once each get their own copy |
| legal-document.download.k.copy | copy | n/a: the copy is made for one person and kept nowhere, so there is no stored copy to duplicate |
| legal-document.download.k.time | time | n/a: the copy is made at the press, from the version and threads as they are then |
| legal-document.download.k.changed-while-open | changed-while-open | n/a: the copy is made on the server at the press, so a thread added since the page loaded is in it |
| legal-document.download.k.outside | outside | n/a: the copy is made inside the app's own storage and nothing is sent outside it; the file goes only to the person who pressed |
| legal-document.download.k.call-fails | call-fails | legal-document.download.r.a-refusal-is-shown-as-it-comes |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.download.t.making | screen.request-page.download | "Making the Word file…" | the copy is being made for this person | legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | yes |
| legal-document.download.t.nothing | screen.request-page.download | "This version has no file and no text, so there is nothing to download." | nothing is saved | legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored | yes |

## 8. Open questions

```question
id: q.legal-document-download-invited-legal
blocks: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
ask: The server counts a member as legal by role alone (admin or lawyer) and never reads the member's status, so a lawyer who was invited and has not joined, or a member taken off, still gets every thread in a downloaded Word file. Should only a member whose status is member count as legal?
options: [only a member whose status is member counts as legal, and an invited or removed member reads like anyone else; the role alone decides, whatever the status]
recommended: only a member whose status is member counts as legal, and an invited or removed member reads like anyone else
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: neither option: member records are no longer read, and legal is whoever holds an app Legal role (dec.2026-11-02.no-member-records, pm:request-2026-11-02-no-member-records.md "App Legal role (Recommended)"). A member's status no longer matters because nothing reads it
```

```question
id: q.legal-document-download-assignee-reads-all
blocks: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
ask: The server also gives every thread to whoever the request is assigned or delegated to, even when that person is not legal. The comment rule names only legal and the person who asked. Should the assignee or delegate read every thread when they are not legal?
options: [no, only legal reads every thread, and an assignee who is not legal reads like anyone else; yes, whoever handles the request reads every thread, legal or not]
recommended: no, only legal reads every thread, and an assignee who is not legal reads like anyone else
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: no, the recommended option — settled by the Teams × Roles model of 2026-11-01, dec.2026-11-01.teams-and-roles-decide-visibility. A Non-Legal reader sees only the comments they are tagged in, pm:request-2026-11-01-teams-roles-visibility.md "a senior non legal can see all the messages of them tasgged and the comments", with no assignee carve-out anywhere in the PM's words, so an assignee who is not legal reads like anyone else. The shipped carve-out is `f.download-hands-a-non-legal-assignee-every-thread` in `prd-work/findings.md`
```

```question
id: q.legal-document-download-asset-retention
blocks: [legal-document.download.r.a-word-copy-made-for-the-person-who-pressed]
ask: This page's own rule says the Word copy a download makes is "stored nowhere." A 2026-11-01 Claude Code audit (reported by Vinay Khatri) found that every `write` op nonetheless makes a new per-person `e_asset` platform file underneath, and nothing ever deletes it. How long should these be kept?
options: [a short retention window, then swept; kept forever, same as everything else this book keeps for good; deleted right after the download link has been opened, or expires shortly after; leave it for devs]
recommended: a short retention window, then swept, matching the "stored nowhere" intent the rule already states for the copy itself
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it for devs, pm:answers.md "leave it for devs". Not the recommended option. See dec.2026-11-01.download-asset-retention-is-the-developers-call
```

```question
id: q.legal-document-download-an-edited-older-version
blocks: [legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
ask: Once every version is editable, an older version can be typed into after it was added. When somebody downloads it, attaches it to an email to the other side, or sends it for signature, which words go: the version as it stands now, with its edits, or as it was added?
options: [as it stands now, with its edits: the same words the page shows on that version, in all three (recommended); as it was added, in all three, so what leaves is always the file that came in; as it stands now for a download, and as it was added for an email or a signature]
recommended: as it stands now, with its edits: the same words the page shows on that version, in all three
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three". Sujal Aggarwal, in chat, 2026-11-11; for signing, Apoorva Ankit on Atlas LB-561 on 2026-11-11 ("8B"): pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest", widened on Atlas LB-595 on 2026-11-11 to comparisons too: pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog". Recorded as dec.2026-11-11.an-edited-version-leaves-as-it-stands, now decided by Apoorva Ankit.
```

```question
id: q.legal-email-attachment-keeps-the-words-sent
blocks: [legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
ask: Once a version can be edited after it was mailed, should the email keep a record of the exact words that left?
options: [keep today: the email keeps only the document id and the version number, and nothing new is written; the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists; the email keeps its own copy of the file it attached, kept as long as the email]
recommended: the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists
default_if_no_answer: keep today: the email keeps only the document id and the version number, and nothing new is written
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: keep today, not the recommended option — pm:answers.md "The email is live thing keep it live". Apoorva Ankit, Atlas LB-561, 2026-11-11. Recorded as dec.2026-11-11.an-email-shows-its-version-as-it-stands; nothing is built for it
```
