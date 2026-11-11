---
who: Apoorva Ankit
date: 2026-11-09
kind: request
part: part-4-requests
source: said in chat, five rulings on the versioning of a request's documents; carried into the book on 2026-11-11
---

# Request: five rulings on document versioning

The PM's words, as given. First message:

after make these changes for versioning of the documents :
1. Only a user uploaded version/compariosn should be a new version
2. all the version shoud be editable and user can perform actions independently
3. open in word should open the exact same version as shown in ui
4. email and send for signature also should be applicable to all the versions independetly

Second message, answering the signing-lock question put to her ("When Sending for signature:
lock every version (the PRD today) or only the versions sent"):

Only the version sent >> my answer include this also

## What each ruling says, read plainly, and what it collides with

### 1. Only a user-uploaded version or comparison makes a new version

A new version of a document comes from a user's own act alone: uploading a file, or keeping a
comparison. Nothing the system does by itself makes one. This mostly confirms the standing model —
typing makes no version (legal-document.edit-in-place.r.typing-makes-no-version), a Word session's
close makes none (legal-document.reclaim-as-version.r.a-session-close-makes-no-version), versions
come from uploads — her own 5 Nov rulings, merged.

**One rule breaks it and is overruled:**
legal-document.r.how-a-kept-comparison-follows-later-edits said a kept comparison "is made again
from both versions as they stand now, as its own next version, the next time it is opened after
either changed" (dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version, Sujal
Aggarwal's answer by the recommended option). That makes a version from no user action — an open is
a read — so the re-make-on-open goes. The rule was never built, so nothing in the code has to be
unbuilt.

### 2. Every version is editable, and a person performs actions on each independently

Every version of every document is editable — including the versions stored before the
every-version-editable feature ships. This supersedes her own one-way answer of 2026-11-10,
dec.2026-11-10.only-new-versions-get-an-editable-copy ("1B": only versions added from now on), and
the carve-out it put through feat.every-version-editable.scope.storage and the action pages: a
version stored before now gets an editable doc too, which the developers owe
(f.2026-11-09-old-versions-have-no-editable-doc in prd-work/findings.md). The read-only line
"This is an older version. Go back to the latest to edit." comes out of
legal-document.edit-in-place.r.a-read-only-document-says-why.

"Perform actions independently" covers apply, accept or reject, download, email and signing acting
on the version on show — most of which the book already scopes to the version on show
(dec.2026-11-10.the-side-pane-works-on-the-version-on-show, legal-document.download's version pick,
each version's own tracked changes); those pages stand and are pointed at, not restated.

Of the related 2026-11-10 decisions:
- dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable gates on "until every
  version is editable", the feature not being built — it survives as the interim rule, with its
  closing paragraph reworded where it leaned on the stored-before carve-out.
- dec.2026-11-10.no-apply-on-a-document-added-before-editing gates on such a document having no
  editable doc — it survives as the interim refusal, now ending when the editable docs the
  developers owe for documents stored before land.
- dec.2026-11-10.apply-only-on-older-versions — its surviving half (Apply off out for signature or
  signed) is rescoped by ruling 5 to the version sent; the decision page records that.

### 3. Open in Word opens the exact version shown in the UI

Already true in substance: an older version opens as its own file (LB-491,
legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file), and the newest opens the
shared editor file, which is the newest; once every version has its own editable doc, each opens as
its own working Word file (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file).
What this ruling changes is the footing: the rules now stand on the PM's decision, this request,
rather than on what the code happens to do. A comparison is an editable document
(legal-document.add.r.a-comparison-takes-new-versions), so the same rule covers it: Open in Word on
a comparison opens the comparison as shown.

### 4. Email and Send for Signature apply to every version independently

Email already allows any version of any document to be attached
(legal-email.create.r.any-version-may-be-attached, q.legal-email-attach-any-version, her 4 Nov
answer) — pointed at, not re-ruled.

**Send for Signature is overridden.** Her own S-40 answer of 3 Nov ("only the latest version that
isn't a comparison", carried by legal-request.r.a-send-starts-two-places-on-any-open-request) falls:
the Send dialog's version pill now offers every version of a document, comparisons included, and
each may be sent independently. The old rule gets the removed record and a new decided rule carries
the two send places with the every-version offer. The built dialog still offers only the latest
non-comparison version (fe:clavia/intake/sendSignature.ts), the developers' gap
(f.2026-11-09-send-dialog-offers-latest-only).

### 5. The signing lock covers only the version sent

Her second message, answering the question put to her in as many words. This overrides
legal-document.r.the-signing-lock-covers-every-version (while any version is out, every version
locked — her own "8 A" of 2026-11-10, q.every-version-editable-signing): now only the version or
versions actually out for signature or signed are locked; every other version of the document stays
editable and sendable independently, consistent with rulings 2 and 4. A signed version stays locked
for good (S-32 untouched). The code's lock is one flag on the document, so it still locks every
version (f.2026-11-09-the-signing-lock-locks-every-version-in-code).

The pages that restated the whole-document lock are reworded to the version-scoped lock:
edit-in-place's read-only reasons line, open-in-editor's locked-document rules, and
apply-suggestion's refusal on a locked document.

**S-44's block stands.** legal-request.r.an-envelope-out-blocks-delete-and-new-versions (no new
version may land while an envelope is out) is kept: its own ground is that signers sign exactly the
version that went out, not the whole-document lock, and she did not say a new version while out is
now allowed. See the did-not-says below.

## What she did not say

1. **What replaces the kept-comparison re-make.** She overruled the re-make-on-open and named no
   replacement. The plain reading: a kept comparison stays as it was saved, and re-comparing is a
   fresh user action — a person runs Compare again, which under ruling 1 is a user's own act. The
   mechanics are the developers'.
2. **Whether a new version may land while an envelope is out.** Under the version-scoped lock a new
   version while out is plausibly allowed, since it does not touch the sent version — but she did
   not say that, and S-44's block ("Signers sign exactly v{n}. To change it, void the signature
   request first") stands on its own ground until she rules on it.
3. **How the stored shape changes for the versions stored before.** The developers now owe an
   editable doc for every stored version; which key holds each handle, and when the docs are made
   (eagerly or on first open), is the developers' call, as it was for new versions.
4. **What the Send dialog says about a version already out or signed.** Every version is offered
   and the sent version is locked; whether an already-sent version is greyed, hidden or refused
   with words in the dialog is the developers' and designers'.
