---
id: dec.2026-11-11.an-edited-version-leaves-as-it-stands
kind: decision
title: An edited older version leaves the app as it stands now
status: agreed
---

# An edited older version leaves the app as it stands now

## 1. Question
Once every version is editable, an older version can be typed into after it was added. When somebody downloads it, attaches it to an email to the other side, or sends it for signature, which words go: the version as it stands now, with its edits, or as it was added?

## 2. Choice

```decision
id: dec.2026-11-11.an-edited-version-leaves-as-it-stands
slice: slice.legal-document-every-version-editable
question: Once every version is editable, an older version can be typed into after it was added. When somebody downloads it, attaches it to an email to the other side, or sends it for signature, which words go: the version as it stands now, with its edits, or as it was added?
options: [as it stands now, with its edits: the same words the page shows on that version, in all three; as it was added, in all three, so what leaves is always the file that came in; as it stands now for a download, and as it was added for an email or a signature]
chosen: as it stands now, with its edits: the same words the page shows on that version, in all three
reason: pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three", and for signing the PM's answer 8B, pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest", widened on LB-595 to comparisons too: pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-download-an-edited-older-version]
cases: [legal-document.download.k.reader-copies-read-the-row-doc, hp.leaving-words-read-from-stored-copy, legal-document.download.k.signing-an-older-version, hp.older-version-cannot-be-sent-for-signature]
row_answer: copy
changes: [legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
rule_text:
- legal-document.download.r.an-edited-older-version-leaves-as-it-stands: **When** somebody downloads a version, attaches it to an email or sends it for signature, once every version is editable, **the system shall** send that version as it stands now, with its edits: the same words the page shows on that version, in all three; any version, a comparison included, **may** be sent for signature, picked from the dropdown of versions in the send dialog, not only the newest, under the lock of legal-document.r.the-signing-lock-covers-every-version, and a send **shall** be refused while that version is open in Word (legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send). This follows legal-request.r.a-send-starts-two-places-on-any-open-request, which offers any version since the PM's LB-595 answer. LB-595 builds that dropdown and the send of any version; on top of it, once its Signing is deployed, feat.every-version-editable puts the lock of every version and the Word refusal. Not built yet.
reference: pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three"
reference_option: as it stands now, with its edits: the same words the page shows on that version, in all three
door_tests:
- stored data: no, nothing new is kept; the words that leave are read from the version's own editable doc, which already exists for every version added since the change
- people part way: no, nothing is built yet; a version stored before the change has no editable doc and keeps leaving from its snapshot, as today
- deletes data: no, nothing is removed
- sends to real people: yes, an email to the other side and a signature envelope carry the edited words, not the words the version was added with, and any version, an older one or a comparison, may now go to the signers; a sent email or envelope cannot be taken back
- money: no, nothing is charged
- law or privacy: yes, for a legal app the words sent to the other side are a record of a negotiation; once a version can change after it was mailed, what was sent is no longer shown by its version number (hp.what-left-is-not-recorded, q.legal-email-attachment-keeps-the-words-sent)
- permissions: no, the same people may download, email and send as today
may_change_if: signers or legal need only the newest version, or no comparison, offered for signature again
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.download.r.an-edited-older-version-leaves-as-it-stands; it is not built yet. On 2026-11-11 (LB-561, S3) the page was given the full decision shape; question, options, choice and reason are unchanged, and "(recommended)" was taken off the first option so the choice reads as one of the options. For a while the rule's sentence said that only the newest could be sent for signature, after the PM's 2026-11-03 answer (pm:answers.md "only the latest version that isn't a comparison").

On 2026-11-11 Apoorva Ankit answered "8B" on Atlas LB-561 (comment e_6af403cd2a78505607dbdf2f): pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest". Inside this feature it replaces his 2026-11-03 answer (dec.2026-11-03.a-send-starts-in-two-places-and-offers-only-the-latest), and his round-1 lock answer stands (legal-document.r.the-signing-lock-covers-every-version). The page is now decided by him, `decided_by: person: Apoorva Ankit, 2026-11-11`; Sujal Aggarwal's choice of the same option for download and email on 2026-11-11 is kept in this history. The rule's sentence now lets any version that is not a comparison go for signature, as it stands now; the row legal-document.download.k.signing-an-older-version and the hard part hp.older-version-cannot-be-sent-for-signature are carried here.

**Widened on LB-595, 2026-11-11.** Harshal's question on Atlas LB-595 (comment e_6af45a642a78505607e20257) was whether only the newest version that is not a comparison may go. Apoorva Ankit replied "no, the version should be a chosable dropdown in the modal" (comment e_6af45af3fca19c09b4cf6577), and "yes" when asked about comparisons (comment e_6af45b34fca19c09b4cf66b7): pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog". So the rule's sentence now lets a comparison go too. Unchanged: the 8A lock over all versions, and the refusal for a version that Word has open. Order of work: LB-595 goes first with the picker; LB-561 then adds its two checks. Sujal Aggarwal recorded this on 2026-11-11; the page stays decided by Apoorva Ankit.

### 1. Restate the case
Ana typed "two years" into v1 of the Northwind NDA after v1 was added with "one year". She then downloads v1, attaches v1 to an email to the other side, or sends v1 for signature while v2 is the newest. Which words leave, and may v1 go for signature at all? Rows: legal-document.download.k.reader-copies-read-the-row-doc, legal-document.download.k.signing-an-older-version. Hard parts: hp.leaving-words-read-from-stored-copy (the newest-or-snapshot test is copied at least nine times), hp.older-version-cannot-be-sent-for-signature.

### 2. Who is hurt, and how many
Every person who downloads, emails or sends a version typed into after it was added: unknown, count on the tenant (versions added since the change that have edits after their add). The other side reads whatever leaves, 1 file per send. 9 copies of the reading code (hp.leaving-words-read-from-stored-copy) must all follow the pick.

### 3. What the reference product does
The PM team is the reference. The person's answer is recorded in pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three". For signing the PM answered 8B: pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest". On LB-595 he widened it to comparisons: pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog". The PM's request asks for every action of the newest on every version: pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version". The newest leaves as it stands today, so the pick is the newest's way, applied to every version.

### 4. What our code does today
Download and the Word copy read an older version from its snapshot and the newest from the live doc (today.md t.30): be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json "boolean newestText = ownAid ? true : (text && !(n < latest". The rule is legal-document.download.r.an-edited-older-version-leaves-as-it-stands, decided, not built yet. Signing refused every version but the latest when this was decided; LB-595 changed that first: be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "legal picks any version, comparisons too; no v means the latest that is not a comparison".

### 5. Options
1. As it stands now, with its edits, in all three: the same words the page shows on that version.
2. As it was added, in all three: what leaves is always the file that came in.
3. As it stands now for a download, as it was added for an email or a signature.

### 6. Cost to people part way through
Nothing is built yet, so no version added since the change has edits. A version stored before the change keeps leaving from its snapshot under every option, since it has no editable doc. An email already sent keeps what it carried.

### 7. Data shape and undo
Option 1 keeps nothing new: the words are read from each version's own doc. Option 2 needs the added file kept beside the doc for every version. Option 3 needs both readers. Choosing 1 now and 2 later loses nothing for future sends, but emails and envelopes already sent cannot come back.

### 8. Law and privacy
GDPR: no new personal data is kept; the words were already in the document. The law door is the legal record of what was sent to the other side, which option 1 does not keep; that is asked in q.legal-email-attachment-keeps-the-words-sent. No bulk mail rules apply (CAN-SPAM, Gmail and Yahoo cover marketing mail; these are one-to-one emails a person sends).

### 9. Pick and why
Option 1, the person's answer: what the page shows is what leaves, so nobody is surprised by words they cannot see. Pre-mortem: three months later the other side holds a v1 with words nobody in the app can find again, because v1 was edited after it was mailed. The PM accepted that: the email stays live (dec.2026-11-11.an-email-shows-its-version-as-it-stands). Second pre-mortem: one of the nine copies still reads the row's doc and sends another version's words. Guard: the proof runs through every copy.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, v1 added with "one year", and Ana has since typed "two years" into v1
When Ana goes back to v1 and presses Download in each of the three formats, and attaches v1 to an email
Then every downloaded file and the email's attached file read "two years", the words the page shows on v1, and v2's words are unchanged; and when Ana then sends v1 for signature, v1 is offered in the send dialog's dropdown and the envelope carries "two years", after which v1 and v2 are both locked; and a send of v1 while v1 is open in Word is refused
