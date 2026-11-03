---
who: Apoorva Ankit
date: 2026-11-04
kind: request
part: part-4-requests
source: said in chat, about legal-email.create.r.only-an-approved-version-may-be-attached
---

# Request: remove the approved-version gate on Email with Outlook attachments

The PM's words, as given:

remove this rule now

## What she was shown before ruling

The ruling is about `legal-email.create.r.only-an-approved-version-may-be-attached` (Email with
Outlook: a document with no approved version cannot be ticked). The context put in front of her
immediately before she ruled: the rule is her own 1 Nov spec's eligibility line under
dec.2026-11-01.email-with-outlook-is-the-spec; the app enforces it (the toast "{doc} has no
approved version yet", the grey "No approved version yet" label, and the default-to-latest-approved
version); and removing it means any document and any version may be attached, including unapproved
drafts and comparisons. She ruled with that in front of her.

## What this says, read plainly

Any document row in the attach list may be ticked, and any of its versions may be picked on the
version pill — approval no longer gates attaching. The refusal toast, the grey "No approved version
yet" label and the eligibility check go.

## What she did not say

1. **What the default version on a fresh tick becomes.** The old default was the latest approved
   version. The plain reading now is the latest version; the developers settle it.
2. **Whether the version pill still exists.** It does — only the eligibility gate goes; the pill
   and the per-document version choice stay as they are.
