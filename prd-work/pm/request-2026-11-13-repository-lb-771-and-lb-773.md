---
who: Hitansh Chandra
date: 2026-11-13
---

Hitansh Chandra's replies on Atlas, 13 Nov 2026, to two questions filed for him from the Repository
backend review (LB-771, LB-773), each a single letter in a comment.

## LB-771: Does an empty witness, initials or optional-signer block keep a signed file out of the Repository?

Every party that must sign has signed, but the file also has an empty witness line, initials box
or optional signer's block. Is it added?
A. Added: only the parties that must sign count; witness, initials and optional blocks are ignored
B. Added when only a witness line or initials box is empty; refused when an optional signer's block is empty
C. Refused: any empty block keeps the file out (the book read literally)

**Reply (LB-771, Hitansh Chandra, comment, 2026-11-13):**

A

## LB-773: How are signed documents that are not in English read into the Repository?

How is a document that is not in English handled?
A. Read the same way; custom field labels in English, values copied as the document writes them
B. Read the same way; labels and values in the document's own language
C. Added with its Document Fields only (type, counterparty, dates), with no custom fields
D. Not supported for now: Not added, as "Could not be read"

**Reply (LB-773, Hitansh Chandra, comment, 2026-11-13):**

A
