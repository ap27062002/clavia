---
who: Apoorva Ankit
date: 2026-11-04
kind: request
part: part-4-requests
source: said in chat, about the comparison read-only rule on legal-document
---

# Request: comparisons stay editable

The PM's words, as given:

keep comparisons editable, make it my ruling

## What she was shown before ruling

The book carried "A comparison is read-only: it takes no new version" as a `today` rule, sourced
from the backend alone: the legal_document record's `kind` field, and the add automation's own
refusal (`be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_10.json "a comparison is
read-only: it takes no new version"`). She was told this was the code's behaviour with no PM
decision behind it, and she ruled the other way with that in front of her.

## What this says, read plainly

A comparison document is editable: it takes new versions like any other document and is edited like
any document. The read-only enforcement comes out — the add automation's refusal, and the
read-only line the request page shows over a comparison. The code is now wrong and the gap is the
developers' to close, the same shape as the delete ruling of 2026-10-29
(q.obj-lb-request-delete-code-soft-deletes: decision stands, code wrong, dev gap).

## What she did not say

1. **Who may edit a comparison.** The same people as any document — no special rule. Nothing about
   a comparison narrows or widens who edits.
2. **Whether the generated redline regenerates.** It does not: a comparison's later versions are
   whatever a person saves, and the developers settle the mechanics.
