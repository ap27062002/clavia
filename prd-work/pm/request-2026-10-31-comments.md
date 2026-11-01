---
who: Apoorva Ankit
date: 2026-10-31
kind: request
part: part-4-requests
source: said in chat, giving the product words for the Comments feature
---

# Request: Comments are a per-version, two-way sync with Word

The PM's words, as given, in order.

the comments features currently are just UI and UI i feel so here is the thing for comments

the comments feature basically is for sync between the comments left on that particular version in
word and also what the user posts from inside the app goes to that version of the doc

## What this says, read plainly

1. **The PM's reading of today is right, and the code confirms it.** The in-app comments UI writes
   to nothing: `legal_comment` has no callable and no caller anywhere in `app/src`, and no Word or
   SharePoint sync code exists. Comments today are UI and only UI.
2. **A comment belongs to a particular version of a document**, not to the document as a whole.
3. **The sync is two-way and version-scoped**: comments left in Word on that version show in the
   app, and a comment posted in the app goes into that version of the Word file.

## What the PM did not say, and must not be read into this

- Nothing here chooses SharePoint vs Google Docs, or an anchoring mechanism.
- Nothing here says what happens to open comments when a new version arrives — whether they stay
  pinned to the version they were made on, or carry forward. The Intake PRD's §9.9 edge table says
  carry over "wherever their text still exists"; these words say "that particular version". Put to
  the PM as a question rather than resolved.
- Nothing here reopens who may see a comment: the 2026-10-30 ruling stands — hidden from the
  requester unless tagged or mentioned, and where mentioned they may read that comment and reply.
